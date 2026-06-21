---
name: weekly-status
description: >
  Generate the weekly project status report. Analyzes recent git activity,
  open/merged PRs, documentation changes, and the previous report to produce
  a comprehensive status update with project area grades, risk tracking, and
  recommendations. Commits the report to a new branch and opens a PR to main.
argument-hint: "(no arguments -- runs with defaults)"
license: "Proprietary - 3Pillar Background IP"
metadata:
  copyright: "Copyright © 2026 3Pillar Global, Inc."
  date: "2026-04-10"
  component: "3Pillar AIRE Build Methodology"
  legal: "PROPERTY OF 3PILLAR GLOBAL, INC. — CONFIDENTIAL & PROPRIETARY. Unauthorized use, reproduction, or distribution is strictly prohibited."
---

Generate the weekly project status report.

## Overview

You are generating a weekly status report for the current project. The report
must follow the established format, include letter grades for each project
area, and be submitted as a pull request.

Before starting, identify the project name from `context-project/` files
(e.g., `overview.md`, `scope.md`, or similar). Use it throughout the report
wherever `{PROJECT_NAME}` appears below.

## Step 1 — Determine Report Parameters

1. Set `REPORT_DATE` to today's date (YYYY-MM-DD format).
2. **Auto-detect the cycle directory pattern.** List `build-cycles/*/` and
   identify the naming convention in use — the methodology default is
   `cycle-{N}`, but teams may use `sprint-{N}`, `iteration-{N}`, or other
   prefixes. Use whichever pattern exists. If multiple patterns coexist
   (e.g., mid-transition), prefer `cycle-` as the canonical form.
   Set `CYCLE_LABEL` to the detected prefix (e.g., "Cycle", "Sprint") for
   use in report headings and prose.
3. The highest-numbered directory with content is the current cycle. If a
   planning doc with date ranges exists inside it, use those to confirm.
4. Set `REPORT_FILE` to:
   `build-cycles/{prefix}-{N}/status-updates/weekly-{REPORT_DATE}.md`
   where `{prefix}` matches the detected directory pattern.
5. Create the `status-updates/` directory if it does not exist.

## Step 2 — Gather Data

Collect the following data points. Use git commands and file reads — do NOT
rely on external APIs unless the user has explicitly provided credentials.

### 2a. Git Activity (since last report)

```bash
# Find the last report date (auto-detect directory pattern)
LAST_REPORT=$(ls -1 build-cycles/*/status-updates/weekly-*.md 2>/dev/null | sort | tail -1)
LAST_REPORT_DATE=$(echo "$LAST_REPORT" | grep -oE '[0-9]{4}-[0-9]{2}-[0-9]{2}')
# Fall back to 7 days ago if no previous report exists
SINCE_DATE="${LAST_REPORT_DATE:-$(date -d '-7 days' +%Y-%m-%d 2>/dev/null || date -v-7d +%Y-%m-%d)}"

# Commits since last report
git log --oneline --since="$SINCE_DATE" --no-merges

# Files changed
git diff --stat HEAD~20..HEAD --name-only 2>/dev/null | head -40

# Authors active
git log --since="$SINCE_DATE" --format="%aN" | sort -u
```

### 2b. Pull Request Activity

```bash
# Recently merged PRs (check via git merge commits)
git log --merges --since="$SINCE_DATE" --oneline

# Current branches (feature work in progress)
git branch -r --sort=-committerdate | head -15
```

### 2c. Previous Report

Read the most recent `weekly-*.md` file to extract:

- Previous grades for each project area
- Open risks and their status
- Previous recommendations
- Key metrics from the previous period

### 2d. Documentation Changes

```bash
# New or modified docs this week
git log --since="$SINCE_DATE" --name-only --pretty=format: -- "*.md" | sort -u | grep -v "^$"
```

### 2e. Repository Health

```bash
# Total markdown files
find . -name "*.md" -not -path "*/node_modules/*" | wc -l

# Recent PR branches
git branch -r | grep -v HEAD | wc -l
```

## Step 3 — Generate the Report

Write the report to `REPORT_FILE` using this exact structure. Every section
is required.

### Required YAML Frontmatter

Use the project's standard frontmatter. If a `context-project/` file defines
a frontmatter template, follow it. Otherwise use:

