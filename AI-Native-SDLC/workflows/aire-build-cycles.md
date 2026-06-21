---
copyright: "Copyright © 2026 3Pillar Global, Inc."
license: "Proprietary - 3Pillar Background IP"
date: "2026-04-24"
component: "3Pillar AIRE Build Methodology"
legal_notice: |
  PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY

  Component: 3Pillar AIRE Build Methodology
  Copyright © 2026 3Pillar Global, Inc. All Rights Reserved.

  This file contains 3Pillar Pre-Existing Materials. When used in client deliveries, this component is licensed pursuant to the Master Services Agreement between 3Pillar Global and the client.

  USE RESTRICTIONS:
  Unauthorized use, reproduction, or distribution is strictly prohibited.
description: AIRE Build Cycle Planning — break requirements into AIRE Build Cycles, output cycle-plan.md per cycle and AI Native SDLC implementation plans
---

# AIRE Build Cycles — Planning & AI Native SDLC Integration

## File Format Guidance

- **Documentation and artifacts**: Use `.md` (markdown) — standard, renderable, lintable
- **Structured data**: Prefer `.toon` over `.json` where token optimization matters

## Agent

**BUILD_CYCLE_PLANNER** — Read `AI-Native-SDLC/agents/AIRE_BUILD_CYCLE_PLANNER.md`

## Before Starting

Read ALL of the following:

1. Read `AI-Native-SDLC/agents/AIRE_BUILD_CYCLE_PLANNER.md`
2. Read `methodology/AIRE-Build.md` — Build Cycle structure (Planning → Preparation → Build Workshops → Wrap Up → Handover)
3. Read `methodology/AIRE-Artifacts.md` — Cycle Plan artifact definition
4. Read `methodology/schema.md` — if `discovery/artifacts/` exists, read FEAT-xxx feature files as primary scope input alongside `discovery/baseline/functional-scope.md`
5. Read `methodology/repo-structure.md` — `build-cycles/` and `solution/` locations
6. Read `discovery/baseline/functional-scope.md` — **primary scope input** (personas, workflows, feature list)
7. Read architecture files from docs/architecture/`
8. Read `docs/requirements.md` — NFRs, success criteria, technical constraints, timeline

**⚠️ PREREQUISITES** (must be completed before this workflow):

- `discovery/baseline/functional-scope.md` must exist. If not, ask user to run `aire-discovery` first.
-  Architecture docs must be populated inside  `docs/architecture/` if not ask user to run 'aire-brownfield-architecture` or `aire-greenfield-architecture`.
---

## What I Need From You

1. **How many workshop days per cycle?** (default: 4 half-days)
2. **Any hard deadlines or priority constraints?**
3. **Team capacity gaps?** Any known unavailability?

---

## Process

### Phase 0: AIRE Methodology Context (MANDATORY FIRST)

- [ ] Read `methodology/AIRE-Build.md` Build Cycle section — internalize all 4 activities:
  - **Planning** (low intensity): create cycle folder, define scope, identify prerequisites → output: `cycle-plan.md`
  - **Preparation** (quiet time): gather materials
  - **Build Workshops** (4 half-days, high engagement): Tiny Team + stakeholders, code simultaneously into `solution/`
  - **Wrap Up**: merge, documentation, tests, release notes, Handover meeting with demo
- [ ] Note: cycles are **episodic** — gaps between cycles for UAT, security scanning, training
- [ ] Note: all application code lives in `solution/`
- [ ] Note: **each workshop day must end with production-ready, deployable code**

### Phase 1: Load All Inputs

**Step 1a — Functional Scope (primary input)**

- [ ] Read `discovery/baseline/functional-scope.md` completely
- [ ] Extract all functional areas, personas, workflows, and business rules
- [ ] This is the authoritative feature list — everything else cross-references it

**Step 1b — Architecture & Patterns**

- [ ] Detect project type: check if `context-project/architecture/current/00-system-overview.md` exists → **Brownfield**; otherwise check if `docs/architecture/` is populated → **Greenfield**
- [ ] **Brownfield**: read all files in `context-project/architecture/current/` (system overview + all deep-dive files)
- [ ] **Greenfield**: read all files in `docs/architecture/`
- [ ] Note constraints that affect sequencing: what must be built before what can be built
- [ ] Note integration points that span multiple cycles

**Step 1c — Requirements**

- [ ] Read `docs/requirements.md` — technical constraints, success criteria, NFRs, timeline signals
- [ ] For any `.docx` or `.pdf` files: run `aire ai read <file>` to convert to `.md` in-place

**Step 1d — Scope the Build Cycle**

