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

# Template Manifest

This file classifies every tracked file in the AIRE Build template into one of three sync categories. Downstream repositories use this manifest to determine which files should be updated when the template evolves.

## How to Use This Manifest

When syncing updates from the template repository, each file falls into one of three categories:

- **must-sync** — Core methodology, security rules, AI rules, and tooling. Downstream repos should always accept upstream updates for these files.
- **customize** — Starting points that downstream teams adapt for their project. Review diffs carefully and merge selectively.
- **scaffold-only** — Seed structure created at repo initialization. Fully owned by the downstream project after creation; never sync back.

The `scripts/sync-downstream.mjs` script and `aire sync` both read this manifest to automate the sync workflow.

**This manifest is an allowlist.** Files not listed here are not synced to downstream repos. This includes test files (`test/`), helper scripts (`scripts/regenerate-ide-configs.mjs`), generated output directories (`.agents/`, `.claude/agents/`, `.claude/skills/`), and development artifacts (`.personal/`, `node_modules/`). Generated directories are excluded from the manifest completeness check but individual files within them (e.g., `.agents/README.md`, `.claude/skills/*/SKILL.md`) may still appear in must-sync to ensure downstream repos receive baseline updates.

## must-sync

Files that downstream repos should always update from the template.

| Path                                                   | Notes                                                             |
| ------------------------------------------------------ | ----------------------------------------------------------------- |
| `.ai/agents/aire-build.md`                             | Agent persona (canonical)                                         |
| `.ai/agents/change-reviewer.md`                        | Change review agent (canonical)                                   |
| `.ai/agents/discovery-facilitator.md`                  | Discovery Facilitator agent (canonical)                           |
| `.ai/agents/developer-setup.md`                        | Developer setup agent (canonical)                                 |
| `.ai/agents/pre-review.md`                             | Pre-review agent (canonical)                                      |
| `.ai/agents/skills/pre-review/SKILL.md`                | Pre-review skill                                                  |
| `.ai/agents/skills/propose-changes/SKILL.md`           | Propose-changes skill                                             |
| `.ai/agents/skills/review-pr/SKILL.md`                 | Review-PR skill                                                   |
| `.ai/agents/skills/aire-agents/SKILL.md`               | Agent management skill                                            |
| `.ai/agents/skills/aire-start/SKILL.md`                | Onboarding "proof of life" skill                                  |
| `.ai/agents/skills/scope-cycle/SKILL.md`               | Scope-cycle skill                                                 |
| `.ai/agents/skills/weekly-status/SKILL.md`             | Weekly status reporting skill                                     |
| `.agents/README.md`                                    | Generated agents directory readme                                 |
| `.ai/guides/ci-cd-extensibility.md`                    | CI/CD extensibility guide                                         |
| `.ai/rules/ai-best-practices.md`                       | AI interaction rules                                              |
| `.ai/rules/change-review.md`                           | Change review rules                                               |
| `.ai/rules/contributor-guide.md`                       | Contributor rules for AI tools                                    |
| `.ai/rules/git-workflow.md`                            | Git workflow rules                                                |
| `.ai/rules/markdown-formatting.md`                     | Markdown formatting rules                                         |
| `.ai/rules/quality-standards.md`                       | Quality standards rules                                           |
| `.ai/rules/ci-abstraction.md`                          | CI abstraction layer (GitHub Actions/BitBucket/AWS/Remote)        |
| `.ai/rules/scm-abstraction.md`                         | SCM abstraction layer (GitHub/BitBucket)                          |
| `.ai/rules/scm-developer-setup.md`                     | SCM developer setup per provider                                  |
| `.ai/templates/pr-description.md`                      | PR description template (non-GitHub)                              |
| `.claude/settings.json`                                | Claude tool settings                                              |
| `.claude/skills/aire-agents/SKILL.md`                  | Agent management skill (Claude Code slash-command)                |
| `.claude/skills/aire-start/SKILL.md`                   | Onboarding skill (Claude Code slash-command)                      |
| `.claude/skills/pre-review/SKILL.md`                   | Pre-review skill (Claude Code slash-command)                      |
| `.claude/skills/propose-changes/SKILL.md`              | Propose-changes skill (Claude Code slash-command)                 |
| `.claude/skills/review-pr/SKILL.md`                    | Review-PR skill (Claude Code slash-command)                       |
| `.claude/skills/weekly-status/SKILL.md`                | Weekly status skill (Claude Code slash-command)                   |
| `.cursor/rules/change-review.mdc`                      | Cursor change review rules                                        |
| `.cursor/rules/security.mdc`                           | Cursor security rules                                             |
| `.editorconfig`                                        | Editor configuration                                              |
| `.githooks/pre-commit`                                 | Pre-commit hook                                                   |
| `.github/release.yml`                                  | Release notes category config (GitHub)                            |
| `.github/workflows/_shared/markdown-lint.yml`          | Shared markdown lint workflow (GitHub)                            |
| `.github/workflows/_shared/secrets-scan.yml`           | Shared secrets scan workflow (GitHub)                             |
| `.github/workflows/agent-sync-check.yml`               | Agent sync CI check (GitHub)                                      |
| `.github/workflows/headers-check.yml`                  | Legal header CI check (GitHub)                                    |
| `.github/workflows/downstream-onboarding-check.yml`    | Downstream onboarding CI check (GitHub)                           |
| `.github/workflows/manifest-completeness-check.yml`    | Manifest completeness CI check (GitHub)                           |
| `.github/workflows/markdown-lint.yml`                  | Markdown linting CI (GitHub)                                      |
| `.github/workflows/registry-integrity-check.yml`       | Registry integrity CI check (GitHub)                              |
| `.github/workflows/secrets-scan.yml`                   | Secrets scanning CI (GitHub)                                      |
| `bitbucket-pipelines.TEMPLATE.yml`                     | CI pipelines template (BitBucket)                                 |
| `.github/copilot-instructions.md`                      | Copilot instructions                                              |
| `.gitleaks.toml`                                       | Gitleaks configuration                                            |
| `.markdownlint-cli2.jsonc`                             | Markdownlint configuration                                        |
| `.nvmrc`                                               | Node version pinning                                              |
| `.prettierignore`                                      | Prettier ignore rules                                             |
| `.prettierrc.json`                                     | Prettier configuration                                            |
| `.vscode/extensions.json`                              | Recommended VS Code extensions                                    |
| `.vscode/settings.json`                                | VS Code workspace settings                                        |
| `.windsurf/rules/change-review.md`                     | Windsurf change review rules                                      |
| `.windsurf/rules/security.md`                          | Windsurf security rules                                           |
| `docs/secret-scanning.md`                              | Secret scanning guide                                             |
| `docs/security-rules.md`                               | Security rules guide                                              |
| `docs/downstream-sync.md`                              | Downstream sync guide                                             |
| `docs/parallel-agent-sessions.md`                      | Parallel agent sessions guide                                     |
| `docs/versioning.md`                                   | Versioning strategy guide                                         |
| `LICENSE.md`                                           | License                                                           |
| `methodology/agents/ai-principal.md`                   | AI Principal reference persona                                    |
| `methodology/agents/architecture-principal.md`         | Architecture Principal reference persona                          |
| `methodology/agents/automation-principal.md`           | Automation Principal reference persona                            |
| `methodology/agents/business-principal.md`             | Business Principal reference persona                              |
| `methodology/agents/data-principal.md`                 | Data Principal reference persona                                  |
| `methodology/agents/design-principal.md`               | Design Principal reference persona                                |
| `methodology/agents/discovery-facilitator.md`          | Discovery Facilitator reference persona                           |
| `methodology/agents/engineering-principal.md`          | Engineering Principal reference persona                           |
| `methodology/agents/lifecycle-management-principal.md` | Lifecycle Management Principal reference persona                  |
| `methodology/agents/product-principal.md`              | Product Principal reference persona                               |
| `methodology/agents/README.md`                         | Agents overview and customization guide                           |
| `methodology/AIRE-Artifacts.md`                        | AIRE artifacts reference                                          |
| `methodology/AIRE-AI-Native-SDLC.md`                   | AIRE AI-Native SDLC framework                                     |
| `methodology/AIRE-Build.md`                            | AIRE Build methodology                                            |
| `methodology/AIRE-Commercial-Agent.md`                 | Commercial Agent methodology                                      |
| `methodology/AIRE-Estimation.md`                       | Estimation methodology                                            |
| `methodology/AIRE-Extensions.md`                       | Extension compatibility contract                                  |
| `methodology/AIRE-KPIs.md`                             | KPI framework                                                     |
| `methodology/AIRE-Vision.md`                           | AIRE Vision document                                              |
| `methodology/assets/**`                                | All diagrams — PNG originals, SVG files, Mermaid semantic sources |
| `methodology/prompt-cookbook.md`                       | Prompt cookbook                                                   |
| `methodology/review-culture.md`                        | Review culture standards                                          |
| `methodology/README.md`                                | Methodology overview                                              |
| `methodology/repo-structure.md`                        | Repo structure reference                                          |
| `methodology/schema.md`                                | Product artifact schema reference                                 |
| `methodology/scaled-teams.md`                          | Scaled Teams operating model                                      |
| `methodology/lightwave/additive-practices.md`          | Additive governance practice catalog (Lightwave bridge)           |
| `methodology/lightwave/practice-mapping.md`            | Lightwave → AIRE Build practice mapping                           |
| `methodology/the-ai-principal.md`                      | AI Principal role reference                                       |
| `methodology/the-principal-team.md`                    | Principal Team reference                                          |
| `NOTICES.md`                                           | Third-party notices                                               |
| `package-lock.json`                                    | Dependency lock file                                              |
| `scripts/check-agent-sync.js`                          | Agent sync check script                                           |
| `scripts/check-downstream-onboarding.js`               | Downstream onboarding validator                                   |
| `scripts/check-manifest-completeness.js`               | Template manifest completeness check                              |
| `scripts/check-headers.js`                             | Legal header presence check (advisory)                            |
| `scripts/check-registry-integrity.js`                  | Agent registry integrity check                                    |
| `scripts/sync-downstream.mjs`                          | Downstream sync script                                            |
| `security/README.md`                                   | Security overview                                                 |
| `security/references.md`                               | Security references                                               |
| `security/rules/**`                                    | All security rules                                                |
| `templates/BOM.md`                                     | Bill of Materials template                                        |
| `templates/PROJECT-KICKOFF-CHECKLIST.md`               | Kickoff checklist reference copy                                  |
| `templates/headers/CODE-BACKGROUND-IP.txt`             | Code header template                                              |
| `templates/headers/CODE-WORK-PRODUCT.txt`              | Code header template                                              |
| `templates/headers/MARKDOWN-BACKGROUND-IP.md`          | Markdown header template                                          |
| `templates/headers/MARKDOWN-WORK-PRODUCT.md`           | Markdown header template                                          |
| `templates/headers/README.md`                          | Header templates overview                                         |
| `templates/LICENSE-CLIENT-PROJECT.md`                  | Client license template                                           |
| `templates/fragments/execution-protocol.md`            | Execution protocol fragment                                       |
| `templates/fragments/core-rules.md`                    | Core rules fragment                                               |
| `templates/README.md`                                  | Templates overview                                                |
| `AI-Native-SDLC/agents/**`                             | AI-Native SDLC agent definitions                                  |
| `AI-Native-SDLC/workflows/**`                          | AI-Native SDLC workflow definitions                               |
| `AI-Native-SDLC/rulebooks/**`                          | AI-Native SDLC rulebooks                                          |
| `AI-Native-SDLC/templates/**`                          | AI-Native SDLC templates                                          |
| `bin/aire.js`                                          | AIRE CLI entrypoint                                               |
| `AI-Native-SDLC/references/**`                         | AI-Native SDLC references                                         |
| `lib/aire-utils.js`                                    | AIRE utility library                                              |
| `lib/aire-validate.js`                                 | Sentinel and section marker validation library                    |
| `lib/doc-reader.js`                                    | Document reader library                                           |
| `lib/sdlc-commands.js`                                 | AIRE SDLC Agentic Framework command handlers                      |
| `lib/sdlc-plan-splitter.js`                            | AIRE SDLC implementation plan splitter                            |
| `TEMPLATE-MANIFEST.md`                                 | This file                                                         |

