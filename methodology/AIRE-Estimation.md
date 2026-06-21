---
copyright: "Copyright © 2026 3Pillar Global, Inc."
license: "Proprietary - 3Pillar Background IP"
date: "2026-03-17"
component: "3Pillar AIRE Build Methodology"
legal_notice: |
  PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY

  Component: 3Pillar AIRE Build Methodology
  Copyright © 2026 3Pillar Global, Inc. All Rights Reserved.

  This file contains 3Pillar Pre-Existing Materials. When used in client deliveries, this component is licensed pursuant to the Master Services Agreement between 3Pillar Global and the client.

  USE RESTRICTIONS:
  Unauthorized use, reproduction, or distribution is strictly prohibited.
---

# About this file

This file defines the AIRE Build estimation methodology. It covers feature sizing, cycle capacity planning, project-level scope estimation, and how AI assistance factors into estimates. The intended audience is the Principal Team and 3Pillar engagement leads.

AIRE Build deliberately replaces story points and velocity tracking with an approach grounded in the actual unit of AIRE delivery: **the Workshop Day**.

---

# AIRE Build Estimation

![AIRE Build Estimation: feature sizing scale and cycle capacity](assets/svg/estimation-capacity-model.svg)

## The Unit: Workshop Days

Story points measure abstract effort. AIRE Build measures against the real constraint: **how many workshop days does a feature consume?**

A **Workshop Day** is one full day of a Build Workshop — morning collaborative session with stakeholders, afternoon cleanup and refinement by the Principal Team. It is the natural unit of AIRE Build delivery because:

- The AIRE Build team work in parallel during workshops
- Stakeholder availability gates progress
- The cycle structure is built around 4 workshop days

Estimates are expressed in Workshop Days (WD), not hours or points.

---

## Feature Sizing

Size each feature using the scale below. Sizing is done collaboratively by the Principal Team during Cycle Planning, led by the implementation-domain Principal with input from the other Principals.

| Size   | Workshop Days | What it means                           | Typical examples                                                                                                                       |
| ------ | ------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **XS** | 0.5           | Completable in a single morning session | Static informational page, simple config toggle, display-only component, minor UI tweak                                                |
| **S**  | 1             | One full workshop day                   | Simple form with validation, read-only list/table view, basic CRUD screen with no complex business rules                               |
| **M**  | 2             | Two workshop days                       | Feature with meaningful business logic, screen with role-based behavior, lightweight external API integration, multi-state UI flow     |
| **L**  | 3–4           | Three to four workshop days             | Complex multi-step workflow, significant third-party integration, reporting or analytics feature, feature spanning multiple user roles |
| **XL** | > 4           | **Must be decomposed**                  | Any feature that cannot fit within one cycle — break into M or L features before the Cycle Plan is finalized                           |

### Sizing Rules

