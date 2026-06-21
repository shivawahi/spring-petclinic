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
// sync-downstream.mjs - Sync upstream template updates into downstream repos
//
// This script reads TEMPLATE-MANIFEST.md to determine which files should be
// synced from the aire-build template and provides three commands:
//
// USAGE:
//   node scripts/sync-downstream.mjs sync     # Checkout must-sync files from template
//   node scripts/sync-downstream.mjs diff     # Show diffs for customize files
//   node scripts/sync-downstream.mjs status   # Compare local vs template
//   node scripts/sync-downstream.mjs --help   # Show usage information
//

import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { createInterface } from "readline/promises";
import { fileURLToPath } from "url";
import {
  parseSentinelHash,
  compareSections,
  validateFile,
  parseProjectIdentity,
} from "../lib/aire-validate.js";
import {
  parseManifest,
  isExcluded,
  matchesGlob,
  getTrackedFiles,
} from "./check-manifest-completeness.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const MANIFEST = path.join(ROOT, "TEMPLATE-MANIFEST.md");
const TEMPLATE_REMOTE = "template";
const TEMPLATE_BRANCH = "main";

// ── Colour helpers (respects NO_COLOR) ──────────────────────────────────────

const useColor = !process.env.NO_COLOR && process.stdout.isTTY;
const c = {
  red: (s) => (useColor ? `\x1b[0;31m${s}\x1b[0m` : s),
  green: (s) => (useColor ? `\x1b[0;32m${s}\x1b[0m` : s),
  yellow: (s) => (useColor ? `\x1b[1;33m${s}\x1b[0m` : s),
  cyan: (s) => (useColor ? `\x1b[0;36m${s}\x1b[0m` : s),
};

// ── Git helpers ─────────────────────────────────────────────────────────────

function git(args, { allowFailure = false } = {}) {
  const argv = typeof args === "string" ? args.split(/\s+/) : args;
  try {
    return execFileSync("git", argv, {
      cwd: ROOT,
      encoding: "utf8",
    }).trimEnd();
  } catch (err) {
    if (allowFailure) return null;
    throw err;
  }
}

function fileExistsInRemote(filepath) {
  return (
    git(
      ["cat-file", "-e", `${TEMPLATE_REMOTE}/${TEMPLATE_BRANCH}:${filepath}`],
      { allowFailure: true },
    ) !== null
  );
}

function diffAgainstRemote(filepath) {
  return (
    git(["diff", `${TEMPLATE_REMOTE}/${TEMPLATE_BRANCH}`, "--", filepath], {
      allowFailure: true,
    }) || ""
  );
}

function diffShortStatAgainstRemote(filepath) {
  return (
    git(
      [
        "diff",
        "--shortstat",
        `${TEMPLATE_REMOTE}/${TEMPLATE_BRANCH}`,
        "--",
        filepath,
      ],
      { allowFailure: true },
    ) || ""
  );
}

// ── Project identity (for client name detection) ───────────────────────────

/**
 * Read client/project names from .ai/rules/repo-identity.md.
 * Returns an array of non-placeholder names, or null if none found.
 */
function readProjectIdentity() {
  const identityPath = path.join(ROOT, ".ai/rules/repo-identity.md");
  if (!fs.existsSync(identityPath)) return null;
  const content = fs.readFileSync(identityPath, "utf8");
  return parseProjectIdentity(content);
}

// ── Interactive prompt ──────────────────────────────────────────────────────

/**
 * Prompt the user for y/n/a (yes, no, yes-to-all).
 * Returns the normalised single-char answer; defaults to "n".
 */
async function promptYNA(rl, question) {
  const answer = await rl.question(question);
  return answer.trim().toLowerCase() || "n";
}

// ── Manifest parser ─────────────────────────────────────────────────────────

/**
 * Parse file paths from a category section in TEMPLATE-MANIFEST.md.
 * Reads the markdown table rows under the given ## heading.
 * @param {string} category - "must-sync" | "customize" | "scaffold-only"
 * @returns {string[]} file paths
 */
let _manifestCache = null;
function readManifest() {
  if (!_manifestCache) _manifestCache = fs.readFileSync(MANIFEST, "utf8");
  return _manifestCache;
}

