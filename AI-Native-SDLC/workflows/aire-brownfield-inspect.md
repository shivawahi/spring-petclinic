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
description: Brownfield Phase 1.1 - Initial System Understanding. Analyzes existing codebase and generates architectural documentation.
---

# Brownfield - System Discovery

## File Format Guidance

- **Documentation and artifacts**: Use `.md` (markdown) — standard, renderable, lintable
- **Structured data**: Prefer `.toon` over `.json` where token optimization matters

## Agent

**ARCHITECT** - Read `AI-Native-SDLC/agents/AIRE_ARCHITECT.md`

## Before Starting

1. Read `AI-Native-SDLC/agents/AIRE_ARCHITECT.md`
2. Read `AI-Native-SDLC/rulebooks/aire-brownfield-rulebook.md`


---

## Process

### Phase 0: Reference Check (MANDATORY FIRST)

- [ ] List `context-project/`
- [ ] For .docx/.pdf: `aire ai read context-project/<file>` (if fails, ask user)
- [ ] Read .md/.md directly
- [ ] View images/designs - note architecture diagrams
- [ ] Confirm to user what legacy docs were found

### Phase 1: Initial Scan

- [ ] Identify root directory structure of existing codebase
- [ ] List major directories/modules
- [ ] Identify main entry points
- [ ] Identify configuration files
- [ ] Identify package/dependency files

### Phase 2: Technology Analysis

- [ ] Programming languages
- [ ] Frameworks
- [ ] Databases
- [ ] External services
- [ ] Build tools
- [ ] Testing frameworks

### Phase 3: Architecture Mapping

- [ ] Identify architectural style
- [ ] Map major subsystems
- [ ] Identify layer structure
- [ ] Create system diagram (Mermaid)

### Phase 4: Documentation

- [ ] Create `context-project/architecture/current/00-system-overview.md`
- [ ] Present to user for confirmation

### Phase 5: Architecture Diagram Preview (for BA/User)

- [ ] Extract all Mermaid diagrams from `context-project/architecture/current/00-system-overview.md`
- [ ] Create `context-project/architecture-diagrams/00-system-overview-diagrams.md` containing ONLY the Mermaid diagrams with section headings for easy preview
- [ ] Confirm diagram `.md` file renders correctly

---

## Output

**Primary (LLM-optimized)**: `context-project/architecture/current/00-system-overview.md`

**Contents**:

- System architecture diagram
- Technology stack table
- Module/subsystem breakdown
- Entry points
- External dependencies
- Test infrastructure
### System Overview Template

```markdown
# System Overview - [Project Name]

**Date**: [YYYY-MM-DD]
**Analyzed By**: ARCHITECT
**Status**: [Draft / Confirmed]

---

## Executive Summary

[Brief 2-3 sentence description of what this system does]

---

## System Architecture

### Architecture Diagram

```mermaid
flowchart TB
  subgraph Frontend
    UI[Web UI]
    Mobile[Mobile App]
  end

  subgraph Backend
    API[API Gateway]
    Auth[Auth Service]
    Core[Core Service]
  end

  subgraph Data
    DB[(PostgreSQL)]
    Cache[(Redis)]
  end

  UI --> API
  Mobile --> API
  API --> Auth
  API --> Core
  Core --> DB
  Core --> Cache
