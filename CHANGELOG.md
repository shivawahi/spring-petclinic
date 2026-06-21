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

# Changelog

All notable changes to the AIRE Build template are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.3.0] - 2026-03-29

### Added

- AIRE-Build KPIs methodology document with business value measurement framework (#62)
- AIRE-Build Estimation methodology document for effort sizing and forecasting (#63)
- Hand-crafted SVG diagrams and Mermaid sources for methodology docs — KPI architecture, estimation, governance, review-tier, artifact-lifecycle, build-cycle-flowchart (#86)
- Dual ownership model diagram for legal guidelines (#92)

### Changed

- Renamed "Tiny Team" to "Principal Team" across all documentation (#91)
- Added white background to SVGs for light/dark mode readability
- Promoted hand-crafted SVGs over Mermaid-generated renders
- Updated TEMPLATE-MANIFEST to use folder globs for assets and security/rules
- Aligned release note categories with TEMPLATE-MANIFEST sync categories — new `sync:` labels (`sync: must-sync`, `sync: customize`, `sync: scaffold-only`, `sync: other`) replace content-type labels in `.github/release.yml`

## [0.2.0] - 2026-03-23

### Added

- Invocable skills: `propose-changes`, `pre-review`, `scope-cycle`, `review-pr` with SKILL.md definitions
- Agent migration to `.agents/` for tool-agnostic discovery (Cursor, Windsurf, Claude Code)
- Pre-review agent with `agent_id` metadata and frontmatter/mirror validation
- Developer setup agent for guided onboarding via IDE integration
- Developer setup script (`scripts/setup-dev-environment.sh`) — interactive CLI for environment configuration
- CI/CD extensibility guide and reusable workflow files (`_shared/`) for downstream repos
- BitBucket pipelines reference template
- SCM abstraction layer supporting GitHub and BitBucket (rules, CLI patterns, API reference)
- Change review governance framework — review culture, PR template, and cookbook prompts
- Versioning strategy: tag naming conventions, CHANGELOG format (Keep a Changelog), and version alignment across `README.md`, `package.json`, and `CHANGELOG.md` — first applied with this release
- Project kickoff checklist template (reference + working copy)
- Repo identity rule for cross-repo AI scope enforcement
- Branching hygiene rules to prevent merge-base invalidation
- Parallel agent session guidance and git worktree isolation patterns
- Progressive disclosure documentation structure
- Artifact locations in agent and methodology docs

### Changed

- Standardized "customer" → "Client" terminology across methodology docs and templates
- Tightened AGENTS.md git section wording to match git-workflow rules
- Expanded prompt cookbook with setup, CI/CD, versioning, sync, and review prompts

### Fixed

- Typos and spelling corrections in roles template and AIRE-Build methodology
- Replaced real client name with generic example in templates and scripts
- Gitleaks switched from action (org license error) to free CLI

## [0.1.0] - 2026-02-20

### Added

- `TEMPLATE-MANIFEST.md` classifying all tracked files into sync categories (must-sync, customize, scaffold-only)
- `CHANGELOG.md` documenting template releases (this file)
- `docs/downstream-sync.md` guide for pulling template updates into downstream repos
- `scripts/sync-downstream.mjs` automation script driven by the template manifest
- Repository setup strategies section in `GETTING-STARTED.md` (template button, fork-first, template + immediate merge)
- Content structure conventions section in `methodology/repo-structure.md`

## [0.0.1-alpha] - 2026-02-13

### Added

- Initial AIRE Build template with complete methodology documentation
- Security rules and scanning configuration
- AI agent personas and rules for Claude, Copilot, Cursor, and Windsurf
- Legal header templates and guidelines
- CI workflows for markdown linting and secrets scanning
- Project scaffolding directories (context-house, context-project, discovery, build-cycles, solution)
- Getting Started guide with phase-by-phase prompts