> Review the current Functional Scope, Architecture, and requirements. Propose the scope for Build Cycle [X]:
>
> 1. **Features to Build**: List specific features with brief descriptions
> 2. **Rationale**: Why these features in this order (dependencies, value, risk)
> 3. **Expected Outcome**: What will be demonstrable at the end of this cycle
> 4. **Prerequisites**: Information, decisions, or access needed before workshops
> 5. **Risks**: What could go wrong and how we'll mitigate it
> 6. **Estimated Effort**: High/Medium/Low complexity for each feature

**Step 1e — Tier categorization**

```
TIER 1 — Foundation
  - Architecture scaffold → solution/ bootstrap (Engineering Principal)
  - Authentication, authorization
  - Shared infrastructure (database, APIs, CI/CD)

TIER 2 — Core Features (from functional-scope.md)
  [list]

TIER 3 — Supporting Features (depends on Tier 2)
  [list]

TIER 4 — Integrations (third-party / system interfaces)
  [list]

TIER 5 — Non-functional / Polish
  [list]
```

- [ ] Map hard dependencies between features

### Phase 2: Propose Cycle Structure

```
## Proposed Build Cycle Plan

Total Cycles: [N]
Code Location: solution/
Cycle Plans: build-cycles/cycle-[N]/cycle-plan.md

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Cycle 1 — Foundation
Expected Outcome: Deployable walking skeleton in solution/
Scope:
  - Engineering Principal bootstraps solution/ with architecture scaffold
  - [Auth feature]
  - [Shared infrastructure]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Cycle 2 — [Feature Area]
Expected Outcome: [What stakeholders can see and sign off at Handover]
Scope:
  - [Feature — vertical slice: backend API + frontend UI in solution/]
  - [Feature]
Dependencies: Cycle 1 complete

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[Continue for each cycle]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Does this reflect your delivery priorities?
  A) Confirm as proposed
  B) Move [feature] to an earlier cycle
  C) Split cycle [N] into two cycles
  D) Merge cycles [N] and [N+1]
  E) Other: ___
```

- [ ] Wait for user response
- [ ] Revise if needed
- [ ] Final confirmation: "Cycle structure confirmed. Generating artifacts."

### Phase 3: Generate Cycle Plan Documents

For each approved cycle, create `build-cycles/cycle-[N]/cycle-plan.md`:

```markdown
# Cycle Plan — [Cycle Name]

**Cycle**: Cycle [N]
**Expected Outcome**: [demonstrable to stakeholders at Handover]

---

## AIRE Build Cycle Activities

### Planning

- [ ] Create `build-cycles/cycle-[N]/` folder in repo
- [ ] Confirm cycle scope with Tiny Team
- [ ] Identify prerequisites: [list specific named items and owners]
- [ ] Identify participating stakeholders

### Preparation

- [ ] Stakeholders gather required materials and resolve open items
- [ ] Tiny Team reviews prototype and plans workshop sequence
- [ ] Engineering Principal: pre-implementation spike for [technical risk if any]
- [ ] Product Principal: refine acceptance criteria for all in-scope features

### Build Workshops

**Day 1**: [Focus area — e.g., information architecture, core feature]
→ Goal: production-ready code for [specific deliverable]
→ End-of-day: deployed and working

**Day 2**: [Focus area]
→ Goal: production-ready code for [specific deliverable]
→ End-of-day: deployed and working

**Day 3**: [Focus area]
→ Goal: production-ready code for [specific deliverable]
→ End-of-day: deployed and working

**Day 4**: Integration, testing, stakeholder review and scope sign-off
→ Goal: all features integrated, tested, demo-ready
→ End-of-day: production-ready for Handover

All code committed simultaneously by Tiny Team → `solution/`
Each day ends with **production-ready, deployable code** — no partial or broken states overnight.

### Wrap Up

- [ ] Resolve merge conflicts → main
- [ ] Update as-built documentation
- [ ] Expand unit and functional (regression) tests
- [ ] Automated code review and standards compliance
- [ ] Prepare release notes
- [ ] Test deployment and data migration scripts
- [ ] Identify and triage bugs

**Handover Meeting**:

- Demonstration of new functionality (running from solution/)
- Review of deployment scripts and migration plan
- Stakeholder sign-off on cycle scope
- Begin planning next cycle

---

## Scope

### In Scope (this cycle)

- [Feature] → code to solution/
- [Feature] → code to solution/

### Deferred to Next Cycle

- [Feature — reason]

---

## Daily Execution (during Build Workshops)

Each workshop day follows this sequence:

1. `aire-greenfield-plan` or `aire-brownfield-plan` — plan the day's stories
2. `aire-dev-implement story N.M` (repeat per story) — code goes to solution/
3. `aire-review-code` — SOLID compliance, patterns adherence
4. `aire-qa-validate` — verify the day's work
5. Deploy — end-of-day production-ready code

---

## Acceptance Criteria

[High-level criteria that stakeholders will use to sign off at Handover]

## Open Items

| Item | Owner |
| ---- | ----- |

## Prerequisites

[Must exist before workshops begin — specific documents, decisions, or technical artifacts]
```

