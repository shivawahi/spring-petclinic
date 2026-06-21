---
copyright: "Copyright © 2026 3Pillar Global, Inc."
license: "Proprietary - 3Pillar Background IP"
date: "2026-04-04"
component: "3Pillar AIRE Build Methodology"
legal_notice: |
  PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY

  Component: 3Pillar AIRE Build Methodology
  Copyright © 2026 3Pillar Global, Inc. All Rights Reserved.

  This file contains 3Pillar Pre-Existing Materials. When used in client deliveries, this component is licensed pursuant to the Master Services Agreement between 3Pillar Global and the client.

  USE RESTRICTIONS:
  Unauthorized use, reproduction, or distribution is strictly prohibited.
---

About this file
This document is part of the methodology definition for AIRE Build. It describes the Principal Team concept, the Principals and their roles and responsibilities.

# The Principal Team

The Principal Team is a small, cross-functional group responsible for end-to-end delivery within a Build Cycle. Members bring deep expertise in their primary discipline but are expected to collaborate across areas to produce working software quickly. The Principal Team is always exactly **three Principals** — three is the constant, the roles are the variable.

## The Default Configuration

The default — and currently the only formally defined — configuration is:

- Product Principal — owns prioritization and acceptance
- Design Principal — owns user experience and design quality
- Engineering Principal — owns architecture and engineering delivery

This triad is optimized for custom software delivery where the client needs are: define scope, design experience, build software.

![Principal Team Roles](assets/svg/principal-team-roles.svg)

