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

This file defines the Key Performance Indicators (KPIs) for AIRE Build projects. It serves two audiences:

- **Client-facing** — demonstrates the value of the AIRE Build methodology versus traditional delivery approaches
- **Internal portfolio tracking** — enables 3Pillar to monitor and compare health across multiple AIRE Build projects

KPIs are organized into two layers:

- **Part 1: Process Health KPIs** — organized by AIRE Build phase, these measure _how well the methodology is being executed_. They are the primary tool for internal portfolio tracking and cycle-level health monitoring.
- **Part 2: Business Value KPIs** — organized by business outcome type, these measure _what the client actually got_. They are the primary tool for executive client reporting and ROI demonstration. Process Health KPIs feed directly into these.

Both layers reflect the AIRE Build core vision: _human-led, AI-amplified, responsibly governed._

---

# AIRE Build KPIs

![AIRE Build KPI Architecture](assets/svg/kpi-two-layer-model.svg)

## Part 1: Process Health KPIs

These five categories measure execution quality within the AIRE Build methodology. They are collected at natural AIRE Build process checkpoints (see KPI Collection Points below) and aggregated in the internal portfolio scorecard.

---

## Category 1: Discovery Efficiency

Measures how effectively the team translates inputs into a signed-off, complete requirement definition.

| ID  | KPI                              | Definition                                                                                                                                       | How to Measure                                                                   | Target              | Audience |
| --- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- | ------------------- | -------- |
| D01 | **Discovery Duration**           | Calendar days from kickoff to stakeholder sign-off on all Discovery artifacts                                                                    | Date of final sign-off minus project kickoff date                                | ≤ 15 business days  | Both     |
| D02 | **Time to Application Skeleton** | Calendar days from Discovery kickoff to a bootstrapped, deployable application skeleton in the repo                                              | Date of first successful CI/CD pipeline run on the skeleton branch               | By end of Discovery | Internal |
| D03 | **Prototype Coverage**           | Percentage of functional scope areas represented in the UI Prototype at Discovery sign-off                                                       | (Prototype screens covering agreed scope items ÷ total agreed scope items) × 100 | 100%                | Client   |
| D04 | **Discovery Sign-off Rate**      | Percentage of Discovery artifacts (Project Vision, UI Prototype, Functional Scope, Architecture) accepted by stakeholders on first formal review | (Artifacts accepted on first review ÷ total artifacts reviewed) × 100            | ≥ 80%               | Both     |

---

## Category 2: Build Cycle Performance

Measures delivery predictability and quality within each Build Cycle.

| ID  | KPI                             | Definition                                                                                     | How to Measure                                                                 | Target                 | Audience |
| --- | ------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ---------------------- | -------- |
| B01 | **Cycle Duration**              | Calendar days from Cycle Planning start to Wrap Up completion                                  | Date Wrap Up ends minus date Planning begins                                   | 10–15 business days    | Both     |
| B02 | **Cycle Scope Completion Rate** | Percentage of features planned in the Cycle Plan that are delivered and accepted at Handover   | (Features accepted at Handover ÷ features in Cycle Plan) × 100                 | ≥ 85%                  | Both     |
| B03 | **First-Pass Acceptance Rate**  | Percentage of delivered features accepted by stakeholders at Handover without requiring rework | (Features accepted without rework ÷ total features reviewed at Handover) × 100 | ≥ 80%                  | Client   |
| B04 | **Post-Cycle Defect Rate**      | Number of bugs reported per delivered feature within 30 days of deployment                     | Total defects filed ÷ total features deployed in cycle                         | ≤ 1 defect per feature | Both     |
| B05 | **Wrap Up Completion Rate**     | Percentage of open items from Build Workshops resolved before Handover                         | (Open items resolved ÷ total open items at end of last workshop day) × 100     | ≥ 90%                  | Internal |

---

## Category 3: AI-Amplified Delivery