function parseCategory(category) {
  const content = readManifest();
  const lines = content.split("\n");
  const paths = [];

  let inSection = false;
  let foundTable = false;

  for (const line of lines) {
    // Match the category heading (## must-sync, ## customize, ## scaffold-only)
    if (/^##\s+/.test(line) && line.toLowerCase().includes(category)) {
      inSection = true;
      continue;
    }

    // Exit when hitting the next heading
    if (inSection && /^##/.test(line)) break;

    if (!inSection) continue;

    // Skip the table header row
    if (/^\|\s*Path/.test(line)) {
      foundTable = true;
      continue;
    }
    // Skip separator row
    if (/^\|\s*---/.test(line)) continue;

    // Parse table data rows: | `path` | notes |
    if (foundTable && /^\|/.test(line)) {
      const cellContent = line
        .replace(/^\|\s*/, "")
        .replace(/\s*\|.*/, "")
        .replace(/`/g, "")
        .trim();
      if (cellContent) paths.push(cellContent);
    }
  }

  return paths;
}

// ── Verify prerequisites ────────────────────────────────────────────────────

function verifyRemote() {
  const url = git(`remote get-url ${TEMPLATE_REMOTE}`, { allowFailure: true });
  if (url === null) {
    console.error(c.red(`Error: Git remote '${TEMPLATE_REMOTE}' not found.`));
    console.error("");
    console.error("Add it with:");
    console.error(
      `  git remote add ${TEMPLATE_REMOTE} https://github.com/3PillarGlobal/aire-build.git`,
    );
    console.error(`  git fetch ${TEMPLATE_REMOTE}`);
    process.exit(1);
  }

  const ref = git(`rev-parse ${TEMPLATE_REMOTE}/${TEMPLATE_BRANCH}`, {
    allowFailure: true,
  });
  if (ref === null) {
    console.log(c.yellow(`Fetching ${TEMPLATE_REMOTE}...`));
    git(`fetch ${TEMPLATE_REMOTE}`);
  }
}

function verifyManifest() {
  if (!fs.existsSync(MANIFEST)) {
    console.error(
      c.red(`Error: TEMPLATE-MANIFEST.md not found at ${MANIFEST}`),
    );
    console.error(
      "Ensure you are running this script from the repository root.",
    );
    process.exit(1);
  }
}

// ── Commands ────────────────────────────────────────────────────────────────

async function cmdSync({ interactive = false } = {}) {
  const bar = c.cyan(
    "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
  );
  console.log(bar);
  console.log(c.cyan("  AIRE Build - Sync Must-Sync Files"));
  if (interactive) {
    console.log(
      c.cyan(
        "  (interactive mode — will prompt before overwriting diverged files)",
      ),
    );
  }
  console.log(bar);
  console.log("");

  const projectNames = readProjectIdentity();
  const rl = interactive
    ? createInterface({ input: process.stdin, output: process.stdout })
    : null;
  let synced = 0;
  let skipped = 0;
  let divergedCount = 0;
  let kept = 0;
  let autoApprove = false;

  for (const filepath of parseCategory("must-sync")) {
    if (fileExistsInRemote(filepath)) {
      // Check for local divergence before overwriting
      const diff = diffAgainstRemote(filepath);
      const wasDiverged = !!diff;
      let containsProjectName = false;

      if (wasDiverged) {
        divergedCount++;
        const shortStat = diffShortStatAgainstRemote(filepath);

        // Read local content BEFORE checkout overwrites it
        if (projectNames) {
          const localPath = path.join(ROOT, filepath);
          if (fs.existsSync(localPath)) {
            const localContent = fs.readFileSync(localPath, "utf8");
            containsProjectName = projectNames.some((name) =>
              localContent.toLowerCase().includes(name.toLowerCase()),
            );
          }
        }

        console.log(`  ${c.yellow("diverged")}  ${filepath}`);
        if (shortStat.trim()) {
          console.log(`              ${shortStat.trim()}`);
        }
        if (containsProjectName) {
          console.log(
            `              ${c.yellow("warning:")} This file contains your project name — it may have been customized during onboarding.`,
          );
        }
        console.log(
          `              ${c.cyan("hint:")} If intentionally customized, consider reclassifying in TEMPLATE-MANIFEST.md.`,
        );
        console.log(`              See: docs/downstream-sync.md`);

        // Interactive prompt for diverged files
        if (interactive && !autoApprove) {
          const answer = await promptYNA(
            rl,
            `              Overwrite with template version? [y/N/a] (default: keep local) `,
          );
          if (answer === "a") {
            autoApprove = true;
          } else if (answer !== "y") {
            console.log(`  ${c.yellow("kept")}      ${filepath}`);
            kept++;
            continue;
          }
        }
      }

      git([
        "checkout",
        `${TEMPLATE_REMOTE}/${TEMPLATE_BRANCH}`,
        "--",
        filepath,
      ]);

      console.log(`  ${c.green("synced")}    ${filepath}`);
      synced++;
    } else {
      console.log(`  ${c.yellow("skip")}      ${filepath}  (not in template)`);
      skipped++;
    }
  }

  if (rl) rl.close();

  console.log("");
  const parts = [c.green(`Synced: ${synced}`), c.yellow(`Skipped: ${skipped}`)];
  if (divergedCount > 0) {
    parts.push(c.yellow(`Diverged: ${divergedCount}`));
  }
  if (kept > 0) {
    parts.push(c.yellow(`Kept: ${kept}`));
  }
  console.log(parts.join("  "));
  console.log("");

  if (synced > 0) {
    console.log("Files have been staged. Review with:");
    console.log("  git diff --cached");
    console.log("");
    console.log("Commit with:");
    console.log(
      '  git commit -m "chore: sync must-sync files from aire-build template"',
    );
    console.log(
      "  Note: Run 'aire agents sync' to regenerate IDE config files.",
    );
  }

  console.log("");
  console.log(bar);
  console.log(c.cyan("  Next: Regenerate IDE config files and sync agents"));
  console.log("");
  console.log("  If you have the AIRE CLI installed:");
  console.log(`    ${c.green("aire agents sync")}`);
  console.log("");
  console.log(
    "  This updates IDE-specific config files (copilot-instructions,",
  );
  console.log("  cursor rules, etc.) from the synced source content.");
  console.log(bar);
}

function cmdDiff() {
  const bar = c.cyan(
    "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
  );
  console.log(bar);
  console.log(c.cyan("  AIRE Build - Customize File Diffs"));
  console.log(bar);
  console.log("");

  let hasDiffs = false;

  for (const filepath of parseCategory("customize")) {
    if (!fileExistsInRemote(filepath)) continue;
    const diff = diffAgainstRemote(filepath);
    if (diff) {
      console.log(c.yellow(`--- ${filepath} ---`));
      console.log(diff);
      console.log("");
      hasDiffs = true;
    }
  }

  if (!hasDiffs) {
    console.log(c.green("All customize files match the template."));
  }
}

function cmdStatus() {
  const bar = c.cyan(
    "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
  );
  console.log(bar);
  console.log(c.cyan("  AIRE Build - Template Sync Status"));
  console.log(bar);
  console.log("");

  const templateRef = `${TEMPLATE_REMOTE}/${TEMPLATE_BRANCH}`;

  for (const category of ["must-sync", "customize", "scaffold-only"]) {
    let matched = 0;
    let diverged = 0;
    let missingLocal = 0;
    let missingTemplate = 0;
    const divergedFiles = [];

    for (const filepath of parseCategory(category)) {
      const inTemplate = fileExistsInRemote(filepath);
      const inLocal = fs.existsSync(path.join(ROOT, filepath));

      if (inTemplate && inLocal) {
        const diff = diffAgainstRemote(filepath);
        if (diff) {
          diverged++;
          divergedFiles.push(filepath);
        } else {
          matched++;
        }
      } else if (!inTemplate && inLocal) {
        missingTemplate++;
      } else if (inTemplate && !inLocal) {
        missingLocal++;
        divergedFiles.push(`${filepath} (missing locally)`);
      }
    }

    const total = matched + diverged + missingLocal + missingTemplate;
    console.log(`${c.yellow(category)} (${total} files)`);
    console.log(
      `  ${c.green(`matched: ${matched}`)}  ${c.red(`diverged: ${diverged}`)}  missing locally: ${missingLocal}  local only: ${missingTemplate}`,
    );

    for (const f of divergedFiles) {
      console.log(`    ${c.red("-")} ${f}`);
    }
    console.log("");
  }
}

// ── Validate command ────────────────────────────────────────────────────────

function cmdValidate() {
  const bar = c.cyan(
    "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
  );
  console.log(bar);
  console.log(c.cyan("  AIRE Build - Validate Customize Files"));
  console.log(bar);
  console.log("");

  const templateRef = `${TEMPLATE_REMOTE}/${TEMPLATE_BRANCH}`;
  const customizeFiles = parseCategory("customize");
  let filesChecked = 0;
  let filesWithChanges = 0;
  let totalDiverged = 0;

  for (const filepath of customizeFiles) {
    // Read local file
    const localPath = path.join(ROOT, filepath);
    if (!fs.existsSync(localPath)) continue;
    const localContent = fs.readFileSync(localPath, "utf8");

    // Read upstream file
    const upstreamContent = git(
      ["cat-file", "-p", `${templateRef}:${filepath}`],
      { allowFailure: true },
    );
    if (upstreamContent === null) continue;

    filesChecked++;
    const result = validateFile(upstreamContent, localContent, filepath);

    // Get upstream commits since sentinel (once, reused for info + display)
    let commits = [];
    if (result.sentinelHash) {
      const commitLog = git(
        [
          "log",
          "--oneline",
          `${result.sentinelHash}..${templateRef}`,
          "--",
          filepath,
        ],
        { allowFailure: true },
      );
      commits = commitLog ? commitLog.split("\n").filter(Boolean) : [];
    }

    // Build sentinel info
    let sentinelInfo;
    if (result.sentinelHash) {
      if (commits.length > 0) {
        filesWithChanges++;
        sentinelInfo = `${result.sentinelHash.slice(0, 7)} (${c.yellow(`${commits.length} upstream commit${commits.length === 1 ? "" : "s"} since`)})`;
      } else {
        sentinelInfo = `${result.sentinelHash.slice(0, 7)} (${c.green("up to date")})`;
      }
    } else {
      sentinelInfo = c.yellow(
        "no sentinel — add @aire-upstream-base marker to track alignment",
      );
    }

    // Build section info
    const { matched, diverged, upstreamOnly } = result.sections;
    const hasSectionIssues = diverged.length > 0 || upstreamOnly.length > 0;
    if (hasSectionIssues) totalDiverged += diverged.length;

    // Skip files with no sentinel, no sections, and no issues
    if (!result.sentinelHash && !result.hasSections && !hasSectionIssues) {
      continue;
    }

    // Print file report
    console.log(c.cyan(filepath));
    console.log(`  sentinel:  ${sentinelInfo}`);

    // Print upstream commits if any
    for (const commit of commits.slice(0, 5)) {
      console.log(`    ${c.yellow("-")} ${commit}`);
    }
    if (commits.length > 5) {
      console.log(`    ${c.yellow("...")} and ${commits.length - 5} more`);
    }

    if (result.hasSections) {
      const syncSafeTotal = matched.length + diverged.length;
      const sectionSummary = [];
      if (syncSafeTotal > 0) {
        sectionSummary.push(
          `${syncSafeTotal} sync-safe (${diverged.length > 0 ? c.red(`${diverged.length} diverged`) : c.green("0 diverged")})`,
        );
      }

      console.log(`  sections:  ${sectionSummary.join(", ") || "none"}`);

      for (const id of diverged) {
        console.log(`    ${c.red("diverged")}: ${id}`);
      }
      for (const id of upstreamOnly) {
        console.log(
          `    ${c.yellow("new upstream")}: ${id} — not present locally`,
        );
      }
    } else if (result.sentinelHash) {
      console.log("  sections:  no section markers found");
    }

    console.log("");
  }

  // Summary
  console.log(
    `Summary: ${filesChecked} files checked, ${filesWithChanges} with upstream changes, ${totalDiverged} diverged section${totalDiverged === 1 ? "" : "s"}`,
  );
}

// ── Gap report command ─────────────────────────────────────────────────────

function cmdGaps() {
  const bar = c.cyan(
    "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
  );
  console.log(bar);
  console.log(c.cyan("  AIRE Build - Gap Report"));
  console.log(bar);
  console.log("");

  // 1. Unmanifested files — tracked locally but not in any manifest category
  const manifestContent = readManifest();
  const { concrete, globs } = parseManifest(manifestContent);
  const tracked = getTrackedFiles(ROOT);
  const unmanifested = tracked.filter(
    (f) => !isExcluded(f) && !concrete.has(f) && !matchesGlob(f, globs),
  );

  // 2. Must-sync with local modifications (concrete paths only)
  const divergedMustSync = [];
  for (const filepath of parseCategory("must-sync")) {
    if (filepath.includes("*")) continue;
    if (!fileExistsInRemote(filepath)) continue;
    if (!fs.existsSync(path.join(ROOT, filepath))) continue;
    const diff = diffAgainstRemote(filepath);
    if (diff) divergedMustSync.push(filepath);
  }

  // 3. Manifest entries missing from local repo (concrete paths only)
  const missingLocally = [];
  for (const cat of ["must-sync", "customize", "scaffold-only"]) {
    for (const filepath of parseCategory(cat)) {
      if (filepath.includes("*")) continue;
      if (!fs.existsSync(path.join(ROOT, filepath))) {
        missingLocally.push({ filepath, category: cat });
      }
    }
  }

  // ── Report ──

  let hasGaps = false;

  if (unmanifested.length > 0) {
    hasGaps = true;
    console.log(c.yellow(`Unmanifested files (${unmanifested.length}):`));
    console.log("  Tracked files not classified in TEMPLATE-MANIFEST.md.");
    console.log(
      "  Add to must-sync, customize, or scaffold-only — or add an exclusion",
    );
    console.log("  pattern in scripts/check-manifest-completeness.js.");
    console.log("");
    for (const f of unmanifested) {
      console.log(`    ${f}`);
    }
    console.log("");
  }

  if (divergedMustSync.length > 0) {
    hasGaps = true;
    console.log(
      c.yellow(
        `Must-sync files with local modifications (${divergedMustSync.length}):`,
      ),
    );
    console.log(
      "  These files should match the template but have local changes.",
    );
    console.log(
      "  Run 'sync' to restore them, or reclassify in TEMPLATE-MANIFEST.md",
    );
    console.log("  if the changes are intentional.");
    console.log("");
    for (const f of divergedMustSync) {
      console.log(`    ${f}`);
    }
    console.log("");
  }

  if (missingLocally.length > 0) {
    hasGaps = true;
    console.log(
      c.yellow(`Manifest entries missing locally (${missingLocally.length}):`),
    );
    console.log(
      "  Files listed in TEMPLATE-MANIFEST.md that don't exist in this repo.",
    );
    console.log(
      "  May indicate incomplete onboarding or files that were deleted.",
    );
    console.log("");
    for (const { filepath, category } of missingLocally) {
      console.log(`    ${filepath}  (${category})`);
    }
    console.log("");
  }

  if (!hasGaps) {
    console.log(
      c.green("No gaps found. Manifest is consistent with local repo."),
    );
    console.log("");
  }

  // Summary
  console.log(
    `Unmanifested: ${unmanifested.length}  Diverged must-sync: ${divergedMustSync.length}  Missing locally: ${missingLocally.length}`,
  );

  if (hasGaps) process.exitCode = 1;
}

// ── Usage / help ────────────────────────────────────────────────────────────

function usage() {
  console.log(`Usage: node scripts/sync-downstream.mjs <command>

Sync upstream AIRE Build template updates into a downstream repository.
Reads file classifications from TEMPLATE-MANIFEST.md.

COMMANDS:
    sync      Checkout must-sync files from the template remote and stage them.
              These files should always match the upstream template.

    diff      Show diffs for customize files between your repo and the template.
              Review these diffs and merge changes selectively.

    status    Compare local files vs the template remote and show a summary
              of which files have diverged, grouped by sync category.

    validate  Check customize files for upstream changes since last alignment.
              Reports sentinel age, upstream commits, and sync-safe section diffs.

    gaps      Report manifest gaps: unmanifested files, diverged must-sync files,
              and manifest entries missing from the local repo.

OPTIONS:
    --interactive  Prompt before overwriting diverged must-sync files (y/N/a)
    --help         Show this help message

PREREQUISITES:
    A git remote named '${TEMPLATE_REMOTE}' pointing to the aire-build template:
      git remote add ${TEMPLATE_REMOTE} https://github.com/3PillarGlobal/aire-build.git
      git fetch ${TEMPLATE_REMOTE}

EXAMPLES:
    # Check what has changed since your last sync
    node scripts/sync-downstream.mjs status

    # Review customize file diffs before merging
    node scripts/sync-downstream.mjs diff

    # Pull all must-sync files from the template
    node scripts/sync-downstream.mjs sync

    # Sync interactively — prompt before overwriting diverged files
    node scripts/sync-downstream.mjs sync --interactive

    # Audit manifest consistency
    node scripts/sync-downstream.mjs gaps
`);
}

// ── Main ────────────────────────────────────────────────────────────────────

const args = process.argv.slice(2);
const command = args.find((a) => !a.startsWith("-"));
const flags = new Set(args.filter((a) => a.startsWith("-")));

if (!command || flags.has("--help") || flags.has("-h") || command === "help") {
  usage();
  process.exit(0);
}

verifyRemote();
verifyManifest();

const interactive = flags.has("--interactive") && process.stdin.isTTY === true;
if (flags.has("--interactive") && !process.stdin.isTTY) {
  console.error(
    c.yellow("warning: --interactive ignored (stdin is not a TTY)"),
  );
}

switch (command) {
  case "sync":
    await cmdSync({ interactive });
    break;
  case "diff":
    cmdDiff();
    break;
  case "status":
    cmdStatus();
    break;
  case "validate":
    cmdValidate();
    break;
  case "gaps":
    cmdGaps();
    break;
  default:
    console.error(c.red(`Error: Unknown command: ${command}`));
    console.error("Run 'node scripts/sync-downstream.mjs --help' for usage.");
    process.exit(1);
}
