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
description: Brownfield Phase 1.2 - Deep-Dive Analysis. Detailed analysis of specific subsystems with pattern extraction.
---

# Brownfield - Deep-Dive Analysis

## File Format Guidance

- **Documentation and artifacts**: Use `.md` (markdown) — standard, renderable, lintable
- **Structured data**: Prefer `.toon` over `.json` where token optimization matters

## Agent

**ARCHITECT** - Read `AI-Native-SDLC/agents/AIRE_ARCHITECT.md`

## Before Starting

1. Read `AI-Native-SDLC/agents/AIRE_ARCHITECT.md`
2. Read `AI-Native-SDLC/rulebooks/aire-brownfield-rulebook.md`
3. Verify system overview exists: `context-project/architecture/current/00-system-overview.md` if not tell user to first run workflow `aire-brownfield-inspect`

---

## Tell Me What to Analyze

Specify the module/component to deep-dive:

- "deep-dive auth module"
- "analyze user service"
- "deep-dive database layer"
- "deep-dive full system" — analyze ALL modules from system overview sequentially

---

## Process

### Phase 1: Module Analysis

- [ ] List all files in module
- [ ] Identify main classes/functions
- [ ] Identify interfaces/contracts
- [ ] Map internal/external dependencies

### Phase 2: Flow Analysis

- [ ] Identify main workflows
- [ ] Trace request/data flows
- [ ] Create sequence diagrams (Mermaid)
- [ ] Document state transitions

### Phase 3: Data Analysis

- [ ] Identify data models
- [ ] Map database tables
- [ ] Document relationships
- [ ] Create ER diagrams

### Phase 4: Pattern Extraction

Extract and document with code examples:

- [ ] Error handling patterns
- [ ] Logging patterns
- [ ] Database access patterns
- [ ] API response patterns
- [ ] Naming conventions
- [ ] Test patterns

### Phase 5: Documentation

- [ ] Create `context-project/architecture/current/01-[module]-deep-dive.md`
- [ ] Present to user for confirmation

### Phase 6: Architecture Diagram Preview (for BA/User)

- [ ] Extract all Mermaid diagrams (sequence, ER, flow) from the deep-dive `.md` file
- [ ] Create `context-project/architecture-diagrams/01-[module]-deep-dive-diagrams.md` containing ONLY the Mermaid diagrams with section headings for easy preview
- [ ] Confirm diagram `.md` file renders correctly

---

## Output

**Primary (LLM-optimized)** : `context-project/architecture/current/01-[module]-deep-dive.md` (or if full system: one file per module `01-...`, `02-...`)

**Contents**:

- Module overview
- Component breakdown
- Sequence diagrams
- Data models
- Pattern catalog with code examples
- Entry points

### Deep-Dive Template

```markdown
# Deep-Dive - [Module Name]

**Date**: [YYYY-MM-DD]
**Analyzed By**: ARCHITECT
**Status**: [Draft / Confirmed]

---

## Module Overview

**Purpose**: [What does this module do?]
**Path**: `[/path/to/module]`
**Key Files**: [Number] files, [LOC] lines

---

## Component Breakdown

| Component | File | Responsibility |
|-----------|------|----------------|
| Controller | `user.controller.js` | HTTP handlers |
| Service | `user.service.js` | Business logic |
| Repository | `user.repository.js` | Data access |
| Model | `user.model.js` | Data model |

---

## Key Workflows

### Workflow: [Name]

```mermaid
sequenceDiagram
  participant Client
  participant API
  participant Service
  participant DB

  Client->>API: POST /users
  API->>Service: createUser(data)
  Service->>DB: INSERT user
  DB-->>Service: user record
  Service-->>API: user object
  API-->>Client: 201 Created