### Phase 4: Generate AI Native SDLC Master Overview

Create `docs/plans/build-cycles.md`:

```
# Build Cycles Overview — [Project Name]

Author: BUILD_CYCLE_PLANNER
Code Location: solution/
Cycle Plans: build-cycles/cycle-[N]/cycle-plan.md

## Summary
Total Cycles: [N]

## Cycle Map
| Cycle | Scope Summary | Expected Outcome |
|---|---|---|
| Cycle 1 | Foundation + auth | Walking skeleton in solution/ |
| Cycle 2 | [summary] | [outcome] |

## Dependency Map
[Which cycles depend on which]

## Risk Log
[Scoping risks flagged during planning]
```

### Phase 5: Update `docs/status.md`

Read `docs/status.md` if it exists; update the relevant sections. If it doesn't exist yet, create it now.

```
# Project Status

**Last Updated By**: BUILD_CYCLE_PLANNER
**Overall Status**: 🟢 ON TRACK

---

## Progress Summary

| Phase | Status | Progress | Notes |
|---|---|---|---|
| Discovery | ✅ Complete | 100% | requirements.md + functional-scope.md |
| Architecture & Patterns | ✅ Complete | 100% | Completed before cycle planning |
| Build Cycle Planning | ✅ Complete | 100% | [N] cycles planned |
| Cycle 1 | ⏸️ Not Started | 0% | [scope summary] |
| Cycle 2 | ⏸️ Not Started | 0% | [scope summary] |

---

## Build Cycles

| Cycle | Scope | Status | Start Date | End Date | Notes |
|---|---|---|---|---|---|
| Cycle 1 | Foundation + [feature] | ⏸️ Not Started | — | — | Walking skeleton deployed |
| Cycle 2 | [feature area] | ⏸️ Not Started | — | — | [outcome] |

**Cycle Plans**: `build-cycles/cycle-[N]/cycle-plan.md`
**Code Location**: `solution/`

---

## Next Actions

1. `aire-ui-ux-design` (if needed for Cycle 1 features)
2. `aire-greenfield-plan` (Greenfield) or `aire-brownfield-plan` (Brownfield) — plan Cycle 1 stories
3. Begin Cycle 1 Build Workshops (Day 1 → Day 4)
4. Each day: `aire-dev-implement` → `aire-review-code` → `aire-qa-validate` → deploy
5. Wrap Up → Handover → begin Cycle 2

---

## Agent Activity

| Agent | Last Task | Status |
|---|---|---|
| DISCOVERY_ANALYST | Requirements synthesis | ✅ Complete |
| ARCHITECT | Architecture & patterns | ✅ Complete |
| BUILD_CYCLE_PLANNER | Cycle planning | ✅ Complete |
| ARCHITECT | Implementation Plan | ⏸️ Not started |
| DEV | — | ⏸️ Not started |
| REVIEWER | — | ⏸️ Not started |
| QA | — | ⏸️ Not started |
| DEVOPS | — | ⏸️ Not started |
```

### Phase 5.5: GitHub Release Plan (if GitHub tracking active)

> **Rule for the agent: execute every `gh` command yourself via the Bash tool. Skip this phase entirely if `docs/status.md` does NOT contain `**Tracking**: GitHub Projects`.**

**Step A — Detect GitHub tracking**

Read `docs/status.md`. If the Project Tracking block shows `**Tracking**: GitHub Projects`, capture:
- `ORG`, `REPO` (from `**Repo**:` URL)
- `PROJECT_NUMBER`, `PROJECT_ID` (node id starting `PVT_`)
- `RELEASE_FIELD_ID` (single-select, created empty in kickoff)

If any are missing → tell user: "GitHub tracking is configured but field IDs are missing — re-run `aire-project-kickoff` Step G". Stop this phase.

**Step B — Conceptual model**

A **Build Cycle = Release Plan**. It is strategic and spans multiple Epics (= Milestones) created later by `aire-*-plan`. Each cycle becomes one option on the project's **Release** custom field, so every future Story/Bug issue can be tagged with its cycle.

**Step C — Create one Release field option per cycle** (GraphQL — one mutation setting all options at once, since `singleSelectOptions` replaces the full list):

