# Additive Practice Catalog

> **Status:** Working draft — expected to evolve as practices are implemented and validated on real engagements.
> **Context:** Defines governance practices that activate based on engagement context, using a composable 6-block architecture. These practices operate within the Continuous Layer and bridge Lightwave governance to AIRE Build delivery.
> **Companion document:** [Lightwave → AIRE Build Practice Mapping](practice-mapping.md)

---

## Background

AIRE Build's core delivery practices (Discovery, Build Cycles, Deployment) are always present — they ARE the methodology. The 3-person Principal Team operating in Build Cycles is the universal.

But as engagements scale — larger client orgs, Extended Teams, LCM/Client Partner oversight, portfolio visibility needs — governance practices become necessary. These are **additive**: they activate based on engagement context and operate within the [Continuous Layer](scaled-teams.md).

---

## The 6-Block Practice Architecture

Each additive practice is defined using six composable blocks, inspired by the HelixAI Agentic Governance proposal (currently a concept deck, not an implemented system):

| Block        | What It Defines                                         |
| ------------ | ------------------------------------------------------- |
| **Practice** | Purpose, objectives, success criteria                   |
| **Activity** | The specific work — inputs, outputs, templates, roles   |
| **Rules**    | Conditions that define compliant execution — thresholds |
| **Workflow** | How the practice executes — step by step                |
| **Agent**    | Who runs it — human role, agentic, or hybrid            |
| **Signals**  | Health indicators — GREEN / YELLOW / RED                |

This architecture makes practices:

- **Composable** — add a practice, and its rules/agents/signals/workflows come with it
- **Configurable** — enable/disable per engagement based on context
- **Monitorable** — signals connect to AIRE KPIs for real-time health tracking
- **Automatable** — workflows define step-by-step execution for agentic or hybrid operation

---

## Activation Model

Additive practices are not enabled by default. They activate based on engagement characteristics:

| Trigger                                     | Meaning                                       | Example Practices Activated |
| ------------------------------------------- | --------------------------------------------- | --------------------------- |
| **Extended Team present**                   | More than the 3 Principal Team members        | GOV-01, GOV-02, EXT-01      |
| **LCM / Client Partner assigned**           | Account governance layer above Principal Team | GOV-01, GOV-02, GOV-04      |
| **Large client stakeholder group**          | >5 client stakeholders across business units  | GOV-03                      |
| **Regulated industry / compliance**         | Healthcare, finance, government, etc.         | GOV-05                      |
| **Fixed-price or milestone-gated contract** | Formal budget/timeline obligations            | GOV-06                      |
| **Portfolio visibility required**           | Leadership needs cross-engagement view        | GOV-01, GOV-04              |
| **Multi-engagement account**                | Multiple AIRE teams on same client account    | GOV-04, GOV-09              |

A practice may be activated manually by the Principal Team or recommended by the engagement configuration (QUICKSTART / kickoff checklist).

---

## Practice Catalog

---

### GOV-01: Delivery Status Report

#### Practice

| Field                | Value                                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------- |
| **ID**               | GOV-01                                                                                                  |
| **Name**             | Delivery Status Report                                                                                  |
| **Purpose**          | Provide structured, consistent engagement health reporting to stakeholders who are not in the workshops |
| **Success Criteria** | Every reporting period produces a report; no stakeholder is surprised by engagement status              |
| **Cadence**          | Weekly or biweekly (configured per engagement)                                                          |

**Why this practice exists:** The Principal Team communicates status naturally through workshops. But when there's an LCM, Client Partner, or leadership layer that isn't in the room, status needs to flow upward without requiring the Principal Team to context-switch into report writing. This is the practice the HelixAI proposal identifies as its first automation target — and it has the clearest ROI regardless of whether HelixAI is ever built.