```

### Architecture Style
[Monolith / Microservices / Serverless / etc.]

---

## Technology Stack

| Category | Technology | Version | Notes |
|----------|------------|---------|-------|
| Language | Node.js | 18.x | LTS |
| Framework | Express | 4.x | REST API |
| Database | PostgreSQL | 14 | Primary data store |
| Cache | Redis | 7.x | Session & caching |
| Testing | Jest | 29.x | Unit & integration |

---

## Module Overview

| Module | Path | Responsibility | Dependencies |
|--------|------|----------------|--------------|
| API | `/src/api` | HTTP handlers, routing | Core, Auth |
| Core | `/src/core` | Business logic | Data |
| Data | `/src/data` | Database access | PostgreSQL |
| Auth | `/src/auth` | Authentication | JWT, bcrypt |

---

## Entry Points

| Type | Path/Command | Description |
|------|--------------|-------------|
| HTTP | `src/index.js` | Main server entry |
| CLI | `bin/cli.js` | Admin commands |
| Worker | `src/worker.js` | Background jobs |

---

## External Dependencies

### NPM Packages (Key)
| Package | Purpose |
|---------|---------|
| express | Web framework |
| pg | PostgreSQL driver |
| jsonwebtoken | JWT handling |

### External Services
| Service | Purpose | Integration |
|---------|---------|-------------|
| Stripe | Payments | REST API |
| SendGrid | Email | SMTP/API |

---

## Design References (Legacy Documentation)

**Location**:

| File | Type | Description | Relevance |
|------|------|-------------|-----------|
| [filename.pdf] | Architecture | [Legacy system diagram] | System architecture |
| [filename.docx] | Spec | [Original requirements] | Feature context |
| [filename.png] | UI Design | [Current UI mockup] | Frontend reference |

**Note**: All legacy design files documented for context. New features should reference these when maintaining consistency.

---

## Test Infrastructure

| Type | Location | Framework | Coverage |
|------|----------|-----------|----------|
| Unit | `tests/unit/` | Jest | ~75% |
| Integration | `tests/integration/` | Jest + Supertest | ~60% |

---

## Configuration

| File | Purpose |
|------|---------|
| `.env` | Environment variables |
| `config/default.js` | Default config |
| `config/production.js` | Production overrides |

---

## Key Observations

### Strengths
- [Observation 1]
- [Observation 2]

### Areas of Concern
- [Concern 1]
- [Concern 2]

### Technical Debt
- [Debt item 1]
- [Debt item 2]
```
---
```

**Diagram Preview (Human-readable)**: `context-project/architecture-diagrams/00-system-overview-diagrams.md`

**Contents**:

- All Mermaid diagrams extracted from the `.md` file with section headings
- Previewable in any Markdown viewer (GitHub, VS Code, etc.)

---

## Rules

- 🔴 NO CODE CHANGES during analysis
- 🔴 Base docs on code, not READMEs
- 🔴 Verify findings against actual code
- 🔴 Confirm understanding before proceeding

---

### Phase 6: Create / Update `docs/status.md` (MANDATORY — entry point for Brownfield)

> **Brownfield projects use `aire-brownfield-inspect` as the tracking entry point** (there is no `aire-project-kickoff` for brownfield). If `docs/status.md` does not exist, this workflow MUST create it.

- [ ] **Read `AI-Native-SDLC/templates/STATUS_FORMAT.md`** — mandatory format for `docs/status.md`
- [ ] If `docs/status.md` does NOT exist → create it from scratch using the full format in `AI-Native-SDLC/templates/STATUS_FORMAT.md`. Include only Brownfield-applicable rows: System Discovery, Deep-Dive, Requirements (or Discovery), Build Cycles (if used), UI/UX Design (if applicable), Implementation Plan, then Epic rows, Review, QA. All rows except System Discovery start as `⏸️ Not Started`.
- [ ] If `docs/status.md` already exists → read it first and update only the changed sections (do not overwrite sections set by other phases)
- [ ] Updates to make:
  - **Last Updated** → today's date and time
  - **Updated By** → `ARCHITECT`
  - **Overall Status** → `🟡 IN PROGRESS`
  - **Project Overview → Type** → `Brownfield`
  - **Progress Summary** → set the **System Discovery** row to `✅ Done` with evidence `context-project/architecture/current/00-system-overview.md`
  - **Current Step Details** → mark all discovery phases (Phases 0–5) complete with date
  - **Completed Steps** → add `System Discovery` entry with evidence `context-project/architecture/current/00-system-overview.md` and the diagram preview file
  - **Upcoming** → `aire-brownfield-deep-dive` (next), then `aire-discovery`, then `aire-brownfield-plan`
  - **Agent Activity** → set `ARCHITECT` to Idle with last action "System Discovery complete"

Report to user:

```
✅ docs/status.md created/updated
   Step: System Discovery → ✅ Done
   Next: Run aire-brownfield-deep-dive
```

---

**Type "proceed" to start system discovery.**
