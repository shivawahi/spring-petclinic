# Artifact Schema Reference

This document defines the standard format for all Build artifacts in this framework. All agents MUST produce artifacts conforming to these schemas.

> **Relationship to other Discovery outputs.** This schema is a _supplement_ to — not a replacement for — the UI Prototype (`discovery/prototype/`) and the Functional Scope document. The prototype captures look-and-feel and interaction flows; the Functional Scope captures high-level feature intent and prioritization. The artifact schema adds a structured, machine-readable layer that deepens as the project matures: cross-references between features, requirements, use cases, gaps, and their provenance back to source material. Teams should expect the schema artifacts to start thin during Discovery and gain depth through successive Build Cycles.

## General Rules

- Feature files use YAML frontmatter for file-level metadata; embedded entities (Requirements, Use Cases, Gaps) use YAML code blocks within the file body
- Every artifact gets a unique ID with a type prefix: `FEAT-xxx`, `FR-xxx`, `NFR-xxx`, `UC-xxx`, `GAP-xxx`, `BR-xxx`, `ARCH-xxx`, `ACTOR-xxx`
- IDs are zero-padded to 3 digits and monotonically increasing **within their type across all files** — FR and NFR IDs each have their own sequence and do not restart per feature
- Use `FR-xxx` for requirements that describe specific system behaviors or user interactions (`type: functional`, `type: integration`). Use `NFR-xxx` for quality attributes, constraints, and cross-cutting concerns (`type: non-functional`, `type: security`, `type: data`, `type: compliance`). A requirement with `type: security` or `type: compliance` MUST use an `NFR-xxx` ID — never `FR-xxx`.
- Every claim, requirement, or decision MUST have at least one provenance entry
- Status values: `draft`, `confirmed`, `changed`, `deprecated`

> **Iterative depth.** Artifacts start shallow during Discovery and deepen through Build Cycles. During Discovery, a feature file may contain only a title, description, a handful of high-priority requirements, and open gaps — that is expected and healthy. Full decomposition into detailed acceptance criteria, exhaustive use cases, and resolved gaps happens incrementally as the team builds. Items that become formalized through implementation (living CI/CD with passing tests) may not need further artifact-level elaboration; the code and its test suite _are_ the specification. The sample artifacts in `discovery/artifacts/` include both Discovery-level and full-depth examples to illustrate this progression.

## Relationship to Traditional Documents

The cross-references between features, requirements, use cases, gaps, business rules, and architecture decisions form a **knowledge graph** — a structured, navigable web of product decisions and their rationale. This graph replaces the need for monolithic BRD or PRD documents as the team's working state:

1. **Client inputs feed the graph.** BRDs, PRDs, RFPs, SOWs, and workshop transcripts are _provenance sources_ — they flow into the graph through the provenance chain on each artifact. The source material is preserved in `discovery/baseline/` and referenced, not duplicated.
2. **The graph is the living working state.** As the team discovers, builds, and iterates, the graph evolves. Gaps close, requirements deepen, architecture decisions accrue. The graph is always current; a static document would be stale by the second Build Cycle.
3. **Traditional documents can be exported from the graph.** When a client or stakeholder needs a conventional BRD, PRD, or requirements document, it can be rendered from the graph on demand — filtered by feature, status, priority, or audience. The export is a _view_ of the graph, not the source of truth.

## Provenance Format

Provenance entries trace every artifact back to its source material:

```yaml
provenance:
  - source: "filename.md" # File in baseline/input/ or baseline/transcripts/
    section: "Section heading" # Optional: section or heading in the source
    excerpt: "Relevant quote" # Key phrase or sentence supporting this item
    timestamp: "14:32" # Optional: for transcript sources only
    type: statement | decision | action_item | requirement | constraint
```

---

## Feature File (discovery/artifacts/features/FEAT-xxx.md)

Feature files are the primary artifact unit. Each file contains the feature definition plus all of its associated Requirements, Use Cases, and Gaps embedded inline as structured sections.

### File-Level Frontmatter