> **Implementation note:** The `weekly-status` skill (`.ai/agents/skills/weekly-status/SKILL.md`) is the first concrete implementation of this practice. The skill currently gathers data from git log and file reads; this definition specifies KPI inputs (B02, B03, L01, Q04) and a structured template that the skill should converge toward as KPI data becomes available in cycle artifacts. Alignment tracked in [#136](https://github.com/3PillarGlobal/aire-build/issues/136).

#### Activity

| Input                                            | Output                                            |
| ------------------------------------------------ | ------------------------------------------------- |
| KPI data from current cycle (B02, B03, L01, Q04) | Structured status report                          |
| Open items list from workshops                   | Risk/issue summary with recommended actions       |
| Cycle Plan (scope, timeline)                     | Scope progress visualization                      |
| Previous report (for trend comparison)           | Trend indicators (improving / stable / declining) |

**Template:** Status report template with sections: Executive Summary, Scope Progress, Risks & Issues, KPI Scorecard, Next Period Focus.

**Roles:**

- **Producer:** Agent (drafts from data) or AI Principal (reviews/edits)
- **Reviewer:** Engineering Principal (accuracy check)
- **Consumer:** LCM, Client Partner, Leadership

#### Rules

| Rule                                              | Threshold                                          | Consequence                          |
| ------------------------------------------------- | -------------------------------------------------- | ------------------------------------ |
| Report must be produced every reporting period    | No gap > configured cadence + 2 days               | YELLOW if late                       |
| Report must reference current KPI data            | KPI data ≤ 5 business days old                     | YELLOW if stale data                 |
| All RED signals must include a recommended action | Every RED item has an action owner and target date | Report blocked until actions defined |
| Report must be reviewed before distribution       | At least one Principal has approved                | Report blocked until reviewed        |

#### Workflow

1. **Collect** — Gather KPI data from cycle artifacts, CI/CD pipeline, open items list
2. **Draft** — Generate report from template using collected data; highlight trends vs. previous report
3. **Flag** — Identify any KPIs breaching thresholds; draft recommended actions for each
4. **Review** — Principal Team reviews draft; corrects any mischaracterizations
5. **Distribute** — Send to configured recipients (LCM, Client Partner, Leadership)
6. **Archive** — Store report in engagement repo for historical reference

#### Agent

| Role            | Actor                                           | Notes                                                  |
| --------------- | ----------------------------------------------- | ------------------------------------------------------ |
| Data collection | Automated (GitHub API + cycle artifacts)        | Same infrastructure as Commercial Agent KPI harvesting |
| Report drafting | Agentic (LLM generates from template + data)    | Human reviews before distribution                      |
| Review          | Engineering Principal (default) or AI Principal | Human judgment on framing and accuracy                 |
| Distribution    | Automated or manual                             | Depends on tooling (email, Slack, shared doc)          |

#### Signals

| Signal                | Condition                                                     | Level  |
| --------------------- | ------------------------------------------------------------- | ------ |
| Report current        | Report produced within cadence window                         | GREEN  |
| Report late           | Cadence + 2 days without report                               | YELLOW |
| Report overdue        | Cadence + 5 days without report                               | RED    |
| Data stale            | KPI data > 5 business days old at report time                 | YELLOW |
| Unaddressed RED items | RED KPIs without recommended actions for > 1 reporting period | RED    |

**AIRE KPI connections:** Feeds into Commercial Agent portfolio view. Report data becomes input for V-R02 (Features per Cycle trend), V-O02 (Change Lead Time), and portfolio dashboards.

---

### GOV-02: Delivery Management Meeting

#### Practice

| Field                | Value                                                                                            |
| -------------------- | ------------------------------------------------------------------------------------------------ |
| **ID**               | GOV-02                                                                                           |
| **Name**             | Delivery Management Meeting (DMM)                                                                |
| **Purpose**          | Formal governance checkpoint between delivery leadership (LCM/Client Partner) and Principal Team |
| **Success Criteria** | Decisions are made and recorded; risks are addressed before they reach the client                |
| **Cadence**          | Biweekly (default) or monthly                                                                    |

**Why this practice exists:** When an LCM or Client Partner oversees the engagement, they need a structured touchpoint with the Principal Team that goes beyond the status report. The DMM is where escalations are discussed, cross-engagement dependencies are surfaced, and strategic decisions are made. It is explicitly redundant for a core 3-person team with direct client access — it activates only when there's an organizational layer above the Principals.

**Lightwave parallel:** This is the direct equivalent of Lightwave's mandatory Delivery Management Meeting and maps to the "tactical check-in" layer of Lightwave's Regular Check-in Cadence.

#### Activity

| Input                                  | Output                                                         |
| -------------------------------------- | -------------------------------------------------------------- |
| Latest GOV-01 Status Report            | Meeting agenda (auto-generated from report + open escalations) |
| Open escalations from previous DMM     | Decision log entries                                           |
| Cross-engagement dependencies (if any) | Updated risk register                                          |
| Client feedback / relationship signals | Action items with owners and dates                             |

**Roles:**

- **Facilitator:** LCM or Client Partner
- **Participants:** Principal Team (at least Product Principal), LCM, Client Partner
- **Scribe:** Agent (generates minutes from transcript)

#### Rules

| Rule                                       | Threshold                                               | Consequence                                   |
| ------------------------------------------ | ------------------------------------------------------- | --------------------------------------------- |
| DMM must occur at configured cadence       | No gap > cadence + 5 days                               | YELLOW if late                                |
| All previous action items must be reviewed | 100% of open items from prior DMM addressed             | YELLOW if items carried over 2+ meetings      |
| Meeting must produce a decision log        | At least one decision or "no decisions needed" recorded | Meeting considered incomplete                 |
| At least one Principal must attend         | Product Principal (default)                             | Meeting rescheduled if no Principal available |

#### Workflow

1. **Prepare** — Auto-generate agenda from latest status report + open action items + escalations
2. **Conduct** — Facilitate meeting; record and transcribe
3. **Capture** — Generate meeting minutes from transcript; extract decisions and action items
4. **Review** — Participants confirm minutes accuracy
5. **Track** — Action items entered into tracking; carry forward to next DMM

#### Agent

| Role                       | Actor                                                                   |
| -------------------------- | ----------------------------------------------------------------------- |
| Agenda generation          | Agentic (from GOV-01 report + action item backlog)                      |
| Transcription              | Automated (Gemini or equivalent — same tooling as workshop transcripts) |
| Minutes generation         | Agentic (LLM from transcript)                                           |
| Decision/action extraction | Agentic, human-confirmed                                                |
| Facilitation               | Human (LCM / Client Partner)                                            |

#### Signals

| Signal                        | Condition                                            | Level  |
| ----------------------------- | ---------------------------------------------------- | ------ |
| DMM current                   | Meeting held within cadence window                   | GREEN  |
| DMM late                      | Cadence + 5 days without meeting                     | YELLOW |
| DMM overdue                   | Cadence + 10 days without meeting                    | RED    |
| Stale action items            | Action items carried forward 2+ consecutive meetings | YELLOW |
| Stale action items (critical) | Action items carried forward 3+ meetings             | RED    |

---

### GOV-03: Client Communication Plan

#### Practice

| Field                | Value                                                                                                             |
| -------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **ID**               | GOV-03                                                                                                            |
| **Name**             | Client Communication Plan                                                                                         |
| **Purpose**          | Ensure the right stakeholders receive the right information at the right frequency                                |
| **Success Criteria** | No stakeholder is uninformed; no stakeholder is overwhelmed; communication channels are documented and maintained |
| **Cadence**          | Defined once at engagement start; reviewed monthly                                                                |

**Why this practice exists:** With a 3-person team and 2-3 client stakeholders, communication is organic. When the client organization has 5+ stakeholders across business units, or when there are executive sponsors who need a different level of detail than working stakeholders, communication needs orchestration. This practice prevents the failure mode where someone important feels left out — which damages trust regardless of delivery quality.

**Lightwave parallel:** Direct equivalent of Lightwave's mandatory Communication Plan. Lightwave describes it as "clearly documented communication flows, stakeholders, tools, and team norms to ensure alignment both internally and externally."

#### Activity

| Input                                         | Output                                              |
| --------------------------------------------- | --------------------------------------------------- |
| Stakeholder list (from kickoff checklist)     | Communication matrix: who gets what, how, how often |
| Engagement structure (roles, cadences)        | Channel setup (Slack, email lists, shared folders)  |
| Client preferences / contractual requirements | Escalation path documentation                       |

**Template:** Communication matrix with columns: Stakeholder Role, Name, Information Need, Channel, Frequency, Owner.

**Roles:**

- **Owner:** Product Principal (default) or LCM if assigned
- **Setup:** AI Principal or engagement admin
- **Review:** Client Partner (if assigned)

#### Rules

| Rule                                                      | Threshold                            | Consequence                  |
| --------------------------------------------------------- | ------------------------------------ | ---------------------------- |
| Comm plan must exist before first Build Cycle             | Documented before Cycle 1 Planning   | YELLOW if missing at Cycle 1 |
| Comm plan must be reviewed monthly                        | Last review ≤ 30 days                | YELLOW if stale              |
| Every stakeholder on the roster must appear in the matrix | 100% coverage                        | RED if stakeholder missing   |
| Escalation path must be documented                        | At least one escalation path defined | YELLOW if missing            |

#### Workflow

1. **Map** — Identify all stakeholders and their information needs from kickoff checklist
2. **Design** — Create communication matrix; define channels, frequency, owners
3. **Validate** — Review with client sponsor; confirm preferences
4. **Implement** — Set up channels, distribution lists, shared folders
5. **Maintain** — Review monthly; update for stakeholder changes

#### Agent

| Role                            | Actor                                            |
| ------------------------------- | ------------------------------------------------ |
| Initial draft from kickoff data | Agentic (generates matrix from stakeholder list) |
| Channel setup                   | Human (requires platform access)                 |
| Monthly review reminder         | Automated                                        |
| Staleness detection             | Automated (last-modified date on comm plan doc)  |

#### Signals

| Signal       | Condition                                    | Level  |
| ------------ | -------------------------------------------- | ------ |
| Plan current | Comm plan exists and reviewed within 30 days | GREEN  |
| Plan stale   | Last review > 30 days                        | YELLOW |
| Plan missing | No comm plan documented                      | RED    |
| Coverage gap | Stakeholder on roster not in comm matrix     | RED    |

---

### GOV-04: Account Health Review

#### Practice

| Field                | Value                                                                                                                                 |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**               | GOV-04                                                                                                                                |
| **Name**             | Account Health Review                                                                                                                 |
| **Purpose**          | Assess client relationship health, renewal risk, and expansion opportunities at the account level — above individual project delivery |
| **Success Criteria** | Renewal risk identified ≥ 60 days before MSA expiration; expansion opportunities surfaced proactively                                 |
| **Cadence**          | Monthly or quarterly (configured per account)                                                                                         |

**Why this practice exists:** This is CLM (Client Lifecycle Management) — it exists above the delivery layer. The Principal Team is focused on building software. The Client Partner or LCM needs a structured practice for assessing the overall account relationship, which may span multiple AIRE Build engagements. This practice connects delivery health (from GOV-01 and AIRE KPIs) to relationship health and commercial outcomes.

**Lightwave parallel:** Maps to Lightwave's Account Health (tracked in Engage across 5 dimensions), Account Plan (quarterly), and the "strategic check-in" layer. Also absorbs the Strategic Planning Meeting and Sponsorship Alignment Meeting from the Practices Configuration.

#### Lightwave Account Health Dimensions

Lightwave tracks 5 dimensions in Engage. This practice maps them to AIRE Build data sources:

| Dimension          | AIRE Build Data Source                                                    | Coverage                                            |
| ------------------ | ------------------------------------------------------------------------- | --------------------------------------------------- |
| **Team Building**  | `context-project/roles.md` + Extended Team composition                    | Partial — role mapping exists, but no health metric |
| **Team Health**    | No equivalent                                                             | Gap — no team health measurement                    |
| **Backlog Health** | B02 (Scope Completion), L01 (Open Item Resolution), Q03 (Scope Stability) | Good coverage via KPIs                              |
| **Delivery Risk**  | B02, B03, B04, Q01, Q02, Q04                                              | Strong coverage via KPIs                            |
| **Revenue Risk**   | No equivalent                                                             | Gap — above the delivery layer                      |

#### Activity

| Input                                                     | Output                                                      |
| --------------------------------------------------------- | ----------------------------------------------------------- |
| GOV-01 Status Reports (all active engagements on account) | Account health scorecard (covering all 5 dimensions)        |
| AIRE KPI data (Business Value KPIs especially)            | Renewal/expansion recommendation                            |
| Client feedback (formal surveys, informal signals)        | Risk register (relationship risks, not just delivery risks) |
| Commercial data (contract dates, budget utilization)      | Executive briefing document                                 |

**Roles:**

- **Owner:** Client Partner or LCM
- **Contributors:** Principal Teams (provide delivery data)
- **Consumer:** Leadership, Sales

#### Rules

| Rule                                                    | Threshold                                  | Consequence                                       |
| ------------------------------------------------------- | ------------------------------------------ | ------------------------------------------------- |
| Review must occur at configured cadence                 | No gap > cadence + 10 days                 | YELLOW if late                                    |
| MSA renewal must be flagged ≥ 60 days before expiration | Renewal date tracked; alert at 60-day mark | RED if inside 60 days without renewal plan        |
| All active engagements must be represented              | 100% engagement coverage                   | YELLOW if engagement missing from review          |
| Client feedback must be current                         | Formal or informal feedback ≤ 90 days old  | YELLOW if no recent feedback                      |
| All 5 health dimensions must be assessed                | Each dimension rated GREEN/YELLOW/RED      | Review considered incomplete if dimension missing |

#### Workflow

1. **Aggregate** — Collect delivery data from all active engagements (GOV-01 reports, KPI scorecards)
2. **Assess** — Evaluate all 5 health dimensions; identify mismatches (good delivery but unhappy client, or vice versa)
3. **Identify** — Surface renewal risk, expansion opportunities, and relationship risks
4. **Document** — Produce account health scorecard and executive briefing
5. **Act** — Define actions for any YELLOW/RED items; assign owners
6. **Sync** — Update Account Health in Engage (if Engage integration exists)

#### Agent

| Role                                   | Actor                                       |
| -------------------------------------- | ------------------------------------------- |
| Data aggregation from engagement repos | Automated (Commercial Agent infrastructure) |
| Account scorecard generation           | Agentic (from aggregated data)              |
| Renewal date tracking / alerts         | Automated (from contract metadata)          |
| Relationship assessment                | Human (Client Partner — requires judgment)  |
| Team Health assessment                 | Human (LCM — requires team interaction)     |

#### Signals

| Signal               | Condition                                                               | Level  |
| -------------------- | ----------------------------------------------------------------------- | ------ |
| Account healthy      | All engagements GREEN, recent client feedback positive, no renewal risk | GREEN  |
| Delivery concern     | Any engagement YELLOW on delivery KPIs                                  | YELLOW |
| Relationship concern | Negative client feedback or no feedback > 90 days                       | YELLOW |
| Renewal risk         | MSA expiration within 60 days without renewal plan                      | RED    |
| Delivery failure     | Any engagement RED on delivery KPIs                                     | RED    |

**AIRE KPI connections:** Consumes Business Value KPIs (V-R01, V-C01, V-O03) for ROI narrative. Feeds into Commercial Agent portfolio dashboard. Produces the AIRE equivalent of Lightwave's PDHI score.

---

### GOV-05: Security Review Cadence

#### Practice

| Field                | Value                                                                                                                                                 |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**               | GOV-05                                                                                                                                                |
| **Name**             | Security Review Cadence                                                                                                                               |
| **Purpose**          | Regular security posture review beyond automated CI/CD pipeline checks — covers architecture decisions, third-party risk, and compliance requirements |
| **Success Criteria** | Zero critical findings at deployment; compliance gaps closed on schedule                                                                              |
| **Cadence**          | Per deployment (default) or periodic (monthly/quarterly for long-running engagements)                                                                 |

**Why this practice exists:** AIRE Build already has Q02 (Security Rule Compliance: 100%) and automated security scanning in the Continuous Layer. This additive practice covers what automation can't: architectural security review, third-party vendor risk assessment, compliance requirement mapping, and the human judgment needed for regulated industries. It activates when the stakes of a security failure go beyond code quality.

#### Activity

| Input                                               | Output                                    |
| --------------------------------------------------- | ----------------------------------------- |
| Security scan results (from Continuous Layer CI/CD) | Security posture report                   |
| Architecture documentation                          | Architecture risk assessment              |
| Third-party dependency list (BOM)                   | Vendor risk assessment                    |
| Compliance requirements (from client / regulatory)  | Compliance gap analysis with closure plan |

**Roles:**

- **Owner:** Engineering Principal (default) or Security Specialist (if on Extended Team)
- **Reviewer:** AI Principal (for AI-specific security — model access, data handling)
- **Approver:** Client's security stakeholder (if contractually required)

#### Rules

| Rule                                                 | Threshold                                               | Consequence                          |
| ---------------------------------------------------- | ------------------------------------------------------- | ------------------------------------ |
| Security review must occur before each deployment    | Review completed and signed off before deploy           | Deployment blocked                   |
| Critical findings must be resolved before deployment | Zero open critical findings                             | Deployment blocked (aligns with Q02) |
| High findings must have mitigation plan              | Plan documented with target dates                       | YELLOW if plan missing               |
| Third-party dependencies must be reviewed            | All new dependencies reviewed for known vulnerabilities | YELLOW if unreviewed dependencies    |
| Compliance gaps must have closure timeline           | All identified gaps have target closure dates           | RED if gaps without timeline         |

#### Workflow

1. **Collect** — Gather automated scan results, dependency reports, architecture changes since last review
2. **Analyze** — Review findings; distinguish false positives from real issues; assess architectural risk
3. **Map** — Cross-reference findings against compliance requirements (if applicable)
4. **Report** — Produce security posture report with findings, risk levels, and recommended actions
5. **Resolve** — Critical findings fixed before deployment; high findings tracked to mitigation plan
6. **Certify** — Engineering Principal (and client security stakeholder if required) signs off

#### Agent

| Role                   | Actor                                                        |
| ---------------------- | ------------------------------------------------------------ |
| Scan result collection | Automated (CI/CD pipeline)                                   |
| Dependency analysis    | Agentic (BOM analysis agent)                                 |
| Report generation      | Agentic (from scan data + architecture docs)                 |
| Risk assessment        | Human (Engineering Principal or Security Specialist)         |
| Compliance mapping     | Human (requires domain knowledge of regulatory requirements) |

#### Signals

| Signal                          | Condition                                       | Level  |
| ------------------------------- | ----------------------------------------------- | ------ |
| Posture clean                   | Zero critical/high findings; compliance current | GREEN  |
| Open high findings              | High findings with mitigation plan in progress  | YELLOW |
| Unreviewed deployment           | Deployment attempted without security review    | RED    |
| Critical findings open          | Critical findings unresolved                    | RED    |
| Compliance gap without timeline | Identified gap with no closure plan             | RED    |

**AIRE KPI connections:** Directly feeds Q02 (Security Rule Compliance), V-Ri01 (Critical Vulnerabilities at Deployment), V-Ri03 (Compliance Gap Closure).

---

### GOV-06: Budget and Timeline Tracking

#### Practice

| Field                | Value                                                                                                          |
| -------------------- | -------------------------------------------------------------------------------------------------------------- |
| **ID**               | GOV-06                                                                                                         |
| **Name**             | Budget and Timeline Tracking                                                                                   |
| **Purpose**          | Track actuals against contracted scope, budget, and timeline for engagements with formal financial obligations |
| **Success Criteria** | No budget or timeline surprises; variances identified ≥ 1 cycle in advance                                     |
| **Cadence**          | Per cycle (default) or monthly                                                                                 |

**Why this practice exists:** AIRE Build's core estimation model uses Workshop Days and tracks scope completion (B02) per cycle. For many engagements, this is sufficient — the Principal Team and client jointly manage scope within cycles. But for fixed-price contracts, milestone-gated payments, or clients that require formal budget reporting, the delivery health data needs to be translated into financial and timeline terms. This practice bridges AIRE Build's process KPIs to contractual obligations.

#### Activity

| Input                                      | Output                                           |
| ------------------------------------------ | ------------------------------------------------ |
| Cycle Plans (scope + effort estimates)     | Budget burn report (planned vs. actual)          |
| KPI data (B01, B02, A01)                   | Timeline projection (remaining scope / velocity) |
| Contract terms (budget, milestones, dates) | Milestone status report                          |
| Actuals (hours, costs if tracked)          | Variance analysis with forecast                  |

**Roles:**

- **Owner:** LCM or Product Principal (depends on who manages the commercial relationship)
- **Data source:** Engineering Principal (cycle data), Product Principal (scope data)
- **Consumer:** Client Partner, Leadership, Client's project sponsor

#### Rules

| Rule                                  | Threshold                                             | Consequence                                  |
| ------------------------------------- | ----------------------------------------------------- | -------------------------------------------- |
| Budget report produced per cadence    | No gap > cadence + 5 days                             | YELLOW if late                               |
| Budget variance must be flagged early | Projected overrun identified ≥ 1 cycle before impact  | YELLOW at 10% projected variance; RED at 20% |
| Milestone dates must be tracked       | All contractual milestones in tracking                | RED if milestone missing                     |
| Scope changes must be documented      | Any scope change with budget impact formally recorded | YELLOW if undocumented scope change          |

#### Workflow

1. **Collect** — Gather cycle completion data (B02), effort data, scope changes
2. **Calculate** — Compute burn rate, remaining budget, projected completion
3. **Compare** — Actuals vs. plan; identify variances
4. **Forecast** — Project forward based on current velocity (A01, A04 trends)
5. **Report** — Produce budget/timeline report with variance analysis
6. **Escalate** — Flag variances exceeding thresholds to LCM/Client Partner

#### Agent

| Role                                 | Actor                                                           |
| ------------------------------------ | --------------------------------------------------------------- |
| Data collection from cycle artifacts | Automated                                                       |
| Burn rate / projection calculation   | Agentic (formulaic — from KPI data)                             |
| Report generation                    | Agentic (from template + calculations)                          |
| Variance interpretation              | Human (LCM or Product Principal — requires commercial judgment) |
| Escalation                           | Automated alert when thresholds breached                        |

#### Signals

| Signal                    | Condition                              | Level  |
| ------------------------- | -------------------------------------- | ------ |
| On track                  | Budget and timeline within 10% of plan | GREEN  |
| Variance warning          | 10-20% projected variance              | YELLOW |
| Significant variance      | >20% projected variance                | RED    |
| Milestone at risk         | Milestone date projected to slip       | RED    |
| Undocumented scope change | Scope changed without formal record    | YELLOW |

**AIRE KPI connections:** Consumes B01 (Cycle Duration), B02 (Scope Completion), A01 (Feature Throughput), A04 (Throughput Growth). Feeds V-C01 (Dev Hours per Feature), V-R01 (Time to Market).

---

## Practices Not Yet Defined (Stubs)

These practices are identified as potential additions but not yet fully defined:

### EXT-01: Extended Team Task Management

**Purpose:** Coordinate task assignment, progress tracking, and review for Extended Team members operating between workshops.
**Activates when:** Extended Team present.
**Cadence:** Continuous (task-driven).
**Notes:** Bridges the Principal Team's episodic cadence with the Extended Team's task-driven cadence. May integrate with issue trackers (GitHub Issues, Jira, Linear).

### GOV-07: Stakeholder Onboarding

**Purpose:** Structured onboarding for new stakeholders joining mid-engagement — ensures they have context without requiring the Principal Team to repeat Discovery.
**Activates when:** Client stakeholder turnover or new team members join.
**Cadence:** As needed.
**Notes:** Leverages AIRE Build's living context (context-solution/, context-project/) and engagement transcripts as onboarding materials.

### GOV-08: Engagement Retrospective

**Purpose:** Structured reflection on engagement health and methodology effectiveness at natural boundaries (end of cycle, end of project).
**Activates when:** Always available; mandatory at project close.
**Cadence:** Per cycle (optional) or project close (mandatory).
**Notes:** AIRE Build deliberately moved away from Scrum-style sprint retrospectives. This practice is lighter — focused on methodology improvement signals rather than team dynamics. Findings feed back to aire-build repo as methodology improvements.
**Lightwave parallel:** Maps to Lightwave's mandatory Retrospective Meetings.

### GOV-09: Cross-Engagement Alignment

**Purpose:** Ensure multiple AIRE teams on the same client account are aligned on shared technical decisions, client expectations, and cross-cutting concerns.
**Activates when:** Multi-engagement account (2+ AIRE teams on same client).
**Cadence:** Per cycle or monthly.
**Notes:** Maps to Lightwave's mandatory Alignment Meeting. Covers shared architecture decisions, common dependencies, client stakeholder coordination.

### GOV-10: Client Satisfaction

**Purpose:** Structured collection of client feedback through formal surveys and informal touchpoints.
**Activates when:** Always recommended; mandatory for engagements > 3 cycles.
**Cadence:** Mid-engagement + project close (minimum); bi-annual for long-running engagements.
**Notes:** Maps to Lightwave's bi-annual Client Satisfaction Survey. AIRE Build currently has no feedback collection mechanism.

### GOV-11: Deal-to-Delivery Handoff

**Purpose:** Validate that solutioning artifacts (Solution Document, Engagement Configuration, Team Profile, Estimation) are complete and consistent before Discovery begins.
**Activates when:** Every engagement (recommended).
**Cadence:** Once per engagement.
**Notes:** Bridges the Opportunity Flow (Qualifying → Solutioning → Proposing → Closing) to AIRE Build Discovery. Validates that what was sold is what will be built. Solutioning artifacts land in `context-solution/`.

### CON-01: Regression Test Suite Governance

**Purpose:** Ensure regression test suite grows proportionally with codebase and remains maintainable.
**Activates when:** Post Cycle 2, growing codebase.
**Cadence:** Continuous.
**Notes:** Already partially in the Continuous Layer (Q01: Automated Test Coverage ≥ 80%). This practice adds governance: test quality review, flaky test management, test-to-feature traceability.

---

## Relationship to Existing AIRE Build Components

### How Additive Practices Connect to the Continuous Layer

The Continuous Layer in [scaled-teams.md](scaled-teams.md) currently lists technical operations (CI/CD, security scanning, monitoring). Additive governance practices extend this layer:

| Current Continuous Layer (Technical)              | Additive Practices (Governance)         |
| ------------------------------------------------- | --------------------------------------- |
| CI/CD pipeline → build status, test results       | GOV-01 → delivery status reports        |
| Security scanning → vulnerability reports         | GOV-05 → security posture reviews       |
| Dependency monitoring → update recommendations    | GOV-06 → budget/timeline tracking       |
| Regression testing → regression reports           | GOV-02 → delivery management meetings   |
| Uptime monitoring → incident alerts               | GOV-03 → communication plan maintenance |
| Agent/automation monitoring → performance reports | GOV-04 → account health reviews         |

Both types follow the same operating model: **policy set by Principal Team, produces reports and alerts, does not make decisions without Principal approval.**

### How Additive Practices Connect to AIRE KPIs

Every additive practice connects to existing AIRE KPIs — it doesn't create a parallel measurement system:

| Practice | Consumes (AIRE KPIs)                          | Produces (Signals)                          |
| -------- | --------------------------------------------- | ------------------------------------------- |
| GOV-01   | B02, B03, L01, Q04                            | Report timeliness, data freshness           |
| GOV-02   | GOV-01 outputs                                | Meeting cadence, action item staleness      |
| GOV-03   | Stakeholder roster                            | Plan currency, coverage gaps                |
| GOV-04   | Business Value KPIs (V-R*, V-C*, V-Ri*, V-O*) | Account health (5 dimensions), renewal risk |
| GOV-05   | Q02, Q04                                      | Security posture, compliance gaps           |
| GOV-06   | B01, B02, A01, A04                            | Budget variance, milestone risk             |

### How Additive Practices Connect to the Commercial Agent

The [Commercial Agent](AIRE-Commercial-Agent.md) harvests KPI data from engagement repos and powers portfolio dashboards. Additive practices extend this:

- **GOV-01 reports** become a structured data source the Commercial Agent can aggregate across engagements
- **GOV-04 account health** data feeds the portfolio view alongside delivery KPIs — producing the AIRE equivalent of Lightwave's PDHI
- **GOV-06 budget data** enables financial reporting across the portfolio
- **Signal data** (GREEN/YELLOW/RED) from all practices could power a real-time portfolio health dashboard (as envisioned in the HelixAI proposal)

---

## Implementation Path

### Phase 1: Define the Architecture

- Formalize the 6-block practice structure as a methodology document
- Define the practice manifest format (YAML or similar) for machine-readable practice definitions
- Establish the activation model (engagement characteristics → practices enabled)
- Add practice activation to PROJECT-KICKOFF-CHECKLIST.md

### Phase 2: Pilot with GOV-01

- GOV-01 (Delivery Status Report) is the highest-ROI, lowest-risk starting point
- It's the use case with the most obvious automation path
- It has the clearest data pipeline (AIRE KPIs → report)
- It doesn't require organizational change — just automation of what LCMs already do manually

### Phase 3: Expand the Catalog

- Define remaining GOV practices based on real engagement needs
- Build the activation logic into the engagement QUICKSTART / kickoff checklist
- Connect signal data to Commercial Agent portfolio dashboards
- Address PDHI gap: GOV-04 + Commercial Agent should produce a comparable health score

### Phase 4: Agentic Governance Integration (if/when implemented)

- If an agentic governance system (such as the one proposed in the HelixAI deck) is built, practice manifests become the integration contract
- The governance system reads AIRE Build practice definitions and monitors compliance
- Signal data flows from AIRE Build repos into the governance engine
- The practice catalog becomes shared vocabulary between delivery (AIRE) and governance (agentic layer)
