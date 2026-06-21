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

This file defines the purpose, significance, data collection model, and outputs of the **AIRE Commercial Agent** — 3Pillar's automated KPI harvesting and reporting system for AIRE Build projects. It covers what the agent is, why it exists, what data it collects from GitHub project repositories, how that data is stored, and what reporting and client-facing outputs it enables.

This is a methodology document. It does not contain implementation code.

---

# The AIRE Commercial Agent

## What It Is

The AIRE Commercial Agent is an automated data collection and reporting system that continuously harvests KPI data from every active AIRE Build project repository on GitHub, stores it in a central database, and powers dashboards, client delivery reports, and commercial storytelling assets.

Every AIRE Build project repository is a structured source of truth — commits, branches, PRs, CI/CD pipelines, cycle plans, and artifacts all carry measurable signals about delivery performance. The Commercial Agent reads those signals automatically, eliminating manual tracking and creating a persistent, cross-project record of AIRE Build performance data.

The agent operates in the background across the entire AIRE Build project portfolio. Individual teams do not manage it — they simply follow AIRE Build conventions (branch naming, commit trailers, structured Cycle Plans) and the agent collects the data automatically.

---

## Why It Exists: Commercial Significance

### The problem it solves

AIRE Build makes bold claims: a 3-person Principal Team delivers faster and at higher quality than a traditional Scrum team of 8–12. AI assistance multiplies output by 10x. Security is enforced from Day 0. These claims are central to every AIRE Build client engagement and every new business proposal.

Without data, these claims rest on narrative. With the Commercial Agent, they rest on evidence collected from real projects.

### The strategic value to 3Pillar

| Value                       | Description                                                                                                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Evidence-based sales**    | Proposals backed by real benchmark data: "Our AIRE Build teams average X features per cycle at Y% AI contribution across Z projects."                        |
| **Client confidence**       | Clients see their project's KPIs in context — not just "we're doing well" but "we're performing above the portfolio benchmark."                              |
| **Portfolio visibility**    | Delivery leadership sees all active AIRE Build projects in one view — health, velocity, risk — without asking each team for status updates.                  |
| **Methodology improvement** | Aggregate data reveals which practices drive higher throughput, lower defect rates, and faster decision velocity — informing methodology updates.            |
| **Automated reporting**     | Cycle reports and client dashboards are generated from real data, not assembled manually. This is itself a demonstration of AIRE Build's AI-native approach. |
| **Institutional memory**    | Every completed project contributes to a growing benchmark dataset that makes future estimates more accurate and future proposals more credible.             |

### The client value

Clients investing in AIRE Build receive something no traditional delivery methodology provides: a continuous, data-driven view of their investment's return. The Commercial Agent makes the following visible in near real-time:

- How many features were delivered this cycle versus planned (B02)
- What percentage of code was AI-generated (A03)
- How quickly their own team resolved open items — a measure of their engagement quality (L01)
- How the current project compares to 3Pillar's AIRE Build portfolio benchmark

This transforms the quarterly business review from a slideshow of subjective status into a data-driven performance review.

---

## Data Collection Model

The Commercial Agent collects data from three sources in every AIRE Build project repository:

### Source 1: GitHub API — Automated

Data collected without any manual input by the team, provided AIRE Build conventions are followed.

Cycle boundaries are tracked using **git tags** on the main branch, not cycle branches. At the end of each Wrap Up, the team applies a tag in the format `v{version}-build.{N}` (e.g., `v1.0.0-build.1`, `v1.0.0-build.2`). The Commercial Agent uses the timestamp delta between consecutive cycle tags to compute cycle-scoped metrics.