```

**Stories**:
1. [Story 1]
2. [Story 2]
3. [Story 3]

---

## Data Models

### Entity: User

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | PK | Unique identifier |
| email | VARCHAR(255) | UNIQUE, NOT NULL | User email |
| name | VARCHAR(255) | NOT NULL | Display name |

---

## Pattern Catalog

### Error Handling

**Pattern**: Centralized error handler with typed errors

**Example (from `src/middleware/errorHandler.js`)**:
```javascript
// DO: Use typed errors
throw new ValidationError('Invalid email format');

// DON'T: Use generic errors
throw new Error('Invalid email format');
```

### Logging

**Pattern**: Structured JSON logging with context

**Example (from `src/utils/logger.js`)**:
```javascript
// DO: Include context
logger.info('User created', { userId: user.id, email: user.email });

// DON'T: Log without context
logger.info('User created');
```

### Database Access

**Pattern**: Repository pattern with connection pooling

**Example (from `src/data/userRepository.js`)**:
```javascript
// DO: Use parameterized queries
const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);

// DON'T: String concatenation
const result = await pool.query(`SELECT * FROM users WHERE id = ${id}`);
```

---

## Testing Patterns

### Unit Test Pattern

**Location**: `tests/unit/`
**Naming**: `[component].test.js`

**Example**:
```javascript
describe('UserService', () => {
  describe('createUser', () => {
    it('should create user with valid data', async () => {
      // Arrange
      const userData = { email: 'test@example.com', name: 'Test' };

      // Act
      const user = await userService.createUser(userData);

      // Assert
      expect(user).toHaveProperty('id');
    });
  });
});
```

---

## Entry Points

| Entry | Path | Method | Description |
|-------|------|--------|-------------|
| Create | `/users` | POST | Create user |
| Get | `/users/:id` | GET | Get user by ID |
| Update | `/users/:id` | PUT | Update user |
| Delete | `/users/:id` | DELETE | Delete user |

---

## Recommendations

1. [Recommendation 1]
2. [Recommendation 2]
```
```

**Diagram Preview (Human-readable)**: `context-project/architecture-diagrams/01-[module]-deep-dive-diagrams.md`

**Contents**:

- All Mermaid diagrams (sequence, ER, flow) extracted from the `.md` file with section headings
- Previewable in any Markdown viewer (GitHub, VS Code, etc.)

---

## Rules

- 🔴 NO CODE CHANGES during analysis
- 🔴 All patterns must have code examples
- 🔴 Verify diagrams against actual code
- 🔴 Confirm understanding before proceeding

---

### Phase 7: Update `docs/status.md` (MANDATORY)

- [ ] **Read `AI-Native-SDLC/templates/STATUS_FORMAT.md`** — mandatory format for `docs/status.md`
- [ ] **Precondition**: `docs/status.md` should already exist (created by `aire-brownfield-inspect` Phase 6). If it does NOT exist, fall back and create it using the format in `AI-Native-SDLC/templates/STATUS_FORMAT.md` (Brownfield row set), then continue.
- [ ] Read `docs/status.md` first and update only the changed sections — do not overwrite sections set by other phases.
- [ ] Updates to make:
  - **Last Updated** → today's date and time
  - **Updated By** → `ARCHITECT`
  - **Overall Status** → `🟡 IN PROGRESS`
  - **Progress Summary** → set the **Deep-Dive** row to `✅ Done` with evidence `context-project/architecture/current/01-*-deep-dive.md` (list all deep-dive files created when "full system" was used)
  - **Current Step Details** → mark Phases 1–6 of deep-dive complete with date
  - **Completed Steps** → add one `Deep-Dive: [module]` entry per file produced, each with its evidence path and diagram preview
  - **Upcoming** → `aire-discovery` (next), then `aire-brownfield-plan`
  - **Agent Activity** → set `ARCHITECT` to Idle with last action "Deep-Dive complete — [module(s)]"

Report to user:

```
✅ docs/status.md updated
   Step: Deep-Dive → ✅ Done
   Next: Run aire-discovery
```

---

**Tell me which module to analyze (or "full system" for all), then type "proceed".**
