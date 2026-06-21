<!-- Source fragment for IDE config generation — do not duplicate elsewhere -->

## Available Workflows

When user says any of these commands, read the corresponding workflow file:

{{WORKFLOWS_TABLE}}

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
