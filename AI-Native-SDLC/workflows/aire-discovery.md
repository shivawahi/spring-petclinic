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
description: AIRE Discovery Phase — synthesize all inputs (context-solution, transcripts, baseline, prototype) into requirements.md and functional-scope.md
---

# AIRE Discovery — Requirements Synthesis

## File Format Guidance

- **Documentation and artifacts**: Use `.md` (markdown) — standard, renderable, lintable
- **Structured data**: Prefer `.toon` over `.json` where token optimization matters

## Agent

**DISCOVERY_ANALYST** — Read `AI-Native-SDLC/agents/AIRE_DISCOVERY_ANALYST.md`

## Before Starting

1. Read `AI-Native-SDLC/agents/AIRE_DISCOVERY_ANALYST.md`
2. Read `methodology/AIRE-Build.md` — Discovery phase structure and outputs
3. Read `methodology/AIRE-Artifacts.md` — all Discovery artifact definitions and locations
4. Read `methodology/schema.md` — structured artifact formats (FEAT-xxx, FR-xxx, UC-xxx, GAP-xxx, BR-xxx, ARCH-xxx) and `discovery/artifacts/` directory
5. Read `methodology/repo-structure.md` — where everything lives


---

## What I Need From You

## Process

### Phase 0: AIRE Methodology Context (MANDATORY FIRST)

- [ ] Read `methodology/AIRE-Build.md` Discovery section
- [ ] Read `methodology/AIRE-Artifacts.md`
- [ ] Internalize AIRE principle: **broad but shallow** — full functional scope without full implementation detail
- [ ] Internalize output mapping:
  - `discovery/baseline/functional-scope.md` = AIRE Functional Scope artifact (human-readable, for stakeholders)
  - `docs/requirements.md` = AI Native SDLC requirements (machine-optimized, for AI Native SDLC workflows)
- [ ] Internalize: `solution/` is where all application code will eventually live (built during Build Cycles)

### Phase 1: Full Input Scan

- [ ] List `context-solution/` — RFP, 3Pillar proposal, SOW, stakeholder list, timeline
- [ ] List `context-project/` — existing system docs, user manuals, data models, DDL, architecture
- [ ] List `context-house/` — 3Pillar standards: design system, linting, coding standards
- [ ] List `discovery/baseline/` — any existing baseline artifacts (project vision, prior scope docs)
- [ ] List `discovery/prototype/` — UI prototype notes, screen descriptions, Figma exports, images
- [ ] List `discovery/transcripts/` — sort by `YYYY-MM-DD` filename prefix
- [ ] For any `.docx` or `.pdf` files found: run `aire ai read <file>` to convert to `.md` in-place (if conversion fails, ask user to run in CMD and paste output)

Report inventory:

```
## Discovery Materials Found

context-solution/ ([N] files): [list with 1-line descriptions]
context-project/ ([N] files): [list]
context-house/ ([N] files): [list]
discovery/baseline/ ([N] files): [list]
discovery/prototype/ ([N] files): [list]

discovery/transcripts/ ([N] files, sorted chronologically):
  1. [YYYY-MM-DD-filename] — Session 1
  2. [YYYY-MM-DD-filename] — Session 2
  ...

Ready to proceed? (yes/no)
```

### Phase 2: Context Document Analysis

For each directory: if `.docx`/`.pdf` files exist, run `aire ai read <file>` first to convert in-place, then read the `.md`.

- [ ] Read all `context-solution/` files — extract: project goals, constraints, client commitments, timeline, budget signals
- [ ] Read all `context-project/` files — extract: existing system constraints, integration requirements, data models
- [ ] Read all `context-house/` files — note applicable 3Pillar standards (design system, linting rules, coding standards)
- [ ] Read all `discovery/prototype/` files — extract: screen inventory, user flows, confirmed UI decisions, persona definitions
- [ ] Build functional area map — all distinct areas mentioned across all materials

### Phase 3: Transcript Analysis (Chronological)

For each transcript file (oldest first):

- [ ] If `.docx`/`.pdf`: run `aire ai read <file>` to convert, then read the `.md`
- [ ] Read the full transcript
- [ ] Extract:
  - New features or user stories mentioned
  - Confirmed decisions (look for "agreed", "confirmed", "decided", "we will")
  - Revisions ("actually", "changed", "instead", "no longer")
  - Open items ("TBD", "to confirm", "need to check")
  - Stakeholder constraints or hard preferences
- [ ] For each functional area: note most recent statement vs. earlier ones
- [ ] Flag where requirements **changed** or **contradicted** earlier sessions

**⚠️ Priority Rule**: Most recent explicit decision takes precedence. Flag reversals for confirmation.

### Phase 4: Conflict & Gap Detection