```yaml
---
id: FEAT-001
title: "Short feature title"
status: draft
priority: high | medium | low
actors: [] # ACTOR-xxx IDs who interact with this feature
related_business_rules: [] # BR-xxx IDs
related_architecture: [] # ARCH-xxx IDs
provenance:
  - source: "..."
    section: "..."
    excerpt: "..."
---
```

### Feature Body Structure

```
## FEAT-001: Short Feature Title

### Description
What this feature does and why it exists.

### Scope
What's in and out of scope for this feature.

### User Impact
Who benefits and how.

---

## Requirements

[One ### subsection per requirement — see Embedded Requirement format below]

---

## Use Cases

[One ### subsection per use case — see Embedded Use Case format below]

---

## Gaps

[One ### subsection per gap — see Embedded Gap format below. Omit this section if no gaps exist.]
```

---

## Embedded Requirement

Requirements appear as `###` subsections within the `## Requirements` section of a feature file or within `_cross-cutting.md`. Metadata is a YAML code block immediately following the heading.

````
### FR-001: Short Requirement Title

```yaml
id: FR-001
status: draft
type: functional | non-functional | integration | data | security | compliance
priority: high | medium | low
related_use_cases: []               # UC-xxx IDs
related_business_rules: []          # BR-xxx IDs
related_architecture: []            # ARCH-xxx IDs
provenance:
  - source: "..."
    section: "..."
    excerpt: "..."
` ``

#### Statement
The system shall...

#### Rationale
Why this requirement exists.

#### Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2
````

---

## Embedded Use Case

Use Cases appear as `###` subsections within the `## Use Cases` section of a feature file or within `_cross-cutting.md`. Each use case describes one actor achieving one goal through the system.

````
### UC-001: Short Use Case Title

```yaml
id: UC-001
status: draft
actor: ACTOR-xxx                    # Primary actor (required)
secondary_actors: []                # Other ACTOR-xxx IDs involved (optional)
related_requirements: []            # FR-xxx and/or NFR-xxx IDs this use case exercises
related_business_rules: []          # BR-xxx IDs that apply
provenance:
  - source: "..."
    section: "..."
    excerpt: "..."
` ``

#### Goal
What the actor is trying to accomplish.

#### Preconditions
What must be true before this use case begins.

#### Main Flow
1. Actor does X.
2. System responds with Y.
3. ...

#### Alternate Flows
- **Alt 1A:** If X is not available, the actor does...

#### Postconditions
What is true after successful completion.
````

---

## Embedded Gap

Gaps appear as `###` subsections within the `## Gaps` section of a feature file or within `_cross-cutting.md`. When a gap is resolved, a `#### Resolution` section is appended.

````
### GAP-001: Short Gap Description

```yaml
id: GAP-001
status: open | resolved | deferred
severity: high | medium | low
type: missing_info | contradiction | ambiguity | risk | assumption
related_artifacts: []               # IDs of affected artifacts
` ``

#### Description
What is unknown, contradictory, or risky.

#### Impact
Which artifacts or decisions are blocked or weakened by this gap.

#### Suggested Resolution
How to resolve this — questions to ask, decisions to make.

#### Resolution
*(Append this section only when the gap is resolved — omit until then)*
Resolved by: [change set filename or decision reference]
Summary: One-line description of what resolved it.
````

---

## Actors File (discovery/artifacts/actors.md)

A single file containing all actor definitions. Each actor is a `##` section. Actors represent the humans, roles, or external systems that interact with the product.

```yaml
---
updated: YYYY-MM-DD
---
```

````
# Actors

## ACTOR-001: Short Actor Name

```yaml
id: ACTOR-001
name: "Full Role or Person Name"
status: draft
provenance:
  - source: "..."
    excerpt: "..."
` ``

### Role
What this person, role, or external system does in the business context.

### Goals
What this actor is trying to accomplish through the system.

### Constraints
Relevant permissions, limitations, or context that shape how this actor interacts with the system.
````

---

## Cross-Cutting File (discovery/artifacts/\_cross-cutting.md)

A single file for Requirements, Use Cases, and Gaps that span multiple features or apply system-wide — i.e., those that cannot be cleanly attributed to a single feature. Uses the same embedded entity format as Feature files.