Demonstrates the 10x delivery scaling enabled by the Principal Team + AI model versus traditional team structures. This is the primary client value story.

| ID  | KPI                                    | Definition                                                                                                                                           | How to Measure                                                                                                             | Target                                         | Audience |
| --- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | -------- |
| A01 | **Feature Throughput**                 | Number of accepted features delivered by the Principal Team per cycle                                                                                | Count of features accepted at Handover per cycle                                                                           | Establish baseline in Cycle 1; trend upward    | Client   |
| A02 | **Team Size Ratio**                    | Ratio of Principal Team headcount to the estimated headcount a traditional Scrum team would require to deliver the same scope                        | Principal Team size ÷ estimated equivalent traditional team size (assessed at Discovery sign-off)                          | ≤ 1:3 (Principal Team is ≤ one-third the size) | Client   |
| A03 | **AI Contribution Rate (Code)**        | Percentage of production code commits that include an AI co-author trailer (e.g. `Co-Authored-By: Claude`) — a proxy for AI-assisted coding activity | Automated: GitHub Action counts commits with an AI co-author trailer vs. total commits on the cycle branch; run at Wrap Up | ≥ 70%                                          | Internal |
| A04 | **Cycle-over-Cycle Throughput Growth** | Percentage change in Feature Throughput (A01) from one cycle to the next, reflecting team learning and AI tooling maturity                           | ((Cycle N throughput − Cycle N−1 throughput) ÷ Cycle N−1 throughput) × 100                                                 | Positive trend after Cycle 2                   | Internal |

---

## Category 4: Learning and Decision Velocity

Directly aligned to the AIRE Vision's core measurement shift: from traditional velocity to _"Learning and Decision Velocity"_ — minimizing the time from a question to a committed action.

| ID  | KPI                                      | Definition                                                                                                                   | How to Measure                                                                  | Target                                 | Audience |
| --- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | -------------------------------------- | -------- |
| L01 | **Open Item Resolution Time**            | Average business days from an open item being raised in a workshop to a stakeholder decision being recorded                  | Sum of resolution days for all open items ÷ total open items per cycle          | ≤ 2 business days                      | Both     |
| L02 | **Workshop Stakeholder Attendance Rate** | Percentage of planned workshop sessions where all required stakeholders were present                                         | (Sessions with full attendance ÷ total planned sessions) × 100                  | ≥ 90%                                  | Internal |
| L03 | **Context Currency**                     | Business days since any living context document (`context-solution/`, `context-project/`, `context-house/`) was last updated | Calculated from the most recent git commit touching a context directory         | ≤ 5 business days during active cycles | Internal |
| L04 | **Prototype Iteration Rate**             | Average number of meaningful UI Prototype revisions per workshop day during Discovery                                        | Total prototype commits with functional changes ÷ total Discovery workshop days | ≥ 3 per workshop day                   | Internal |

---

## Category 5: Quality and Security

Measures production readiness and adherence to AIRE Build's Security-First Design principle.

| ID  | KPI                          | Definition                                                                                                               | How to Measure                                                                                                 | Target                                           | Audience |
| --- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | -------- |
| Q01 | **Automated Test Coverage**  | Percentage of production code covered by automated unit and integration tests at the end of each Wrap Up                 | Code coverage report generated during CI/CD pipeline                                                           | ≥ 80%                                            | Both     |
| Q02 | **Security Rule Compliance** | Percentage of AIRE Build security rules (from `security/rules/`) passing in automated scanning before each deployment    | (Passing rules ÷ total applicable rules) × 100                                                                 | 100% — no deployment with open critical findings | Both     |
| Q03 | **Scope Stability Index**    | Percentage of features defined during Discovery that remain in scope and unchanged through all Build Cycles              | (Discovery features delivered as originally scoped ÷ total Discovery features) × 100; tracked at project close | ≥ 70% (reflects Discovery quality)               | Client   |
| Q04 | **CI/CD Pipeline Health**    | Percentage of main branch commits that pass all automated checks (lint, test, security scan) without manual intervention | (Green pipeline runs ÷ total pipeline runs) × 100                                                              | ≥ 95%                                            | Internal |

