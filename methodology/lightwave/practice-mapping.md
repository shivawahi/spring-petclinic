# Lightwave → AIRE Build Practice Mapping

> **Status:** Working draft — expected to evolve as practices are implemented and validated on real engagements.
> **Context:** AIRE Build is positioned as the AI-native delivery tier within Lightwave. This document explicitly maps every Lightwave standard practice to its AIRE Build equivalent — superseded, carried forward, embedded, or additive — so that LCMs, Client Partners, and Leadership can see exactly how governance is covered.

## Sources

| Source                                                      | What It Covers                                                            |
| ----------------------------------------------------------- | ------------------------------------------------------------------------- |
| Lightwave Practices Configuration (UPP Deal Flow & Ramp Up) | Complete practice list with Mandatory/Recommended/Optional ratings        |
| Lightwave AccelerAI deck (July 2025)                        | Four pillars, opportunity flow, governance instruments, AccelerAI layer   |
| Lifecycle Management Site (Google Sites)                    | Site structure, linked artifacts, governance training                     |
| HelixAI Agentic Governance proposal (deck only)             | 6-block composable practice architecture concept, signal-based monitoring |

### Additional Sources Needed

The following would strengthen this mapping — all are linked from the Lifecycle Management Site:

- [ ] **Communication Plan template** — to validate GOV-03 mapping and understand what cadences/stakeholders are tracked
- [ ] **Account Health training deck** ("How to Assign Account Health") — to understand the 5 dimensions and scoring methodology for PDHI gap analysis
- [ ] **2025 Practices Roles slides** — full Lightwave role definitions for comparison against Principal Team model
- [ ] **Client Satisfaction Survey slides** — to understand feedback collection mechanism for Client Survey gap
- [ ] **Engage training recordings** (2 decks) — to understand the business system that AIRE Build doesn't integrate with
- [ ] **Practice Standards sub-page** — may contain governance cadence definitions not on the main page
- [ ] **Account Plan template** — to understand the quarterly LCM + PD alignment artifact

---

## Background

AIRE Build is an advanced maturity tier of Lightwave — "Lightwave AI-Native Build." It replaces many standard Lightwave practices with fundamentally different approaches (Principal Teams, workshop-driven cycles, AI-amplified delivery), while others are carried forward or deferred to activate at scale.

### Lightwave's Four Pillars

From the AccelerAI deck (July 2025):

| Pillar                            | Lightwave Description                                                  | AIRE Build Equivalent                                                  |
| --------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| **1. Alignment**                  | Day-one alignment on roles and responsibilities                        | Discovery + `context-project/roles.md` + PROJECT-KICKOFF-CHECKLIST     |
| **2. Understanding & Evaluation** | Deep understanding of client processes; enhance, fill gaps, or replace | Discovery (deeper: prototype, architecture, functional scope)          |
| **3. Agile Expertise**            | Agile foundations for high-performing teams; not framework-specific    | AIRE Build methodology (supersedes — post-Scrum, AI-native)            |
| **4. Governance**                 | Daily, monthly, quarterly reviews; consistency through execution       | Partially in KPIs + Continuous Layer; partially additive (see catalog) |

### Lightwave's Governance Framework (from AccelerAI deck)

Governance has four named components and three cadence layers:

| Component                            | Description                                                                   | AIRE Build Status                                                                                                        |
| ------------------------------------ | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **Communication Plans**              | Documented flows, stakeholders, tools, team norms                             | **Additive (GOV-03)** — redundant for 3-person team                                                                      |
| **Regular Check-in Cadence**         | Tactical, alignment, and strategic check-ins that flex based on project needs | **Partially embedded** — workshops are the tactical cadence; alignment and strategic check-ins are **additive**          |
| **Account Health Management**        | Reviews of risks, backlog, team health — proactive risk detection             | **Partially mapped** — AIRE KPIs cover delivery risk and backlog health; team health and revenue risk are **not mapped** |
| **Client Satisfaction**              | Live meetings + bi-annual surveys                                             | **Not mapped**                                                                                                           |
| **Documentation of Core Agreements** | Documented agreements between client and 3Pillar                              | **Embedded** — Functional Scope, Architecture, Cycle Plans serve this function                                           |

