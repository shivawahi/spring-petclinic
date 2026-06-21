#!/usr/bin/env node
////////////////////////////////////////////////////////////////////////////////
// AIRE Build - Agent Sync Check
//
// Verifies that files under .ai/agents/ are in sync with their copies in
// IDE-specific folders (.agents/, .claude/agents/, .cursor/agents/, etc.)
// and that all agent/skill files have required YAML frontmatter (name,
// description).
//
// Usage:
//   node scripts/check-agent-sync.js              # Check all .ai/agents/ files
//   node scripts/check-agent-sync.js --staged     # Check only staged files
//
// Exit codes:
//   0  All synced copies are up to date and frontmatter is valid
//   1  One or more copies are out of sync or frontmatter is invalid
////////////////////////////////////////////////////////////////////////////////

import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const SYNC_TARGETS = [
  ".agents",
  ".claude/agents",
  ".cursor/agents",
  ".github/agents",
  ".windsurf/agents",
];

// Skills in .ai/agents/skills/ are also synced to .claude/skills/ with the
// leading "skills/" segment stripped (e.g., skills/pre-review/SKILL.md →
// .claude/skills/pre-review/SKILL.md).
const SKILLS_SYNC_TARGETS = [".claude/skills"];

const SOURCE_DIR = ".ai/agents";

/**
 * Collect source files to check.
 * @param {string} rootDir - repository root
 * @param {boolean} stagedOnly - if true, only check staged files
 * @returns {string[]} array of relative file paths
 */
export function collectSourceFiles(rootDir, stagedOnly) {
  if (stagedOnly) {
    try {
      const output = execSync(
        "git diff --cached --name-only --diff-filter=ACM",
        {
          cwd: rootDir,
          encoding: "utf8",
        },
      );
      return output
        .split("\n")
        .filter((f) => f.startsWith(`${SOURCE_DIR}/`))
        .filter(Boolean);
    } catch {
      return [];
    }
  }

  return collectMdFiles(path.join(rootDir, SOURCE_DIR), rootDir);
}

/**
 * Recursively collect .md files under a directory.
 * @param {string} dir - absolute directory path
 * @param {string} rootDir - repository root for relative paths
 * @returns {string[]} relative paths
 */
function collectMdFiles(dir, rootDir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectMdFiles(full, rootDir));
    } else if (entry.name.endsWith(".md")) {
      results.push(path.relative(rootDir, full));
    }
  }
  return results.sort();
}

/**
 * Find the line index of the closing YAML frontmatter delimiter (---).
 * Only scans the first 20 lines to keep the check fast.
 *
 * NOTE: The 20-line cap means files with very long frontmatter (e.g.,
 * multi-line legal_notice blocks) may not find the closing delimiter.
 * All current agent/skill files close within 20 lines.
 *
 * @param {string} content - file content
 * @returns {number} line index of closing ---, or -1 if no frontmatter
 */
export function findFrontmatterEnd(content) {
  const lines = content.split("\n");
  if (lines[0].trim() !== "---") return -1;
  for (let i = 1; i < Math.min(lines.length, 20); i++) {
    if (lines[i].trim() === "---") return i;
  }
  return -1;
}

/**
 * Check whether YAML frontmatter contains required top-level fields.
 * Only checks for the presence of keys, not their values.
 * @param {string} content - file content
 * @param {string[]} requiredFields - field names to check for
 * @returns {string[]} names of missing fields (empty if all present)
 */
export function checkRequiredFields(
  content,
  requiredFields = ["name", "description"],
) {
  const endIdx = findFrontmatterEnd(content);
  if (endIdx === -1) return [...requiredFields];

  const fmLines = content.split("\n").slice(1, endIdx);
  return requiredFields.filter(
    (field) =>
      !fmLines.some((line) => {
        const trimmed = line.trimStart();
        return trimmed === field + ":" || trimmed.startsWith(field + ": ");
      }),
  );
}

/**
 * Check frontmatter in all agent/skill source files.
 * @param {string} rootDir - repository root
 * @param {object} options
 * @param {boolean} [options.staged=false] - only check staged files
 * @returns {{ invalid: Array<{file: string, missing: string[]}> }}
 */