---

## Part 2: Business Value KPIs

These four categories measure the business outcomes delivered to the client. They translate Process Health KPIs into the language of executive stakeholders — cost, revenue, risk, and efficiency. Each KPI includes the Process Health KPIs that provide its underlying data.

The **Baseline → Target → Actual** model applies here: capture the client's pre-AIRE baseline at Discovery, set a target at cycle planning, and record the actual at project close or the agreed measurement point. The delta is the client's ROI story.

---

### Revenue Impact

Demonstrates how AIRE Build accelerates the client's ability to generate or protect revenue.

| ID    | KPI                          | Definition                                                                                                                        | Baseline Source                                                        | Process KPIs That Feed This | Audience |
| ----- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | --------------------------- | -------- |
| V-R01 | **Time to Market**           | Calendar weeks from project kickoff to first production deployment                                                                | Estimated weeks using traditional delivery (from Discovery)            | D01, B01                    | Client   |
| V-R02 | **Features per Cycle**       | Number of accepted features delivered per Build Cycle, trended over the engagement                                                | Client's prior delivery baseline (if available) or Cycle 1 as baseline | A01, A04                    | Client   |
| V-R03 | **New Capabilities Enabled** | Count of net-new product capabilities (features, integrations, user flows) delivered that were not possible before the engagement | Zero at kickoff                                                        | B02, Q03                    | Client   |

---

### Cost Avoidance

Quantifies how the Principal Team + AI model reduces the cost of delivery versus traditional approaches.

| ID    | KPI                       | Definition                                                                                          | Baseline Source                                                                            | Process KPIs That Feed This | Audience |
| ----- | ------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | --------------------------- | -------- |
| V-C01 | **Dev Hours per Feature** | Average engineering hours invested per accepted feature                                             | Estimated hours using a traditional Scrum team (from Discovery, using A02 team size ratio) | A01, A02, A03               | Client   |
| V-C02 | **Rework Cost Avoidance** | Estimated engineering hours saved by high first-pass acceptance (B03) versus an assumed rework rate | Industry baseline: ~20% of features require rework                                         | B03, B05                    | Client   |
| V-C03 | **QA Automation Savings** | Estimated manual QA hours eliminated per cycle by automated test coverage and CI/CD pipeline health | Manual QA hours at project start (if measurable)                                           | Q01, Q04                    | Internal |

---

### Risk Reduction

Shows how AIRE Build's Security-First Design and quality practices reduce client exposure.

| ID     | KPI                                        | Definition                                                                                         | Baseline Source                                        | Process KPIs That Feed This | Audience |
| ------ | ------------------------------------------ | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | --------------------------- | -------- |
| V-Ri01 | **Critical Vulnerabilities at Deployment** | Count of open critical security findings at each production deployment                             | Pre-AIRE security posture (if known) or zero as target | Q02                         | Both     |
| V-Ri02 | **Production Incidents per Cycle**         | Count of production incidents (P1/P2) within 30 days of each cycle deployment                      | Client's prior incident rate (if available)            | B04, Q01, Q04               | Client   |
| V-Ri03 | **Compliance Gap Closure**                 | Number of compliance requirements or security rules brought into conformance during the engagement | Open gaps at project start                             | Q02                         | Client   |

---

### Operational Efficiency

Measures the improvement in the client's delivery system — pipeline health, review throughput, and deployment cadence.

