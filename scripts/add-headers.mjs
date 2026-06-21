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
// @aire-upstream-base: 951f30cf7310077a8e0532a84f68b9d98ff2701f

//
// add-headers.mjs - Automate adding legal headers to files
//
// This script adds appropriate legal headers (Background IP or Work Product)
// to files in an AIRE Build project repository.
//
// USAGE:
//   node scripts/add-headers.mjs --type <background-ip|work-product> --pattern "**/*.md"
//   node scripts/add-headers.mjs --type background-ip --pattern "methodology/*.md" --dry-run
//   node scripts/add-headers.mjs --type work-product --pattern "src/**/*.js" --client "Acme Corp"
//   node scripts/add-headers.mjs --verify --pattern "**/*.{md,js,mjs,sh,py}"
//   node scripts/add-headers.mjs --help
//

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const TEMPLATES_DIR = path.join(ROOT, "templates", "headers");

// ── Colour helpers (respects NO_COLOR) ──────────────────────────────────────

const useColor = !process.env.NO_COLOR && process.stdout.isTTY;
const c = {
  red: (s) => (useColor ? `\x1b[0;31m${s}\x1b[0m` : s),
  green: (s) => (useColor ? `\x1b[0;32m${s}\x1b[0m` : s),
  yellow: (s) => (useColor ? `\x1b[1;33m${s}\x1b[0m` : s),
  cyan: (s) => (useColor ? `\x1b[0;36m${s}\x1b[0m` : s),
};

// ── Template definitions ────────────────────────────────────────────────────

// @aire-customize:begin(template-map)
// Map header type + file extension to template file and comment format.
// Markdown files use YAML frontmatter; code files use block/line comments.
const TEMPLATE_MAP = {
  "background-ip": {
    md: { file: "MARKDOWN-BACKGROUND-IP.md", format: "frontmatter" },
    js: { file: "CODE-BACKGROUND-IP.txt", format: "block-comment" },
    mjs: { file: "CODE-BACKGROUND-IP.txt", format: "block-comment" },
    ts: { file: "CODE-BACKGROUND-IP.txt", format: "block-comment" },
    tsx: { file: "CODE-BACKGROUND-IP.txt", format: "block-comment" },
    py: { file: "CODE-BACKGROUND-IP.txt", format: "hash-comment" },
    sh: { file: "CODE-BACKGROUND-IP.txt", format: "hash-comment" },
    bash: { file: "CODE-BACKGROUND-IP.txt", format: "hash-comment" },
    yml: { file: "CODE-BACKGROUND-IP.txt", format: "hash-comment" },
    yaml: { file: "CODE-BACKGROUND-IP.txt", format: "hash-comment" },
  },
  "work-product": {
    md: { file: "MARKDOWN-WORK-PRODUCT.md", format: "frontmatter" },
    js: { file: "CODE-WORK-PRODUCT.txt", format: "block-comment" },
    mjs: { file: "CODE-WORK-PRODUCT.txt", format: "block-comment" },
    ts: { file: "CODE-WORK-PRODUCT.txt", format: "block-comment" },
    tsx: { file: "CODE-WORK-PRODUCT.txt", format: "block-comment" },
    py: { file: "CODE-WORK-PRODUCT.txt", format: "hash-comment" },
    sh: { file: "CODE-WORK-PRODUCT.txt", format: "hash-comment" },
    bash: { file: "CODE-WORK-PRODUCT.txt", format: "hash-comment" },
    yml: { file: "CODE-WORK-PRODUCT.txt", format: "hash-comment" },
    yaml: { file: "CODE-WORK-PRODUCT.txt", format: "hash-comment" },
  },
};
// @aire-customize:end(template-map)

// @aire-sync-safe:begin(header-signatures)
// Signature strings used to detect whether a file already has a header.
export const HEADER_SIGNATURES = [
  "PROPERTY OF 3PILLAR GLOBAL",
  "CUSTOM WORK PRODUCT",
  "3Pillar Pre-Existing Materials",
  "3Pillar Background IP",
  "Client Work Product - Subject to MSA",
];
// @aire-sync-safe:end(header-signatures)

// ── Helpers ─────────────────────────────────────────────────────────────────

// @aire-sync-safe:begin(format-helpers)
/**
 * Convert a block-comment template (/* ... * /) to hash-comment style (# ...).
 */