- [ ] Conflict list: session-to-session changes per functional area
- [ ] Gap list: areas mentioned but never detailed enough
- [ ] Open-items list: TBDs flagged across transcripts that were never resolved
- [ ] Cross-check: anything in `context-solution/` that contradicts transcript decisions

### Phase 5: Clarifying Questions (Interactive, One Area at a Time)

```
## [Functional Area Name]

Across sessions:
- [YYYY-MM-DD]: [what was said]
- [YYYY-MM-DD]: [how this changed or contradicted]

Question:
Which reflects the agreed requirement?
  A) [Option from earlier session]
  B) [Option from later session]
  C) Flag as TBD
  D) Other: ___
```

- [ ] Wait for each response before moving on
- [ ] Record all answers
- [ ] Confirm: "All [N] open areas resolved. Generate outputs?"

### Phase 6: Generate Both Outputs

**Output 1** — `docs/requirements.md` (AI Native SDLC format)


```
# Requirements — [Project Name]
Date: [YYYY-MM-DD] | Author: DISCOVERY_ANALYST | Status: Draft/Approved
Sources: [N transcripts, date range] + [context/baseline files listed]

## Project Overview
[Summary: what, for whom, why]

## Stakeholders & Roles
| Role | Description | Source |

## Functional Scope
### [Functional Area 1]
Status: In Scope / Out of Scope / TBD
Requirements:
- [Requirement] — Source: [YYYY-MM-DD or document]
Open Items: [TBDs if any]

## Confirmed Out of Scope
- [Feature — Source]

## Open Items (Unresolved)
| Item | Last Discussed | Impact (H/M/L) |

## Non-Functional Requirements
| Category | Requirement | Source |

## Technical Constraints
[From context-project/ and transcripts]

## Integration Points
[From context-solution/ and transcripts]

## Design References

**Prototype Location**: `discovery/prototype/`

| File | Type | Description | Applies To |
|------|------|-------------|------------|
| [filename] | UI Design / Figma Export / Image | [description] | [functional area] |

**Note**: Frontend stories MUST reference these designs. DEV agents must view and match these during implementation.

## 3Pillar Standards Applicable
[From context-house/ — design system, linting, coding standards that apply]

## Success Criteria
[How the client defines done — from transcripts and context-solution/]

## Timeline Signals
[Dates, milestones, phasing from sessions and context-solution/]
```

**Output 2** — `discovery/baseline/functional-scope.md` (AIRE Functional Scope artifact)

This is the official human-readable artifact for stakeholder review. Mirror the functional scope in AIRE-standard `.md` format including: personas, workflows, business rules, feature list, open items.

---

## Rules

- 🔴 Every requirement must have a source (transcript date or document name)
- 🔴 NEVER infer a decision — only record what was explicitly stated
- 🔴 NEVER combine conflicting requirements without asking first
- 🔴 Flag every open item rather than resolving it silently
- 🔴 Both outputs must be produced — `docs/requirements.md` AND `discovery/baseline/functional-scope.md`
- ✅ Most recent session wins on conflicted requirements (confirm significant reversals with user)
- ✅ Cover full functional scope even if shallowly — AIRE principle: broad but shallow

---

### Phase 7: Update `docs/status.md`

- [ ] **Read `AI-Native-SDLC/templates/STATUS_FORMAT.md`** — mandatory format for status.md
- [ ] Read existing `docs/status.md` first; if it does not exist, create it using `AI-Native-SDLC/templates/STATUS_FORMAT.md` format
- [ ] Updates to make:
  - **Updated By** → `DISCOVERY_ANALYST`
  - **Overall Status** → `🟢 ON TRACK`
  - **Progress Summary** → Set "Discovery" row to `✅ Done` with evidence: `docs/requirements.md`, `discovery/baseline/functional-scope.md`
  - **Current Step Details** → Discovery synthesis summary (transcripts read, sources combined)
  - **Completed Steps** → Add Discovery with evidence `docs/requirements.md` and `discovery/baseline/functional-scope.md`
  - **Open Items from Discovery** → Add any unresolved TBDs flagged during transcript analysis
  - **Agent Activity** → Update `DISCOVERY_ANALYST` to Idle, last action = "Requirements synthesis complete"

---

## Next Step

After both outputs and `docs/status.md` are created:

```
✅ Discovery synthesis complete.
   → docs/requirements.md                  (AI Native SDLC format)
   → discovery/baseline/functional-scope.md  (AIRE artifact)
   → docs/status.md                        (project tracking initialized)

[If Greenfield — no prior architecture detected in context-project/]:
   Next: Run "aire-greenfield-architecture" to design the system architecture.

[If Brownfield — System Discovery or Deep-Dive row found in docs/status.md or architecture detected in context-project ]:
   Next: Run "aire-brownfield-architecture"
```

---

**Tell me about the available materials, or type "proceed" to start scanning.**