The [AI Principal](the-ai-principal.md) typically operates from the [Extended Team](scaled-teams.md#extended-team-composition) in an enablement capacity — establishing AI tooling, context repositories, and prompt libraries for the Principal Team. See [The AI Principal — Team Placement](the-ai-principal.md#team-placement) for details.

For engagements that need to scale beyond the Principal Team, see [Scaled Teams](scaled-teams.md).

## Configurable Principals

Not every engagement fits the default Product · Design · Engineering shape. The Configurable Principals model allows the three Principal roles to be adapted to match the engagement's most critical decision domains — the areas where human judgment, stakeholder access, and accountability matter most.

**The invariant:** always exactly 3 Principals. Not 2, not 4. The roles are configurable; the count is not.

**The principle:** the 3 Principal roles should mirror the client's 3 most important stakeholder concerns.

### Example Configurations

The configurations below are illustrative, not exhaustive. Teams may define other configurations as long as they satisfy the [rules](#rules-for-configuring-principals) below.

#### Custom Software (default)

**Principals:** Product · Design · Engineering

Optimized for greenfield application development where scope, experience, and implementation are the primary concerns.

![Custom Software: Product · Design · Engineering](assets/svg/principal-team-roles.svg)

**Key collaboration zones:**

- **Product + Design** — user stories: translating stakeholder needs into prototype screens
- **Design + Engineering** — UI implementation: turning prototype designs into production code
- **Product + Engineering** — feasibility: scoping features that are technically achievable within the cycle

#### Enterprise Modernization

**Principals:** Architecture · Business · Lifecycle Management

Brownfield complexity demands dedicated architecture authority. Legacy systems embed business logic that no one fully documents. Multi-phase migration requires dedicated lifecycle governance. Design may be less critical (enterprise UIs are often constrained by existing design systems).

![Enterprise Modernization: Architecture · Business · Lifecycle Management](assets/svg/principal-team-modernization.svg)

**Key collaboration zones:**

- **Architecture + Business** — legacy business logic: extracting and validating the rules embedded in existing systems
- **Architecture + Lifecycle Mgmt** — migration phases: sequencing technical cutover across system boundaries
- **Business + Lifecycle Mgmt** — cutover readiness: ensuring business continuity through each migration phase

#### AI / Automation

**Principals:** Product · Automation · Engineering

AI-native work requires dedicated authority over automation patterns — agent design, workflow orchestration, prompt engineering, model selection. This is the configuration where the [AI Principal](the-ai-principal.md) joins the Principal Team directly as the Automation Principal. Design may fold into Product (automation UIs are often dashboards).

![AI / Automation: Product · Automation · Engineering](assets/svg/principal-team-ai-automation.svg)

**Key collaboration zones:**

- **Product + Automation** — automation scope: defining which use cases warrant AI/agent solutions vs. conventional implementation
- **Automation + Engineering** — agent deployment: integrating agent workflows into the platform infrastructure and observability stack
- **Product + Engineering** — feasibility: scoping features within cycle timelines and infrastructure constraints

#### Data Platform

**Principals:** Data · Engineering · Business

Data-centric work requires dedicated authority over the data domain — modeling, governance, quality, lineage. The Business Principal ensures the platform answers the right questions and meets compliance requirements.

![Data Platform: Data · Engineering · Business](assets/svg/principal-team-data-platform.svg)

**Key collaboration zones:**

- **Data + Engineering** — data pipelines: aligning data models with pipeline architecture and performance requirements
- **Data + Business** — source systems: mapping business data needs to available sources and quality standards
- **Engineering + Business** — reporting infrastructure: ensuring analytics platforms meet business reporting and compliance needs

### Rules for Configuring Principals

The three roles are configurable, but not arbitrary. The following constraints apply:

1. **Always exactly 3.** Not 2. Not 4. Three people, three domains, three accountability boundaries.

2. **Domains must not overlap.** Each Principal is the final arbiter in their domain. If two Principals could both claim authority over a decision, the domains are poorly drawn. Redraw them.

3. **Every domain must have a client stakeholder counterpart.** If a Principal role doesn't map to someone on the client side who cares about that domain, the role is wrong. Principals exist to interface with stakeholders, not to satisfy internal org charts.

4. **One Principal must own the artifact lifecycle.** Someone must be responsible for the AIRE artifact model: when artifacts are created, reviewed, accepted, and transitioned. In the default triad, this is the Product Principal. In other configurations, it may be a Lifecycle Management Principal or Business Principal.

5. **One Principal must own the technical implementation.** Someone must be responsible for the codebase, architecture, and deployment. This is always some variant of Engineering or Architecture Principal.

6. **One Principal must own the client relationship for scope and acceptance.** Someone must be the person who can say "yes, this meets the requirement" or "no, this needs to change." This is the voice-of-the-client role.

### Configuration Timing

The Principal configuration is decided during engagement setup (before or at the start of Discovery) and documented in the Project Vision. It should be based on:

- The nature of the engagement (greenfield app, modernization, data platform, AI/automation, etc.)
- The client's stakeholder structure (who are the 3 most important decision-makers on the client side?)
- The primary risk domains (where does human judgment matter most?)

The configuration can be adjusted between Build Cycles if the engagement evolves, but should be stable within a cycle.

### How Configuration Affects the Extended Team

The Principal configuration determines which [extensions](AIRE-Extensions.md) are relevant and how they are governed:

- An **Architecture Principal** on a modernization project might delegate brownfield codebase analysis to an agent extension, but retain authority over migration strategy
- An **Automation Principal** on an AI engagement might delegate prompt testing to an agent extension, but retain authority over agent design decisions
- A **Business Principal** might delegate data extraction from legacy documents to an agent extension, but retain authority over business rule validation

On the default configuration, the Engineering Principal governs all [Continuous Layer](scaled-teams.md#the-continuous-layer) operations. On other configurations, continuous operations are governed by the Principal whose domain they fall under — for example, an Automation Principal might own agent monitoring while the Engineering Principal retains CI/CD.

## Operating Principles

The Principal Team is expected to be present and engaged during scheduled workshops and to act as the primary point of contact for stakeholder decisions during a cycle.

Each Principal is the final arbiter (reviewer) for work in their domain and is responsible for approving changes that affect that area. When decisions cross domains, Principals should collaborate to reach agreement and, if needed, escalate unresolved trade-offs to stakeholders for a decision.

For engagements that need to scale beyond the Principal Team, see [Scaled Teams](scaled-teams.md).

# Common Responsibilities

- Ensure compliance with standards, policies, and contextual guidance (context-house, context-solution, context-project)
- Prepare for, facilitate, and participate in workshops that produce working prototypes and prioritized scope
- Maintain and update key artifacts (Project Vision, Functional Scope, Architecture, Cycle Plan)
- Define and confirm acceptance criteria; validate outcomes against those criteria
- Communicate status, risks, open items, and decisions to stakeholders; coordinate follow-up actions

# The Product Principal

The Product Principal is responsible for defining product outcomes, prioritization, and acceptance criteria. They represent the voice of the customer and ensure that developed features deliver value.

- Owns the product backlog and cycle scope; prioritizes features for each Build Cycle
- Plans Discovery and Build activities with the Principal Team and stakeholders
- Facilitates workshops to elicit requirements, validate designs, and confirm scope
- Defines acceptance criteria and functional tests, and signs off on completed features

# The Design Principal

The Design Principal is responsible for user experience, interaction design, and ensuring the solution meets usability and accessibility goals.

- Synthesizes user needs and defines UX patterns and flows
- Produces and iterates on the UI prototype during workshops
- Ensures design consistency with the design system and accessibility standards
- Collaborates with Product to define acceptance criteria and with Engineering to ensure feasible implementations

# The Engineering Principal

The Engineering Principal is responsible for the technical design, implementation, and operational readiness of the solution.

- Defines and documents the architecture, system boundaries, and non-functional requirements (security, scalability, performance)
- Leads technical discovery, feasibility analysis, and tooling decisions
- Bootstraps the repository and initial application skeleton to enable rapid feature development
- Implements features, unit and integration tests, and CI/CD pipelines
- Automates functional tests and supports deployment and data-migration scripts
- Produces release notes and deployment guidance; supports post-deployment monitoring and handover