## customize

Files that downstream repos should review and merge selectively.

| Path                                               | Notes                                                        |
| -------------------------------------------------- | ------------------------------------------------------------ |
| `.ai/agents/ai-principal.md`                       | Customize for engagement (see `## Customize This` section)   |
| `.ai/agents/architecture-principal.md`             | Customize for engagement (see `## Customize This` section)   |
| `.ai/agents/automation-principal.md`               | Customize for engagement (see `## Customize This` section)   |
| `.ai/agents/business-principal.md`                 | Customize for engagement (see `## Customize This` section)   |
| `.ai/agents/data-principal.md`                     | Customize for engagement (see `## Customize This` section)   |
| `.ai/agents/design-principal.md`                   | Customize for engagement (see `## Customize This` section)   |
| `.ai/agents/engineering-principal.md`              | Customize for engagement (see `## Customize This` section)   |
| `.ai/agents/lifecycle-management-principal.md`     | Customize for engagement (see `## Customize This` section)   |
| `.ai/agents/product-principal.md`                  | Customize for engagement (see `## Customize This` section)   |
| `.ai/rules/repo-identity.md`                       | Adapt repo identity for project                              |
| `.claude/CLAUDE.md`                                | Claude Code SDLC config (optional — only if SDLC is enabled) |
| `.cursor/rules/ai-native-sdlc.mdc`                 | Cursor SDLC rules (optional — only if SDLC is enabled)       |
| `bitbucket-pipelines.yml`                          | Adapt CI pipeline for project                                |
| `.bitbucket/BRANCH_PERMISSION_INSTRUCTIONS.md`     | Adapt for BitBucket repos                                    |
| `.github/BRANCH_PROTECTION_INSTRUCTIONS.md`        | Contains repo URL, maintainer names, bypass policy           |
| `.github/CODEOWNERS`                               | Adapt team ownership                                         |
| `.github/PULL_REQUEST_TEMPLATE.md`                 | Adapt PR checklist                                           |
| `.github/ISSUE_TEMPLATES/Bug.md`                   | Adapt issue template (bug)                                   |
| `.github/ISSUE_TEMPLATES/Documentation.md`         | Adapt issue template (docs)                                  |
| `.github/ISSUE_TEMPLATES/Enhancement.md`           | Adapt issue template (enhancement)                           |
| `.github/ISSUE_TEMPLATES/Question.md`              | Adapt issue template (question)                              |
| `.gitignore`                                       | Adapt ignore patterns for project stack                      |
| `.rules`                                           | Project-specific AI rules                                    |
| `AGENTS.md`                                        | Adapt agent configuration                                    |
| `context-house/coding-standards-react.TEMPLATE.md` | Replace with project stack                                   |
| `context-house/README.md`                          | Adapt for project                                            |
| `context-house/typescript/.eslintrc.json`          | Replace with project stack                                   |
| `context-project/agents.TEMPLATE.md`               | Agent registry template                                      |
| `context-project/BOM.md`                           | Bill of Materials working copy                               |
| `context-project/PROJECT-KICKOFF-CHECKLIST.md`     | Kickoff checklist working copy                               |
| `context-project/README.md`                        | Adapt for project                                            |
| `context-project/roles.TEMPLATE.md`                | Adapt for project                                            |
| `context-project/ci-provider.TEMPLATE.md`          | Set CI provider and status for project                       |
| `context-project/scm-provider.TEMPLATE.md`         | Set SCM provider for project                                 |
| `CLAUDE.md`                                        | Claude Code project instructions                             |
| `CONTRIBUTING.md`                                  | Adapt contribution guidelines                                |
| `docs/legal-guidelines.md`                         | Adapt header templates and compliance for project            |
| `GETTING-STARTED.md`                               | Adapt for project specifics                                  |
| `package.json`                                     | Merge dependency updates                                     |
| `README.md`                                        | Fully project-specific                                       |
| `.windsurf/rules/aire-sdlc-workflow-runner.md`     | Windsurf SDLC rules (optional — only if SDLC is enabled)     |
| `scripts/add-headers.sh`                           | Adapt for client name, file types, project conventions       |
| `scripts/add-headers.mjs`                          | Adapt for client name, file types, project conventions       |
| `scripts/setup-dev-environment.sh`                 | Adapt for team toolchain, OS mix, project-specific setup     |
| `docs/bugs.md`                                     | Standard format to report bugs and production incidents      |

## scaffold-only

Files that seed initial structure. Fully owned by the downstream project after creation.

| Path                              | Notes                                             |
| --------------------------------- | ------------------------------------------------- |
| `build-cycles/template/README.md` | Seed for build cycle structure                    |
| `CHANGELOG.md`                    | Start fresh for downstream project                |
| `context-project/.is-template`    | Template repo sentinel (delete during onboarding) |
| `context-solution/README.md`      | Seed for solution code                            |
| `discovery/baseline/README.md`    | Seed for discovery baseline                       |
| `discovery/prototype/README.md`   | Seed for prototype artifacts                      |
| `discovery/transcripts/README.md` | Seed for workshop transcripts                     |
| `solution/README.md`              | Seed for application code                         |