| ID    | KPI                                   | Definition                                                                         | Baseline Source                                       | Process KPIs That Feed This | Audience |
| ----- | ------------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------- | --------------------------- | -------- |
| V-O01 | **Deployment Frequency**              | Number of production deployments per Build Cycle                                   | Client's prior deployment cadence                     | Q04, B02                    | Both     |
| V-O02 | **Change Lead Time**                  | Average calendar days from a feature being planned to it reaching production       | Client's prior lead time (if available)               | B01, B02                    | Both     |
| V-O03 | **Developer Productivity Multiplier** | Ratio of features delivered per engineer versus the estimated traditional baseline | Estimated traditional output from A02 team size ratio | A01, A02, A03, A04          | Client   |

---

# Using These KPIs

## For Client Reporting

Use Part 2 (Business Value KPIs) as the primary client-facing reporting layer in cycle reviews and executive presentations. Translate the underlying Process Health KPIs into business impact statements:

- **D01 + B01 → V-R01** — "We went from kickoff to production in X weeks — versus the Y weeks a traditional team would have required."
- **A01 + A02 → V-C01 / V-O03** — "We delivered Z features with a team one-third the size — saving an estimated $N in delivery cost."
- **B02 + B03 → V-C02** — "95% first-pass acceptance rate — minimal rework, predictable scope delivery."
- **Q02 → V-Ri01** — "Zero critical vulnerabilities at every deployment, enforced automatically by our security pipeline."
- **A04 → V-R02** — "Feature throughput grew cycle-over-cycle as the team and AI tooling matured."

For operational cycle reviews, also present the relevant Process Health KPIs (Categories 1–5) to give stakeholders visibility into execution health.

## For Internal Portfolio Tracking

Track all KPIs in a per-project scorecard (see `build-cycles/<cycle-id>/cycle-plan.md` for the per-cycle data collection point). Aggregate across projects to identify:

- Which teams are achieving the highest AI Contribution Rate (A03) and what practices drive it
- Where Open Item Resolution Time (L01) is high, indicating stakeholder engagement issues
- Cycle-over-Cycle Throughput Growth (A04) trends to benchmark team maturity with the methodology

## Baselines and Benchmarks

### Baseline → Target → Actual model

For every KPI — especially Business Value KPIs — record three values:

| Field        | When to Capture                    | What It Represents                                                                       |
| ------------ | ---------------------------------- | ---------------------------------------------------------------------------------------- |
| **Baseline** | Discovery sign-off                 | The client's starting point before AIRE Build (use estimates if actuals are unavailable) |
| **Target**   | Cycle 1 Planning                   | The improvement the team commits to delivering by project close                          |
| **Actual**   | At the designated collection point | What was actually achieved                                                               |

The delta between Baseline and Actual is the client's ROI story. Without a baseline, the target and actual are data points without context.

### Process Health targets

The Process Health KPI targets (≥ 80%, ≤ 15 days, etc.) are starting benchmarks based on early AIRE Build experience. Teams should:

1. Record actuals for every cycle from Cycle 1 onward
2. Review targets at the end of each project and propose adjustments
3. Contribute updated benchmarks back to this document via a PR following the contribution process in `CONTRIBUTING.md`

---

# KPI Collection Points

Each KPI maps to a natural collection point in the AIRE Build process:

| Phase                     | Collection Point                   | KPIs to Record                                              |
| ------------------------- | ---------------------------------- | ----------------------------------------------------------- |
| Discovery — Sign-off      | After stakeholder sign-off meeting | D01, D02, D03, D04                                          |
| Build Cycle — Planning    | When Cycle Plan is finalized       | B01 start date                                              |
| Build Cycle — Workshops   | Daily, at afternoon cleanup        | L01 (open items), L02 (attendance), L04 (prototype commits) |
| Build Cycle — Wrap Up     | Before Handover meeting            | B02, B03, B05, A03, Q01, Q04                                |
| Build Cycle — Handover    | At Handover meeting                | B01 end date                                                |
| Post-Deployment (30 days) | 30 days after each deployment      | B04                                                         |
| Project Close             | After final deployment             | A01, A02, A04, Q03                                          |