1. **Size the feature as scoped in the Cycle Plan** — not the full long-term vision of the feature. A feature scoped narrowly for one cycle is smaller than the same feature scoped broadly.
2. **Size for the Principal Team working with AI** — see [AI Sizing Adjustment](#ai-sizing-adjustment) below.
3. **When in doubt, size up** — undersized features cause scope failures at Handover. It is better to deliver more than planned than to miss committed scope.
4. **XL features block planning** — do not finalize a Cycle Plan that contains an XL feature. Decompose first.

---

## AI Sizing Adjustment

AI assistance changes the effective cost of implementation. When the implementation-domain Principal determines that AI can handle the bulk of the implementation for a feature — generating code, transferring Figma screens to components, writing tests — the feature may be sized **one step smaller** than it would be without AI.

| Condition                                                                    | Adjustment                                                                          |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Standard UI component from a Figma screen with an established design system  | Size down one step                                                                  |
| CRUD feature following an established pattern already in the codebase        | Size down one step                                                                  |
| Novel integration, new architectural pattern, or no prior codebase precedent | No adjustment — AI provides assistance but the Principal Team still drives the work |
| Feature with complex, domain-specific business logic                         | No adjustment — AI cannot substitute for domain reasoning                           |

The implementation-domain Principal documents which features received an AI adjustment in the Cycle Plan. This feeds [KPI A03](AIRE-KPIs.md) over time.

---

## Cycle Capacity

Each Build Cycle contains **4 workshop days**. Not all 4 are available for planned feature delivery:

| Allocation           | Workshop Days | Reason                                                                    |
| -------------------- | ------------- | ------------------------------------------------------------------------- |
| Planned feature work | **3**         | Committed delivery capacity                                               |
| Buffer               | **1**         | Open items, scope adjustments, integration work surfaced during workshops |

**Total planned capacity per cycle: 3 Workshop Days**

This means a typical cycle holds:

- 1 L feature (3 WD), or
- 1 M + 1 S feature (3 WD), or
- 3 S features (3 WD), or
- 1 M + 2–3 XS features (2.5–3 WD), or
- any equivalent combination totalling ≤ 3 WD

### Why a 1-day buffer?

Workshop Day 1 of each cycle typically runs slower — the team re-aligns on context, reviews open items from Preparation, and confirms scope. Open items always surface during workshops that require afternoon follow-up beyond what was planned. The buffer absorbs this without sacrificing committed scope.

If the buffer is consistently unused, the team is under-committing and should increase planned capacity. Track this through [KPI B02](AIRE-KPIs.md).

---

## The Cycle Plan Estimate

The Cycle Plan (`build-cycles/<cycle-id>/cycle-plan.md`) must include a sizing entry for each planned feature. Use this format:

```
| Feature | Size | WD | AI Adjustment | Notes |
|---|---|---|---|---|
| User login with MFA | S | 1 | No | New auth pattern — no prior codebase precedent |
| Dashboard summary view | M | 2 | Yes (sized down from L) | Figma screens ready; follows established card pattern |
| Export to CSV | XS | 0.5 | Yes (sized down from S) | Standard pattern used in Cycle 2 |
| **Total** | | **3.5** | | Over capacity — descope or resize before finalising |
```

If the total exceeds 3 WD, descope or resize before the plan is finalized. The scope-and-acceptance Principal leads the descoping decision in consultation with the Principal Team.

---

## Project-Level Estimation

At the end of Discovery, the team should produce a **rough project estimate** by sizing all features in the Functional Scope. This is used to:

- Set realistic client expectations on total cycle count
- Identify features that need decomposition before Build Cycles begin
- Inform engagement commercial planning

### How to produce the Discovery-level estimate

1. List all features from the Functional Scope
2. Size each feature using the same scale (XS / S / M / L / XL)
3. Apply AI adjustments where clearly applicable
4. Sum total Workshop Days across all features
5. Divide by 3 (planned capacity per cycle) to get a **minimum cycle count**
6. Add a **25% contingency** to account for scope that emerges during Build Cycles

```
Estimated cycles = (Sum of WD across all features ÷ 3) × 1.25
```

**Example:**

| Feature group                      | WD estimate |
| ---------------------------------- | ----------- |
| Authentication and user management | 3           |
| Dashboard and reporting            | 5           |
| Core workflow (4 features)         | 8           |
| Integrations (2 external systems)  | 6           |
| Admin and configuration            | 2           |
| **Total**                          | **24 WD**   |

Minimum cycles: 24 ÷ 3 = 8 cycles
With contingency: 8 × 1.25 = **~10 cycles**

### Discovery estimate accuracy

Discovery-level estimates are indicative, not commitments. They are based on a broad but shallow prototype. Expect individual feature estimates to shift as the team gains implementation experience in Cycles 1–2.

Revisit the project estimate at the end of each cycle and update if scope has changed materially.

---

## Improving Estimates Over Time

The team should calibrate estimates after each cycle during Wrap Up:

1. Compare planned WD to actual WD for each feature (based on where the team spent workshop time)
2. Note features that were consistently mis-sized — too large or too small
3. Adjust future sizing for similar features in the next Cycle Plan

Track Cycle Scope Completion Rate ([KPI B02](AIRE-KPIs.md)) and First-Pass Acceptance Rate ([KPI B03](AIRE-KPIs.md)) as lagging indicators of estimation accuracy. A low B02 over multiple cycles signals systematic under-sizing or over-commitment.

---

## Estimation in the prompt-cookbook

The [prompt-cookbook](prompt-cookbook.md) references High/Medium/Low complexity labels when scoping a Build Cycle. Map these to Workshop Day sizes as follows:

| Prompt-cookbook label | Workshop Day size |
| --------------------- | ----------------- |
| Low complexity        | XS or S           |
| Medium complexity     | M                 |
| High complexity       | L                 |

When using the scoping prompt, replace the H/M/L labels with explicit WD estimates in the Cycle Plan.