```yaml
---
updated: YYYY-MM-DD
---
```

```
# Cross-Cutting Artifacts

*Requirements, use cases, and gaps that span multiple features or apply system-wide.*

---

## Requirements

[Embedded REQ sections — same format as in Feature files]

---

## Use Cases

[Embedded UC sections — same format as in Feature files]

---

## Gaps

[Embedded GAP sections — same format as in Feature files]
```

**What belongs here:**

- Non-functional requirements (performance, security, availability) that apply across features — use `NFR-xxx` IDs
- Use cases involving actors and flows that span multiple features
- Gaps about overall system architecture, cross-feature contradictions, or project-wide risks

---

## Business Rule (discovery/artifacts/business-rules/BR-xxx.md)

Business rules remain as individual files. They are inherently cross-cutting — a single business rule commonly constrains multiple features and requirements.

```yaml
---
id: BR-001
title: "Short business rule title"
status: draft
related_features: [] # FEAT-xxx IDs
related_requirements: [] # FR-xxx and/or NFR-xxx IDs
provenance:
  - source: "..."
    section: "..."
    excerpt: "..."
---
```

```
## BR-001: Short Business Rule Title

### Rule
Clear, unambiguous statement of the business rule.

### Rationale
Why this rule exists and what business context it reflects.

### Exceptions
Any known exceptions to this rule.
```

---

## Architecture Decision (discovery/artifacts/architecture/ARCH-xxx.md)

Architecture decisions remain as individual files. These ADRs supplement the comprehensive architecture document at `discovery/baseline/architecture/`. Early in a project, the baseline architecture document is the primary reference; ADRs capture individual decisions and their rationale as they are made. Over time, ADRs become increasingly authoritative because they carry the _why_ behind each choice — context that a monolithic architecture document often loses as it is updated.

```yaml
---
id: ARCH-001
title: "Short decision title"
status: draft
related_features: [] # FEAT-xxx IDs
related_requirements: [] # FR-xxx and/or NFR-xxx IDs
provenance:
  - source: "..."
    section: "..."
    excerpt: "..."
---
```

```
## ARCH-001: Short Decision Title

### Context
What situation or constraint drives this decision.

### Decision
What was decided.

### Rationale
Why this approach was chosen over alternatives.

### Consequences
Tradeoffs, risks, and follow-on work that result from this decision.
```

---

## Change Set (discovery/change-sets/YYYY-MM-DD-call-name.md)

Change sets are produced by the Transcript Processor and consumed by the Build Updater.

Entries targeting embedded entities (REQ, UC, GAP) include a `location` field that tells the Build Updater which file contains them. Entries targeting BR or ARCH do not need a `location` — those are always standalone files.

```yaml
---
source_transcript: "transcripts/YYYY-MM-DD-call-name.md"
date: YYYY-MM-DD
processed_by: transcript-processor
---
```

```
## Changes

### Modifications
- target: FR-015
  location: FEAT-003              # Feature ID (or "_cross-cutting") that contains this entity
  field: acceptance_criteria
  reason: "Client clarified scope"
  new_value: "..."
  provenance: { source: "...", timestamp: "...", excerpt: "..." }
  resolves: GAP-008               # Optional: GAP-xxx ID resolved by this change

- target: BR-002
  field: rule                     # No location needed — BR files are always standalone
  reason: "..."
  new_value: "..."
  provenance: { source: "...", timestamp: "...", excerpt: "..." }

### Additions
- type: requirement
  suggested_id: FR-027            # Use FR-xxx for functional, NFR-xxx for non-functional
  title: "..."
  parent_feature: FEAT-003        # Feature to embed into (or "_cross-cutting")
  description: "..."
  provenance: { source: "...", timestamp: "...", excerpt: "..." }

- type: use_case
  suggested_id: UC-012
  title: "..."
  parent_feature: FEAT-003
  actor: ACTOR-001
  description: "..."
  provenance: { source: "...", timestamp: "...", excerpt: "..." }

- type: gap
  suggested_id: GAP-033
  title: "..."
  parent_feature: FEAT-003        # Or "_cross-cutting" for cross-feature gaps
  severity: high
  gap_type: missing_info
  description: "..."
  related: [FEAT-003, FR-012]
  provenance: { source: "...", timestamp: "...", excerpt: "..." }

- type: business_rule
  suggested_id: BR-008
  title: "..."
  description: "..."
  provenance: { source: "...", timestamp: "...", excerpt: "..." }

### Decisions
- decision: "Description of what was decided"
  provenance: { source: "...", timestamp: "...", excerpt: "..." }
  affects: [FR-001, FEAT-003]
  resolves: GAP-005               # Optional

### Action Items
- action: "Description of action item"
  owner: "who"
  due: "when or 'not specified'"
  provenance: { source: "...", timestamp: "...", excerpt: "..." }

### New Gaps
- type: missing_info
  description: "..."
  parent_feature: FEAT-003        # Or "_cross-cutting"
  related: [FEAT-001, FR-014]
  provenance: { source: "...", timestamp: "...", excerpt: "..." }
```