| KPI                                 | Data Source                                                                                               | Convention Required                                          |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| **B01** Cycle Duration              | Timestamp delta between consecutive `v*-build.N` tags on main                                             | Apply cycle-boundary tag at Wrap Up completion               |
| **A03** AI Contribution Rate (Code) | Count of commits with `Co-Authored-By:` AI trailer ÷ total commits between consecutive cycle tags on main | Claude Code commit convention (already in `CLAUDE.md`)       |
| **Q01** Automated Test Coverage     | Coverage report artifact published by CI/CD pipeline                                                      | Test coverage step in CI workflow (see `ci-provider.md`)     |
| **Q02** Security Rule Compliance    | Security scan results from CI/CD pipeline                                                                 | Security scanning step in CI workflow (see `ci-provider.md`) |
| **Q04** CI/CD Pipeline Health       | CI/CD pipeline run history on main branch (source depends on active CI provider)                          | Standard CI/CD pipeline (see `ci-provider.md`)               |
| **L03** Context Currency            | Latest commit timestamp on `context-solution/`, `context-project/`, `context-house/`                      | Standard AIRE Build repo structure                           |
| **B04** Post-Cycle Defect Rate      | GitHub Issues labeled `bug` opened after a cycle's deployment date                                        | Issue labeling convention: `bug`, `cycle-N`                  |
| **L01** Open Item Resolution Time   | GitHub Issues labeled `open-item` — time from open to close                                               | Issue labeling convention: `open-item`                       |
| **L04** Prototype Iteration Rate    | Commits touching `discovery/prototype/` during Discovery window                                           | Standard AIRE Build repo structure                           |

### Source 2: Structured Cycle Plan — Semi-Automated

The Cycle Plan document (`build-cycles/<cycle-id>/cycle-plan.md`) contains structured data that the agent parses. Teams must use the standard table format defined in [AIRE-Estimation.md](AIRE-Estimation.md).

| KPI                                        | Data Parsed from Cycle Plan                                                |
| ------------------------------------------ | -------------------------------------------------------------------------- |
| **A01** Feature Throughput                 | Count of features in the planned features table                            |
| **B02** Cycle Scope Completion             | Planned feature count vs. features marked delivered in the PR description  |
| **B05** Wrap Up Completion Rate            | Open items table in the Cycle Plan — items marked resolved before PR merge |
| **A04** Cycle-over-Cycle Throughput Growth | Derived from A01 across consecutive cycles                                 |

### Source 3: Manual Input — Human-Reported

A small set of KPIs cannot be derived from the repository. These are collected via a lightweight structured form submitted by the scope-and-acceptance Principal (Product Principal on the default configuration) at the end of each cycle and at Discovery sign-off.

| KPI                                | What is Reported                                                                          |
| ---------------------------------- | ----------------------------------------------------------------------------------------- |
| **D01** Discovery Duration         | Discovery sign-off date                                                                   |
| **D03** Prototype Coverage         | % of functional scope covered by the UI Prototype at sign-off                             |
| **D04** Discovery Sign-off Rate    | Which artifacts were accepted on first review                                             |
| **B03** First-Pass Acceptance Rate | Which features required rework before Handover acceptance                                 |
| **L02** Workshop Attendance Rate   | % of sessions with full required stakeholder attendance                                   |
| **A02** Team Size Ratio            | Estimated equivalent traditional team size (entered once per project)                     |
| **Q03** Scope Stability Index      | Entered at project close: how many Discovery features were delivered as originally scoped |

Manual inputs are submitted to the central database via a structured intake form — not free-text — to ensure data consistency across projects.

---

## The Central Database

The Commercial Agent stores all collected data in a central database shared across all AIRE Build projects. The conceptual data model is organized around projects, cycles, features, and measurements.

### Core entities

**Project**
Represents one AIRE Build client engagement. Attributes include client name, project name, start date, Principal Team composition, and GitHub repository reference.

**Cycle**
Represents one Build Cycle within a project. Linked to a project. Attributes include cycle number, planned start and end dates, actual start and end dates, and the cycle-boundary tag (e.g. `v1.0.0-build.2`).

**Feature**
Represents one feature scoped in a Cycle Plan. Linked to a cycle. Attributes include feature name, estimated size (WD), AI adjustment applied, delivered (yes/no), and accepted on first pass (yes/no).

**Measurement**
Represents one recorded KPI value. Linked to a project and optionally a cycle. Attributes include KPI ID (e.g. `B02`), baseline (pre-AIRE value captured at Discovery), target (committed improvement), actual (delivered value), collection timestamp, and source (automated / parsed / manual). The delta between baseline and actual is the client's ROI evidence.

### Cross-project aggregation

The database enables queries that no single project repository can answer:

- Portfolio-wide average Feature Throughput (A01) by cycle number — shows the typical learning curve
- Distribution of AI Contribution Rates (A03) across all teams — identifies high-performing practices
- Correlation between Open Item Resolution Time (L01) and Cycle Scope Completion (B02) — quantifies the cost of slow stakeholder decisions
- Benchmark ranges for each KPI — used to contextualize individual project performance

### Process Health KPIs → Business Value KPIs