export function blockToHash(text) {
  return text
    .split("\n")
    .map((line) => {
      // Opening /****
      if (/^\/\*+/.test(line))
        return "################################################################################";
      // Closing ****/
      if (/^\s*\*+\//.test(line))
        return "################################################################################";
      // Interior lines: " * text" → "# text"
      return line.replace(/^\s*\*\s?/, "# ");
    })
    .join("\n");
}

/**
 * Apply placeholder replacements in template text.
 */
export function replacePlaceholders(text, { client, date }) {
  let result = text;
  if (client) {
    result = result.replace(/\{\{CLIENT_LEGAL_NAME\}\}/g, client);
  }
  if (date) {
    result = result.replace(/\{\{DATE\}\}/g, date);
  }
  return result;
}

/**
 * Check if the first N lines of a file already contain a recognised header.
 */
export function hasExistingHeader(content) {
  // Check the first 30 lines (enough for any header + frontmatter)
  const head = content.split("\n").slice(0, 30).join("\n");
  return HEADER_SIGNATURES.some((sig) => head.includes(sig));
}

/**
 * Build the header text for a given file extension and type.
 */
export function buildHeader(ext, headerType, { client, date, templatesDir }) {
  const tDir = templatesDir || TEMPLATES_DIR;
  const mapping = TEMPLATE_MAP[headerType]?.[ext];
  if (!mapping) return null;

  const templatePath = path.join(tDir, mapping.file);
  if (!fs.existsSync(templatePath)) return null;

  let template = fs.readFileSync(templatePath, "utf8").trimEnd();

  // Convert comment format if needed
  if (mapping.format === "hash-comment") {
    template = blockToHash(template);
  }

  return replacePlaceholders(template, { client, date });
}
// @aire-sync-safe:end(format-helpers)

// @aire-sync-safe:begin(header-logic)
/**
 * Add header to a file, respecting shebangs and existing frontmatter.
 * Returns { modified: boolean, reason?: string }.
 */
export function addHeaderToFile(
  filepath,
  headerType,
  { client, date, dryRun, templatesDir },
) {
  const content = fs.readFileSync(filepath, "utf8");
  const ext = path.extname(filepath).slice(1).toLowerCase();

  // Check for existing header
  if (hasExistingHeader(content)) {
    return { modified: false, reason: "already has header" };
  }

  const header = buildHeader(ext, headerType, { client, date, templatesDir });
  if (!header) {
    return { modified: false, reason: `unsupported extension: .${ext}` };
  }

  let newContent;

  if (ext === "md") {
    // Markdown: frontmatter goes at the very top.
    // If existing frontmatter, insert before it; otherwise prepend.
    if (content.startsWith("---\n")) {
      // File already has frontmatter — prepend our header frontmatter
      // (merge is complex; we place ours first, then a blank line, then existing)
      newContent = header + "\n\n" + content;
    } else {
      newContent = header + "\n\n" + content;
    }
  } else {
    // Code files: preserve shebang line if present
    if (content.startsWith("#!")) {
      const firstNewline = content.indexOf("\n");
      const shebang = content.slice(0, firstNewline + 1);
      const rest = content.slice(firstNewline + 1);
      newContent = shebang + header + "\n\n" + rest;
    } else {
      newContent = header + "\n\n" + content;
    }
  }

  if (!dryRun) {
    // Create backup
    fs.copyFileSync(filepath, filepath + ".bak");
    fs.writeFileSync(filepath, newContent, "utf8");
  }

  return { modified: true };
}
// @aire-sync-safe:end(header-logic)

// @aire-sync-safe:begin(glob-helpers)
// ── Glob helper (Node 22+ fs.glob or fallback) ─────────────────────────────

/**
 * Expand a glob pattern relative to ROOT.
 * Uses Node 22 fs/promises glob if available, falls back to manual walk.
 */
async function expandGlob(pattern) {
  // Try Node 22+ fs/promises glob via dynamic import (avoids parse-time
  // failure on Node 20 LTS where fs/promises has no glob export)
  try {
    const { glob } = await import("fs/promises");
    if (typeof glob !== "function") throw new Error("no glob");
    const results = [];
    for await (const entry of glob(pattern, { cwd: ROOT })) {
      results.push(entry);
    }
    return results.sort();
  } catch {
    // Fallback: simple recursive walk + minimatch-style filtering
    return fallbackGlob(pattern);
  }
}

/**
 * Fallback glob using recursive readdir. Supports simple ** and * patterns.
 */
function fallbackGlob(pattern) {
  const results = [];

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === "node_modules" || entry.name === ".git") continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else {
        results.push(path.relative(ROOT, full));
      }
    }
  }

  walk(ROOT);

  // Convert glob pattern to regex
  const regexStr = pattern
    .replace(/\./g, "\\.")
    .replace(/\*\*/g, "{{DOUBLESTAR}}")
    .replace(/\*/g, "[^/]*")
    .replace(/\{\{DOUBLESTAR\}\}/g, ".*")
    .replace(/\{([^}]+)\}/g, (_, alts) => `(${alts.split(",").join("|")})`);
  const regex = new RegExp(`^${regexStr}$`);

  return results.filter((f) => regex.test(f)).sort();
}
// @aire-sync-safe:end(glob-helpers)

