---
copyright: "Copyright © 2026 3Pillar Global, Inc."
license: "Proprietary - 3Pillar Background IP"
date: "2026-02-20"
component: "3Pillar AIRE Build Methodology"
legal_notice: |
  PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY

  Component: 3Pillar AIRE Build Methodology
  Copyright © 2026 3Pillar Global, Inc. All Rights Reserved.

  This file contains 3Pillar Pre-Existing Materials. When used in client deliveries, this component is licensed pursuant to the Master Services Agreement between 3Pillar Global and the client.

  USE RESTRICTIONS:
  Unauthorized use, reproduction, or distribution is strictly prohibited.
---

# Downstream Sync Guide

![Downstream Sync Governance Model: must-sync propagates methodology standards to all client repos](../methodology/assets/svg/downstream-sync-model.svg)

This guide explains how to pull updates from the AIRE Build template into a downstream project repository.

## Overview

The AIRE Build template evolves over time with improved methodology docs, security rules, AI configurations, and tooling. Downstream repos created from the template can pull these updates selectively using the categories defined in `TEMPLATE-MANIFEST.md`:

- **must-sync** — Always take upstream updates (methodology, security, tooling)
- **customize** — Review diffs and merge selectively (README, AGENTS.md, configs)
- **scaffold-only** — Never sync (build-cycles, discovery, solution)

## Prerequisites

- Git 2.30 or later
- Bash 4.0 or later (macOS users: install via Homebrew, the built-in `/bin/bash` is 3.x)
- The downstream repo was created from the AIRE Build template

## Initial Setup

### Add the Template Remote

Add the AIRE Build template as a remote named `template`:

```bash
git remote add template https://github.com/3PillarGlobal/aire-build.git
git fetch template
```

### Create a Tracking Branch

Create a local branch that tracks the template's `main` branch. This gives you a clean reference point for diffs:

```bash
git branch template-main template/main --no-track
```

Update this branch whenever you fetch:

```bash
git fetch template
git update-ref refs/heads/template-main template/main
```

## Syncing Updates

There are three approaches, from most automated to most manual.

### 1. Script-Driven Sync (Recommended)

The `sync-downstream.mjs` script reads `TEMPLATE-MANIFEST.md` and handles must-sync files automatically:

```bash
# See what has changed in the template
./scripts/sync-downstream.mjs status

# Show diffs for customize files (review before merging)
./scripts/sync-downstream.mjs diff

# Sync all must-sync files from the template
./scripts/sync-downstream.mjs sync
```

After running `sync`, review the staged changes and commit:

```bash
git diff --cached
git commit -m "chore: sync must-sync files from aire-build template v0.1.0"
```

#### Divergence Detection

When running `sync`, the script checks each must-sync file for local modifications before overwriting. For files that have diverged, the output includes:

- A `diverged` label with a short diff summary (insertions/deletions)
- A **client name warning** if the file contains your project name (read from `.ai/rules/repo-identity.md`) — this usually means the file was customized during onboarding and may need to be reclassified as `customize` in `TEMPLATE-MANIFEST.md`
- Actionable guidance pointing back to this document

#### Interactive Mode

Pass `--interactive` to review each diverged file before it is overwritten:

```bash
./scripts/sync-downstream.mjs sync --interactive
```

For each diverged must-sync file, the script will show the diff summary and prompt:

```
Overwrite with template version? [y/N/a]
```

- **y** — overwrite this file
- **N** — keep the local version (default)
- **a** — overwrite this and all remaining diverged files

This is useful after onboarding when you want to sync selectively while protecting files that were intentionally customized.

#### Gap Reporting

The `gaps` command audits manifest consistency without modifying any files:

```bash
./scripts/sync-downstream.mjs gaps
```

It reports three categories:

1. **Unmanifested files** — tracked by git but not listed in any manifest category. These may need to be classified.
2. **Must-sync with local modifications** — must-sync files that differ from the template. These may have been customized and need reclassification.
3. **Missing locally** — manifest entries with no corresponding local file. May indicate incomplete onboarding or files that were deleted.

Run `gaps` periodically (or as part of CI) to catch misclassifications early.

### 2. Manual Cherry-Pick

If you prefer to pick individual commits from the template:

```bash
git fetch template
git log template/main --oneline

# Cherry-pick a specific commit
git cherry-pick <commit-hash>
```

This works well for isolated changes but can be tedious for large updates.

### 3. Full Merge

Merge the entire template branch into your project. This brings in all changes and lets you resolve conflicts:

```bash
git fetch template
git merge template/main --allow-unrelated-histories
```

This approach is comprehensive but may produce many conflicts in scaffold-only and customize files. Use `TEMPLATE-MANIFEST.md` to decide which conflicts to resolve in favor of the template vs. your project.

## File Categories Explained

### must-sync

These files contain the AIRE Build methodology, security rules, AI configurations, and shared tooling. Downstream repos should always accept updates to these files because they represent the latest standards and best practices.

Examples: `methodology/**`, `security/**`, `.ai/rules/**`, `.github/workflows/**`, `.claude/skills/**`

### customize

These files are starting points that downstream teams adapt for their specific project. When the template updates a customize file, review the diff carefully — the template may have added useful content, but your project-specific changes take priority.

Examples: `README.md`, `AGENTS.md`, `package.json`, `context-house/**`

### scaffold-only

These files create the initial directory structure and seed content. After a downstream repo is created, these files are fully owned by the project team. The template will never push meaningful updates to scaffold-only files.

Examples: `build-cycles/**`, `discovery/**`, `solution/**`

## Conflict Resolution

When syncing produces conflicts:

1. Check `TEMPLATE-MANIFEST.md` for the file's category
2. For **must-sync** files: accept the template version (`git checkout --theirs <file>`)
3. For **customize** files: review both versions and merge manually
4. For **scaffold-only** files: keep your version (`git checkout --ours <file>`)

## Checking What Changed

Compare your repo against the template to see what has diverged:

```bash
# List files that differ from the template
git diff --name-only template-main

# Show diff for a specific file
git diff template-main -- methodology/AIRE-Build.md

# Show diff for all must-sync files
./scripts/sync-downstream.mjs status
```

## Troubleshooting

### "fatal: refusing to merge unrelated histories"

This happens when your repo was created via GitHub's "Use this template" button, which does not preserve Git history. Add `--allow-unrelated-histories` to the merge command, or use the script-driven sync approach instead.

### "template" remote not found

Run the initial setup to add the remote:

```bash
git remote add template https://github.com/3PillarGlobal/aire-build.git
git fetch template
```

### Script reports "TEMPLATE-MANIFEST.md not found"

The sync script must be run from the repository root. Ensure you are in the correct directory:

```bash
cd /path/to/your-project
./scripts/sync-downstream.mjs status
```

### Conflicts in package-lock.json

Delete the conflicted file and regenerate it:

```bash
git checkout --theirs package.json
rm package-lock.json
npm install
git add package.json package-lock.json
```