The central database stores Part 1 Process Health KPIs as the raw data layer. The agent derives Part 2 Business Value KPIs from them using the transformation logic defined in [AIRE-KPIs.md](AIRE-KPIs.md). This two-layer model is what makes the VDA and Benchmark Report compelling to executive audiences.

| Business Value KPI                                | Derived From          | Business Outcome                                          |
| ------------------------------------------------- | --------------------- | --------------------------------------------------------- |
| **V-R01** Time to Market                          | D01 + B01             | Weeks from kickoff to production vs. traditional baseline |
| **V-R02** Features per Cycle                      | A01 + A04             | Delivery velocity trended over the engagement             |
| **V-C01** Dev Hours per Feature                   | A01 + A02 + A03       | Cost per feature vs. estimated traditional team cost      |
| **V-C02** Rework Cost Avoidance                   | B03 + B05             | Engineering hours saved by high first-pass acceptance     |
| **V-Ri01** Critical Vulnerabilities at Deployment | Q02                   | Security risk exposure at each production release         |
| **V-Ri02** Production Incidents per Cycle         | B04 + Q01 + Q04       | Post-deployment stability                                 |
| **V-O01** Deployment Frequency                    | Q04 + B02             | Deployments per cycle vs. client's pre-AIRE cadence       |
| **V-O03** Developer Productivity Multiplier       | A01 + A02 + A03 + A04 | Output per engineer vs. traditional team baseline         |

---

## Outputs

### 1. Internal Portfolio Dashboard

A real-time view of all active AIRE Build projects for 3Pillar delivery leadership. Shows:

- Project health status (green / amber / red) based on KPI thresholds from [AIRE-KPIs.md](AIRE-KPIs.md)
- Cycle completion rates and current cycle status across all projects
- AI Contribution Rate trends — which teams are maximizing AI leverage
- Flagged projects where KPIs indicate engagement risk (e.g. low stakeholder attendance, low scope completion)

### 2. Client-Facing Cycle Report

Generated automatically at the end of each cycle using data from the central database. Replaces manually assembled status reports. Contains:

- Cycle summary: planned vs. delivered features, cycle duration
- KPI scorecard for the cycle with trend vs. prior cycles
- AI contribution highlight: features delivered with AI assistance
- Quality indicators: test coverage, security compliance
- Open items summary and resolution time

The report is generated from a template populated with live data — the scope-and-acceptance Principal reviews and approves before sending.

### 3. Value Demonstration Asset

A client-facing document generated at project milestones (mid-project, project close, QBR) that tells the AIRE Build value story using the project's own data. It leads with **Business Value KPIs** — what the client actually got — and uses Process Health KPIs as supporting evidence. The transformation logic (how Part 1 feeds Part 2) is defined in [AIRE-KPIs.md](AIRE-KPIs.md).

**Business outcomes (lead with these):**

- **Time to Market** (V-R01): From kickoff to first production deployment in X weeks — vs. Y weeks estimated for a traditional team
- **Cost per feature** (V-C01): Principal Team of 3 delivered X features — saving an estimated $N vs. a traditional team of Y
- **Risk profile** (V-Ri01): Zero critical vulnerabilities at every deployment, enforced automatically
- **Deployment frequency** (V-O01): N production deployments per cycle — vs. client's pre-AIRE baseline

**Supporting process evidence:**

- AI amplification: A03 AI Contribution Rate trended from Cycle 1 to current (shows team maturity)
- Scope delivery: B02 Cycle Scope Completion Rate and B03 First-Pass Acceptance Rate
- Quality: Q01 test coverage, Q02 security compliance, B04 defect rate
- Decision velocity: L01 open item resolution time — how quickly the client team enabled delivery

This is the single most impactful commercial asset the Commercial Agent produces. It converts AIRE Build's methodology claims into client-specific, data-backed proof — grounded in the Baseline → Target → Actual model so the improvement delta is explicit.

### 4. Benchmark Report for Proposals

Used internally by 3Pillar during new business development. Aggregates anonymized data across all completed AIRE Build projects to produce benchmark ranges for Business Value KPIs. Enables proposal teams to write commitments in the language of business outcomes:

> "Based on our AIRE Build portfolio, teams of this scope and complexity typically reduce time-to-market by X weeks and cut per-feature delivery cost by Y% — delivering in 10–14 weeks what traditional teams take 24–32 weeks to ship."

---

## Integration in the AIRE Build Workflow

