#!/usr/bin/env node
////////////////////////////////////////////////////////////////////////////////
// AIRE Build - Template Manifest Completeness Check
//
// Verifies that all git-tracked files are classified in TEMPLATE-MANIFEST.md.
// Only runs in the aire-build template repository (detected via sentinel file).
// Downstream repositories skip silently.
//
// Usage:
//   node scripts/check-manifest-completeness.js
//
// Exit codes:
//   0  All tracked files are classified (or not a template repo — skipped)
//   1  Unclassified files found
////////////////////////////////////////////////////////////////////////////////

import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const MANIFEST = "TEMPLATE-MANIFEST.md";
const SENTINEL = "context-project/.is-template";

/** Directories/files that are intentionally not synced to downstream repos. */
const EXCLUDE_PATTERNS = [
  /^\.agents\//,
  /^\.claude\/agents\//,
  /^\.claude\/skills\//,
  /^\.cursor\/agents\//,
  /^\.github\/agents\//,
  /^\.windsurf\/agents\//,
  /^test\//,
  /^\.personal\//,
  /^node_modules\//,
  /^scripts\/regenerate-ide-configs\.mjs$/,
  /^aire-sdlc-agentic-templates\//,
];

/**
 * Detect if this is the template repository.
 * @param {string} rootDir - repository root
 * @returns {boolean}
 */
export function isTemplateRepo(rootDir) {
  if (fs.existsSync(path.join(rootDir, SENTINEL))) {
    return true;
  }
  const identityPath = path.join(rootDir, ".ai/rules/repo-identity.md");
  if (fs.existsSync(identityPath)) {
    const content = fs.readFileSync(identityPath, "utf8");
    if (content.includes("{{REPO_NAME}}")) {
      return true;
    }
  }
  return false;
}

/**
 * Parse TEMPLATE-MANIFEST.md and extract concrete paths and glob patterns.
 * @param {string} content - manifest file content
 * @returns {{ concrete: Set<string>, globs: string[] }}
 */
export function parseManifest(content) {
  const concrete = new Set();
  const globs = [];

  for (const line of content.split("\n")) {
    const match = line.match(/^\|\s*`([^`]+)`/);
    if (!match) continue;
    const p = match[1];
    if (p.includes("*")) {
      globs.push(p);
    } else {
      concrete.add(p);
    }
  }

  return { concrete, globs };
}

/**
 * Check if a file is excluded from manifest tracking.
 * @param {string} file - relative file path
 * @returns {boolean}
 */
export function isExcluded(file) {
  return EXCLUDE_PATTERNS.some((pattern) => pattern.test(file));
}

// Note: matchesGlob uses prefix matching, which correctly handles the
// "dir/**" patterns used in TEMPLATE-MANIFEST.md. If the manifest ever
// uses mid-path globs (e.g., "src/star/index.js"), this would need a
// full glob library like micromatch.
/**
 * Check if a file matches any glob pattern from the manifest.
 * @param {string} file - relative file path
 * @param {string[]} globs - glob patterns from manifest
 * @returns {boolean}
 */
export function matchesGlob(file, globs) {
  for (const glob of globs) {
    const prefix = glob.replace(/\*\*.*$/, "");
    if (file.startsWith(prefix)) return true;
  }
  return false;
}

/**
 * Get all git-tracked files.
 * @param {string} rootDir - repository root
 * @returns {string[]}
 */
export function getTrackedFiles(rootDir) {
  try {
    const output = execSync("git ls-files", { cwd: rootDir, encoding: "utf8" });
    return output.split("\n").filter(Boolean).sort();
  } catch {
    return [];
  }
}

/**
 * Check manifest completeness.
 * @param {string} rootDir - repository root
 * @param {object} options
 * @param {string[]} [options.trackedFiles] - override tracked files (for testing)
 * @param {string} [options.manifestContent] - override manifest content (for testing)
 * @returns {{ unclassified: string[], skipped: boolean }}
 */
export function checkManifestCompleteness(rootDir, options = {}) {
  if (!isTemplateRepo(rootDir)) {
    return { unclassified: [], skipped: true };
  }

  const manifestPath = path.join(rootDir, MANIFEST);
  if (!fs.existsSync(manifestPath)) {
    return {
      unclassified: ["ERROR: TEMPLATE-MANIFEST.md not found"],
      skipped: false,
    };
  }

  const manifestContent =
    options.manifestContent ?? fs.readFileSync(manifestPath, "utf8");
  const { concrete, globs } = parseManifest(manifestContent);
  const trackedFiles = options.trackedFiles ?? getTrackedFiles(rootDir);

  const unclassified = [];

  for (const file of trackedFiles) {
    if (isExcluded(file)) continue;
    if (concrete.has(file)) continue;
    if (matchesGlob(file, globs)) continue;
    unclassified.push(file);
  }

  return { unclassified, skipped: false };
}

/**
 * CLI entry point.
 * @param {string} rootDir - repository root
 * @returns {number} exit code
 */
export function run(rootDir) {
  const { unclassified, skipped } = checkManifestCompleteness(rootDir);

  if (skipped) {
    return 0;
  }

  if (unclassified.length > 0) {
    console.log("");
    console.log(
      "MANIFEST COMPLETENESS — the following tracked files are not classified in TEMPLATE-MANIFEST.md:",
    );
    console.log("");
    for (const file of unclassified) {
      console.log(`  ${file}`);
    }
    console.log("");
    console.log(
      "  Fix: Add each file to the appropriate section (must-sync, customize, or scaffold-only)",
    );
    console.log(
      "  in TEMPLATE-MANIFEST.md. If the file should not be synced to downstream repos, add it",
    );
    console.log(
      "  to the exclusion patterns in scripts/check-manifest-completeness.js.",
    );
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
    process.exit(run(process.cwd()));
  }
} catch {
  // Not running as CLI entry point (e.g., imported as module)
}
