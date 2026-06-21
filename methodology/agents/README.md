---
copyright: "Copyright © 2026 3Pillar Global, Inc."
license: "Proprietary - 3Pillar Background IP"
date: "2026-02-19"
component: "3Pillar AIRE Build Methodology"
legal_notice: |
  PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY

  Component: 3Pillar AIRE Build Methodology
  Copyright © 2026 3Pillar Global, Inc. All Rights Reserved.

  This file contains 3Pillar Pre-Existing Materials. When used in client deliveries, this component is licensed pursuant to the Master Services Agreement between 3Pillar Global and the client.

  USE RESTRICTIONS:
  Unauthorized use, reproduction, or distribution is strictly prohibited.
---

# AIRE Build Agent Personas

This directory contains AI agent persona definitions for the default Principal Team configuration (Product · Design · Engineering). These personas guide AI coding assistants to behave as effective collaborators within the Principal Team structure. For engagements using a different [Configurable Principals](../the-principal-team.md#configurable-principals) configuration, teams should create equivalent personas that reflect their chosen roles.

## How Agents Are Organized

Agent definitions live in three locations, each with a distinct purpose:

| Location              | Purpose                                                                                                                       |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `methodology/agents/` | Reference persona definitions — the "what and why" of each role                                                               |
| `.ai/agents/`         | Operational agent definitions — the canonical source of truth                                                                 |
| `.agents/`            | Generated cross-tool discovery directory — populated by `aire agents sync`; Cursor and Windsurf discover agents here natively |

**`.ai/agents/` is the single source of truth.** When updating an agent, edit the file in `.ai/agents/`. Then run `aire agents sync` to propagate to `.agents/` and IDE-specific folders (`.claude/agents/`, `.cursor/agents/`, etc.).

## How to Use These Personas

Each persona file defines a structured agent that can be loaded into your AI tool of choice (Claude Code, Cursor, Copilot, Windsurf, etc.). There are two ways to use them:

1. **As system prompts** — Copy the persona content into your AI tool's custom instructions or system prompt configuration.
2. **As agent files** — Place them in `.ai/agents/` and run `aire agents sync` to copy them to your tool's agent directory.

The personas are designed to work with the AIRE Build methodology documents. Each agent references the methodology files it needs and understands its role within the Principal Team.

## Available Personas

### Every Engagement

| Persona      | File                               | Role                                                                                 |
| ------------ | ---------------------------------- | ------------------------------------------------------------------------------------ |
| AI Principal | [ai-principal.md](ai-principal.md) | Owns AI enablement, context engineering, intent engineering, and agent customization |

The AI Principal is present on every engagement regardless of Principal Team configuration. See [The AI Principal](../the-ai-principal.md) for the full role definition.

### Default Configuration (Product · Design · Engineering)

| Persona               | File                                                 | Role                                                          |
| --------------------- | ---------------------------------------------------- | ------------------------------------------------------------- |
| Product Principal     | [product-principal.md](product-principal.md)         | Owns prioritization, requirements, and acceptance criteria    |
| Design Principal      | [design-principal.md](design-principal.md)           | Owns user experience, prototyping, and design quality         |
| Engineering Principal | [engineering-principal.md](engineering-principal.md) | Owns architecture, implementation, and technical delivery     |
| Discovery Facilitator | [discovery-facilitator.md](discovery-facilitator.md) | Guides the team through Discovery phase workshops and outputs |

### Configurable Principal Personas

These personas support non-default configurations. Enable the personas that match your engagement's Principal Team; see [Configurable Principals](../the-principal-team.md#configurable-principals) for configuration rules and examples.

| Persona                        | File                                                                   | Configuration                           | Role                                                              |
| ------------------------------ | ---------------------------------------------------------------------- | --------------------------------------- | ----------------------------------------------------------------- |
| Architecture Principal         | [architecture-principal.md](architecture-principal.md)                 | Enterprise Modernization                | Owns system design, migration strategy, and integration patterns  |
| Automation Principal           | [automation-principal.md](automation-principal.md)                     | AI / Automation                         | Owns agent design, workflow orchestration, and prompt engineering |
| Business Principal             | [business-principal.md](business-principal.md)                         | Enterprise Modernization, Data Platform | Owns business rules, process mapping, and stakeholder alignment   |
| Data Principal                 | [data-principal.md](data-principal.md)                                 | Data Platform                           | Owns data modeling, governance, quality, and lineage              |
| Lifecycle Management Principal | [lifecycle-management-principal.md](lifecycle-management-principal.md) | Enterprise Modernization                | Owns phasing, risk, deployment sequencing, and rollback strategy  |

## Making These Your Own

These personas are **starting points, not finished products**. Teams that customize their agent definitions to reflect their engagement context consistently get better results from AI tooling than teams that use the defaults as-is or abandon them in favor of bespoke prompts.

The [AI Principal](../the-ai-principal.md) is responsible for customizing agent definitions as part of their [Intent Engineering](../the-ai-principal.md#intent-engineering) responsibilities. This should happen during engagement setup and be refined throughout delivery.

### What to customize

Each `.ai/agents/` principal file includes a `## Customize This` section at the bottom with specific placeholders. At a minimum, the AI Principal should fill in:

- **Client domain vocabulary** — the terms the client uses for their entities, workflows, and systems. An agent that knows "a Policy is the client's term for a service agreement" produces better output than one that guesses.
- **Technology stack and patterns** — the specific frameworks, languages, infrastructure, and architectural patterns for this engagement. An Engineering Principal that knows the project uses Next.js, Supabase, and Vercel makes different recommendations than a generic one.
- **Stakeholder names and roles** — who the Principals interact with on the client side. An agent that knows "Sarah Chen is the VP of Product and the primary scope approver" can tailor communication appropriately.
- **Acceptance criteria patterns** — how this engagement defines "done." Some clients want formal UAT sign-off; others accept demo-based approval. The agent should know which.
- **Engagement-specific constraints** — compliance requirements, security policies, tool restrictions, or process gates that shape how work gets done.

### What NOT to customize

Do not remove or weaken the core methodology principles. The following should remain intact:

- The Principal Team structure and operating principles from [the-principal-team.md](../the-principal-team.md)
- The Build Cycle phases and artifact model from [AIRE-Build.md](../AIRE-Build.md)
- The "Proposes, Never Decides" constraint on agent behavior
- Cross-domain collaboration patterns in the "Working with the Principal Team" section

### Where customization lives

| What                                               | Where                                   | Who updates it                                                              |
| -------------------------------------------------- | --------------------------------------- | --------------------------------------------------------------------------- |
| Baseline persona definitions                       | `methodology/agents/`                   | aire-build template maintainers                                             |
| Operational agent definitions (sync source)        | `.ai/agents/`                           | AI Principal via `aire agents sync` from upstream, then local customization |
| Agent registry and customization status            | `context-project/agents.md`             | AI Principal                                                                |
| Engagement-specific context (loaded by all agents) | `context-solution/`, `context-project/` | AI Principal and Principal Team                                             |

Customization should happen in the `.ai/agents/` files — not in `methodology/agents/`, which tracks the upstream baseline. The `context-project/agents.md` registry tracks which agents have been customized (see the Customized column).
