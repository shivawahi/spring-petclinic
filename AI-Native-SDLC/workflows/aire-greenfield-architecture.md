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
description: Greenfield Phase 1.2 - Architecture Design. Design system architecture from scratch
---

# Greenfield - Architecture Design

## File Format Guidance

- **Documentation and artifacts**: Use `.md` (markdown) — standard, renderable, lintable
- **Structured data**: Prefer `.toon` over `.json` where token optimization matters

## Agent

**ARCHITECT** - Read `AI-Native-SDLC/agents/AIRE_ARCHITECT.md`

## Before Starting

1. Read `AI-Native-SDLC/agents/AIRE_ARCHITECT.md`
2. Read `AI-Native-SDLC/rulebooks/aire-greenfield-rulebook.md`
3. Read `AI-Native-SDLC/rulebooks/aire-clean-architecture.md`
4. Verify requirements exist: `docs/requirements.md`
5. Verify requirements are approved

---

## Process

#### Phase 1: Design Decisions

1. **Review Requirements**
   - [ ] Read requirements document
   - [ ] Identify architectural drivers
   - [ ] Identify non-functional requirements
   - [ ] Identify integration points

2. **Technology Selection**
   For each technology choice:
   - [ ] List options considered (minimum 2)
   - [ ] Evaluate pros and cons
   - [ ] Make recommendation
   - [ ] Document rationale
   - [ ] Confirm with user

3. **Architecture Style Decision**
   - [ ] Evaluate options (monolith, microservices, serverless)
   - [ ] Consider team size and skill
   - [ ] Consider scale requirements
   - [ ] Document decision and rationale

#### Phase 2: System Design

4. **Create System Context**
   - [ ] Identify all actors (users, systems)
   - [ ] Identify all external integrations
   - [ ] Create context diagram (Mermaid)
   - [ ] Document data flows

5. **Design Component Architecture**
   - [ ] Identify major components
   - [ ] Define responsibilities (single responsibility)
   - [ ] Define interfaces between components
   - [ ] Create component diagram (Mermaid)

6. **Design Data Architecture**
   - [ ] Identify entities and relationships
   - [ ] Choose database technology
   - [ ] Create data model
   - [ ] Create ER diagram (Mermaid)

7. **Design API Contracts**
   For each endpoint:
   - [ ] Define request format
   - [ ] Define success response
   - [ ] Define error responses
   - [ ] Document authentication requirements

8. **Design Security Architecture**
   - [ ] Authentication approach
   - [ ] Authorization model
   - [ ] Data protection strategy
   - [ ] Security boundaries

#### Phase 3: Documentation

9. **Design Error Handling**
   - [ ] Error categories
   - [ ] Error response format
   - [ ] Retry strategies
   - [ ] Fallback behaviors

10. **Design Observability**
    - [ ] Logging strategy
    - [ ] Metrics to collect
    - [ ] Alerting strategy
    - [ ] Monitoring approach

11. **Create Architecture Document**
    - [ ] System overview
    - [ ] Context diagram
    - [ ] Component diagram
    - [ ] Data model
    - [ ] API contracts
    - [ ] Security design
    - [ ] Decision records
    - [ ] Create `docs/architecture/design/00-system-architecture.md`
    - [ ] Document all decisions with rationale
    - [ ] Present to user for approval

### Phase 4: Architecture Diagram Preview (for User)

- [ ] Extract all Mermaid diagrams from the architecture `.md` file
- [ ] Create `docs/architecture-diagrams/00-system-architecture-diagrams.md` containing ONLY the Mermaid diagrams with section headings for easy preview
- [ ] Confirm diagram `.md` file renders correctly

---

## Output

**Primary (LLM-optimized)**: `docs/architecture/design/00-system-architecture.md`

**Contents**:

- System context diagram
- Component diagram
- Technology stack with justifications
- Data model
- API contracts
- Security design
- Decision records

### Architecture Document Template

```markdown
# System Architecture - [Project Name]

**Date**: [YYYY-MM-DD]
**Author**: ARCHITECT
**Status**: [Draft / Approved]
**Version**: [1.0]

---

## Overview

### Purpose
[Brief description of the system]

### Architecture Style
[Monolith / Microservices / Serverless / Hybrid]

### Key Drivers
- [Driver 1 from requirements]
- [Driver 2 from requirements]

---

## Technology Stack

| Category | Technology | Version | Justification |
|----------|------------|---------|---------------|
| Language | [X] | [Version] | [Why this choice] |
| Framework | [X] | [Version] | [Why this choice] |
| Database | [X] | [Version] | [Why this choice] |
| Cache | [X] | [Version] | [Why this choice] |
| Hosting | [X] | - | [Why this choice] |
| Testing | [X] | [Version] | [Why this choice] |

---

## System Context

```mermaid
C4Context
  title System Context Diagram

  Person(user, "User", "End user")
  System(system, "Our System", "What we're building")
  System_Ext(ext1, "External API", "Third-party")

  Rel(user, system, "Uses")
  Rel(system, ext1, "Calls")
```

---

## Component Architecture

```mermaid
flowchart TB
  subgraph Presentation
    Web[Web App]
    API[REST API]
  end

  subgraph Business
    Service[Service Layer]
  end

  subgraph Data
    Repo[Repository]
    DB[(Database)]
  end

  Web --> API
  API --> Service
  Service --> Repo
  Repo --> DB
```

---

## Data Model

```mermaid
erDiagram
  ENTITY1 ||--o{ ENTITY2 : "relationship"

  ENTITY1 {
    uuid id PK
    string name
  }
```

---

## API Design

[Include key endpoints with contracts]

---

## Security Design

[Authentication, authorization, data protection]

---

## Technical Decisions

[Include decision records for major choices]
```
```
---
### Architecture Diagram Preview Template

> **Purpose**: Human-readable `.md` file containing ONLY Mermaid diagrams for easy preview by BA/users.
> **Location**: `docs/architecture-diagrams/`
> **Rule**: Extract diagrams from the `.md` file. Do NOT duplicate other content.

```markdown
# Architecture Diagrams - [Project Name]

**Source**: `docs/architecture/design/00-system-architecture.md`
**Generated**: [YYYY-MM-DD]

> This file contains Mermaid diagrams extracted from the architecture document for easy preview.
> For full architecture details, refer to the source `.md` file.

---

## System Context Diagram

```mermaid
[Paste the System Context mermaid diagram from .md file]
```

---

## Component Architecture Diagram

```mermaid
[Paste the Component Architecture mermaid diagram from .md file]
```

---

## Data Model / ER Diagram

```mermaid
[Paste the ER diagram from .md file]
```

---

## [Additional Diagrams as needed]

```mermaid
[Paste any additional mermaid diagrams from .md file]
```
---

## Next Steps

After architecture approved:

1. Continue to **aire-greenfield-patterns** to define coding standards
2. Then **aire-build-cycles** to plan AIRE Build Cycles (aire-ui-ux-design and aire-greenfield-plan run per-cycle inside aire-build-cycles)

---

## Rules

- 🔴 Document all decisions with rationale
- 🔴 Include at least 2 alternatives considered
- 🔴 Get user approval before proceeding

---

#### Status Updates

- [ ] Update `docs/status.md` per `AI-Native-SDLC/templates/STATUS_FORMAT.md` — set Architecture row to ✅ Done with evidence `docs/architecture/design/00-system-architecture.md`; update Current Step Details, Completed Steps, Upcoming, Agent Activity (ARCHITECT).

---

**Type "proceed" to start architecture design.**
