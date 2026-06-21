<!-- TEMPLATE: This file tracks which AI agents are active in this project.
     Upstream agents are synced from the aire-build template repository.
     Local agents are team-owned and scoped to this project. -->

# Agent Registry

This file defines which AI agents are active in the project, where they came from,
and how they are managed. It is the single source of truth for agent availability
in a downstream repository.

## Status values

- **`always-on`** — Always present in `.agents/` regardless of registry settings. Cannot be disabled.
- **`active`** — Copied to `.agents/` and IDE-specific folders by `aire agents sync`.
- **`disabled`** — Skipped during sync. The row is preserved so the next sync does not re-add it.

## Customized values

Principal agent definitions ship with a `## Customize This` section containing placeholder prompts. The AI Principal should fill these in during engagement setup to encode domain vocabulary, technology stack, stakeholder names, and engagement-specific constraints. See [Making These Your Own](../methodology/agents/README.md#making-these-your-own) for guidance.

- **`no`** — Agent is using baseline definitions; `## Customize This` section has not been filled in.
- **`yes`** — AI Principal has customized the agent for this engagement. Record the date in a comment: `yes <!-- 2026-04-04 -->`.
- **`—`** — Not applicable (agent is not a Principal persona or does not have customizable sections).

## Upstream (synced from aire-build template)

Upstream agents originate from the `aire-build` template repository and are
delivered to downstream projects via `aire sync`. **Disable** an agent by
changing its Status to `disabled` — do not delete the row, or the next sync
will re-add it.

### AIRE Build Agents

| Agent                 | Source                                | Status      | IDE Targets      | Customized |
| --------------------- | ------------------------------------- | ----------- | ---------------- | ---------- |
| ai-principal          | `.ai/agents/ai-principal.md`          | `active`    | `claude, cursor` | `no`       |
| aire-build            | `.ai/agents/aire-build.md`            | `always-on` | `claude, cursor` | —          |
| change-reviewer       | `.ai/agents/change-reviewer.md`       | `always-on` | `claude, cursor` | —          |
| design-principal      | `.ai/agents/design-principal.md`      | `active`    | `claude, cursor` | `no`       |
| developer-setup       | `.ai/agents/developer-setup.md`       | `active`    | `claude, cursor` | —          |
| discovery-facilitator | `.ai/agents/discovery-facilitator.md` | `active`    | `claude, cursor` | —          |
| engineering-principal | `.ai/agents/engineering-principal.md` | `active`    | `claude, cursor` | `no`       |
| pre-review            | `.ai/agents/pre-review.md`            | `active`    | `claude, cursor` | —          |
| product-principal     | `.ai/agents/product-principal.md`     | `active`    | `claude, cursor` | `no`       |

#### Configurable Principal Agents

These agents support non-default [Configurable Principals](../methodology/the-principal-team.md#configurable-principals) configurations. Enable the agents that match your engagement's Principal Team configuration; disable the rest.

| Agent                          | Source                                         | Status     | IDE Targets      | Configuration                           | Customized |
| ------------------------------ | ---------------------------------------------- | ---------- | ---------------- | --------------------------------------- | ---------- |
| architecture-principal         | `.ai/agents/architecture-principal.md`         | `disabled` | `claude, cursor` | Enterprise Modernization                | `no`       |
| automation-principal           | `.ai/agents/automation-principal.md`           | `disabled` | `claude, cursor` | AI / Automation                         | `no`       |
| business-principal             | `.ai/agents/business-principal.md`             | `disabled` | `claude, cursor` | Enterprise Modernization, Data Platform | `no`       |
| data-principal                 | `.ai/agents/data-principal.md`                 | `disabled` | `claude, cursor` | Data Platform                           | `no`       |
| lifecycle-management-principal | `.ai/agents/lifecycle-management-principal.md` | `disabled` | `claude, cursor` | Enterprise Modernization                | `no`       |

### AI-Native SDLC Agents

| Agent                        | Source                                                | Status   | IDE Targets      |
| ---------------------------- | ----------------------------------------------------- | -------- | ---------------- |
| AIRE Analyst PM (Brownfield) | `AI-Native-SDLC/agents/AIRE_ANALYST_PM_BROWNFIELD.md` | `active` | `claude, cursor` |
| AIRE Analyst PM (Greenfield) | `AI-Native-SDLC/agents/AIRE_ANALYST_PM_GREENFIELD.md` | `active` | `claude, cursor` |
| AIRE Architect               | `AI-Native-SDLC/agents/AIRE_ARCHITECT.md`             | `active` | `claude, cursor` |
| AIRE Build Cycle Planner     | `AI-Native-SDLC/agents/AIRE_BUILD_CYCLE_PLANNER.md`   | `active` | `claude, cursor` |
| AIRE Developer               | `AI-Native-SDLC/agents/AIRE_DEV.md`                   | `active` | `claude, cursor` |
| AIRE Discovery Analyst       | `AI-Native-SDLC/agents/AIRE_DISCOVERY_ANALYST.md`     | `active` | `claude, cursor` |
| AIRE Initializer             | `AI-Native-SDLC/agents/AIRE_INITIALIZER.md`           | `active` | `claude, cursor` |
| AIRE Product Owner           | `AI-Native-SDLC/agents/AIRE_PRODUCT_OWNER.md`         | `active` | `claude, cursor` |
| AIRE QA                      | `AI-Native-SDLC/agents/AIRE_QA.md`                    | `active` | `claude, cursor` |
| AIRE Reviewer                | `AI-Native-SDLC/agents/AIRE_REVIEWER.md`              | `active` | `claude, cursor` |
| AIRE UI/UX Designer          | `AI-Native-SDLC/agents/AIRE_UI_UX_DESIGNER.md`        | `active` | `claude, cursor` |
| AIRE DevOps                  | `AI-Native-SDLC/agents/AIRE_DEVOPS.md`                | `active` | `claude, cursor` |
| AIRE Requirements Steward    | `AI-Native-SDLC/agents/AIRE_REQUIREMENTS_STEWARD.md`  | `active` | `claude, cursor` |

## Local (team-owned, not synced)

Local agents are created by the project team for needs specific to this
engagement. They are never overwritten or removed by `aire sync`.

| Agent                                         | Source | IDE Targets | Scope |
| --------------------------------------------- | ------ | ----------- | ----- |
| _None yet — add project-specific agents here_ |        |             |       |

### Scope values

- **`artifact producer`** — Writes AIRE deliverables (architecture decisions, build-cycle artifacts, etc.). These agents must comply with the Compatibility Contract because their output feeds downstream processes and reviews.
- **`utility`** — Performs helper tasks (linting, formatting, environment setup, etc.). No Compatibility Contract required because the agent does not produce governed artifacts.

## Skills (upstream)

Skills are prompt-invocable workflows. Always-on skills are distributed with
always-on agents and cannot be disabled. Selectable skills follow the same
`active`/`disabled` model as agents.

### Always-on skills

These are always present in `.agents/skills/` and every IDE agents folder.

| Skill            | Source                                       | Status      |
| ---------------- | -------------------------------------------- | ----------- |
| /aire-agents     | `.ai/agents/skills/aire-agents/SKILL.md`     | `always-on` |
| /aire-start      | `.ai/agents/skills/aire-start/SKILL.md`      | `always-on` |
| /pre-review      | `.ai/agents/skills/pre-review/SKILL.md`      | `always-on` |
| /propose-changes | `.ai/agents/skills/propose-changes/SKILL.md` | `always-on` |
| /review-pr       | `.ai/agents/skills/review-pr/SKILL.md`       | `always-on` |

### Selectable skills

| Skill          | Source                                     | Status   | IDE Targets      |
| -------------- | ------------------------------------------ | -------- | ---------------- |
| /scope-cycle   | `.ai/agents/skills/scope-cycle/SKILL.md`   | `active` | `claude, cursor` |
| /weekly-status | `.ai/agents/skills/weekly-status/SKILL.md` | `active` | `claude, cursor` |

## Workflows and rulebooks

Workflows (`AI-Native-SDLC/workflows/`) and rulebooks (`AI-Native-SDLC/rulebooks/`)
are **implicitly controlled by their parent agent's status**. Each AI-Native SDLC
agent references specific workflows and rulebooks — when an agent is disabled, its
workflows and rulebooks become inactive too. There is no need to track them separately.

| Category  | Location                    | Count | Controlled by            |
| --------- | --------------------------- | ----- | ------------------------ |
| Workflows | `AI-Native-SDLC/workflows/` | 25    | Parent SDLC agent status |
| Rulebooks | `AI-Native-SDLC/rulebooks/` | 9     | Parent SDLC agent status |

## How this file is used

1. **`aire sync`** reads this registry to determine which upstream agents and
   skills to install or update. Rows marked `disabled` are skipped.
2. **IDE extensions** (Claude Code, Cursor, Windsurf) discover agents from
   `.agents/` and IDE-specific folders (`.claude/agents/`, `.cursor/agents/`,
   etc.). Both are generated outputs — the sources live in `.ai/agents/`.
   Claude Code also discovers slash-commands from `.claude/skills/` — the
   always-on skills (`/aire-agents`, `/aire-start`, `/pre-review`,
   `/propose-changes`, `/review-pr`) are committed there as a static
   baseline so they work out of the box without running `aire agents sync`.
   This registry is the authoritative list of which agents _should_ be
   present — if one is missing on disk, re-run `aire agents sync`.
3. **Pre-review checks** can reference this file to verify that only registered
   agents and skills are active in the project.