#### Account Health: 5 Dimensions (tracked in Engage)

| Dimension          | AIRE Build Coverage                                            |
| ------------------ | -------------------------------------------------------------- |
| **Team Building**  | Not addressed — Principal Team model assumes team is stable    |
| **Team Health**    | Not addressed — no team health metric                          |
| **Backlog Health** | Partially — B02 (Scope Completion), L01 (Open Item Resolution) |
| **Delivery Risk**  | Covered — B02, B03, B04, Q01, Q02, Q04                         |
| **Revenue Risk**   | Not addressed — above the delivery layer                       |

### Lightwave's Opportunity Flow (from AccelerAI deck)

```
Qualifying → Solutioning → Proposing → Negotiating/Closing → Delivery
```

Solutioning produces 4 artifacts that hand off to delivery:

| Artifact                     | Purpose                              | AIRE Build Intake                                  |
| ---------------------------- | ------------------------------------ | -------------------------------------------------- |
| **Solution Document**        | Technical approach + roles required  | Lands in `context-solution/` as Discovery input    |
| **Engagement Configuration** | Vital information for kick-off       | Maps to QUICKSTART + `context-project/` setup      |
| **Team Profile/Construct**   | Roles and details for the right team | Maps to `context-project/roles.md`                 |
| **Estimation Template**      | Level-of-work estimate               | AIRE re-estimates in Discovery using Workshop Days |

**Gap:** AIRE Build assumes these artifacts exist as inputs but doesn't define the formal intake process from Sales/Solutioning. The handoff is implicit — the repo is created, context is populated, and Discovery begins. There's no defined checkpoint that validates "what was sold = what we're about to build."

### Lightwave's Engagement Management Instruments (from AccelerAI deck)

| Instrument              | Cadence    | Tracked In            | AIRE Build Status                           |
| ----------------------- | ---------- | --------------------- | ------------------------------------------- |
| **Communication Plans** | Ongoing    | Document              | **Additive (GOV-03)**                       |
| **Account Health**      | Continuous | Engage (5 dimensions) | **Partially mapped** (2 of 5 dimensions)    |
| **Account Artifacts**   | Ongoing    | Engage directory      | **Not mapped** — AIRE uses repo, not Engage |
| **Account Plan**        | Quarterly  | LCM + PD jointly      | **Not mapped**                              |
| **Client Survey**       | Bi-annual  | Survey process        | **Not mapped**                              |

### AccelerAI Layer (Lightwave's AI Add-On)

The AccelerAI deck (July 2025) adds four AI capabilities to Lightwave:

| Capability                               | AIRE Build Comparison                                                                      |
| ---------------------------------------- | ------------------------------------------------------------------------------------------ |
| Training for Rapid Adoption              | AIRE embeds AI into the methodology — not a training add-on but the operating model itself |
| Robust Security for Confident Innovation | AIRE's Security-First Design + Q02 KPI (stronger)                                          |
| Strategic Governance for Compliance      | AIRE's AI Principal governance role covers this for AI products                            |
| Empowering with Advanced AI Tools        | AIRE's entire delivery model is AI-native — not tools bolted on                            |

**Key difference:** AccelerAI bolts AI capabilities onto the existing Lightwave model. AIRE Build IS an AI-native model — fundamentally different delivery structure, not an upgrade layer.

---

### Why This Mapping Matters

Without it:

- An LCM looking at an AIRE engagement doesn't know which Lightwave practices still apply
- A Client Partner can't tell whether governance is covered or dropped
- Portfolio leadership can't compare AIRE engagements against standard Lightwave engagements
- The Deal Flow → Delivery handoff (what's sold = what's delivered) isn't bridged

### The Core Premise

The 3-person Principal Team operating in Build Cycles is the universal. Everything beyond that is additive — it activates when scale or organizational distance makes it necessary.

---

# Complete Lightwave → AIRE Build Practice Mapping

Each Lightwave practice is classified as one of:

| Status              | Meaning                                                                                |
| ------------------- | -------------------------------------------------------------------------------------- |
| **Superseded**      | AIRE Build replaces this with something fundamentally different                        |
| **Carried Forward** | AIRE Build has a direct equivalent, possibly renamed or adapted                        |
| **Embedded**        | The practice is built into AIRE's structure rather than being a separate activity      |
| **Additive**        | Covered in the [Additive Practice Catalog](additive-practices.md) — activates at scale |
| **Not Mapped**      | Lightwave practice with no current AIRE equivalent — true gap                          |

---

## Requirements Practices

| Lightwave Practice | LW Standard        | AIRE Status         | AIRE Equivalent                        | Notes                                                                                                                                                                         |
| ------------------ | ------------------ | ------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Product Backlog    | Mandatory          | **Superseded**      | Functional Scope + UI Prototype        | AIRE doesn't maintain a running backlog. The UI Prototype IS the scope; Cycle Plans select features from it.                                                                  |
| Kick Off Meeting   | Highly Recommended | **Superseded**      | Discovery phase                        | Discovery is a deeper, multi-day version of a kickoff. The PROJECT-KICKOFF-CHECKLIST.md covers the logistical aspects.                                                        |
| User Stories       | Highly Recommended | **Superseded**      | Cycle Plan features + UI Prototype     | AIRE sizes features in Workshop Days, not story points. The prototype is the specification, not user story text.                                                              |
| Use Cases          | Optional           | **Embedded**        | Functional Scope (workflows, personas) | Captured as workflows and personas in the Functional Scope narrative.                                                                                                         |
| Vision and Scope   | On demand          | **Carried Forward** | Project Vision                         | Mandatory in AIRE (created in Discovery). Stronger than Lightwave's on-demand treatment.                                                                                      |
| Change Request     | On demand          | **Embedded**        | Cycle Planning scope negotiation       | Scope changes are handled in Cycle Planning — features are added/removed/re-prioritized each cycle. No formal CR process; the cycle boundary IS the change control mechanism. |

**Key shift:** AIRE replaces document-centric requirements (backlog, stories, use cases) with artifact-centric requirements (UI Prototype, Functional Scope, Architecture). The prototype is the single source of truth — not a derived artifact from written requirements, but the primary specification.

---

## Planning Practices

