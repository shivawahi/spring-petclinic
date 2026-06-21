#!/usr/bin/env node
////////////////////////////////////////////////////////////////////////////////
// AIRE Build - Downstream Onboarding Validator
//
// Validates that a downstream repository has completed onboarding:
//   (a) Placeholder completion — no unresolved {{PLACEHOLDER}} patterns
//   (b) Repo identity scope — critical identity fields filled
//   (c) SCM provider config — provider configured or warned
//   (d) Context file availability — expected files exist
//   (e) Principal agent customization — active principals customized (advisory)
//
// Automatically skips in the template repository (detected via sentinel file
// or unfilled repo-identity placeholders).
//
// Usage:
//   node scripts/check-downstream-onboarding.js
//
// Exit codes:
//   0  All checks pass (or template repo — skipped)
//   1  One or more errors found (warnings alone do not cause failure)
////////////////////////////////////////////////////////////////////////////////

import fs from "fs";
import path from "path";

const SENTINEL = "context-project/.is-template";
const REPO_IDENTITY = ".ai/rules/repo-identity.md";

const PLACEHOLDER_PATTERN = /\{\{[A-Z_]+\}\}/g;

const PLACEHOLDER_FILES = [
  "CLAUDE.md",
  "AGENTS.md",
  ".rules",
  ".ai/rules/repo-identity.md",
  "context-project/README.md",
];

// Additional files to check if they exist (downstream renames drop .TEMPLATE suffix)
const OPTIONAL_PLACEHOLDER_FILES = [
  "context-project/roles.md",
  "context-project/agents.md",
  "context-project/scm-provider.md",
  "context-project/ci-provider.md",
];

const IDENTITY_PLACEHOLDERS = [
  "{{REPO_NAME}}",
  "{{CLIENT_NAME}}",
  "{{PROJECT_DESCRIPTION}}",
];

const IDENTITY_FILES = [".ai/rules/repo-identity.md", "CLAUDE.md"];

const REQUIRED_FILES = [
  "CLAUDE.md",
  "AGENTS.md",
  ".rules",
  ".ai/rules/repo-identity.md",
  "context-house/README.md",
  "context-project/README.md",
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
  const identityPath = path.join(rootDir, REPO_IDENTITY);
  if (fs.existsSync(identityPath)) {
    const content = fs.readFileSync(identityPath, "utf8");
    if (content.includes("{{REPO_NAME}}")) {
      return true;
    }
  }
  return false;
}

/**
 * Run all onboarding checks.
 * @param {string} rootDir - repository root
 * @returns {{ errors: string[], warnings: string[], skipped: boolean }}
 */
export function checkDownstreamOnboarding(rootDir) {
  if (isTemplateRepo(rootDir)) {
    return { errors: [], warnings: [], skipped: true };
  }

  const errors = [];
  const warnings = [];

  // (a) Placeholder completion
  const filesToScan = [...PLACEHOLDER_FILES];
  for (const f of OPTIONAL_PLACEHOLDER_FILES) {
    if (fs.existsSync(path.join(rootDir, f))) {
      filesToScan.push(f);
    }
  }

  for (const file of filesToScan) {
    const absPath = path.join(rootDir, file);
    if (!fs.existsSync(absPath)) continue;

    const lines = fs.readFileSync(absPath, "utf8").split("\n");
    for (let i = 0; i < lines.length; i++) {
      const matches = lines[i].match(PLACEHOLDER_PATTERN);
      if (matches) {
        for (const m of matches) {
          errors.push(`${file}:${i + 1} — ${m}`);
        }
      }
    }
  }

  // (b) Repo identity scope (subset of (a) but called out as critical)
  for (const file of IDENTITY_FILES) {
    const absPath = path.join(rootDir, file);
    if (!fs.existsSync(absPath)) continue;
    const content = fs.readFileSync(absPath, "utf8");
    for (const placeholder of IDENTITY_PLACEHOLDERS) {
      if (content.includes(placeholder)) {
        errors.push(`${file} — ${placeholder} not filled`);
      }
    }
  }

  // (c) SCM provider config
  const scmPath = path.join(rootDir, "context-project/scm-provider.md");
  if (fs.existsSync(scmPath)) {
    const content = fs.readFileSync(scmPath, "utf8");
    const providerMatch = content.match(/[Pp]rovider\**:\**\s*(.+)/);
    if (providerMatch) {
      const provider = providerMatch[1]
        .replace(/\*+/g, "")
        .trim()
        .toLowerCase();
      if (provider && provider !== "github" && provider !== "bitbucket") {
        errors.push(
          `context-project/scm-provider.md — unsupported provider: ${provider} (expected github or bitbucket)`,
        );
      }
    }
  } else {
    warnings.push(
      "SCM provider not configured — defaulting to github. Create context-project/scm-provider.md if using a different provider.",
    );
  }

  // (d) Context file availability
  for (const file of REQUIRED_FILES) {
    if (!fs.existsSync(path.join(rootDir, file))) {
      errors.push(`Missing required file: ${file}`);
    }
  }

  // (e) Principal agent customization (advisory)
  const registryPath = path.join(rootDir, "context-project/agents.md");
  if (fs.existsSync(registryPath)) {
    const content = fs.readFileSync(registryPath, "utf8");
    for (const line of content.split("\n")) {
      const agentMatch = line.match(/^\|\s*([a-z-]+-principal)\s*\|/);
      if (!agentMatch) continue;
      if (line.includes("`active`") && /\|\s*`no`\s*\|?\s*$/.test(line)) {
        warnings.push(
          `Principal agent not customized: .ai/agents/${agentMatch[1]}.md (Customized = no)`,
        );
      }
    }
  }

  return { errors, warnings, skipped: false };
}

/**
 * CLI entry point.
 * @param {string} rootDir - repository root
 * @returns {number} exit code
 */
export function run(rootDir) {
  const { errors, warnings, skipped } = checkDownstreamOnboarding(rootDir);

  if (skipped) {
    console.log(
      "Template repository detected — skipping downstream onboarding checks.",
    );
    return 0;
  }

  if (errors.length > 0 || warnings.length > 0) {
    console.log("");
    console.log("DOWNSTREAM ONBOARDING ISSUES:");
    console.log("");

    if (errors.length > 0) {
      console.log("  [ERROR] Issues requiring resolution:");
      for (const line of errors) {
        console.log(`    ${line}`);
      }
      console.log("");
    }

    if (warnings.length > 0) {
      console.log("  [WARN] Advisory items:");
      for (const line of warnings) {
        console.log(`    ${line}`);
      }
      console.log("");
    }

    console.log(
      "  Fix: Complete the onboarding checklist in context-project/PROJECT-KICKOFF-CHECKLIST.md",
    );
    console.log("");
  }

  return errors.length > 0 ? 1 : 0;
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
