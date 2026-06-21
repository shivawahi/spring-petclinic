---
name: aire-start
description: >
  Onboarding "proof of life" — validates repo setup, confirms discoverable
  agents and skills, surfaces any gaps, and points new teams to next steps.
license: "Proprietary - 3Pillar Background IP"
metadata:
  copyright: "Copyright © 2026 3Pillar Global, Inc."
  date: "2026-04-05"
  component: "3Pillar AIRE Build Methodology"
  legal: "PROPERTY OF 3PILLAR GLOBAL, INC. — CONFIDENTIAL & PROPRIETARY. Unauthorized use, reproduction, or distribution is strictly prohibited."
---

Welcome to AIRE Build! Let's make sure everything is set up correctly.

Run through each section below and present the results as a single, friendly report.

## 1. Repository Setup

Check that these key files exist and report ✓ found or ✗ missing for each:

- `CLAUDE.md` — Claude Code project instructions
- `AGENTS.md` — AI assistant guidelines
- `.ai/rules/repo-identity.md` — repository identity and scope enforcement
- Agent registry — `context-project/agents.md` (downstream project) or `context-project/agents.TEMPLATE.md` (template repo)

Then check for **template placeholders**. Read `CLAUDE.md` and `.ai/rules/repo-identity.md` and look for `{{REPO_NAME}}`, `{{CLIENT_NAME}}`, or `{{PROJECT_DESCRIPTION}}`. If any are still present, note that onboarding customization hasn't been completed yet.

Also check for `context-project/.is-template` — if this file exists, the repo is still in its template state.

## 2. Discoverable Agents

List every `.md` file in `.claude/agents/`. For each file, read the first 20 lines to extract YAML frontmatter and report:

| Agent | `name` | `description` | Status |
| ----- | ------ | ------------- | ------ |

- **Ready** — both `name` and `description` are present in frontmatter
- **Needs fix** — one or both are missing

If `.claude/agents/` does not exist or is empty, report that and suggest running `aire agents sync`.

## 3. Discoverable Skills (/slash-commands)

List every `SKILL.md` file found under `.claude/skills/*/`. For each file, read the first 20 lines to extract YAML frontmatter and report:

| Skill | `name` | `description` | Status |
| ----- | ------ | ------------- | ------ |

Same status rules as agents. If `.claude/skills/` does not exist or is empty, report that no slash-commands are discoverable.

## 4. Sync Gaps

Compare the agent registry against what is actually on disk:

1. Read the agent registry (`context-project/agents.md` or `context-project/agents.TEMPLATE.md`).
2. For each agent row with status `active` or `always-on` whose IDE Targets include `claude`:
   - Check whether a corresponding file exists in `.claude/agents/`.
   - Report any that are **in the registry but missing from disk**.
3. Report any files **on disk but not in the registry**.

If no gaps are found, say "No sync gaps — registry and disk match."

## 5. Next Steps

Based on the findings above, suggest the most relevant next steps. Include only the items that apply:

- **Template placeholders still present** — "Fill in your project details: see `GETTING-STARTED.md` Step 5 (Configure AI Agents)"
- **Agents missing from `.claude/agents/`** — "Run `aire agents sync` (or `/aire-agents sync`) to populate IDE folders"
- **Principal agents are uncustomized** — "Look for the `## Customize This` section in each Principal agent and fill it in for your engagement"
- **AI-Native SDLC directory exists** (`AI-Native-SDLC/`) — "Try a workflow: type `aire-brownfield-inspect` (existing codebase) or `aire-project-kickoff` (new project) to get started"

Always include:

- "See `GETTING-STARTED.md` for the full setup guide"
- "Type `/propose-changes` when you're ready to open your first PR"