| Lightwave Practice       | LW Standard        | AIRE Status           | AIRE Equivalent                                | Notes                                                                                                                                                                                   |
| ------------------------ | ------------------ | --------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Communication Plan       | Mandatory          | **Additive (GOV-03)** | —                                              | Redundant for core 3-person team with direct client access. Activates for large stakeholder groups.                                                                                     |
| Definition of Done       | Mandatory          | **Embedded**          | Review Tiers + Handover criteria + KPI targets | DoD is structural in AIRE: Tier 2/3 review gates, CI/CD checks, KPI thresholds (Q01 ≥80%, Q02 100%), Handover meeting sign-off. Not a written checklist — it's enforced by the process. |
| Definition of Ready      | Mandatory          | **Embedded**          | Preparation phase completion criteria          | "Ready" = Principal Team and stakeholders agree Preparation materials are sufficient to start workshops. Not a formal checklist — it's a collaborative judgment.                        |
| Software Management Plan | Mandatory          | **Not Mapped**        | —                                              | AIRE doesn't produce a formal SMP. The methodology itself (AIRE-Build.md + repo structure + rules) serves this function implicitly. Gap if contractually required.                      |
| Iteration Planning       | Highly Recommended | **Carried Forward**   | Cycle Planning activity                        | Adapted: Workshop Days replace story points; scope-cycle skill automates; Cycle Plan document is the output.                                                                            |
| Backlog Refinement       | Highly Recommended | **Superseded**        | Cycle Planning + workshop scope negotiation    | No running backlog to refine. Each cycle selects from Functional Scope based on current priorities.                                                                                     |
| Daily Meeting            | Highly Recommended | **Superseded**        | Workshop structure (morning sessions)          | During Build Workshops, the morning collaborative session replaces standups. Between workshops, the Principal Team coordinates directly (3 people don't need a ceremony).               |
| Sprint Backlog           | Highly Recommended | **Superseded**        | Cycle Plan feature list                        | The Cycle Plan lists features with Workshop Day estimates. No separate sprint backlog artifact.                                                                                         |
| Risk Management          | Highly Recommended | **Embedded**          | Cycle Plan (risks & mitigation section)        | The scope-cycle skill includes risk identification. Not a separate practice — embedded in planning.                                                                                     |
| Backlog Item Estimation  | Highly Recommended | **Carried Forward**   | AIRE-Estimation.md (Workshop Days)             | Fundamentally different unit (WD vs. story points) but same intent. Includes AI sizing adjustment.                                                                                      |
| Impediment Backlog       | Optional           | **Embedded**          | Open Items list from workshops                 | Open items are tracked per workshop day and resolved in Wrap Up. L01 KPI tracks resolution time (≤2 business days).                                                                     |
| Risk Plan                | On demand          | **Not Mapped**        | —                                              | AIRE captures risks in Cycle Plans but doesn't produce a standalone risk plan. Gap if contractually required.                                                                           |
| Release Planning         | On demand          | **Embedded**          | Build Cycle scheduling + Deployment phase      | Episodic cycle scheduling replaces release planning. Not back-to-back; gaps between cycles are deliberate for downstream activities.                                                    |

**Key shift:** AIRE replaces ceremony-based planning (daily standup, sprint planning, refinement) with structure-based planning (Cycle Planning activity, workshop schedule, open items list). The Build Cycle structure IS the planning — not a set of meetings about planning.

---

## Coding Practices

| Lightwave Practice     | LW Standard        | AIRE Status         | AIRE Equivalent                           | Notes                                                                                                                                    |
| ---------------------- | ------------------ | ------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Coding Standards       | Mandatory          | **Carried Forward** | `.ai/rules/` + review culture             | Extended to cover AI-assisted development (attribution, co-author trailers). Rules are machine-readable for agentic enforcement.         |
| Code Review            | Mandatory          | **Carried Forward** | Review Culture + change-reviewer agent    | Stronger than Lightwave: 3-tier review framework, agentic pre-review, structured review format, review-pr skill.                         |
| Unit Testing           | Highly Recommended | **Carried Forward** | Q01 KPI (≥80% coverage target)            | Enforced by CI/CD pipeline, measured as a KPI, with automated coverage reporting.                                                        |
| Technical Solution     | Highly Recommended | **Carried Forward** | Architecture artifact                     | Created in Discovery, iterated in Build Cycles. Includes APIs, schemas, NFRs, infrastructure.                                            |
| Refactoring            | Highly Recommended | **Embedded**        | Wrap Up activity + between-cycle work     | Happens during Wrap Up (merge issues, code quality) and between cycles. Not a separate practice.                                         |
| Continuous Integration | Highly Recommended | **Carried Forward** | Continuous Layer CI/CD pipeline           | Q04 KPI (≥95% green pipeline runs). Part of the Continuous Layer.                                                                        |
| Version Control        | Highly Recommended | **Carried Forward** | `.ai/rules/git-workflow.md`               | Detailed git workflow rules including branch naming, conventional commits, AI attribution.                                               |
| Source Code Control    | Highly Recommended | **Carried Forward** | Git workflow + repo structure             | Same as version control (Lightwave lists both).                                                                                          |
| Conceptual Diagram     | On demand          | **Embedded**        | Architecture artifact                     | Diagrams are part of the Architecture documentation. SVG diagram standards defined.                                                      |
| Pair Programming       | On demand          | **Superseded**      | Principal Team simultaneous collaboration | The 3 Principals work simultaneously on the same codebase during workshops — closer to mob programming with AI than traditional pairing. |

**Key shift:** Coding practices are the area of greatest continuity between Lightwave and AIRE. The main differences are AI-native additions (co-author attribution, agentic review, AI-readable rules) rather than replacements.

---

## Testing Practices

| Lightwave Practice  | LW Standard        | AIRE Status         | AIRE Equivalent                      | Notes                                                                                                                                                      |
| ------------------- | ------------------ | ------------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Functional Testing  | Highly Recommended | **Carried Forward** | Q01 KPI + Wrap Up testing activities | Automated test coverage measured and enforced.                                                                                                             |
| Test Plan           | Optional           | **Not Mapped**      | —                                    | AIRE doesn't produce a formal test plan. Testing strategy is embedded in the methodology (CI/CD, Q01 target, review tiers). Gap if contractually required. |
| Test Cases          | Optional           | **Not Mapped**      | —                                    | No formal test case documentation. Tests are in code (automated), not documents.                                                                           |
| Smoke Testing       | Optional           | **Embedded**        | CI/CD pipeline checks                | Automated by pipeline on every commit.                                                                                                                     |
| UAT                 | On demand          | **Embedded**        | Between-cycle activity               | Explicitly mentioned in Build Cycle scheduling: "gaps between cycles allow for... UAT." Client-driven, not Principal Team-driven.                          |
| Integration Testing | On demand          | **Embedded**        | Part of Q01 automated test suite     | Covered under automated test coverage target.                                                                                                              |
| Regression Testing  | On demand          | **Carried Forward** | Continuous Layer regression testing  | Continuous Layer produces regression reports. CON-01 additive practice covers governance of the test suite.                                                |

**Key shift:** AIRE moves testing from document-based (test plans, test cases) to code-based (automated tests measured by Q01). The methodology assumes testing is automated; formal test documentation is a gap only when contractually required.

---

## Infrastructure Practices

| Lightwave Practice        | LW Standard        | AIRE Status         | AIRE Equivalent                                        | Notes                                                                                  |
| ------------------------- | ------------------ | ------------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| CI/CD Strategy            | Highly Recommended | **Carried Forward** | Continuous Layer + Engineering Principal ownership     | Engineering Principal bootstraps during Discovery. Q04 KPI tracks pipeline health.     |
| Infrastructure Automation | Highly Recommended | **Embedded**        | Engineering Principal bootstrapping + Continuous Layer | "Rapid start frameworks and commodity standard architectural patterns are encouraged." |

**Key shift:** Minimal — AIRE carries these forward with clearer ownership (Engineering Principal) and measurement (Q04).

---

## Feedback Practices

| Lightwave Practice | LW Standard        | AIRE Status         | AIRE Equivalent                | Notes                                                                                                                 |
| ------------------ | ------------------ | ------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| Iteration Review   | Highly Recommended | **Carried Forward** | Handover meeting               | Handover includes demo + deployment review. Scope sign-off happens at end of Build Workshops, not deferred to review. |
| Demo               | On demand          | **Embedded**        | Handover meeting includes demo | Part of the Handover meeting, not a separate practice.                                                                |

**Key shift:** AIRE gets stakeholder agreement incrementally during workshops rather than deferring to a formal review. The Handover meeting confirms what was already agreed.

---

## Continuous Improvement Practices

| Lightwave Practice     | LW Standard | AIRE Status           | AIRE Equivalent              | Notes                                                                                                                                                                                                       |
| ---------------------- | ----------- | --------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Retrospective Meetings | Mandatory   | **Additive (GOV-08)** | —                            | AIRE deliberately moved away from Scrum-style sprint retrospectives. Available as additive practice; mandatory at project close. See GOV-08 stub in the [Additive Practice Catalog](additive-practices.md). |
| Burndown Chart         | Optional    | **Superseded**        | Workshop Days capacity model | Not applicable — AIRE doesn't track story points or velocity. Cycle capacity is fixed at 4 workshop days (3 planned + 1 buffer).                                                                            |
| Cumulative Flow Chart  | Optional    | **Superseded**        | AIRE KPI trends (A01, A04)   | Feature throughput and cycle-over-cycle growth replace flow metrics.                                                                                                                                        |

**Key shift:** AIRE replaces velocity-based improvement metrics with learning-based metrics (L01 Open Item Resolution, L02 Attendance, A04 Throughput Growth). Improvement is measured by decision speed and stakeholder engagement, not story point throughput.

---

## Monitoring Practices

| Lightwave Practice | LW Standard | AIRE Status           | AIRE Equivalent                       | Notes                                                                                                                                                                                                                                                                        |
| ------------------ | ----------- | --------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| KPIs               | Mandatory   | **Carried Forward**   | AIRE-KPIs.md (32 KPIs, 2-layer model) | Significantly stronger than Lightwave standard. Process Health + Business Value layers with defined collection points.                                                                                                                                                       |
| PDHI               | Mandatory   | **Not Mapped**        | —                                     | Product Delivery Health Index — Lightwave's portfolio health metric built from 5 Account Health dimensions. AIRE's Commercial Agent targets similar portfolio visibility but doesn't produce a PDHI score or track all 5 dimensions (only Delivery Risk and Backlog Health). |
| Time sheet         | On demand   | **Not Mapped**        | —                                     | AIRE doesn't address time tracking. Workshop Days are a capacity model, not a time-tracking mechanism. Gap if contractually required.                                                                                                                                        |
| Meeting minutes    | On demand   | **Carried Forward**   | Engagement Transcripts                | Stronger: AI-generated transcripts of all workshops and sessions, stored in repo. Not meeting minutes — full transcripts.                                                                                                                                                    |
| Daily Report       | On demand   | **Not Mapped**        | —                                     | No daily reporting mechanism. Workshop artifacts (commits, open items) serve this function during active workshops, but no formal daily report.                                                                                                                              |
| Weekly Report      | On demand   | **Additive (GOV-01)** | —                                     | Delivery Status Report in the [Additive Practice Catalog](additive-practices.md). Activates when LCM or portfolio visibility needed.                                                                                                                                         |

**Key shift:** AIRE replaces periodic reporting (daily/weekly) with continuous measurement (KPIs collected at natural process checkpoints) and artifact-based evidence (transcripts, commits, cycle plans). Formal reports are additive for when organizational distance requires them.

---

## Account Governance Practices

| Lightwave Practice            | LW Standard           | AIRE Status           | AIRE Equivalent | Notes                                                                                                                                 |
| ----------------------------- | --------------------- | --------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Delivery Management Meeting   | Mandatory             | **Additive (GOV-02)** | —               | Redundant for core 3-person team. Activates when LCM/Client Partner layer present.                                                    |
| Alignment Meeting             | Mandatory             | **Additive (GOV-09)** | —               | Workshop structure partially covers alignment, but cross-engagement alignment (multiple AIRE teams on same account) is not addressed. |
| Strategic Planning Meeting    | Mandatory             | **Additive**          | —               | Above the delivery layer — about account strategy, not project delivery. Candidate for GOV-04 (Account Health Review) to absorb.      |
| Sponsorship Alignment Meeting | Mandatory             | **Additive**          | —               | Executive sponsor engagement. Candidate for GOV-04 to absorb or standalone practice.                                                  |
| Account Plan                  | Mandatory (quarterly) | **Not Mapped**        | —               | Quarterly LCM + PD alignment on the account. No AIRE equivalent.                                                                      |
| Client Survey                 | Mandatory (bi-annual) | **Not Mapped**        | —               | Bi-annual client satisfaction survey. No AIRE feedback collection mechanism.                                                          |
| Account Artifacts (in Engage) | Mandatory             | **Not Mapped**        | —               | AIRE artifacts live in the repo. No integration with Engage or equivalent account management system.                                  |

**Key shift:** All account governance practices become additive in AIRE. The Principal Team's direct client engagement during workshops handles alignment naturally at the project level. These practices activate when there's organizational distance between the delivery team and account governance.

---

## Engagement Management Practices (Not in Practices Config — from AccelerAI deck)

These practices appear in the AccelerAI deck's governance section but aren't listed in the Practices Configuration spreadsheet. They operate at the account/portfolio level, above individual engagements:

| Practice                             | Cadence        | AIRE Build Status | Notes                                                                                                                                                                                                        |
| ------------------------------------ | -------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Margin Management**                | Continuous     | **Not Mapped**    | Contribution margin simulators, rate cards, confidential financial governance. AIRE Build has no financial governance layer. GOV-06 covers client-facing budget tracking but not internal margin management. |
| **Deal Strategy → Delivery Handoff** | Per engagement | **Not Mapped**    | 4 solutioning artifacts flow to delivery. AIRE assumes these exist in `context-solution/` but doesn't validate the handoff.                                                                                  |
| **Engage System Integration**        | Continuous     | **Not Mapped**    | Lightwave artifacts, Account Health, Comm Plans tracked in Engage. AIRE uses the repo. No bridge between systems.                                                                                            |

---

# Summary

## Practice Disposition (from Practices Configuration)

| Disposition         | Count | Examples                                                                                     |
| ------------------- | ----- | -------------------------------------------------------------------------------------------- |
| **Superseded**      | 8     | Product Backlog, User Stories, Daily Meeting, Sprint Backlog, Pair Programming, Burndown/CFC |
| **Carried Forward** | 13    | Coding Standards, Code Review, Unit Testing, CI/CD, KPIs, Version Control, Estimation        |
| **Embedded**        | 13    | DoD, DoR, Risk Management, Refactoring, Smoke Testing, UAT, Change Request                   |
| **Additive**        | 8     | Communication Plan, DMM, Weekly Report, Retrospective, Alignment/Strategic/Sponsorship       |
| **Not Mapped**      | 6     | Software Management Plan, Risk Plan, Test Plan, Test Cases, PDHI, Time sheet                 |

## Additional Gaps (from AccelerAI deck and Lightwave site)

| Gap                                                                                          | Source         | Assessment                                                     |
| -------------------------------------------------------------------------------------------- | -------------- | -------------------------------------------------------------- |
| **Account Health dimensions** (3 of 5 not covered: Team Building, Team Health, Revenue Risk) | AccelerAI deck | Real gap for portfolio comparability with non-AIRE engagements |
| **Account Plan** (quarterly LCM + PD alignment)                                              | AccelerAI deck | Real gap — no account-level planning artifact                  |
| **Client Survey** (bi-annual satisfaction)                                                   | AccelerAI deck | Real gap — no feedback collection mechanism                    |
| **Margin Management** (contribution margin, rate cards)                                      | Lightwave site | Outside methodology scope but important for LCM practice       |
| **Deal Flow → Delivery Handoff** (validation that what's sold = what's built)                | AccelerAI deck | Process gap — implicit today via `context-solution/`           |
| **Engage Integration** (account management system)                                           | Lightwave site | System gap — AIRE uses repo, Lightwave uses Engage             |

## The 6 Practices Config Gaps: Assessment

1. **Software Management Plan** — Document-oriented. AIRE's methodology docs + repo structure serve this implicitly. Gap only if contractually required.
2. **Risk Plan** — Document-oriented. Risks captured in Cycle Plans but not consolidated. Gap only if contractually required.
3. **Test Plan** — Document-oriented. Testing is automated and measured (Q01) but not documented as a plan. Gap only if contractually required.
4. **Test Cases** — Document-oriented. Tests exist as code, not documents. Gap only if contractually required.
5. **PDHI** — Real gap. Lightwave's portfolio health metric tracks 5 dimensions. AIRE's Commercial Agent should address this — it needs to produce a comparable health score.
6. **Time sheet** — Operational obligation outside methodology scope. Workshop Days are capacity, not time tracking.

**Bottom line:** The document-oriented gaps (1-4) are deliberate design choices — AIRE replaces documents with code and artifacts. The real gaps are at the account governance level: PDHI/Account Health dimensions, Account Plan, Client Survey, margin management, Engage integration, and the deal-to-delivery handoff.

---

## Related Documents

- [Additive Practice Catalog](additive-practices.md) — 6-block definitions for governance practices that activate at scale
- [AIRE-KPIs.md](AIRE-KPIs.md) — AIRE Build's 32 KPIs (Process Health + Business Value)
- [AIRE-Commercial-Agent.md](AIRE-Commercial-Agent.md) — Cross-project data harvesting and portfolio dashboards
- [scaled-teams.md](scaled-teams.md) — Layered team model including Continuous Layer