```yaml
---
date: "{REPORT_DATE}"
type: "weekly-status"
cycle: "{N}"
project: "{PROJECT_NAME}"
---
```

### Required Report Sections (in order)

1. **Title:** `# Weekly Summary {M/D/YYYY}`
2. **Subtitle:** `## {PROJECT_NAME} — Weekly Project Summary`
3. **Header block** (bold key-value pairs):
   - Report Date
   - Current {CYCLE_LABEL}: {CYCLE_LABEL} {N} ({date range})
   - Report Author: `{AUTHOR}` (resolve from `git config user.name`)
4. **Executive Summary** — 2-3 paragraphs summarizing the week's key
   developments, risks, and overall project health. Be specific and cite
   evidence (commit counts, PR numbers, document names).
5. **{CYCLE_LABEL} Progress Overview** — Table with status counts if available,
   otherwise use git activity metrics. Include:
   - Flagged/overdue items
   - Completed items
   - Key in-progress work by category
   - Next {CYCLE_LABEL} preview
6. **Repository Analysis** — Table of repositories with branch counts,
   recent activity, and open PRs. Analyze commit patterns.
7. **Documentation & Requirements Progress** — What was published or updated
   this week. List specific documents.
8. **Risk Tracker** — Carry forward all risks from the previous report with
   updated status (ADDRESSED / PARTIALLY ADDRESSED / NOT ADDRESSED / NEW).
   Add any new risks identified this week.
9. **Project Area Grades** — One subsection per area with:
   - Grade (A+ through F)
   - Previous grade and trend arrow (up / down / unchanged)
   - 1-2 paragraph assessment
   - Bullet list of Strengths
   - Bullet list of Areas for Improvement

   **Required areas:**
   - Requirements Definition
   - Documentation
   - Engineering
   - Architecture
   - Testing

10. **Key Metrics Summary** — Table comparing this week vs. previous week
    with trend column.
11. **Recommendations** — Numbered list of 4-6 specific, actionable
    recommendations for the coming week.
12. **Grade Summary** — Table of all grades with trend.
13. **Closing line:** `_End of Weekly Summary — {CYCLE_LABEL} {N}, Week of {date}_`

### Grading Guidelines

| Grade  | Meaning                                                 |
| ------ | ------------------------------------------------------- |
| A / A+ | Excellent — exceeding expectations, no significant gaps |
| A-     | Strong — minor areas for improvement                    |
| B+     | Good — on track with some gaps                          |
| B      | Satisfactory — meeting basic expectations               |
| B-     | Fair — noticeable gaps requiring attention              |
| C+     | Below expectations — multiple gaps                      |
| C      | Needs attention — significant issues                    |
| D      | Poor — critical gaps, immediate action needed           |
| F      | Failing — area is non-functional or absent              |

When assigning grades:

- Compare against the previous report's grade for the same area
- Use trend indicators: improved, declined, or unchanged
- Be honest and evidence-based — do not inflate grades
- Cite specific commits, PRs, documents, or tickets as evidence

## Step 4 — Lint and Format

Run any linting or formatting tools configured in the project. Common examples:

```bash
npx prettier --write "{REPORT_FILE}"
npx markdownlint-cli2 "{REPORT_FILE}"
```

Fix any errors before proceeding. If these tools are not installed, skip this
step and note it in the PR description.

## Step 5 — Submit via propose-changes

Invoke the `propose-changes` skill to handle branch creation, commit, pre-review,
and PR submission. Pass the following context:

- **Commit message:** `docs: add weekly status report for {REPORT_DATE}`
- **PR title:** `docs: weekly status report {REPORT_DATE}`
- **Reviewer notes:** Summary of key findings and grades from the report.

This delegates the full branch, commit, push, and PR workflow (including pre-review
guardrails) to the centralized `propose-changes` skill rather than reimplementing it.

## Guardrails

- **Do NOT fabricate data.** If you cannot access a project tracker or wiki,
  state what data sources were used (git log, file analysis, PR history) and
  note what was unavailable.
- **Do NOT skip sections.** Every section listed above must appear in the
  report, even if a section notes "No data available for this period."
- **Do NOT inflate grades.** Grades must be justified with evidence. If an
  area has not improved, the grade should not increase.
- **Always carry forward risks.** Never drop a risk from the tracker without
  marking it ADDRESSED with evidence.
- **Always run lint/format** before committing (when tools are available).