The Commercial Agent requires no ceremony from the Principal Team beyond following AIRE Build conventions. Its integration points are:

| When                                          | What happens                                                                                                                                      |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Every commit                                  | Agent records AI co-author trailer presence                                                                                                       |
| Every CI/CD pipeline run                      | Agent records test coverage and security scan results                                                                                             |
| Cycle Plan finalized                          | Agent parses the structured feature table                                                                                                         |
| Cycle-boundary tag applied (`v*-build.N`)     | Agent closes the cycle window, computes B01 duration and A03 AI Contribution Rate for the tag range                                               |
| End of cycle (scope-and-acceptance Principal) | Manual input form submitted for human-reported KPIs; pre-AIRE baseline values captured at project start feed the Baseline → Target → Actual model |
| Discovery sign-off                            | Manual input form submitted for Discovery KPIs                                                                                                    |
| Project close                                 | Final manual input: scope stability, team size ratio                                                                                              |

---

## Collection Trigger Points by AIRE Build Phase

Each data source fires at a specific point in the AIRE Build workflow. The full KPI-to-phase mapping is defined in [AIRE-KPIs.md](AIRE-KPIs.md); the table below shows when the Commercial Agent's three collection sources are triggered.

| AIRE Build Phase          | Collection Point                                   | Source                  | KPIs Collected                                                                   |
| ------------------------- | -------------------------------------------------- | ----------------------- | -------------------------------------------------------------------------------- |
| Discovery                 | After stakeholder sign-off meeting                 | Manual input            | D01, D02, D03, D04; pre-AIRE baseline values for Business Value KPIs             |
| Build Cycle — Planning    | When Cycle Plan is finalized                       | Semi-automated (parsed) | A01 planned count, B01 start date                                                |
| Build Cycle — Workshops   | Daily, at afternoon cleanup                        | Automated (GitHub API)  | L01 (open items), L02 (attendance), L04 (prototype commits)                      |
| Build Cycle — Wrap Up     | Cycle-boundary tag applied (`v*-build.N`)          | Automated (GitHub API)  | B01 end date, A03, Q01, Q04                                                      |
| Build Cycle — Wrap Up     | Scope-and-acceptance Principal submits intake form | Manual input            | B02, B03, B05                                                                    |
| Build Cycle — Handover    | After Handover meeting                             | Manual input            | Q02 confirmed                                                                    |
| Post-Deployment (30 days) | 30 days after each deployment                      | Automated (GitHub API)  | B04                                                                              |
| Project Close             | After final deployment                             | Manual input            | A01 final, A02, A04, Q03; actual values for Business Value KPI delta calculation |

---

## Prerequisites for Accurate Data Collection

The following conventions must be in place for the Commercial Agent to collect data reliably. These are standard AIRE Build practices — the agent depends on them, not the other way around.

| Convention                                                                            | Why it matters for the agent                                                              |
| ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Cycle-boundary tag applied at Wrap Up (`v{version}-build.{N}`, e.g. `v1.0.0-build.1`) | Enables accurate cycle duration (B01) and scoped commit analysis (A03)                    |
| All AI-assisted commits use the `Co-Authored-By:` trailer                             | Enables automated AI Contribution Rate (A03)                                              |
| Cycle Plan uses the standard feature table format from `AIRE-Estimation.md`           | Enables automated feature count and scope completion                                      |
| GitHub Issues used for open items and bugs with standard labels                       | Enables automated L01 and B04 collection                                                  |
| CI/CD pipeline publishes test coverage and security scan artifacts                    | Enables automated Q01 and Q02 collection                                                  |
| Scope-and-acceptance Principal submits the end-of-cycle intake form                   | Completes the KPI record for human-reported metrics and Baseline → Target → Actual values |

---

## Relationship to Other Methodology Documents

| Document                                 | Relationship                                                                                                     |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| [AIRE-KPIs.md](AIRE-KPIs.md)             | Defines the KPIs the Commercial Agent collects and reports                                                       |
| [AIRE-Estimation.md](AIRE-Estimation.md) | Defines the Cycle Plan feature table format the agent parses                                                     |
| [AIRE-Build.md](AIRE-Build.md)           | Defines the phases and conventions the agent depends on                                                          |
| [AIRE-Artifacts.md](AIRE-Artifacts.md)   | Defines the artifact locations the agent monitors                                                                |
| `.ai/agents/`                            | The Commercial Agent is a future addition to the agent roster — implementation follows this methodology document |