// @aire-sync-safe:begin(verify-mode)
// ── Verify mode ─────────────────────────────────────────────────────────────

async function cmdVerify(pattern) {
  const bar = c.cyan(
    "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
  );
  console.log(bar);
  console.log(c.cyan("  AIRE Build - Verify Legal Headers"));
  console.log(bar);
  console.log("");

  const files = await expandGlob(pattern);
  let withHeader = 0;
  let withoutHeader = 0;
  const missing = [];

  for (const relPath of files) {
    const absPath = path.join(ROOT, relPath);
    if (!fs.statSync(absPath).isFile()) continue;
    const content = fs.readFileSync(absPath, "utf8");
    if (hasExistingHeader(content)) {
      withHeader++;
    } else {
      withoutHeader++;
      missing.push(relPath);
    }
  }

  if (missing.length > 0) {
    console.log(c.yellow("Files missing legal headers:"));
    for (const f of missing) {
      console.log(`  ${c.red("-")} ${f}`);
    }
    console.log("");
  }

  console.log(
    `${c.green(`With header: ${withHeader}`)}  ${c.red(`Missing: ${withoutHeader}`)}  Total: ${files.length}`,
  );

  return withoutHeader > 0 ? 1 : 0;
}
// @aire-sync-safe:end(verify-mode)

// @aire-sync-safe:begin(add-mode)
// ── Add mode ────────────────────────────────────────────────────────────────

async function cmdAdd(headerType, pattern, { client, date, dryRun }) {
  const bar = c.cyan(
    "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
  );
  console.log(bar);
  console.log(
    c.cyan(`  AIRE Build - Add Legal Headers${dryRun ? " (DRY RUN)" : ""}`),
  );
  console.log(bar);
  console.log("");
  console.log(`  Type:    ${headerType}`);
  console.log(`  Pattern: ${pattern}`);
  if (client) console.log(`  Client:  ${client}`);
  console.log(`  Date:    ${date}`);
  console.log("");

  const files = await expandGlob(pattern);
  let added = 0;
  let skipped = 0;
  let unsupported = 0;

  for (const relPath of files) {
    const absPath = path.join(ROOT, relPath);
    if (!fs.statSync(absPath).isFile()) continue;

    const result = addHeaderToFile(absPath, headerType, {
      client,
      date,
      dryRun,
    });

    if (result.modified) {
      console.log(`  ${c.green(dryRun ? "would add" : "added")}    ${relPath}`);
      added++;
    } else if (result.reason === "already has header") {
      console.log(`  ${c.yellow("skip")}     ${relPath}  (${result.reason})`);
      skipped++;
    } else {
      console.log(`  ${c.yellow("skip")}     ${relPath}  (${result.reason})`);
      unsupported++;
    }
  }

  console.log("");
  console.log(
    `${c.green(`Added: ${added}`)}  ${c.yellow(`Skipped: ${skipped}`)}  Unsupported: ${unsupported}`,
  );

  if (added > 0 && !dryRun) {
    console.log("");
    console.log("Backup files created with .bak extension.");
    console.log("Review changes, then remove backups:");
    console.log('  find . -name "*.bak" -delete');
  }

  return 0;
}
// @aire-sync-safe:end(add-mode)

// @aire-sync-safe:begin(cli)
// ── Usage / help ────────────────────────────────────────────────────────────

