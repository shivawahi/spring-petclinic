---
copyright: "Copyright © 2026 3Pillar Global, Inc."
license: "Proprietary - 3Pillar Background IP"
date: "2026-03-30"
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

This document defines the operating model for scaling AIRE Build engagements beyond the core [Principal Team](the-principal-team.md). It covers when scaling is appropriate, how Extended Teams are composed, how they integrate with the [Build Cycle](AIRE-Build.md), and how the Continuous Layer operates between cycles.

This document is part of a broader operating model ([#84](https://github.com/3PillarGlobal/aire-build/issues/84)) that also introduces [Configurable Principals](the-principal-team.md#configurable-principals) and an [Extension Compatibility Contract](AIRE-Extensions.md). This document focuses on the operational mechanics of scaling.

# Scaled Teams: The Operating Model

## The Layered Team Model

AIRE's team structure is organized as layers, with the Principal Team at the top:

![The Layered Team Model](assets/svg/concentric-team-model.svg)

### Key Principles

- **The Principal Team is always the top layer.** Every engagement has one. It cannot be removed, automated, or diluted. The Principal Team is the methodology.
- **Support layers are optional and additive.** A project may use only the Principal Team (most engagements). Larger projects may add an Extended Team. Complex ongoing systems may add a Continuous Layer.
- **Authority flows downward from the Principal Team.** The Extended Team proposes; the Principal Team accepts. The Continuous Layer reports; the Principal Team decides. No support layer can override, bypass, or contradict the Principal Team.
- **Each layer has its own operating cadence.** The Principal Team operates in Build Cycles (episodic). The Extended Team operates between workshops (task-driven). The Continuous Layer operates continuously (policy-driven). These cadences coexist without conflicting.

## When to Scale

The Principal Team model is sufficient for most AIRE engagements. Scaling is appropriate when:

- **Implementation throughput** exceeds what 3 Principals can deliver within cycle timelines
- **Codebase size** requires parallel workstreams that a single Engineering Principal can't manage alone
- **Domain breadth** requires specialized knowledge beyond the Principals' expertise
- **Continuous operations** (monitoring, security, regression) are needed alongside episodic Build Cycles
- **Account governance** requires organizational roles (LCM, Client Partner) for portfolio visibility, commercial oversight, or multi-engagement coordination

Scaling is NOT appropriate as a default. The Principal Team should exhaust its own capacity — augmented by AI tools within the core layer — before adding support layers.

## Extended Team Composition

The Extended Team may include:

**Additional humans:**

- Developers working under Engineering Principal direction
- Specialists (security, data, accessibility, QA) contributing to specific cycle phases
- Analysts supporting Product Principal with research or documentation
- Operations staff supporting infrastructure, deployment, and environment management

**AI Principal (enablement):**

- When an engagement does not require a full-time [AI Principal](the-ai-principal.md) on the Principal Team, the AI Principal may join the Extended Team in an enablement capacity — establishing AI tooling, context repositories, and prompt libraries for the Principal Team to use
- The AI Principal remains the authority on AI-related decisions but operates on a task-driven cadence aligned with the Extended Team rather than participating in every workshop

**Agent extensions:**

- Brownfield analysis agents (codebase scanning, dependency mapping)
- Code review agents (style, security, pattern compliance)
- Test generation agents (unit tests, integration tests, regression suites)
- Documentation agents (API docs, change logs, deployment guides)

**What the Extended Team does NOT include:**

- Additional "Principals" or decision-makers — authority stays with the Principal Team
- Autonomous agents that make acceptance decisions
- External stakeholder-facing roles — client interaction is a Principal Team responsibility

## Extended Team in the Build Cycle

Here's how the Extended Team integrates with AIRE's Build Cycle structure:

### Planning (Principal Team leads)

- Principal Team defines cycle scope and Cycle Plan
- Extended Team is briefed on scope and assigned preparation tasks
- Agent extensions are configured for the cycle's technical context

### Preparation (Extended Team active)

- Extended Team executes preparation tasks: prototype transfer, scaffolding, environment setup
- Agent extensions run brownfield analysis, generate test stubs, prepare boilerplate
- Principal Team reviews preparation outputs before workshops begin

### Build Workshops (Principal Team leads, Extended Team supports)

- Principal Team facilitates workshops with stakeholders (this never changes)
- Extended Team may implement in parallel branches under Principal direction
- Agent extensions provide real-time assistance: code generation, test execution, CI
- All code produced by Extended Team is reviewed by Engineering Principal before merge

### Wrap Up (Shared responsibility)

- Extended Team handles: test expansion, documentation updates, code review execution
- Agent extensions handle: automated review checklists, coverage reports, security scans
- Principal Team handles: merge approval, release notes, stakeholder handover, ROI assessment
- Principal Team signs off on all outputs before cycle closes

## The Continuous Layer

The Continuous Layer operates between Build Cycles under policy set by the Principal Team:

| Continuous Operation        | Policy Set By (default)                     | Produces                   | Configuration                    |
| --------------------------- | ------------------------------------------- | -------------------------- | -------------------------------- |
| CI/CD pipeline              | Implementation-domain Principal             | Build status, test results | `context-project/ci-provider.md` |
| Security scanning           | Implementation-domain Principal             | Vulnerability reports      | —                                |
| Dependency monitoring       | Implementation-domain Principal             | Update recommendations     | —                                |
| Regression testing          | Implementation-domain Principal             | Regression reports         | —                                |
| Uptime monitoring           | Implementation-domain Principal             | Incident alerts            | —                                |
| Data quality checks         | Data-domain Principal (if applicable)       | Quality reports            | —                                |
| Agent/automation monitoring | Automation-domain Principal (if applicable) | Performance reports        | —                                |

Which Principal governs which continuous operation depends on the engagement's [role configuration](the-principal-team.md#configurable-principals). On the default configuration (Product · Design · Engineering), the Engineering Principal owns all continuous operations. On other configurations, ownership follows domain alignment — for example, an Automation Principal might own agent monitoring while an Engineering Principal retains CI/CD.

### Governance Operations

On some engagements, organizational roles such as Lifecycle Managers (LCMs), Product Delivery Managers (PDMs), or Client Partners may be present. The Principal Team is complete without them. These roles scale with the engagement — as the project, client organization, team size, or commercial complexity grows, governance needs emerge naturally.

When present, these roles operate within the Continuous Layer:

| Governance Operation         | Role                     | Produces                                 |
| ---------------------------- | ------------------------ | ---------------------------------------- |
| Delivery status reporting    | LCM / PDM                | Structured status reports for leadership |
| Delivery management meetings | LCM / PDM                | Decision logs, action items              |
| Account health review        | Client Partner           | Account health scorecard, renewal plans  |
| Budget and timeline tracking | LCM / PDM                | Variance reports, milestone status       |
| Client communication plan    | LCM or Product Principal | Communication matrix, escalation paths   |

These roles follow the same operating model as technical operations: they produce reports and surface signals, but delivery decisions remain with the Principal Team. The LCM does not override scope decisions made in a workshop with a client. The Client Partner does not direct the Principal Team's technical approach.

Not every engagement needs these roles. On a core 3-person engagement with direct client access, the Principal Team handles governance naturally through workshops and cycle artifacts. Governance roles activate when there is organizational distance between the delivery team and account oversight — for example, when there are multiple engagements on the same account, a large client stakeholder group, or portfolio-level reporting requirements.

For detailed definitions of additive governance practices, see [#98](https://github.com/3PillarGlobal/aire-build/issues/98).

**Key constraint:** The Continuous Layer produces reports and alerts. It does not make deployment decisions, merge code, or modify production systems without Principal approval (unless explicit policy permits it for specific cases like critical security patches).
