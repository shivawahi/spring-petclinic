---
copyright: "Copyright © 2026 3Pillar Global, Inc."
license: "Proprietary - 3Pillar Background IP"
date: "2026-02-13"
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

This file provides an introduction to AIRE Build and its phases. The intended audience is all participants in AIRE Build.

# AIRE Build

AIRE Build is 3Pillar's proprietary, AI-Native methodology for rapidly building software. It is a post-Scrum methodology that provides a client-first experience. It emphasizes human interaction, collaboration, assets, and working code. Its philosophy is aligned to the vision of the [Agile Manifesto](https://agilemanifesto.org/).

AIRE Build is executed by a [Principal Team](the-principal-team.md) of exactly three practitioners working closely with client stakeholders. The default configuration — Product, Design, and Engineering — is optimized for custom software delivery; other configurations are available for different engagement types (see [Configurable Principals](the-principal-team.md#configurable-principals)). The [AI Principal](the-ai-principal.md) enables the Principal Team to work effectively in an AI-native way. Collectively this group provides the complete set of skills required to define, build, test, and deploy an application.

AIRE Build is an AI-Native methodology and could not exist as a process without extensive use of AI throughout the process.

AIRE Build is enabled by various 3Pillar tools including Helix, software archeology, and custom agents.

![AIRE Build Participants](assets/aire-build-participants.png)

# Overview

AIRE Build is made up of three phases

- **Discovery**: Discovery is designed to provide a high-level but complete requirement definition for the application along with the architecture and technical response to those requirements. The intention is not to provide a complete elucidation of the solution but rather to provide a high-level understanding.
- **Build Cycles**: During Build Cycles, the team identifies, describes, develops, tests, and prepares for deployment a subset of features. The Build Cycle has multiple steps including Planning, Preparation, Build Workshops, and finally Wrap Up. There are multiple Build Cycles in a project.
- **Deployment**: Deployment moves the completed features from a Build Cycle into production.

![The AIRE Build Cycle](assets/workshop-cycle-graphic.png)

# Discovery

Discovery is focused on establishing a complete set of requirements for the solution. The primary outputs from the Discovery include:

- A project vision
- A complete UI prototype of the full functional scope
- An architecture
- Additional information gathered during this process such as user roles, workflows, etc.

Discovery provides a UI prototype covering the full functional scope of the solution but in preparing the prototype the Discovery team does not need to address all functional, design or technical details of the solution. Similarly, business rules and data models are drafted but are not fully defined at this stage. Each of these areas will be addressed in the Build Cycle that addresses each functional area.

From a technical perspective, the Discovery team will need to consider the following:

- Technology stack selection
- Infrastructure requirements
- Integration and system interface requirements
- Security considerations
- General non-functional requirements

The architecture of the solution should be defined fully during Discovery. The expectation is that a full implementation of the architecture should be provided at the end of Discovery (not a prototype, but the production implementation).

Refer to [AIRE-Artifacts](AIRE-Artifacts.md) for a definition of the artifacts that should be produced during Discovery.

Discovery is aided by source materials such as the client RFP, 3Pillar Proposal, 3Pillar Solution Document as well as materials provided by the client such as user manuals, existing system documents, data models, architectures, coding standards, timeline, stakeholder list, etc. These documents should be gathered in the project repository and constitute key components of the project context.

## Preparation

Prior to beginning Discovery workshops, the 3Pillar team should analyze the inputs to identify key aspects of the project and client need. This preparation should result in:

- An initial draft of the Project Vision
- A discovery schedule

Discovery is organized as a series of facilitated workshops where the team builds the application incrementally and interactively with the client stakeholders present. Every workshop should be recorded and an AI-generated transcript made available to participants.

## Workshop Activities

The UI Prototype is built in a series of workshops facilitated by the Principal Team. On the default configuration, the Product Principal and Design Principal lead these sessions; on other [configurations](the-principal-team.md#configurable-principals), the scope-and-acceptance and experience-domain Principals lead. Each workshop should focus on different aspects of the solution. Topics might include:

- the information architecture
- a particular feature set
- the design system
- specific roles and personas
- specific workflows
- a general review of the whole solution

The structure and order of these activities should be determined by the Principal Team in collaboration with the client stakeholders. The expectation is that the client agrees to the scope incrementally within the workshops.

The recommended daily workshop schedule is:

![Discovery Workshop Schedule](assets/svg/discovery-workshop.svg)

In the morning the Principal Team and client stakeholders:

- Review the previous day's work and address open items
- Confirm the day's agenda and scope of discussions
- Review new materials from the client
- Work through the topic of the day, creating the UI in realtime
- Stakeholders review the prototype and agree on the design
- Wrap up the session and agree on the agenda for the next workshop

In the afternoon the Principal Team:

- Makes the prototype available to the stakeholders
- Provides the list of open items to the stakeholders
- Reviews the morning activities
- Works on open items and makes refinements as needed to the prototype
- Updates the Functional Scope and Architecture documents based on new knowledge

In the afternoon the stakeholders:

- Research open items (discuss internally, produce/find reference documents)
- Consider the work for tomorrow
  Running in parallel with the prototyping activities are technical activities and discussions to produce the supporting Functional Scope and Architecture documents.

## Bootstrapping the Solution

The implementation-domain Principal (Engineering Principal on the default configuration) is responsible for not just the architecture but also creating the "empty" application during Discovery. The scope of this task can vary widely but in general, at the end of Discovery there should be an application into which the Build Workshops can add features.

The need to bootstrap the application before the first Build Cycle should be factored into the choice of architecture. Rapid start frameworks and commodity standard architectural patterns are encouraged.

## Delivery, Final Review and Sign Off

The Discovery activity concludes with a final review with the stakeholders of the UI Prototype, Functional Scope, Architecture and other documents.

There is likely to be a large amount of material in these documents. It is recommended to review and discuss these documents through the Discovery activity to build stakeholder confidence and identify weaknesses early.

## Tools

The following tools are recommended:

- Figma Make for creating prototypes
- Claude Sonnet 4.5 or later for general development activities and analysis
- Gemini for creating transcripts
- Custom 3Pillar agents as needed

All workshops should be recorded and transcripts added to the project repository. Transcripts are preferred over individual notes.

# The Build Cycle

A solution is created through a series of Build Cycles. Build Cycles are analogous to sprints in Scrum, but with key differences related to roles and outputs. There are four activities in each Cycle:

- Planning
- Preparation
- Build
- Wrap Up

A Build Cycle should typically run for 2 or 3 weeks depending on the pace of preparation and stakeholder availability. The level of activity within that timeframe varies significantly, from low-intensity activities such as Planning to high-engagement activities during the Build Workshops. The illustration below shows how the level of activity varies throughout the cycle for both clients and Principals.

![Build Cycle Activity Levels](assets/activity-levels.png)

![Build Cycle Flowchart](assets/svg/build-cycle-flowchart.svg)

## Planning

The Planning activity produces the `Cycle Plan` document.

During this phase the team will:

- Create a new Cycle folder in the repo
- Identify the functional scope of the Cycle and the expected outcome
- Identify prerequisites for the workshops including additional documentation and decisions on open items (from Discovery). Ideally, named individuals will be tasked with finding, collating, or creating the necessary information.
- Identify the stakeholders who will participate
- Confirm expected dates for the Workshops (typically 4 sequential half days)

The Planning phase of the Build Cycle usually lasts a few days and is a low intensity activity.

## Preparation

Preparation is a quiet time in the Cycle where individuals who have been tasked with gathering information complete their tasks.

At the same time the Principal Team prepares for the workshops by reviewing the prototype and supporting documents and planning out the sequence of activities within the workshops.

The Preparation phase continues until the participants - the Principal Team and stakeholders - agree that the materials needed to start the Workshop phase are available.

A key task with Preparation is to transfer the prototype (usually in Figma Make) into the code base. This is a key activity that can be carried out rapidly using the LLM. Integration of the Figma Make MCP Server is useful too.

## Build Workshops

Build Workshops operate in a similar fashion to the Discovery workshops with group activities in the morning and cleanup and prep in the afternoon.

We recommend 4 days of workshops in a single week with meetings scheduled at the beginning and end of each day and individual tasking in the afternoon.

With the project repository, a "feature branch" should be created for the workshop. Code should be committed regularly into that branch, with each member of the Principal Team making updates and committing simultaneously. Close coordination is required.

The goal is to produce production ready code at the end of each day and to get sign off of the scope at the end of the Workshop activity. This requires close cooperation between the Principal Team — on the default configuration, the Product and Design Principals facilitate functional and design conversations while the Engineering Principal works to ensure these requirements are fully implemented. On other [configurations](the-principal-team.md#configurable-principals), the equivalent domain Principals divide facilitation and implementation responsibilities according to their roles.

All members of the Principal Team operate and maintain the code within the repo simultaneously. One Principal may update a screen design while another makes updates to the backend business logic to support that new design. It's also possible that a Principal is able to use the LLM to implement all the changes throughout the stack with a single prompt. Close cooperation between the Principal Team members is essential.

## Wrap Up

After the last Workshop there is likely to be a list of open items. The Wrap Up activity is designed to give the Principal Team time to resolve these issues and create documentation necessary to make the code production ready.

Possible activities include:

- Resolving merge issues between the Build Cycle and the main branch
- Ensuring that as-built documentation is updated
- Updating and expanding unit and functional (regression) tests
- Completing automated code reviews and ensuring the code base meets required standards
- Preparing a release note
- Testing and confirming the deployment and data migration scripts
- Identifying bugs (functional, or missing requirements)

The Wrap Up activity ends with a Handover meeting where the output of the Build Cycle is reviewed and the Production Deployment process begins. The Handover meeting includes:

- a demonstration of the new functionality
- a review of the deployment process, data migration scripts etc.

# Scheduling Build Cycles

Build Cycles are not executed back to back, but there is likely to be a gap of a few days or weeks before the next cycle begins. This break is designed to allow for downstream activities including security scanning, data migration, training and UAT.

The illustration below shows how these episodic build cycles might look. Note that not all cycles need to result in a deployment.

![Episodic Build Cycles](assets/build-cycle-scheduling.png)

# Supporting Operations

UAT issues, production bugs, urgent feature requests, and other issues are handled as tickets and fixed either:

- out of cycle as urgent patches to the code
- as part of the next scheduled Build Cycle

The Principal Team is generally not responsible for ProdOps although they may provide detailed technical support and problem identification when needed.
