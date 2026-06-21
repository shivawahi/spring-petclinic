# Claude Code Project Instructions

## Repository Scope

<!-- TEMPLATE: Replace placeholders with your project details during onboarding. -->

- **Repository:** spring-petclinic-main
- **Client:** 
- **Project:** 

All work in this repository is scoped exclusively to the client and project identified above. See `.ai/rules/repo-identity.md` for full scope enforcement rules.

## Agent Definitions

The canonical agent definitions live in `.ai/agents/`. This is the source of truth for all AIRE Build agents and skills.

The `.agents/` directory is a generated output — the cross-tool standard location where IDEs like Cursor and Windsurf discover agent definitions natively. The `.claude/agents/` directory is also generated. Both are populated by `aire agents sync` from the `.ai/agents/` sources, controlled by the registry in `context-project/agents.md`. Do not edit files in `.agents/` or `.claude/agents/` directly.

## SCM Provider

This repository supports multiple SCM providers (GitHub, BitBucket). The active provider is configured in `context-project/scm-provider.md`. If that file is absent, assume GitHub.

When performing PR operations, review posting, or CI/CD configuration, reference `.ai/rules/scm-abstraction.md` for provider-specific commands and API patterns. For CLI tools and authentication setup, see `.ai/rules/scm-developer-setup.md`.

## Customer Documentation Provider

This repository supports multiple customer-documentation systems. **v1 ships Confluence-only**; Notion and SharePoint slots are documented in the abstraction layer as planned-but-not-implemented so a future contributor knows what to fill in. The active provider is configured in `context-project/customer-docs-provider.md`. If that file is absent, the `align-documentation` skill will offer to scaffold it from `customer-docs-provider.TEMPLATE.md`.

When performing reconciliation, status publishing, or any read/write against the customer-doc system, reference `.ai/rules/customer-docs-abstraction.md` for provider-specific operations. Authentication is sourced from `.env.local` or managed-identity equivalents — never echo credentials into commits or skill output.

The boundary between repository navigation aids (which are not published) and customer-facing artifacts (which are) is methodology policy — see `methodology/customer-facing-artifacts.md`.

## Rules

Operational rules are in `.ai/rules/`. These apply to all AI-assisted work in this repository regardless of toolchain.

## Methodology

The AIRE Build methodology documents are in `methodology/`. Always reference these when answering methodology questions or making architectural decisions. The methodology takes precedence over general knowledge.

## Available Skills

The following invocable skills are in `.ai/agents/skills/`. When a task matches one of these, READ the skill's `SKILL.md` before acting — the skill file contains the full prompt, guardrails, and agent invocations that must be followed.

| Skill                 | Path                                             | What it does                                                                                  |
| --------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| `aire-agents`         | `.ai/agents/skills/aire-agents/SKILL.md`         | Manage the agent registry — list, add, sync, enable/disable                                   |
| `aire-start`          | `.ai/agents/skills/aire-start/SKILL.md`          | Onboarding "proof of life" — validates setup, confirms agent/skill discovery                  |
| `align-documentation` | `.ai/agents/skills/align-documentation/SKILL.md` | Reconcile repo customer-facing docs with the customer-doc system; human approval gate per run |
| `pre-review`          | `.ai/agents/skills/pre-review/SKILL.md`          | Local quality and process safety checks before opening a PR                                   |
| `propose-changes`     | `.ai/agents/skills/propose-changes/SKILL.md`     | Full branch → pre-review → draft PR workflow with guardrails                                  |
| `review-pr`           | `.ai/agents/skills/review-pr/SKILL.md`           | Review a PR as a specific Principal role                                                      |
| `scope-cycle`         | `.ai/agents/skills/scope-cycle/SKILL.md`         | Scope a Build Cycle from Functional Scope and open items                                      |
| `weekly-status`       | `.ai/agents/skills/weekly-status/SKILL.md`       | Generate weekly project status report with grades and risk tracking                           |

When a contributor says "propose my changes", "run pre-review", "scope the next cycle", "review PR #N", "generate the weekly status report", "align documentation", or "manage agents", treat it as an invocation of the corresponding skill and read the SKILL.md first.
