<!-- aire:generated:start -->
# AIRE Build — AI-Native SDLC

> This section activates the AI-Native SDLC agents, workflows, and rulebooks. To disable, delete or rename `AI-Native-SDLC/` — all references below are self-contained in that directory and this file. No other methodology files depend on the AI-Native SDLC being active.

## Available Workflows

When user says any of these commands, read the corresponding workflow file:

| Command | Workflow File |
|---------|---------------|
| `aire-brownfield-architecture` | `AI-Native-SDLC/workflows/aire-brownfield-architecture.md` |
| `aire-brownfield-deep-dive` | `AI-Native-SDLC/workflows/aire-brownfield-deep-dive.md` |
| `aire-brownfield-inspect` | `AI-Native-SDLC/workflows/aire-brownfield-inspect.md` |
| `aire-brownfield-patterns` | `AI-Native-SDLC/workflows/aire-brownfield-patterns.md` |
| `aire-brownfield-plan` | `AI-Native-SDLC/workflows/aire-brownfield-plan.md` |
| `aire-build-cycles` | `AI-Native-SDLC/workflows/aire-build-cycles.md` |
| `aire-dev-implement` | `AI-Native-SDLC/workflows/aire-dev-implement.md` |
| `aire-dev-remediate` | `AI-Native-SDLC/workflows/aire-dev-remediate.md` |
| `aire-devops-deploy` | `AI-Native-SDLC/workflows/aire-devops-deploy.md` |
| `aire-devops-discover` | `AI-Native-SDLC/workflows/aire-devops-discover.md` |
| `aire-devops-infra-evolve` | `AI-Native-SDLC/workflows/aire-devops-infra-evolve.md` |
| `aire-devops-pipeline` | `AI-Native-SDLC/workflows/aire-devops-pipeline.md` |
| `aire-discovery` | `AI-Native-SDLC/workflows/aire-discovery.md` |
| `aire-drift` | `AI-Native-SDLC/workflows/aire-drift.md` |
| `aire-enhancement` | `AI-Native-SDLC/workflows/aire-enhancement.md` |
| `aire-greenfield-architecture` | `AI-Native-SDLC/workflows/aire-greenfield-architecture.md` |
| `aire-greenfield-patterns` | `AI-Native-SDLC/workflows/aire-greenfield-patterns.md` |
| `aire-greenfield-plan` | `AI-Native-SDLC/workflows/aire-greenfield-plan.md` |
| `aire-project-kickoff` or `kickoff` | `AI-Native-SDLC/workflows/aire-project-kickoff.md` |
| `aire-qa-regression` | `AI-Native-SDLC/workflows/aire-qa-regression.md` |
| `aire-qa-test-plan` | `AI-Native-SDLC/workflows/aire-qa-test-plan.md` |
| `aire-qa-triage` | `AI-Native-SDLC/workflows/aire-qa-triage.md` |
| `aire-qa-validate` | `AI-Native-SDLC/workflows/aire-qa-validate.md` |
| `aire-review-code` | `AI-Native-SDLC/workflows/aire-review-code.md` |
| `aire-ui-ux-design` | `AI-Native-SDLC/workflows/aire-ui-ux-design.md` |

### Quick Start

**Brownfield (existing code)**:

1. `aire-brownfield-inspect` → AI analyzes entire codebase
2. `aire-brownfield-deep-dive [area]` → Detailed analysis of specific area
3. `aire-discovery` → Define requirements from analysis
4. `aire-brownfield-architecture` → Design target state architecture for the changes
5. `aire-brownfield-patterns` → Compare existing patterns against rulebook; define coding standards
6. `aire-build-cycles` → Break requirements into build cycles
7. `aire-ui-ux-design` → Create UI/UX design specification _(optional)_
8. `aire-brownfield-plan` → Plan changes (stories carry BUILDID if cycles used)
9. `aire-dev-implement` → Make changes safely



**Greenfield (new project)**:

1. `aire-project-kickoff` → Initialize project tracking
2. `aire-discovery` → Conduct discovery, synthesize requirements
3. `aire-greenfield-architecture` → Design system architecture
4. `aire-greenfield-patterns` → Define coding patterns and standards
5. `aire-build-cycles` → Break scope into AIRE Build Cycles
6. `aire-ui-ux-design` → Create UI/UX design specification _(optional)_
7. `aire-greenfield-plan` → Create step-by-step implementation plan (epics & stories)
8. `aire-dev-implement` → Build each story (code → `solution/`)


### Workflow Execution Protocol

1. **Read** the workflow file from `AI-Native-SDLC/workflows/`
2. **Read** the agent definition from `AI-Native-SDLC/agents/` (includes AIRE Compatibility Contract)
3. **Read** the relevant rulebook from `AI-Native-SDLC/rulebooks/`
4. **Ask** "Type 'proceed' to start" and wait for confirmation
5. **Execute** following the checklist exactly
6. **Capture value** — include a Value Metrics section in every deliverable, citing at least one KPI from `methodology/AIRE-KPIs.md`
7. **Present for review** — all outputs are proposals for Principal approval

### Configuration Files

| Type              | Location                    |
| ----------------- | --------------------------- |
| Agent Definitions | `AI-Native-SDLC/agents/`    |
| Rulebooks         | `AI-Native-SDLC/rulebooks/` |
| Workflows         | `AI-Native-SDLC/workflows/` |

---

## Core Rules

1. **Zero Assumptions** - Ask clarifying questions when uncertain
2. **Evidence-Based** - Paste actual test output as proof
3. **Tests with Code** - Never postpone tests (≥85% coverage)
4. **User Approval** - Ask "proceed?" before major actions
<!-- aire:generated:end -->