function usage() {
  console.log(`Usage: node scripts/add-headers.mjs [OPTIONS]

Add legal headers to files in AIRE Build projects.

OPTIONS:
    --type <TYPE>           Header type: 'background-ip' or 'work-product' (required for add)
    --pattern <PATTERN>     File glob pattern (e.g., "**/*.md", "src/**/*.js") (required)
    --client <NAME>         Client legal name (required for work-product type)
    --date <DATE>           Copyright date (default: today's date)
    --dry-run               Preview changes without modifying files
    --verify                Check files for existing headers (no modifications)
    --help                  Show this help message

EXAMPLES:
    # Add Background IP headers to methodology docs
    node scripts/add-headers.mjs --type background-ip --pattern "methodology/*.md"

    # Add Work Product headers to client source code (dry run)
    node scripts/add-headers.mjs --type work-product --pattern "src/**/*.js" \\
       --client "Acme Corporation, Inc." --dry-run

    # Verify existing headers across all files
    node scripts/add-headers.mjs --verify --pattern "**/*.{md,js,mjs,sh,py}"

NOTES:
    - This script creates .bak backups before modifying files
    - Use --dry-run first to preview changes
    - Headers are read from templates/headers/ directory
    - Files that already have a recognised header are skipped
    - Shebang lines (#!) in code files are preserved
`);
}

// ── Argument parsing ────────────────────────────────────────────────────────

function parseArgs(argv) {
  const opts = {
    type: null,
    pattern: null,
    client: null,
    date: new Date().toISOString().slice(0, 10),
    dryRun: false,
    verify: false,
    help: false,
  };

  let i = 0;
  while (i < argv.length) {
    switch (argv[i]) {
      case "--type":
        opts.type = argv[++i];
        break;
      case "--pattern":
        opts.pattern = argv[++i];
        break;
      case "--client":
        opts.client = argv[++i];
        break;
      case "--date":
        opts.date = argv[++i];
        break;
      case "--dry-run":
        opts.dryRun = true;
        break;
      case "--verify":
        opts.verify = true;
        break;
      case "--help":
      case "-h":
        opts.help = true;
        break;
      default:
        console.error(c.red(`Error: Unknown option: ${argv[i]}`));
        console.error("Run 'node scripts/add-headers.mjs --help' for usage.");
        process.exit(1);
    }
    i++;
  }

  return opts;
}

// ── Main ────────────────────────────────────────────────────────────────────

// CLI execution — guarded so the module can be imported for testing
try {
  const isMain =
    process.argv[1] &&
    fs.realpathSync(process.argv[1]) ===
      fs.realpathSync(new URL(import.meta.url).pathname);
  if (isMain) {
    const opts = parseArgs(process.argv.slice(2));

    if (opts.help || process.argv.length <= 2) {
      usage();
      process.exit(0);
    }

    // Verify mode
    if (opts.verify) {
      if (!opts.pattern) {
        console.error(c.red("Error: --pattern is required with --verify"));
        process.exit(1);
      }
      process.exit(await cmdVerify(opts.pattern));
    }

    // Add mode — validate required args
    if (!opts.type) {
      console.error(c.red("Error: --type is required"));
      console.error("Run 'node scripts/add-headers.mjs --help' for usage.");
      process.exit(1);
    }

    if (opts.type !== "background-ip" && opts.type !== "work-product") {
      console.error(
        c.red("Error: --type must be 'background-ip' or 'work-product'"),
      );
      process.exit(1);
    }

    if (!opts.pattern) {
      console.error(c.red("Error: --pattern is required"));
      console.error("Run 'node scripts/add-headers.mjs --help' for usage.");
      process.exit(1);
    }

    if (opts.type === "work-product" && !opts.client) {
      console.error(
        c.red("Error: --client is required for work-product headers"),
      );
      process.exit(1);
    }

    if (!fs.existsSync(TEMPLATES_DIR)) {
      console.error(
        c.red(`Error: Templates directory not found: ${TEMPLATES_DIR}`),
      );
      process.exit(1);
    }

    process.exit(
      await cmdAdd(opts.type, opts.pattern, {
        client: opts.client,
        date: opts.date,
        dryRun: opts.dryRun,
      }),
    );
  }
} catch {
  // Not running as CLI entry point (e.g., imported as module)
}
// @aire-sync-safe:end(cli)
