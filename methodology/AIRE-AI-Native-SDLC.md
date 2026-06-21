---
copyright: "Copyright © 2026 3Pillar Global, Inc."
license: "Proprietary - 3Pillar Background IP"
date: "2026-03-03"
component: "3Pillar AIRE Build Methodology"
legal_notice: |
  PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY

  Component: AI Native SDLC Framework
  Copyright © 2026 3Pillar Global, Inc. All Rights Reserved.

  This file contains 3Pillar Pre-Existing Materials. When used in client deliveries, this component is licensed pursuant to the Master Services Agreement between 3Pillar Global and the client.

  USE RESTRICTIONS:
  Unauthorized use, reproduction, or distribution is strictly prohibited.
---

# AIRE Build — AI-Native SDLC

> **AIRE Build AI-Native SDLC Framework** — Bring structure, quality, and repeatability to AI-assisted development, integrated with the AIRE Build methodology.

The AI-Native SDLC replaces free-form prompting with **13 specialized AI agents**, **structured workflows**, and **enforced coding standards** to produce consistent, production-quality code — all orchestrated through AIRE Build Cycles.

---

## Table of Contents

- [What is AIRE Build AI-Native SDLC?](#what-is-aire-build-ai-native-sdlc)
- [How It Works](#how-it-works)
- [The 13 Agents](#the-13-agents)
- [The Workflows](#the-workflows)
- [Greenfield vs Brownfield](#greenfield-vs-brownfield)
- [Dependency Graph & Waves](#dependency-graph--waves)
- [DevOps Workflows](#devops-workflows)
- [Workflow Examples](#workflow-examples)
- [Daily Development Workflow](#daily-development-workflow)
- [Jira MCP Integration Guide](#jira-mcp-integration-guide)
- [GitHub Projects Integration](#github-projects-integration)
- [Bug & Incident Reporting](#bug--incident-reporting)
---

## What is AIRE Build AI-Native SDLC?

AIRE Build AI-Native SDLC is a **framework for AI-assisted development** that integrates with the AIRE Build methodology to provide:

| Component     | What It Does                                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------- |
| **Agents**    | 13 specialized AI personas (Initializer, Discovery Analyst, Analyst/PM Greenfield, Analyst/PM Brownfield, Architect, Product Owner, Build Cycle Planner, UI/UX Designer, Dev, Reviewer, QA, DevOps, Requirements Steward) |
| **Workflows** | Step-by-step processes for every development and infrastructure task, aligned with AIRE Build Cycles                |
| **Rulebooks** | Quality standards (SOLID principles, clean architecture, design patterns, testing, DevOps standards, requirements stewardship, greenfield/brownfield, review, implementation)                                 |

**The result**: Every AI-generated code follows the same standards, patterns, and principles — regardless of which developer or AI tool is used.

### Key Benefits

- ✅ **Consistent Quality** — SOLID principles enforced in every file
- ✅ **No Assumptions** — AI always asks before assuming
- ✅ **Full Traceability** — Discovery → Architecture → Code → Review documented
- ✅ **IDE Agnostic** — Works with Cursor, Windsurf, GitHub Copilot, Claude Code, Kiro, Antigravity
- ✅ **AIRE Build Aligned** — Workflows follow Planning → Preparation → Build Workshops → Wrap Up → Handover
- ✅ **Safe for Legacy Code** — Brownfield workflows prevent breaking changes

---

## How It Works

AIRE Build AI-Native SDLC has 3 core components that work together:

```
┌─────────────────────────────────────────────────────────────┐
│                        YOU (Human)                          │
│                              │                              │
│                              ▼                              │
│     ┌─────────────────────────────────────────────────┐     │
│     │              TRIGGER A WORKFLOW                 │     │
│     │      (e.g., "aire-dev-implement story 1.1")     │     │
│     └─────────────────────────────────────────────────┘     │
│                              │                              │
│                              ▼                              │
│  ┌────────────┐    ┌────────────┐    ┌────────────┐         │
│  │   AGENT    │───>│  WORKFLOW  │───>│  RULEBOOK  │         │
│  │(AIRE_DEV)  │    │  (steps)   │    │(standards) │         │
│  └────────────┘    └────────────┘    └────────────┘         │
│                              │                              │
│                              ▼                              │
│     ┌─────────────────────────────────────────────────┐     │
│     │              DOCUMENTED OUTPUT                  │     │
│     │   (code in solution/ + tests + review in docs/) │     │
│     └─────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

### Agents

AI Agents with specific roles. Each agent has:

- **Identity** — Persona, who they are (e.g., "Senior Developer")
- **Task** — What they do
- **Constraints** — Rules they must follow
- **Workflows** — Processes they execute

### Workflows

Step-by-step processes with:

- **Command to trigger** — How to activate them
- **Execution steps** — Checkboxes to follow
- **Output templates** — What gets produced

### Rulebooks

Quality standards, for example:

- **SOLID principles** — Single Responsibility, Open/Closed, etc.
- **Clean Architecture** — Layer separation
- **Testing standards** — ≥85% coverage required

---

## The 13 Agents

| Agent                          | Role                                                                          |
| ------------------------------ | ----------------------------------------------------------------------------- |
| **AIRE_INITIALIZER**           | Initializes greenfield project kickoff                                      |
| **AIRE_DISCOVERY_ANALYST**     | Synthesize requirements from scope and transcripts                            |
| **AIRE_ANALYST_PM_GREENFIELD** | Gather requirements for new projects                                          |
| **AIRE_ANALYST_PM_BROWNFIELD** | Analyze existing codebases                                                    |
| **AIRE_ARCHITECT**             | Design system architecture                                                    |
| **AIRE_BUILD_CYCLE_PLANNER**   | Break scope into AIRE Build Cycles                                            |
| **AIRE_UI_UX_DESIGNER**        | Create UI/UX design specifications                                            |
| **AIRE_DEV**                   | Implement code with tests (code → `solution/`)                                |
| **AIRE_REVIEWER**              | Code review and quality checks                                                |
| **AIRE_QA**                    | Test plans, validation, regression, triage                                    |
| **AIRE_DEVOPS**                | CI/CD pipelines, IaC, deployment automation, infrastructure evolution         |
| **AIRE_PRODUCT_OWNER**         | Authors implementation plans and per-story files                  |
| **AIRE_REQUIREMENTS_STEWARD**  | Detects requirement drift; stages Change Requests, edits planned stories, applies foundation file writes behind one preview-then-confirm gate  |


---

## The Workflows

### Trigger Words Quick Reference

| #   | Type                        | Command                                 | What It Does                                                              |
| --- | --------------------------- | --------------------------------------- | ------------------------------------------------------------------------- |
| 1   | **Project Kickoff**         | `aire-project-kickoff`                  | Initialize project tracking                                               |
| 2   | **Discovery**               | `aire-discovery`                        | Conduct discovery and requirements synthesis                              |
| 3   | **Greenfield Architecture** | `aire-greenfield-architecture`          | Design system architecture                                                |
| 4   | **Greenfield Patterns**     | `aire-greenfield-patterns`              | Define design patterns and coding standards                               |
| 5   | **Build Cycle Planning**    | `aire-build-cycles`                     | Break scope into AIRE Build Cycles                                        |
| 6   | **Greenfield Planning**     | `aire-greenfield-plan`                  | Create implementation plan (epics & stories)                              |
| 7   | **UI/UX Design**            | `aire-ui-ux-design`                     | Create UI/UX design specification _(optional)_                            |
| 8   | **Brownfield Inspect**      | `aire-brownfield-inspect`               | Analyze existing codebase                                                 |
| 9   | **Brownfield Deep Dive**    | `aire-brownfield-deep-dive [subsystem]` | Deep dive into specific area                                              |
| 10  | **Brownfield Plan**         | `aire-brownfield-plan`                  | Plan changes to existing code                                             |
| 11  | **Development**             | `aire-dev-implement [N.M]`              | Implement features (code → `solution/`)                                   |
| 12  | **Code Review**             | `aire-review-code`                      | Perform code review                                                       |
| 13  | **Dev Remediate**           | `aire-dev-remediate`                    | Fix defects identified in code review or QA bug-triage report             |
| 14  | **QA Test Plan**            | `aire-qa-test-plan`                     | Create structured QA test plan                                            |
| 15  | **QA Validate**             | `aire-qa-validate`                      | Validate implementation against requirements                              |
| 16  | **QA Regression**           | `aire-qa-regression`                    | Run regression tests                                                      |
| 17  | **QA Triage**               | `aire-qa-triage`                        | Triage and prioritize bugs or test failures                               |
| 18  | **DevOps Discovery**        | `aire-devops-discover`                  | Auto-detect app profile, gather deployment requirements, optional Jira linking |
| 19  | **DevOps Pipeline**         | `aire-devops-pipeline`                  | Create CI/CD pipelines, Dockerfile, Compose, Terraform IaC                |
| 20  | **DevOps Deploy**           | `aire-devops-deploy`                    | Full infra setup — server, SSL, monitoring, health checks, runbooks       |
| 21  | **DevOps Infra Evolve**     | `aire-devops-infra-evolve`              | Brownfield infra analysis and safe evolution planning                     |
| 22  | **Enhancement**             | `aire-enhancement`                      | Document and implement a minor enhancement                                |
| 23  | **Brownfield Architecture** | `aire-brownfield-architecture`          | Reconstruct architecture documentation for an existing codebase           |
| 24  | **Brownfield Patterns**     | `aire-brownfield-patterns`              | Extract and document existing coding patterns and standards               |
| 25  | **Drift**                   | `aire-drift`                            | Detect impact of a requirement change; stage Change Request bundle, direct-edit planned stories, create new stories, and apply foundation writes behind one preview-then-confirm gate |

---

## Greenfield vs Brownfield

### Greenfield (New Projects)

Use when building something **from scratch**.

**Workflow**:

1. `aire-project-kickoff` → Initialize project tracking
2. `aire-discovery` → Conduct discovery, synthesize requirements
3. `aire-greenfield-architecture` → Design system architecture
4. `aire-greenfield-patterns` → Define coding patterns and standards
5. `aire-build-cycles` → Break scope into AIRE Build Cycles
6. `aire-ui-ux-design` → Create UI/UX design specification _(optional)_
7. `aire-greenfield-plan` → Create step-by-step implementation plan (epics & stories)
8. `aire-dev-implement` → Build each story (code → `solution/`)
9. `aire-review-code` → Review each story _(optional)_
10. `aire-qa-test-plan` → Create QA test plan _(optional)_
11. `aire-qa-validate` → Validate against requirements _(optional)_
12. `aire-qa-regression` → Run regression tests _(optional)_
13. `aire-qa-triage` → Triage any failures found  _(optional)_
14. `aire-dev-remediate` → Fix issues raised in review or triage _(optional)_
15. `aire-devops-discover` → Gather deployment requirements and detect app profile
16. `aire-devops-pipeline` → Generate CI/CD pipelines, Dockerfile, Terraform IaC
17. `aire-devops-deploy` → Full infrastructure setup and deployment runbooks

> **Utility workflows** (invoke as needed at any point):
> - `aire-enhancement` → Document and implement a minor enhancement on an ongoing project
> - `aire-drift` → Detect impact of a requirement change; stage Change Request bundle, edit planned stories, create new stories

**Example**:

```
You: "aire-project-kickoff"
AI:  "Initializing project tracking..."
     Creates docs/status.md and (optionally) sets up Jira / GitHub Projects

You: "aire-discovery"
AI:  "I'll analyze the functional scope and reference materials..."
     Produces docs/requirements.md

You: "aire-greenfield-architecture"
AI:  "Based on requirements, here's the system architecture..."
     Produces docs/architecture/ files

You: "aire-greenfield-patterns"
AI:  "Here are the coding patterns for this project..."

You: "aire-build-cycles"
AI:  "I'll break this into build cycles..."
     Produces build-cycles/<cycle-id>/cycle-plan.md

You: "aire-greenfield-plan"
AI:  "Here's the implementation plan for Cycle 1..."
     Produces docs/plans/implementation-plan.md
```

### Brownfield (Existing Code)

Use when working with **existing codebases**, make sure the existing codebase is in the project root.

**Workflow**:

1. `aire-brownfield-inspect` → AI analyzes entire codebase
2. `aire-brownfield-deep-dive [area]` → Detailed analysis of specific area
3. `aire-discovery` → Define requirements from analysis
4. `aire-brownfield-architecture` → Design target state architecture for the changes
5. `aire-brownfield-patterns` → Compare existing patterns against rulebook; define coding standards
6. `aire-build-cycles` → Break requirements into build cycles
7. `aire-ui-ux-design` → Create UI/UX design specification _(optional)_
8. `aire-brownfield-plan` → Plan changes (stories carry BUILDID if cycles used)
9. `aire-dev-implement` → Make changes safely (code → `solution/`)
10. `aire-review-code` → Review changes _(optional)_
11. `aire-dev-remediate` → Fix issues raised in review _(optional)_
12. `aire-qa-test-plan` → Create QA test plan _(optional)_
13. `aire-qa-validate` → Validate against requirements _(optional)_
14. `aire-qa-regression` → Run regression tests _(optional)_
15. `aire-qa-triage` → Triage and prioritize bugs found during validation/regression _(optional)_
16. `aire-dev-remediate` → Fix triaged bugs _(optional)_
17. `aire-devops-infra-evolve` → Scan existing infra and produce a safe evolution plan
18. `aire-devops-pipeline` → Refactor/upgrade existing pipelines and IaC in Evolution Mode
19. `aire-devops-deploy` → Apply evolved Terraform/configs, validate no regression, regenerate runbooks

> **Utility workflows** (invoke as needed at any point):
> - `aire-enhancement` → Document and implement a minor enhancement on an ongoing project
> - `aire-drift` → Detect impact of a requirement change; stage Change Request bundle, edit planned stories, create new stories


**Example**:

```
You: "aire-brownfield-inspect"
AI:  "I'll analyze the codebase..."

     System Overview:
     - Architecture: Monolithic MVC
     - Stack: Node.js/Express
     - Database: PostgreSQL
     - Test Coverage: 78%

You: "aire-brownfield-deep-dive auth"
AI:  Analyzes auth subsystem in detail
```
---
## Dependency Graph & Waves

When a plan has 2+ stories, both the Greenfield and Brownfield planning workflows generate `docs/plans/dependency-graph.yml` — a machine-readable map of which stories depend on which, derived from each story's `files_touched` and `requires` fields.

### What is a wave?

A **wave** is a group of stories that have **no dependencies on each other** and can therefore be worked on **in parallel**.

- **Wave 1** = stories with no prerequisites (`requires: []`).
- **Wave N+1** = stories whose prerequisites are all satisfied by **waves ≤ N**. Therefore, to begin developing **Wave N+1**, all preceding waves must be implemented.
- Every story carries a `wave: N` field and is pushed to Jira / GitHub with a `wave-N` label so the board can be filtered by wave.


### Where to find it

- `docs/plans/dependency-graph.yml` — the source of truth (YAML).
- `docs/plans/implementation-plan.md` → top `## Dependency Graph` section — Mermaid `graph TD` mirror, color-coded by wave, plus a wave summary table.
- Jira / GitHub board filtered by the `wave-N` label to see the current ready set.

---

## DevOps Workflows

The **AIRE_DEVOPS** agent handles CI/CD, infrastructure as code, and deployment through 4 dedicated workflows. It integrates with the rest of the AIRE Build pipeline — triggered after QA completes or whenever infrastructure changes are needed.

### The `AI-Native-SDLC/references/devops` Reference Folder

Drop existing DevOps documentation here **before** running any DevOps workflow — infrastructure PDFs, architecture diagrams, network topology images, deployment runbooks, or any existing pipeline configs.

```
AI-Native-SDLC/references/devops/
├── infra-architecture.pdf
├── network-topology.png
└── target-state.md
```

Both `aire-devops-discover` (greenfield) and `aire-devops-infra-evolve` (brownfield) run a **mandatory reference check** — they read every `.md`, `.txt`, `.pdf`, `.docx` and view every image in this folder before asking any discovery questions. Values extracted from these references (cloud provider, regions, resource names, SKUs, compliance requirements) are **pre-filled as defaults** in discovery questions — you confirm or override each one. On conflict, your answer wins.

---

### Scenario 1: Greenfield — New Infrastructure from Scratch

```
aire-devops-discover  →  aire-devops-pipeline  →  aire-devops-deploy
```

| Step | Command                  | What It Does                                                                                                            |
| ---- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| 1    | `aire-devops-discover`   | Auto-detects app language/framework, asks deployment questions (cloud, modules, naming), generates `docs/deployment/discovery-report.md` |
| 2    | `aire-devops-pipeline`   | Creates CI/CD pipelines (GitHub Actions / GitLab CI / Bitbucket Pipelines), Dockerfile, Docker Compose, Terraform IaC  |
| 3    | `aire-devops-deploy`     | Reads discovery report, creates server setup scripts, SSL, monitoring, health checks, and runbooks — zero to deployed   |

**Example**:

```
You: "aire-devops-discover"
AI:  Checks discovery/devops/ for existing references...
     Auto-detects: Node.js / Express app in solution/

     ❓ Cloud provider? [AWS / Azure / GCP / DigitalOcean]
     ❓ Deployment target? [VM / Container / Kubernetes / Serverless]
     ❓ CI/CD platform? [GitHub Actions / GitLab CI / Bitbucket]
     ...
     ✅ docs/deployment/discovery-report.md generated

You: "aire-devops-pipeline"
AI:  Reading discovery report...
     ✅ .github/workflows/ci.yml created
     ✅ Dockerfile created
     ✅ docker-compose.yml created
     ✅ terraform/main.tf created

You: "aire-devops-deploy"
AI:  Reading discovery report + IaC...
     ✅ scripts/server-setup.sh created
     ✅ nginx config with SSL created
     ✅ Monitoring config (Prometheus/Grafana) created
     ✅ docs/deployment/runbook.md created
```

---

### Scenario 2: Brownfield — Evolving Existing Infrastructure

```
aire-devops-infra-evolve  →  aire-devops-pipeline  →  aire-devops-deploy
```

| Step | Command                    | What It Does                                                                                                         |
| ---- | -------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 1    | `aire-devops-infra-evolve` | Scans existing IaC, pipelines, Docker, K8s configs; generates architecture design; produces a safe evolution plan    |
| 2    | `aire-devops-pipeline`     | Detects the evolution plan and enters **Evolution Mode** — refactors/upgrades pipelines and IaC per the plan with rollback safety |
| 3    | `aire-devops-deploy`       | Reads discovery report + evolution plan, applies evolved Terraform/configs, validates no regression, regenerates runbooks |

**Example**:

```
You: "aire-devops-infra-evolve"
AI:  Scanning existing infrastructure...
     - Found: GitHub Actions pipeline (2 jobs, no caching)
     - Found: Dockerfile (no multi-stage build)
     - Found: Terraform 0.13 (upgrade available)

     Current state:    Basic CI, single-stage Docker, no monitoring
     Evolution goals:  Add caching, multi-stage Docker, upgrade Terraform, add health checks

     ✅ docs/deployment/infra-evolution-plan.md generated

You: "aire-devops-pipeline"
AI:  Evolution mode detected...
     ✅ .github/workflows/ci.yml updated (added caching, parallelism)
     ✅ Dockerfile refactored to multi-stage build
     ✅ terraform/ upgraded to 1.x syntax

You: "aire-devops-deploy"
AI:  ✅ Runbooks updated for evolved configuration
     ✅ Rollback procedure documented
```

---

## Workflow Examples

### Example 1: Building a New Feature (Greenfield)

```
Step 1: Project Kickoff
───────────────────────
You: "aire-project-kickoff"
AI:  Initializes docs/status.md
     Optionally sets up Jira or GitHub Projects integration

Step 2: Discovery
─────────────────
You: "aire-discovery"
AI:  Analyzes functional scope, transcripts, references
     Creates docs/requirements.md

Step 3: Design architecture
───────────────────────────
You: "aire-greenfield-architecture"
AI:  Creates system architecture in docs/architecture/

Step 4: Define patterns
───────────────────────
You: "aire-greenfield-patterns"
AI:  Defines coding standards and patterns

Step 5: Plan build cycles
─────────────────────────
You: "aire-build-cycles"
AI:  Breaks scope into cycles, creates build-cycles/<id>/cycle-plan.md

Step 6: Create implementation plan
──────────────────────────────────
You: "aire-greenfield-plan"
AI:  Creates implementation plan with epics and stories


Step 7: Implement each story
────────────────────────────
You: "aire-dev-implement 1.1"
AI:  - Writes tests first
     - Implements code in solution/
     - Creates self-review

Step 8: Code review
───────────────────
You: "aire-review-code story 1.1"
AI:  - Checks SOLID compliance
     - Checks patterns
     - Approves or requests changes
```

### Example 2: Adding to Existing Code (Brownfield)

```
Step 1: Analyze codebase
────────────────────────
You: "aire-brownfield-inspect"
AI:  Creates context-project/architecture/current/system-overview.md

Step 2: Deep dive into relevant area
─────────────────────────────────────
You: "aire-brownfield-deep-dive auth"
AI:  Analyzes auth subsystem in detail

Step 3: Discovery
─────────────────
You: "aire-discovery"
AI:  Analyzes functional scope, transcripts, references
     Creates docs/requirements.md

Step 4: Plan build cycles
─────────────────────────
You: "aire-build-cycles"
AI:  Breaks scope into cycles, creates build-cycles/<id>/cycle-plan.md

Step 5: Plan the change
───────────────────────
You: "aire-brownfield-plan"
AI:  - Follows existing patterns
     - Plans minimal changes
     - Creates step-by-step plan


Step 6: Implement safely
────────────────────────
You: "aire-dev-implement 1.1"
AI:  - Runs existing tests first (baseline)
     - Makes required changes in solution/
     - Adds new tests
     - Runs ALL tests
     - Reports: "245 existing tests passing, 8 new tests added"
```

---

## Daily Development Workflow

Real-world development isn't linear — you'll resume work across sessions, handle QA bugs, and context-switch between stories. This section covers those daily scenarios.

### Resuming Work the Next Day

Each story file created is **self-contained** — it includes all the context an AI agent needs. No warm-up or re-explanation required.

**If you ended yesterday on Story 1.3, start today with:**

```
aire-dev-implement story 1.4
```

That's it. The DEV agent will:

1. Read `docs/plans/stories/epic-1-story-1.4-*.md`
2. Pick up all context from that self-contained story file
3. Start TDD implementation into `solution/`

**Useful commands when resuming:**

| Command                           | Purpose                                       |
| --------------------------------- | --------------------------------------------- |
| Check `docs/status.md`            | See overall project progress                  |


### Quick Reference — Daily Scenarios

| Scenario                         | What to Do                                    |
| -------------------------------- | --------------------------------------------- |
| Start of day, continuing stories | `aire-dev-implement story [N.M]` (next story) |
| Finished a story, want review    | `aire-review-code`                            |
| Need to check project progress   | Check `docs/status.md`                        |

---

## Jira MCP Integration Guide

The AIRE Build AI-Native SDLC supports Jira integration through Atlassian's official MCP (Model Context Protocol) server. This allows AI agents to interact with your Jira workspace during workflows like `aire-dev-implement` and `aire-greenfield-plan`.

### What is Jira MCP?

Jira MCP enables AI agents to:

- Fetch issue details from Jira
- Update issue status and fields
- Create new issues and subtasks
- Link implementation to Jira tickets
- Maintain traceability between code and requirements

### Automatic Setup

When you run `aire init`, you'll be prompted to enable Jira integration. The CLI automatically configures the appropriate MCP settings for your selected IDE.

### IDE-Specific Configuration

The MCP configuration varies by IDE. Below are the configurations automatically created by `aire init`:

#### GitHub Copilot (VS Code)

Configuration file: `.vscode/mcp.json`

```json
{
  "servers": {
    "atlassian-rovo": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://mcp.atlassian.com/v1/mcp"]
    }
  }
}
```

**Next Steps:**

1. Restart your IDE
2. Open Copilot Chat
3. Follow the browser prompt to log in to Atlassian
4. Verify connection in Chat Window Settings > MCP Servers

---

#### Cursor IDE

Configuration file: `.cursor/mcp.json`

```json
{
  "mcpServers": {
    "atlassian-rovo": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://mcp.atlassian.com/v1/mcp"]
    }
  }
}
```

**Next Steps:**

1. Restart your IDE
2. Open Cursor Chat
3. Follow the browser prompt to log in to Atlassian
4. Verify connection in Settings > Tools & MCP

---

#### Claude Code (CLI)

Configuration file: `.mcp.json` (project root)

```json
{
  "mcpServers": {
    "atlassian-rovo": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://mcp.atlassian.com/v1/mcp"]
    }
  }
}
```

**Next Steps:**

1. Approve the server when prompted by Claude Code
2. Follow the browser prompt to log in to Atlassian
3. Verify with: `/mcp list` inside Claude Code
4. If the failure message appears, click "Reconnect" or restart Claude Code

---

#### Windsurf IDE

Configuration file: `.windsurf/mcp_config.json`

```json
{
  "mcpServers": {
    "atlassian-rovo": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://mcp.atlassian.com/v1/mcp"]
    }
  }
}
```

**Important for Windsurf Users:**

After running `aire init`, copy the MCP configuration to Windsurf's global config location:

**Windows:**

```cmd
copy .windsurf\mcp_config.json %USERPROFILE%\.codeium\windsurf\mcp_config.json
```

**macOS/Linux:**

```bash
cp .windsurf/mcp_config.json ~/.codeium/windsurf/mcp_config.json
```

**Next Steps:**

1. Copy the config file to global location (see above)
2. Restart your IDE
3. Open Cascade panel
4. Click MCPs icon (top right) to view installed servers
5. Follow browser prompt to authenticate with Atlassian

---

#### Antigravity (Gemini)

Configuration file: `.gemini/antigravity/mcp_config.json`

```json
{
  "mcpServers": {
    "atlassian-mcp-server": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://mcp.atlassian.com/v1/sse"],
      "env": {}
    }
  }
}
```

**Important for Antigravity Users:**

After running `aire init`, copy the MCP configuration to Antigravity's global config location:

**Windows:**

```cmd
copy .gemini\antigravity\mcp_config.json %USERPROFILE%\.gemini\config\mcp_config.json
```

**macOS/Linux:**

```bash
cp .gemini/antigravity/mcp_config.json ~/.gemini/config/mcp_config.json
```

**Next Steps:**

1. Copy the config file to global location (see above)
2. Reload your IDE window
3. Follow the browser prompt to log in to Atlassian
4. Verify connection by opening the MCP store via the "..." dropdown

---

#### Kiro IDE

Configuration file: `.kiro/settings/mcp.json`

```json
{
  "mcpServers": {
    "atlassian-rovo": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://mcp.atlassian.com/v1/mcp"],
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

**Next Steps:**

1. Restart Kiro IDE
2. The MCP server will reconnect automatically
3. Follow the browser prompt to log in to Atlassian
4. Verify connection in MCP Server view in Kiro feature panel

---

### Manual Configuration

If you skipped Jira integration during `aire init`, you can manually add the configuration:

1. Create the appropriate config file for your IDE (see above)
2. Add the JSON configuration matching your IDE's format
3. Reload your IDE
4. Authenticate when prompted

### Authentication

All IDEs use OAuth 2.1 browser-based authentication:

1. When you first use a Jira-related feature, your browser will open
2. Log in to your Atlassian account
3. Grant permissions to the MCP server
4. Return to your IDE — connection is now active

### Using Jira in Workflows

Once configured, AI agents can access Jira during workflows. The agents are trained to interact with Jira, fetch stories, update statuses, and add comments.

#### 1. Fetching & Implementing a Story

```
You: "aire-dev-implement"

AI: Which story would you like to implement?
    ... [list of local stories] ...

You: "From jira pick ACI-447"

AI: Found: ACI-447 "Implement User Login"
    Status: To Do
    Priority: High

    Should I update Jira status to "In Progress"? (yes/no)

You: "yes"

AI: Updated ACI-447:
    - Status: In Progress
    - Comment: "Development started via AIRE Build AI-Native SDLC"
```

#### 2. Updating Status & Comments

```
AI: Story implementation complete!
    This story exists in Jira as ACI-447.
    Would you like me to mark it "Done" in Jira? (yes/no/skip)
```

If you say YES, the agent will update status to "Done", add test results, and link PRs.

#### 3. Creating Issues from Plan

During `aire-greenfield-plan`, the agent can export the entire plan to Jira:

```
AI: Export plan to Jira? (yes/no/skip)

You: "Yes, use project key ACI"

AI: Creating 4 Epics and 8 Stories in ACI project...
    Done! 12 issues created.
```

---

## GitHub Projects Integration

AIRE Build AI-Native SDLC supports **GitHub Projects (V2)** as a tracking option alongside Jira and local-only tracking. The agent uses the GitHub CLI (`gh`) to create the project, link it to the repository, bootstrap labels, custom fields and milestones, and create issues directly from planned epics and stories.

### Prerequisite: Install the GitHub CLI

The agent drives GitHub through the `gh` CLI. Install it once on your machine before running the workflows below:

➡️ **Download / install: <https://cli.github.com/>**

After install, authenticate with the scopes the workflows need:

```bash
gh auth login -s repo,project,read:org
```

### Using GitHub Projects in Workflows

| Workflow                   | Type       | What It Does on GitHub                                                                             |
| -------------------------- | ---------- | -------------------------------------------------------------------------------------------------- |
| `aire-project-kickoff`     | Greenfield | Creates the GitHub Project, labels, custom fields, and issue templates                             |
| `aire-build-cycles`        | Both       | Adds one `Release` option per build cycle to the project                                           |
| `aire-greenfield-plan`     | Greenfield | Creates milestones and issues for each epic/story on the GitHub Project board                      |
| `aire-brownfield-plan`     | Brownfield | Same as greenfield-plan, plus can update existing issues                                           |
| `aire-dev-implement`       | Both       | Picks a story from GitHub Project issues, implements it, and updates the board Status              |
| `aire-qa-triage`           | Both       | Files bug issues with proper labels and severity on the GitHub Project board                       |

---

## Bug & Incident Reporting

All bugs and production incidents must be reported using the standardized format in `docs/bugs.md`. This file is automatically created when you run `aire init` or `aire sync sync`, ensuring every project has a consistent place to track defects and incidents across build cycles.

Refer to the **[Bug & Incident Tracker Template](../docs/bugs.md)** for the full format and field definitions.

---

### The `solution/` Folder

**All application code** produced by `aire-dev-implement` lives in `solution/`. If there are multiple targets, place them all under this folder as a monorepo.

### The `docs/` Folder — Agent Output Directory

**All generated documentation** produced by agents goes inside the `docs/` folder. This is the single output location for every agent's documentation artifacts — requirements, architecture, plans, reviews, and test reports.

### The `docs/enhancements/screenshots/` Folder

When you run the `aire-enhancement` workflow to request a minor change on an ongoing project, drop any supporting screenshots into this folder. The workflow agents will view them directly when scoping and implementing the enhancement.

```
docs/enhancements/
├── enhancement-1.md            # Auto-created by aire-enhancement (intake + impact scan record)
├── enhancement-2.md
└── screenshots/                # ← put your reference images here
    ├── enhancement-1.png

```

## Project Status Tracking

The framework automatically maintains a comprehensive project status file at `docs/status.md`. This file is your single source of truth for tracking project progress.

### What's in status.md?

| Section                   | What It Shows                                                                 |
| ------------------------- | ----------------------------------------------------------------------------- |
| **Project Overview**      | Project name, type, dates, active cycle, and current step description         |
| **Progress Summary**      | Overall completion % and step-by-step status table (owner, date, evidence)    |
| **Current Step Details**  | Active step sub-tasks with checkboxes, owner, and start date                  |
| **Build Cycles**          | Cycle ID, scope, story count, status, and start/end dates                     |
| **Story Tracker**         | Per-story BUILDID, title, start date, and end date set by DEV                 |
| **Quality Metrics**       | Unit test coverage, integration tests, code review, and documentation targets |
| **Completed Steps**       | Timestamped log of finished steps with evidence file paths                    |
| **Upcoming**              | Ordered list of next stories or workflow steps to execute                     |
| **Blockers**              | ID, description, owner, opened date, and resolution status                    |
| **Agent Activity**        | Last action, current status, and last-updated date per agent                  |

---

**Need help?** Use trigger words in your AI chat and follow the workflow steps!

---

© 3Pillar Global — AIRE Build