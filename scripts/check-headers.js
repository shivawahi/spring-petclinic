#!/usr/bin/env node
////////////////////////////////////////////////////////////////////////////////
// PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY
//
// Component: 3Pillar AIRE Build Methodology
// Copyright (c) 2026 3Pillar Global, Inc. All Rights Reserved.
//
// This file contains 3Pillar Pre-Existing Materials.
//
// USE RESTRICTIONS:
// Unauthorized use, reproduction, or distribution is strictly prohibited.
////////////////////////////////////////////////////////////////////////////////

//
// check-headers.js - Check for missing legal headers on source files
//
// Soft enforcement: reports missing headers but does not block by default.
// Use --strict to return exit code 1 when headers are missing (for CI opt-in).
//
// Usage:
//   node scripts/check-headers.js              # Check all tracked files
//   node scripts/check-headers.js --staged     # Check only staged files
//   node scripts/check-headers.js --strict     # Exit 1 if any missing
//
// Exit codes:
//   0  No missing headers (or soft mode — always 0 unless --strict)
//   1  Missing headers found (--strict mode only)
//

import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { hasExistingHeader } from "./add-headers.mjs";

// ── Configuration ───────────────────────────────────────────────────────────

/** File extensions eligible for legal headers. */
const ELIGIBLE_EXTENSIONS = new Set([
  ".md",
  ".js",
  ".mjs",
  ".ts",
  ".tsx",
  ".py",
  ".sh",
  ".bash",
  ".yml",
  ".yaml",
]);

/** Path prefixes/patterns to exclude from header checks. */
const EXCLUDE_PATTERNS = [
  /^node_modules\//,
  /^\.git\//,
  /^dist\//,
  /^build\//,
  /^\.next\//,
  /^out\//,
  /^\.personal\//,
  /^exports\//,
  /^templates\/headers\//,
  /^\.agents\//,
  /^\.claude\/agents\//,
  /^\.claude\/skills\//,
  /^\.cursor\/agents\//,
  /^\.github\/agents\//,
  /^\.windsurf\/agents\//,
  /^\.windsurf\/rules\//,
  /^\.cursor\/rules\//,
];

/** Specific filenames to exclude regardless of extension. */
const EXCLUDE_FILES = new Set([
  "CHANGELOG.md",
  "package-lock.json",
  ".gitignore",
  ".dockerignore",
  ".prettierignore",
  ".markdownlint-cli2.jsonc",
  ".prettierrc",
  ".gitleaks.toml",
  ".pre-commit-config.yaml",
]);

// ── Core logic ──────────────────────────────────────────────────────────────

/**
 * Check whether a file path is eligible for a legal header.
 * @param {string} relPath - path relative to repo root
 * @returns {boolean}
 */
export function isEligible(relPath) {
  const ext = path.extname(relPath).toLowerCase();
  if (!ELIGIBLE_EXTENSIONS.has(ext)) return false;
  if (EXCLUDE_FILES.has(path.basename(relPath))) return false;
  if (EXCLUDE_PATTERNS.some((re) => re.test(relPath))) return false;
  return true;
}

/**
 * Collect files to check.
 * @param {string} rootDir - repository root
 * @param {boolean} stagedOnly - if true, only check staged files
 * @returns {string[]} array of relative file paths
 */
export function collectFiles(rootDir, stagedOnly) {
  let files;
  if (stagedOnly) {
    try {
      const output = execSync(
        "git diff --cached --name-only --diff-filter=ACM",
        { cwd: rootDir, encoding: "utf8" },
      );
      files = output.split("\n").filter(Boolean);
    } catch {
      return [];
    }
  } else {
    try {
      const output = execSync("git ls-files", {
        cwd: rootDir,
        encoding: "utf8",
      });
      files = output.split("\n").filter(Boolean);
    } catch {
      return [];
    }
  }
  return files.filter((f) => isEligible(f));
}

/**
 * Check files for missing legal headers.
 * @param {string} rootDir - repository root
 * @param {object} options
 * @param {boolean} [options.staged=false] - only check staged files
 * @returns {{ missing: Array<{file: string, ext: string}> }}
 */
export function checkHeaders(rootDir, { staged = false } = {}) {
  const files = collectFiles(rootDir, staged);
  const missing = [];

  for (const relPath of files) {
    const absPath = path.join(rootDir, relPath);
    if (!fs.existsSync(absPath)) continue;

    let content;
    try {
      content = fs.readFileSync(absPath, "utf8");
    } catch {
      continue;
    }

    if (!hasExistingHeader(content)) {
      missing.push({
        file: relPath,
        ext: path.extname(relPath).toLowerCase(),
      });
    }
  }

  return { missing };
}

/**
 * CLI entry point.
 * @param {string} rootDir - repository root
 * @param {string[]} args - CLI arguments
 * @returns {number} exit code
 */
export function run(rootDir, args = []) {
  const staged = args.includes("--staged");
  const strict = args.includes("--strict");
  const { missing } = checkHeaders(rootDir, { staged });

  if (missing.length > 0) {
    console.log("");
    console.log(
      `LEGAL HEADER CHECK — ${missing.length} file(s) missing headers:`,
    );
    console.log("");
    for (const { file } of missing) {
      console.log(`  ${file}`);
    }
    console.log("");
    console.log(
      "  Fix: run 'node scripts/add-headers.mjs --type <background-ip|work-product> --pattern <file>'",
    );
    console.log(
      "  See: docs/legal-guidelines.md for which header type to use.",
    );
    console.log("");
    if (!strict) {
      console.log(
        "  Note: This check is advisory. Use --strict to fail on missing headers.",
      );
      console.log("");
    }
    return strict ? 1 : 0;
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
