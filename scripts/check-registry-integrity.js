#!/usr/bin/env node
////////////////////////////////////////////////////////////////////////////////
// AIRE Build - Agent Registry Integrity Check
//
// Verifies that context-project/agents.TEMPLATE.md registry rows match actual
// agent and skill files on disk. Detects orphaned registry entries (pointing to
// files that don't exist) and unregistered files (on disk but not in registry).
//
// Usage:
//   node scripts/check-registry-integrity.js              # Check all entries
//   node scripts/check-registry-integrity.js --staged     # Check only staged
//
// Exit codes:
//   0  Registry is consistent with files on disk
//   1  Integrity issues found
////////////////////////////////////////////////////////////////////////////////

import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const REGISTRY = "context-project/agents.TEMPLATE.md";

/**
 * Parse the registry file and extract Source paths from table rows.
 * Matches backtick-wrapped paths ending in .md that start with
 * .ai/agents/ or AI-Native-SDLC/agents/.
 *
 * @param {string} content - registry file content
 * @returns {string[]} array of file paths referenced in registry
 */
export function parseRegistryPaths(content) {
  const paths = [];
  const pathPattern =
    /`((?:\.ai\/agents\/|AI-Native-SDLC\/agents\/)[^`]*\.md)`/;

  for (const line of content.split("\n")) {
    // Only process table rows
    if (!line.trimStart().startsWith("|")) continue;
    // Skip header and separator rows
    if (/^\s*\|\s*---/.test(line)) continue;
    if (/^\s*\|\s*(Agent|Skill|Category)\s/.test(line)) continue;

    const match = line.match(pathPattern);
    if (match) {
      paths.push(match[1]);
    }
  }
  return paths;
}

/**
 * Collect actual agent/skill files on disk.
 * @param {string} rootDir - repository root
 * @returns {string[]} relative file paths
 */
export function collectDiskFiles(rootDir) {
  const files = [];

  // .ai/agents/*.md (top-level only)
  const agentsDir = path.join(rootDir, ".ai", "agents");
  if (fs.existsSync(agentsDir)) {
    for (const entry of fs.readdirSync(agentsDir, { withFileTypes: true })) {
      if (!entry.isDirectory() && entry.name.endsWith(".md")) {
        files.push(`.ai/agents/${entry.name}`);
      }
    }
  }

  // .ai/agents/skills/*/SKILL.md
  const skillsDir = path.join(rootDir, ".ai", "agents", "skills");
  if (fs.existsSync(skillsDir)) {
    for (const entry of fs.readdirSync(skillsDir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        const skillFile = path.join(skillsDir, entry.name, "SKILL.md");
        if (fs.existsSync(skillFile)) {
          files.push(`.ai/agents/skills/${entry.name}/SKILL.md`);
        }
      }
    }
  }

  // AI-Native-SDLC/agents/*.md
  const sdlcDir = path.join(rootDir, "AI-Native-SDLC", "agents");
  if (fs.existsSync(sdlcDir)) {
    for (const entry of fs.readdirSync(sdlcDir, { withFileTypes: true })) {
      if (!entry.isDirectory() && entry.name.endsWith(".md")) {
        files.push(`AI-Native-SDLC/agents/${entry.name}`);
      }
    }
  }

  return files.sort();
}

/**
 * Check registry integrity.
 * @param {string} rootDir - repository root
 * @param {object} options
 * @param {boolean} [options.staged=false] - only check if relevant files are staged
 * @returns {{ orphaned: string[], unregistered: string[] }}
 */
export function checkRegistryIntegrity(rootDir, { staged = false } = {}) {
  const registryPath = path.join(rootDir, REGISTRY);

  if (!fs.existsSync(registryPath)) {
    return { orphaned: [], unregistered: [] };
  }

  // If --staged, check if relevant files are staged
  if (staged) {
    try {
      const stagedFiles = execSync(
        "git diff --cached --name-only --diff-filter=ACMRD",
        {
          cwd: rootDir,
          encoding: "utf8",
        },
      );
      const hasRelevant = stagedFiles
        .split("\n")
        .some(
          (f) =>
            f === REGISTRY ||
            f.startsWith(".ai/agents/") ||
            f.startsWith("AI-Native-SDLC/agents/"),
        );
      if (!hasRelevant) {
        return { orphaned: [], unregistered: [] };
      }
    } catch {
      return { orphaned: [], unregistered: [] };
    }
  }

  const content = fs.readFileSync(registryPath, "utf8");
  const registryPaths = parseRegistryPaths(content);
  const diskFiles = collectDiskFiles(rootDir);

  const registrySet = new Set(registryPaths);
  const diskSet = new Set(diskFiles);

  const orphaned = registryPaths.filter((p) => !diskSet.has(p));
  const unregistered = diskFiles.filter((f) => !registrySet.has(f));

  return { orphaned, unregistered };
}

/**
 * CLI entry point.
 * @param {string} rootDir - repository root
 * @param {string[]} args - CLI arguments
 * @returns {number} exit code
 */
export function run(rootDir, args = []) {
  const staged = args.includes("--staged");
  const { orphaned, unregistered } = checkRegistryIntegrity(rootDir, {
    staged,
  });

  if (orphaned.length > 0 || unregistered.length > 0) {
    console.log("");
    console.log(
      "REGISTRY INTEGRITY MISMATCH — the following issues were found:",
    );
    console.log("");

    if (orphaned.length > 0) {
      console.log("  Orphaned entries (in registry but not on disk):");
      for (const entry of orphaned) {
        console.log(`    ${entry}`);
      }
      console.log("");
    }

    if (unregistered.length > 0) {
      console.log("  Unregistered files (on disk but not in registry):");
      for (const entry of unregistered) {
        console.log(`    ${entry}`);
      }
      console.log("");
    }

    console.log(
      "  Fix: Update context-project/agents.TEMPLATE.md to match actual agent files,",
    );
    console.log("  then stage the changes.");
    console.log("");
    return 1;
  }

  return 0;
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