export function checkFrontmatter(rootDir, { staged = false } = {}) {
  const sourceFiles = collectSourceFiles(rootDir, staged);
  const invalid = [];

  for (const sourceFile of sourceFiles) {
    const content = fs.readFileSync(path.join(rootDir, sourceFile), "utf8");
    const missing = checkRequiredFields(content);
    if (missing.length > 0) {
      invalid.push({ file: sourceFile, missing });
    }
  }

  return { invalid };
}

/**
 * Check sync status of source files against their IDE copies.
 * @param {string} rootDir - repository root
 * @param {object} options
 * @param {boolean} [options.staged=false] - only check staged files
 * @returns {{ outOfSync: Array<{source: string, target: string}> }}
 */
export function checkAgentSync(rootDir, { staged = false } = {}) {
  const sourceFiles = collectSourceFiles(rootDir, staged);
  const outOfSync = [];

  for (const sourceFile of sourceFiles) {
    const relPath = sourceFile.slice(`${SOURCE_DIR}/`.length);
    const sourceContent = fs.readFileSync(
      path.join(rootDir, sourceFile),
      "utf8",
    );

    // Standard sync targets (full relPath under each target dir)
    for (const targetDir of SYNC_TARGETS) {
      const targetFile = path.join(targetDir, relPath);
      const targetAbs = path.join(rootDir, targetFile);

      if (!fs.existsSync(targetAbs)) continue;

      const targetContent = fs.readFileSync(targetAbs, "utf8");

      if (sourceContent !== targetContent) {
        outOfSync.push({ source: sourceFile, target: targetFile });
      }
    }

    // Skills-specific sync targets (strip "skills/" prefix)
    if (relPath.startsWith("skills/")) {
      const skillRelPath = relPath.slice("skills/".length);
      for (const targetDir of SKILLS_SYNC_TARGETS) {
        const targetFile = path.join(targetDir, skillRelPath);
        const targetAbs = path.join(rootDir, targetFile);

        if (!fs.existsSync(targetAbs)) continue;

        const targetContent = fs.readFileSync(targetAbs, "utf8");

        if (sourceContent !== targetContent) {
          outOfSync.push({ source: sourceFile, target: targetFile });
        }
      }
    }
  }

  return { outOfSync };
}

/**
 * CLI entry point.
 * @param {string} rootDir - repository root
 * @param {string[]} args - CLI arguments
 * @returns {number} exit code
 */
export function run(rootDir, args = []) {
  const staged = args.includes("--staged");
  let exitCode = 0;

  // Check sync
  const { outOfSync } = checkAgentSync(rootDir, { staged });
  if (outOfSync.length > 0) {
    console.log("");
    console.log(
      "AGENT SYNC MISMATCH — the following copies are out of sync with .ai/agents/:",
    );
    console.log("");
    for (const { source, target } of outOfSync) {
      console.log(`  ${source} -> ${target}`);
    }
    console.log("");
    console.log(
      "  Fix: run '/aire-agents sync' or 'aire agents sync' to update all copies,",
    );
    console.log("  then stage the updated files.");
    console.log("");
    exitCode = 1;
  }

  // Check frontmatter
  const { invalid } = checkFrontmatter(rootDir, { staged });
  if (invalid.length > 0) {
    console.log("");
    console.log(
      "FRONTMATTER CHECK — the following files are missing required fields (name, description):",
    );
    console.log("");
    for (const { file, missing } of invalid) {
      console.log(`  ${file}  — missing: ${missing.join(", ")}`);
    }
    console.log("");
    console.log("  Fix: add the missing YAML frontmatter fields to each file.");
    console.log("");
    exitCode = 1;
  }

  return exitCode;
}

// CLI execution
try {
  const isMain =
    process.argv[1] &&
    fs.realpathSync(process.argv[1]) ===
      fs.realpathSync(new URL(import.meta.url).pathname);
  if (isMain) {
    process.exit(run(process.cwd(), process.argv.slice(2)));
  }
} catch {
  // Not running as CLI entry point (e.g., imported as module)
}