---

## Gap Summary (discovery/\_gap-summary.md)

Produced and maintained by the Gap Analyzer. Lives at the build root alongside `_build-summary.md`.

**First two lines** (before any other content):

- `Updated: YYYY-MM-DD`
- `Current through: <change-set-filename>` — filename only, no path or extension, of the most recently applied change set. Omit this line if no change sets exist yet.

**Body:**

- **Gap statistics** — counts by type and severity; broken down by feature vs. cross-cutting
- **Priority matrix** — all open gaps sorted by severity and impact, with the feature or "\_cross-cutting" location for each
- **Suggested call agenda** — prioritized, actionable questions to ask the client, grouped thematically
- **Blocked artifacts** — artifacts that cannot progress until specific gaps are resolved

---

## Build Summary (discovery/\_build-summary.md)

Produced by the Discovery Analyst; updated by the Build Updater after change sets are applied.

Contains:

1. **Actor roster** — table of all actors with role and domain
2. **Feature inventory** — table of all features with status, requirement count, use case count, and open gap count
3. **Coverage matrix** — which source documents contributed to which features
4. **Provenance statistics** — artifact counts traced to each source document
5. **Confidence notes** — areas where source material was ambiguous or thin

---

## Build Update Log (discovery/\_update-log.md)

Produced by the Build Updater after applying one or more change sets. No frontmatter.

```
# Build Update Log

Generated: YYYY-MM-DD
Agent: build-updater

---

## Change Sets Applied

| File | Date | Source Transcript |
|------|------|-------------------|
| `discovery/change-sets/YYYY-MM-DD-name.md` | YYYY-MM-DD | `baseline/transcripts/...` |

---

## Modifications Applied

| Artifact | Location | Title | Status Before | Status After | Summary |
|----------|----------|-------|--------------|--------------|---------|
| FR-xxx | FEAT-xxx | Short title | draft | changed | One-line description |

---

## New Artifacts Created

| ID | Type | Title | Location | Resolves |
|----|------|-------|----------|---------|
| FR-xxx | requirement | ... | FEAT-xxx | GAP-xxx or — |
| UC-xxx | use_case | ... | FEAT-xxx | — |

---

## Gaps Resolved

| Gap ID | Location | Title | Resolution Summary |
|--------|----------|-------|-------------------|
| GAP-xxx | FEAT-xxx | ... | One-line summary |

---

## New Gaps Created

| Gap ID | Location | Title | Severity | Type | Related Artifacts |
|--------|----------|-------|----------|------|-------------------|
| GAP-xxx | FEAT-xxx | ... | medium | missing_info | FEAT-xxx, REQ-xxx |

---

## Cross-References Updated

| Artifact | Location | Change |
|----------|----------|--------|
| FEAT-001 `actors` | FEAT-001 | Added ACTOR-002 |

---

## Warnings

Numbered list of issues (ID conflicts, missing targets, ambiguous change-set entries, etc.). Omit section if none.

---

## Recommendation

Bullet list suggesting re-run of the **gap-analyzer** agent to refresh `discovery/_gap-summary.md` and the call agenda.
```