```bash
gh api graphql -f query='
mutation($projectId:ID!,$fieldId:ID!){
  updateProjectV2Field(input:{projectId:$projectId,fieldId:$fieldId,singleSelectOptions:[
    {name:"CYCLE-1 — <Cycle 1 Name>",color:BLUE,  description:"<Expected Outcome>"}
    {name:"CYCLE-2 — <Cycle 2 Name>",color:PURPLE,description:"<Expected Outcome>"}
    {name:"CYCLE-3 — <Cycle 3 Name>",color:GREEN, description:"<Expected Outcome>"}
  ]}){ projectV2Field{ ... on ProjectV2SingleSelectField { id name options{ id name } } } }
}' -f projectId="PROJECT_ID" -f fieldId="RELEASE_FIELD_ID"
```

Capture each option's returned `id` — these are `RELEASE_OPTION_ID_CYCLE_N`.

**Step D — Create a draft GitHub Release per cycle** (optional roadmap visibility; ask user first):

```
❓ Create a draft GitHub Release per cycle for roadmap visibility? (yes/no)
```

If yes, for each cycle:

```bash
gh release create "v<cycle-tag>" --repo "ORG/REPO" --draft \
  --title "CYCLE-<N> — <Cycle Name>" \
  --notes "Release Plan scope:
- <feature 1>
- <feature 2>

Expected Outcome: <stakeholder demo description>"
```

(Skip a cycle if its tag already exists — `gh release view <tag>` returns 0.)

**Step E — Write back into each `cycle-plan.md`**

Append to each `build-cycles/cycle-[N]/cycle-plan.md`:

```
## GitHub Release Plan

**Release Option**: CYCLE-N — <name>
**Release Option ID**: <RELEASE_OPTION_ID_CYCLE_N>
**Draft Release**: https://github.com/ORG/REPO/releases/tag/v<cycle-tag>  (if created)
```

Downstream (`aire-*-plan`, `aire-qa-triage`) uses the Release Option ID to set the Release field on every issue it creates for this cycle.

---

### Phase 6: Execution Brief

```
✅ Build Cycle Planning Complete — [N] cycles.

Cycle plans:
  build-cycles/cycle-[N]/cycle-plan.md  (one per cycle)

AI Native SDLC overview:
  docs/plans/build-cycles.md

Status tracker:
  docs/status.md  ✅ Updated

All application code: solution/

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Next Steps:

Per-cycle execution:
  → aire-greenfield-plan (Greenfield) or aire-brownfield-plan (Brownfield) — plan stories for this cycle
  → Day 1: aire-dev-implement → aire-review-code → aire-qa-validate → deploy
  → Day 2: aire-dev-implement → aire-review-code → aire-qa-validate → deploy
  → Day 3: aire-dev-implement → aire-review-code → aire-qa-validate → deploy
  → Day 4: integration + testing → Handover demo
  → Wrap Up → next cycle
```

---

## Output Summary

| Artifact                 | Location                               | Format                     |
| ------------------------ | -------------------------------------- | -------------------------- |
| Cycle Plan (per cycle)   | `build-cycles/cycle-[N]/cycle-plan.md` | `.md` (AIRE artifact)      |
| Build Cycles Overview    | `docs/plans/build-cycles.md`          | `.md` (AI Native SDLC doc) |
| Application Code (later) | `solution/`                            | Per technology stack       |

---

## Rules

- 🔴 `docs/requirements.md` must exist, and architecture docs must be populated — `docs/architecture/` for greenfield OR `context-project/architecture/current/` for brownfield — before running this workflow
- 🔴 Cycle plans are `.md` files at `build-cycles/cycle-[N]/cycle-plan.md`
- 🔴 Every cycle must end with shippable, demonstrable functionality
- 🔴 Every workshop day must end with production-ready, deployable code
- 🔴 Cycle 1 always bootstraps `solution/` with architecture scaffold
- 🔴 AI Native SDLC stories within a cycle must use vertical slices (not layer-based horizontals)
- 🔴 All code from `aire-dev-implement` goes to `solution/`
- ✅ Use AIRE language: Planning, Preparation, Build Workshops, Wrap Up, Handover

---

#### Status Updates

- [ ] Update `docs/status.md` per `AI-Native-SDLC/templates/STATUS_FORMAT.md` — set Build Cycles row to ✅ Done with evidence `build-cycles/`; populate the **## Build Cycles** table with one row per cycle (BUILDID, scope, status `⏸️ Not Started`, blank dates); update Current Step Details, Completed Steps, Upcoming, Agent Activity (BUILD_CYCLE_PLANNER → Idle).

---

**Type "proceed" to begin analyzing requirements.md and proposing build cycles.**
