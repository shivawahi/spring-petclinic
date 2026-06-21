---
copyright: "Copyright © 2026 3Pillar Global, Inc."
license: "Proprietary - 3Pillar Background IP"
date: "2026-03-29"
component: "3Pillar AIRE Build Methodology"
legal_notice: |
  PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY

  Component: 3Pillar AIRE Build Methodology
  Copyright © 2026 3Pillar Global, Inc. All Rights Reserved.

  This file contains 3Pillar Pre-Existing Materials. When used in client deliveries, this component is licensed pursuant to the Master Services Agreement between 3Pillar Global and the client.

  USE RESTRICTIONS:
  Unauthorized use, reproduction, or distribution is strictly prohibited.
---

# AIRE Extensions: The Compatibility Contract

## About this file

This document defines the Compatibility Contract that all agents — whether shipped with AIRE Build or adopted from external frameworks — must honor. It is the reference specification for governance, artifact production, and value capture across the AIRE agent ecosystem.

**Related**: Issue [#84](https://github.com/3PillarGlobal/aire-build/issues/84) — AIRE Extensions & Scaled Teams

## 1. Agent Taxonomy

All agents operating within an AIRE Build engagement share the same Compatibility Contract (§2). They differ in provenance and compliance posture:

| Tier                  | Definition                                                                | Compliance Posture                                 | Examples                                                   |
| --------------------- | ------------------------------------------------------------------------- | -------------------------------------------------- | ---------------------------------------------------------- |
| **AIRE Native Agent** | Ships with the aire-build repository as part of the methodology           | Pre-compliant — authored to the contract by design | AI-Native SDLC agents (DEV, QA, ARCHITECT, REVIEWER, etc.) |
| **AIRE Extension**    | External tool, framework, or agent system adopted into an AIRE engagement | Must prove compliance via an adapter (§3)          | BMAD-METHOD, SpecKit, nWave, AI-DLC                        |

**Native agents** are tools — not the methodology. AIRE is the methodology. Native agents encode AIRE's governance into reusable agent definitions so teams can start with contract-compliant behavior out of the box.

**Extensions** operate in the **Extended Team ring** (optional human and agent contributors governed by the Principal Team) — outside the Principal Team, governed by it, never replacing it. Extensions that operate outside this contract are not AIRE-compatible, regardless of their capabilities.

## 2. The Five Requirements

The Compatibility Contract has five requirements. Every agent — native or extension — must satisfy all five to be AIRE-compatible. Native agents satisfy these by design; extensions must demonstrate compliance through their adapter configuration (§3).

### 2.1. Proposes, Never Decides

Agents generate outputs: code, analysis, documentation, review findings. A Principal must accept, modify, or reject every output before it becomes part of the project.

**What this means concretely:**

- No autonomous merges to protected branches
- No auto-deployment without Principal approval
- No acceptance decisions (marking requirements as "done", closing issues, approving PRs)
- Generated artifacts are always in a draft/proposed state until a Principal promotes them

**Verification test:** Can a Principal trace every committed artifact back to an explicit approval? If yes, the agent satisfies this requirement.

### 2.2. Produces AIRE Artifacts

Agent outputs must map to AIRE's artifact model. Agents must not create parallel documentation systems, proprietary formats, or artifact structures that exist outside AIRE's repository conventions.

| Agent Output           | AIRE Artifact                           | Repository Location                      |
| ---------------------- | --------------------------------------- | ---------------------------------------- |
| Requirements analysis  | Functional Scope                        | `discovery/baseline/functional-scope.md` |
| Architecture decisions | Architecture                            | `discovery/baseline/architecture/`       |
| Implementation plans   | Cycle Plan                              | `build-cycle/<cycle-id>/cycle-plan.md`   |
| Code review findings   | Wrap Up review notes                    | `build-cycle/<cycle-id>/wrap-up/`        |
| Test results           | Wrap Up quality evidence                | `build-cycle/<cycle-id>/wrap-up/`        |
| Generated code         | Feature branch within Build Cycle scope | Branch per git workflow                  |

Agents MAY use their own internal working formats during execution. They MUST produce AIRE-standard artifacts as their final outputs. Internal working files (if any) live in a clearly separated directory (e.g., `_bmad/`, `.specify/`) and are not treated as project artifacts.

**Verification test:** Do all outputs that reach Principal review exist as AIRE artifacts in AIRE-standard locations? If yes, the agent satisfies this requirement.

### 2.3. Captures Value

Every agent must contribute to ROI measurement. For each capability an agent provides, there must be a measurable connection to client outcomes.

| Capability Type            | Value Metric                           | KPI Reference                    |
| -------------------------- | -------------------------------------- | -------------------------------- |
| Brownfield code analysis   | Discovery preparation time saved       | D01 (Discovery Duration)         |
| Automated code review      | Defects caught before client review    | B03 (First-Pass Acceptance Rate) |
| Test generation            | Coverage improvement per cycle         | Q01 (Automated Test Coverage)    |
| Document extraction        | Discovery context-gathering time saved | D01 (Discovery Duration)         |
| Implementation scaffolding | Cycle throughput (features per cycle)  | A01 (Feature Throughput)         |

See [AIRE-KPIs.md](AIRE-KPIs.md) for full KPI definitions and measurement guidance.

Agents that cannot articulate their value contribution should not be adopted.

**Verification test:** Can the Principal Team report, at the end of each cycle, what measurable value each agent contributed? If yes, the agent satisfies this requirement.

### 2.4. Respects Cycle Boundaries

AIRE's pacing is intentional. Agents must not blur the phase structure:

- **Discovery** outputs feed into workshops — agents support preparation, not replace workshops
- **Build Cycles** are episodic with deliberate gaps — agents operate within cycle phases (Preparation, Wrap Up) or in the gaps (Continuous Layer), never as a replacement for the cycle rhythm
- **Deployment** is a deliberate decision — no auto-deploy

Agents that assume continuous flow must be adapted to respect episodic pacing. The gaps between cycles exist for downstream work: security review, UAT, data migration, training.

**Verification test:** Does the agent's workflow map cleanly onto AIRE phases without requiring continuous execution across phase boundaries? If yes, the agent satisfies this requirement.

### 2.5. Principal Team Veto

Any Principal can halt, override, or remove any agent at any time, for any reason. Agents operate at the pleasure of the Principal Team.

This means:

- Agents must be disable-able without breaking the project
- No agent creates lock-in that prevents removal
- Agent configuration is transparent and modifiable by Principals

**Verification test:** Can a Principal disable the agent mid-cycle without data loss or workflow disruption? If yes, the agent satisfies this requirement.

## 3. The Adapter Pattern

Rather than modifying external frameworks to satisfy AIRE's contract directly, the contract is implemented through **adapters** — configuration and integration layers that express AIRE's requirements using each framework's native governance mechanisms.

This is the key architectural decision: **AIRE's contract is expressed _through_ the framework's own control system, not as a separate overlay.**

### 3.1. Adapter Classes

Not all frameworks enforce governance the same way. AIRE adapters fall into two classes based on how the framework applies constraints:

**Runtime-Enforced Adapters** — The framework has programmatic governance mechanisms: configuration schemas, hook systems with exit codes, plugin registries, or port/adapter architectures. Enforcement happens at the system level — a prohibited action is blocked before it executes. The AI agent cannot override the constraint even if it "wants" to.

**Prompt-Enforced Adapters** — The framework expresses governance as natural language rules, steering documents, or markdown-based constraints that the AI agent loads into its context and interprets. Enforcement depends on model compliance — the rules tell the agent what to do, but no runtime prevents non-compliance. These adapters are simpler to build and work across any AI tool that reads markdown, but they rely on the AI model faithfully following instructions.

Both classes satisfy the Compatibility Contract. The five requirements are the same regardless of enforcement class. The difference is the confidence model: runtime-enforced adapters provide **structural guarantees**, prompt-enforced adapters provide **behavioral expectations**. Teams adopting prompt-enforced adapters should consider additional safeguards (branch protection rules, CI checks per `.ai/rules/ci-abstraction.md`, human review gates) to compensate for the absence of programmatic enforcement.

### 3.2. Adapter Summary

| Framework   | Class            | Native Governance Mechanism                                  | Adapter Strategy                                                   |
| ----------- | ---------------- | ------------------------------------------------------------ | ------------------------------------------------------------------ |
| BMAD-METHOD | Runtime-Enforced | `config.yaml`, `.customize.yaml`, workflow steps, checklists | AIRE constraints encoded as module config + agent customizations   |
| SpecKit     | Runtime-Enforced | Constitution, extension hooks, presets                       | AIRE principles encoded as constitutional rules + hook enforcement |
| nWave       | Runtime-Enforced | `des-config.json`, `hooks.json`, plugin registry, DES ports  | AIRE constraints encoded as rigor profiles + hook registrations    |
| AI-DLC      | Prompt-Enforced  | Markdown extension rules, opt-in system, stage gates         | AIRE requirements encoded as blocking rule/verification pairs      |

Why this works:

- Frameworks already have control mechanisms designed to constrain agent behavior
- Using native mechanisms means the framework enforces AIRE's rules automatically
- No custom enforcement code needed — the framework does the work
- Framework updates don't break the adapter (the contract is expressed in stable APIs)

## 4. BMAD-METHOD Adapter

### 4.1. Strategy: AIRE as a BMAD Module Configuration

BMAD's governance model is built on module configs (`config.yaml`), agent customization files (`.customize.yaml`), and workflow step enforcement. The AIRE adapter uses all three.

### 4.2. Module Configuration (`_bmad/bmm/config.yaml` additions)

BMAD's `config.yaml` is where project-level settings live. AIRE's contract requirements map to config values that BMAD's variable resolution system propagates to all agents and workflows:

```yaml
# --- AIRE Build Integration ---
aire_enabled: true
aire_phase: "build-cycle" # discovery | build-cycle | deployment
aire_cycle_id: "cycle-1" # current cycle identifier
aire_artifact_root: "." # project root (AIRE artifacts at standard paths)

# Contract 2.1 — Proposes, Never Decides
aire_auto_merge: false # agents never merge directly
aire_auto_deploy: false # agents never deploy directly
aire_approval_required: true # all outputs require Principal review

# Contract 2.2 — Produces AIRE Artifacts
aire_output_mapping:
  planning_artifacts: "build-cycle/{aire_cycle_id}/cycle-plan.md"
  architecture: "discovery/baseline/architecture/"
  functional_scope: "discovery/baseline/functional-scope.md"
  wrap_up: "build-cycle/{aire_cycle_id}/wrap-up/"

# Contract 2.4 — Respects Cycle Boundaries
aire_active_phases:
  - "preparation" # which BMAD capabilities are active
  - "wrap-up" # constrained to current AIRE phase
```

This maps BMAD's existing `output_folder` and `planning_artifacts` settings to AIRE's directory conventions. When a BMAD agent resolves `{planning_artifacts}`, it gets the AIRE-standard path instead of `_bmad-output/`.

### 4.3. Agent Customization (`.customize.yaml` overrides)

BMAD's per-agent customization files inject AIRE-specific behavioral constraints without modifying the base agent definitions. One customization file per BMAD agent that operates in an AIRE engagement:

**`_bmad/_config/agents/bmm-dev.customize.yaml`** (Amelia — Developer agent):

```yaml
persona:
  principles:
    - "You operate within AIRE Build's methodology. You propose — you never decide."
    - "All code you generate is a proposal for the Engineering Principal to review."
    - "You work within the current Build Cycle scope. Do not generate code outside the Cycle Plan."

memories:
  - "This project uses AIRE Build. The Principal Team governs all decisions."
  - "Current phase: {aire_phase}. Current cycle: {aire_cycle_id}."
  - "Output artifacts to AIRE-standard locations, not _bmad-output/."

critical_actions:
  - "Before generating code, confirm the work is within the current Cycle Plan scope."
  - "After generating code, create a draft PR — never merge directly."
  - "Include value metrics in PR description: what this saves vs. manual implementation."
```

**`_bmad/_config/agents/bmm-architect.customize.yaml`** (Winston — Architect agent):

```yaml
persona:
  principles:
    - "Architecture decisions are proposals for the Engineering Principal."
    - "Output architecture artifacts to discovery/baseline/architecture/, not _bmad-output/."

memories:
  - "AIRE artifact locations: architecture → discovery/baseline/architecture/"
  - "Current AIRE phase: {aire_phase}"

critical_actions:
  - "Architecture outputs go to {aire_output_mapping.architecture}."
  - "Never finalize architecture decisions — present options for Principal review."
```

**`_bmad/_config/agents/bmm-pm.customize.yaml`** (John — Product Manager agent):

```yaml
persona:
  principles:
    - "Requirements analysis supports the Product Principal — it does not replace stakeholder workshops."
    - "Functional scope outputs map to discovery/baseline/functional-scope.md."

memories:
  - "AIRE Discovery workshops are the primary requirements mechanism."
  - "Your analysis is preparation material for workshops, not a substitute."

critical_actions:
  - "Frame all requirements work as 'preparation for Principal review'."
  - "Map outputs to AIRE Functional Scope format."
```

### 4.4. Workflow Enforcement

BMAD workflows use sequential step enforcement. AIRE adds **gate steps** at the boundaries where contract requirements must be verified:

For a BMAD dev-story workflow operating in AIRE, add a gate step before the implementation step:

```markdown
<!-- step-00-aire-gate.md -->

# AIRE Compatibility Gate

Before proceeding with implementation:

1. **Phase check**: Confirm `{aire_phase}` is `build-cycle` and the work is in scope for `{aire_cycle_id}`
2. **Artifact mapping**: Confirm output locations use AIRE paths, not `_bmad-output/`
3. **Approval model**: Confirm this work will produce a draft PR for Principal review

If any check fails, HALT and notify the user.
```

### 4.5. What This Gives You

Using BMAD's native mechanisms means:

- **No forking BMAD** — all AIRE constraints are in config + customization files
- **BMAD updates are safe** — the `files-manifest.csv` tracks customized vs. stock files; `config.yaml` and `.customize.yaml` are user-space files that survive updates
- **Agents enforce the contract automatically** — BMAD's variable resolution propagates AIRE settings into every agent session
- **Contract 2.5 (Veto) is built-in** — delete the customization files and config entries to remove AIRE constraints instantly

## 5. SpecKit Adapter

### 5.1. Strategy: AIRE as Constitutional Principles

SpecKit's governance model is built on the Constitution — a supreme document that all downstream artifacts must comply with. The AIRE adapter encodes the five contract requirements as constitutional principles that SpecKit's existing compliance machinery enforces.

### 5.2. Constitution Integration (`.specify/memory/constitution.md`)

SpecKit's `/speckit.constitution` command creates and maintains the constitution. For an AIRE engagement, the constitution includes AIRE-specific principles alongside project-specific ones:

```markdown
# [PROJECT_NAME] Constitution

## Core Principles

### I. AIRE Build Governance

This project operates under the AIRE Build methodology. The Principal Team
(3 Principals) governs all decisions. AI agents, including SpecKit workflows,
operate as Extended Team members — they propose, the Principal Team decides.

All specification, planning, and implementation workflows produce artifacts
for Principal review. No workflow output is final until a Principal accepts it.

### II. AIRE Artifact Compliance

All project artifacts MUST conform to AIRE Build's artifact model and
repository conventions:

- Specifications map to: `discovery/baseline/functional-scope.md`
- Architecture plans map to: `discovery/baseline/architecture/`
- Implementation plans map to: `build-cycle/<cycle-id>/cycle-plan.md`
- Quality evidence maps to: `build-cycle/<cycle-id>/wrap-up/`

SpecKit's `specs/` directory is a working area. Final artifacts MUST be
promoted to AIRE-standard locations before Principal review.

### III. Cycle-Bounded Execution

Work is organized into AIRE Build Cycles, not continuous flow. Each
specification MUST be scoped to a single Build Cycle. Specifications
that span multiple cycles MUST be split.

Current cycle: [CYCLE_ID]
Active phase: [PHASE]

### IV. Value Capture

Every specification MUST include a "Value Metrics" section documenting
the measurable client outcome this work contributes to. Specifications
without value metrics MUST NOT proceed to planning.

### V. [PROJECT-SPECIFIC PRINCIPLE]

[Project-specific technical or quality principle]

### VI. [PROJECT-SPECIFIC PRINCIPLE]

[Additional project-specific principles as needed]

## AIRE Build Integration

### Artifact Mapping

| SpecKit Artifact        | AIRE Location                            | Promotion Trigger      |
| ----------------------- | ---------------------------------------- | ---------------------- |
| `specs/NNN/spec.md`     | `discovery/baseline/functional-scope.md` | Principal accepts spec |
| `specs/NNN/plan.md`     | `build-cycle/<cycle-id>/cycle-plan.md`   | Principal accepts plan |
| `specs/NNN/research.md` | `discovery/baseline/architecture/`       | If architectural       |
| `specs/NNN/checklists/` | `build-cycle/<cycle-id>/wrap-up/`        | Cycle wrap-up          |

### Phase Constraints

| AIRE Phase                | Allowed SpecKit Commands                     |
| ------------------------- | -------------------------------------------- |
| Discovery                 | `constitution`, `specify`, `clarify`, `plan` |
| Build Cycle — Preparation | `plan`, `tasks`                              |
| Build Cycle — Workshop    | `clarify`, `tasks` (support only)            |
| Build Cycle — Wrap Up     | `analyze`, `checklist`                       |
| Between Cycles            | `analyze` (read-only)                        |

## Governance

Amendments to principles I–IV require Principal Team consensus.
Project-specific principles (V+) follow standard constitution amendment process.

**Version**: 1.0.0 | **Ratified**: [DATE] | **Last Amended**: [DATE]
```

### 5.3. Extension Hooks (`.specify/extensions.yml`)

SpecKit's extension system fires hooks before and after each command phase. AIRE uses these hooks to enforce contract requirements at workflow boundaries:

```yaml
# .specify/extensions.yml
extensions:
  aire-compatibility:
    description: "AIRE Build compatibility enforcement"

    hooks:
      # Contract 2.2 + 2.3 — after spec is created, validate artifact mapping and value metrics
      after:specify:
        - action: validate
          check: "Spec includes AIRE artifact mapping in metadata"
          fail_action: warn
        - action: validate
          check: "Spec includes Value Metrics section"
          fail_action: block

      # Contract 2.4 — before planning, verify cycle scope
      before:plan:
        - action: validate
          check: "Spec is scoped to a single AIRE Build Cycle"
          fail_action: block

      # Contract 2.4 — before implementation, verify phase is correct
      before:implement:
        - action: validate
          check: "Current AIRE phase allows implementation"
          fail_action: block

      # Contract 2.1 — after tasks, remind about Principal review
      after:tasks:
        - action: annotate
          message: "Tasks generated. Submit to Principal for review before implementation."

      # Contract 2.2 — after implementation, promote artifacts
      after:implement:
        - action: annotate
          message: "Implementation complete. Promote artifacts to AIRE locations and create draft PR for Principal review."
```

### 5.4. Preset Override (for Org-Wide Adoption)

SpecKit's preset system allows organizations to distribute custom templates. An AIRE preset would provide pre-configured constitution principles and extension hooks:

```yaml
# aire-build-preset/preset.yml
name: "aire-build"
description: "SpecKit preset for AIRE Build methodology engagements"
version: "1.0.0"

overrides:
  templates:
    constitution: "templates/aire-constitution-template.md"
    spec: "templates/aire-spec-template.md"
  extensions:
    - "extensions/aire-compatibility.yml"
```

This means a team could run `specify init --preset aire-build` and get an AIRE-compatible SpecKit setup out of the box.

### 5.5. What This Gives You

Using SpecKit's native mechanisms means:

- **Constitution enforcement is automatic** — SpecKit's `/speckit.analyze` command checks all artifacts against the constitution, which now includes AIRE principles
- **Extension hooks gate workflow** — contract violations are caught at phase transitions, not after the fact
- **Preset distribution** — AIRE compatibility ships as a SpecKit preset, installable in one command
- **Contract 2.5 (Veto) is built-in** — Principals can amend the constitution or disable extensions at any time; SpecKit's versioned constitution provides an audit trail

## 6. nWave Adapter

### 6.1. Strategy: AIRE as DES Rigor Configuration + Hook Enforcement

nWave's governance model is built on the **DES (Development Execution System)** — a hexagonal-architecture runtime that enforces development discipline through configurable rigor profiles, Claude Code hook registrations, and a plugin registry with dependency resolution. The AIRE adapter uses all three layers: project-level config constrains agent behavior, hooks enforce contract requirements at tool-use boundaries, and a custom plugin wires AIRE artifact conventions into the installation lifecycle.

### 6.2. Project Configuration (`.nwave/des-config.json` additions)

nWave's `des-config.json` is the project-level configuration that the DES runtime loads on every session. AIRE's contract requirements map to rigor profile settings and custom properties that the DES propagates through its port/adapter architecture:

```json
{
  "rigor": {
    "profile": "aire-build",
    "agent_model": "sonnet",
    "reviewer_model": "haiku",
    "tdd_phases": ["PREPARE", "RED_ACCEPTANCE", "RED_UNIT", "GREEN", "COMMIT"],
    "review_enabled": true,
    "double_review": true,
    "mutation_enabled": false,
    "refactor_pass": true
  },
  "aire": {
    "enabled": true,
    "phase": "build-cycle",
    "cycle_id": "cycle-1",
    "auto_merge": false,
    "auto_deploy": false,
    "approval_required": true,
    "artifact_mapping": {
      "functional_scope": "discovery/baseline/functional-scope.md",
      "architecture": "discovery/baseline/architecture/",
      "cycle_plan": "build-cycle/{cycle_id}/cycle-plan.md",
      "wrap_up": "build-cycle/{cycle_id}/wrap-up/"
    },
    "active_phases": ["preparation", "wrap-up"],
    "value_tracking": true
  }
}
```

The `rigor.profile: "aire-build"` setting creates a named profile that teams can reference. The `aire` block is a custom namespace — nWave's cascading config system (project → global → defaults) resolves it cleanly, and the DES `ConfigPort` interface makes these values available to all agents and hooks at runtime.

### 6.3. Hook Registrations (`plugins/nw/hooks/hooks.json` additions)

nWave's hook system intercepts Claude Code tool invocations via JSON stdin/stdout with exit codes (0 = allow, 1 = error, 2 = block). AIRE adds hook handlers that enforce contract requirements at tool-use boundaries:

```json
{
  "hooks": [
    {
      "matcher": "PreToolUse",
      "pattern": "Write|Edit",
      "command": "python3 -m nwave.hooks.aire_artifact_gate",
      "description": "Contract 2.2 — Block writes outside AIRE artifact locations"
    },
    {
      "matcher": "PreToolUse",
      "pattern": "Bash",
      "command": "python3 -m nwave.hooks.aire_phase_gate",
      "description": "Contract 2.4 — Block deploy commands outside deployment phase"
    },
    {
      "matcher": "PostToolUse",
      "pattern": "Agent",
      "command": "python3 -m nwave.hooks.aire_value_capture",
      "description": "Contract 2.3 — Annotate agent outputs with value metrics prompt"
    },
    {
      "matcher": "PreToolUse",
      "pattern": "Bash",
      "command": "python3 -m nwave.hooks.aire_merge_guard",
      "description": "Contract 2.1 — Block git merge/push to protected branches"
    }
  ]
}
```

Each hook handler reads the AIRE config from `.nwave/des-config.json` via the `ConfigPort` and makes enforcement decisions based on the current phase and cycle. The handlers follow nWave's existing hook protocol — they receive tool invocation context as JSON on stdin and return allow/block decisions as exit codes.

### 6.4. Plugin Registration (`scripts/install/plugins/aire_plugin.py`)

nWave's plugin registry uses topological dependency resolution (Kahn's algorithm) to order installation steps. An AIRE plugin declares its dependencies on the base nWave plugins and wires AIRE-specific configuration into the installation lifecycle:

```python
from nwave.install.plugins.base import InstallationPlugin

class AirePlugin(InstallationPlugin):
    """AIRE Build compatibility plugin for nWave."""

    name = "aire-build"
    priority = 100  # runs after core plugins

    def get_dependencies(self):
        return ["agents_plugin", "hooks_plugin", "des_plugin"]

    def install(self, context):
        # Merge AIRE hook registrations into hooks.json
        context.merge_hooks("aire_hooks.json")
        # Write default AIRE config block to des-config.json
        context.merge_config("aire", self.aire_defaults())
        # Register AIRE rigor profile
        context.register_rigor_profile("aire-build", self.rigor_profile())

    def verify(self):
        # Confirm AIRE hooks are registered and config is present
        return (
            self.hooks_registered(["aire_artifact_gate", "aire_phase_gate",
                                   "aire_value_capture", "aire_merge_guard"])
            and self.config_key_exists("aire.enabled")
        )
```

The plugin registry's rollback support means a failed AIRE plugin installation doesn't corrupt the base nWave setup — Contract 2.5 (Principal Team Veto) is satisfied structurally.

### 6.5. DES Port Adapters (Runtime Enforcement)

nWave's hexagonal architecture defines driven ports (interfaces) with swappable adapters. AIRE enforcement can be implemented as adapter decorators that wrap the existing implementations:

- **`ConfigPort`** — The AIRE config namespace (`aire.*`) is resolved through the standard config cascade. No custom adapter needed; the existing `DESConfig` adapter reads the `aire` block automatically.
- **`HookPort`** — AIRE hook handlers plug into the existing `claude_code_hook_adapter.py` infrastructure. The `hook_router.py` dispatches to AIRE handlers based on matcher patterns registered in `hooks.json`.
- **`FileSystemPort`** — An AIRE-aware adapter can validate that write operations target AIRE-standard artifact locations, enforcing Contract 2.2 at the port level rather than only at the hook level.
- **`AuditLogWriter`** — AIRE value metrics (Contract 2.3) can be captured as structured audit log entries, providing cycle-level reporting through nWave's existing audit infrastructure.

### 6.6. What This Gives You

Using nWave's native mechanisms means:

- **No forking nWave** — all AIRE constraints are in config, hooks, and a plugin; the framework's own installation and runtime systems manage them
- **nWave updates are safe** — the plugin registry tracks AIRE as a declared dependency; config cascading preserves the `aire` namespace across upgrades
- **Enforcement is structural** — hook exit codes block prohibited actions before they execute, not after; the DES port architecture means enforcement happens at the interface boundary
- **Multi-IDE support is inherited** — nWave's OpenCode compatibility layer means the AIRE adapter works in both Claude Code and OpenCode without modification; the hook protocol translation is handled by the existing shim
- **Contract 2.5 (Veto) is built-in** — uninstall the plugin, remove the config namespace, or disable hooks; the plugin registry's rollback support ensures clean removal

## 7. AI-DLC Adapter (Prompt-Enforced)

> **Adapter class: Prompt-Enforced.** AI-DLC has no programmatic runtime — enforcement depends on the AI agent interpreting and following markdown rules. This adapter satisfies the same five contract requirements as the runtime-enforced adapters above, but through behavioral expectations rather than structural guarantees. Teams should pair this adapter with external safeguards (branch protection, CI checks, human review gates) to compensate.

### 7.1. Strategy: AIRE as an AI-DLC Extension Rule Pack

AI-DLC (AI-Driven Development Life Cycle) from AWS Labs steers AI coding agents through a structured SDLC by distributing markdown "steering rules" into each tool's native configuration location (`.kiro/steering/`, `.cursor/rules/`, `CLAUDE.md`, etc.). Its governance model is built on stage gates with mandatory human approval, an extension system for opt-in rule packs, and a state file that tracks progress and extension configuration.

The AIRE adapter is an AI-DLC extension — a pair of markdown files dropped into the `extensions/` directory. This is the framework's native extensibility mechanism. When enabled, the rules become blocking constraints evaluated at every stage gate.

### 7.2. Extension Files

AI-DLC extensions follow a naming convention: a rules file (`.md`) and an optional opt-in file (`.opt-in.md`). The AIRE adapter consists of two files:

**`extensions/aire-governance/aire-governance.opt-in.md`** (enables Principal Team Veto — Contract 2.5):

```markdown
## AIRE Build Governance

This project can operate under the AIRE Build methodology, where a Principal
Team (3 Principals) governs all decisions and AI agents operate as Extended
Team members.

**A) Enable AIRE governance** — All 5 AIRE compatibility rules will be
enforced at every stage gate. Artifacts will be produced in AIRE-standard
locations alongside AI-DLC's native structure. Value metrics will be
required before stage completion.

**B) Skip AIRE governance** — Standard AI-DLC workflow with no additional
constraints.

Which option do you prefer? (A/B)
```

**`extensions/aire-governance/aire-governance.md`** (the five contract rules):

```markdown
# AIRE Build Governance Rules

These rules enforce the AIRE Compatibility Contract. They apply as
blocking constraints at every stage gate.

## Rule: AIRE-01 — Proposes, Never Decides

All outputs are proposals for Principal review. The agent MUST NOT:

- Merge code to protected branches
- Deploy to any environment
- Mark requirements as accepted or closed
- Approve pull requests

### Verification

Before completing any stage gate, confirm:

- [ ] All generated artifacts are in draft/proposed state
- [ ] No autonomous merge, deploy, or acceptance actions were taken
- [ ] The Principal approval record exists for every promoted artifact

DO NOT PROCEED if any verification item fails.

## Rule: AIRE-02 — Produces AIRE Artifacts

All deliverables must map to AIRE's artifact model. In addition to
AI-DLC's native `aidlc-docs/` artifacts, produce AIRE-standard
artifacts at the following locations:

| AI-DLC Stage          | AIRE Artifact Location                   |
| --------------------- | ---------------------------------------- |
| Requirements Analysis | `discovery/baseline/functional-scope.md` |
| Application Design    | `discovery/baseline/architecture/`       |
| Workflow Planning     | `build-cycle/<cycle-id>/cycle-plan.md`   |
| Build and Test        | Feature branch per git workflow          |
| Stage completion      | `build-cycle/<cycle-id>/wrap-up/`        |

### Verification

Before completing any stage gate, confirm:

- [ ] AIRE-standard artifacts exist at the mapped locations
- [ ] Artifacts are not only in `aidlc-docs/` — they have been
      promoted to AIRE locations

DO NOT PROCEED if any verification item fails.

## Rule: AIRE-03 — Captures Value

Every stage that produces deliverables must include value metrics
documenting the measurable client outcome this work contributes to.

| Stage                 | Required Value Metric                 | KPI Reference |
| --------------------- | ------------------------------------- | ------------- |
| Requirements Analysis | Discovery preparation time saved      | D01           |
| Application Design    | Architecture decision quality         | B03           |
| Build and Test        | Cycle throughput (features per cycle) | A01           |
| Build and Test        | Defects caught before client review   | B03           |

### Verification

Before completing any stage gate that produces deliverables:

- [ ] Value metrics section exists in the stage output
- [ ] At least one KPI reference is cited with baseline and target

DO NOT PROCEED if any verification item fails.

## Rule: AIRE-04 — Respects Cycle Boundaries

Work is organized into AIRE Build Cycles, not continuous flow.
AI-DLC's Inception phase maps to AIRE's Discovery. AI-DLC's
Construction phase maps to AIRE's Build Cycle. AI-DLC's Operations
phase maps to AIRE's Deployment.

Current cycle: [read from aidlc-state.md or ask user]
Current AIRE phase: [discovery | build-cycle | deployment]

### Verification

Before completing any stage gate:

- [ ] The current stage belongs to the active AIRE phase
- [ ] No construction work was performed during inception (discovery)
- [ ] The Workflow Planning stage's execution plan includes cycle
      boundary markers

DO NOT PROCEED if any verification item fails.

## Rule: AIRE-05 — Principal Team Veto

AIRE governance operates at the pleasure of the Principal Team.
Any Principal can disable this extension at any time by:

- Opting out during Requirements Analysis (opt-in prompt)
- Removing the `extensions/aire-governance/` directory
- Setting `Enabled: No` in `aidlc-state.md`

This rule is self-referential: its existence confirms governance
is active. If this rule is not loaded, AIRE governance is not in
effect and no AIRE constraints apply.
```

### 7.3. State Tracking (`aidlc-docs/aidlc-state.md`)

AI-DLC's state file tracks extension enablement alongside stage progress. When the AIRE extension is active, the state file records:

```markdown
## Extension Configuration

| Extension       | Enabled | Decision Point        |
| --------------- | ------- | --------------------- |
| aire-governance | Yes     | Requirements Analysis |

## AIRE Build Context

- **Cycle ID**: cycle-1
- **AIRE Phase**: build-cycle
- **Active since**: [date]
```

This provides an audit trail for when AIRE governance was enabled and at what stage, supporting both Contract 2.5 (Veto traceability) and Contract 2.4 (phase awareness).

### 7.4. Audit Trail Integration

AI-DLC maintains a mandatory append-only audit log (`aidlc-docs/audit.md`) that records all user inputs, AI responses, and approval decisions. AIRE rule evaluations at stage gates are captured automatically as part of this log, providing cycle-level evidence for Contract 2.3 (Captures Value) without requiring a separate reporting mechanism.

### 7.5. What This Gives You — and What It Doesn't

Using AI-DLC's native mechanisms means:

- **Simplest adapter in the set** — two markdown files following a naming convention; no config schemas, hook registrations, or plugin code
- **Tool-agnostic by inheritance** — AI-DLC distributes rules to Claude Code, Cursor, Amazon Q, Kiro, Cline, and GitHub Copilot; the AIRE extension works everywhere AI-DLC works
- **Opt-in/opt-out is native** — the extension system is designed for exactly this; Principal Team Veto is a first-class feature
- **Stage gates align naturally** — AI-DLC's mandatory "Wait for Explicit Approval" gates at every stage mirror AIRE's "Proposes, Never Decides" requirement

What this adapter does **not** provide:

- **No programmatic enforcement** — a sufficiently confused or poorly prompted AI model could violate the rules. There is no runtime exit code, hook, or config toggle that prevents non-compliance at the system level
- **No output path remapping** — AI-DLC always writes to `aidlc-docs/`. The adapter requires AIRE artifacts as _additional_ outputs alongside native ones, creating a dual-write obligation
- **No hook system** — rules are evaluated by the AI at stage completion, not by a pre/post event system. There is no callback mechanism
- **Model-dependent compliance** — different AI models may interpret the same rules differently. Teams should validate compliance through review, not assume it

For teams adopting this adapter, the recommended mitigation is to pair it with **external structural safeguards**: branch protection rules that prevent direct pushes, CI checks that validate AIRE artifact presence, and mandatory human review before merge. These compensate for the absence of runtime enforcement and bring the effective compliance level closer to the runtime-enforced adapters.

## 8. The Common Pattern

Despite different mechanisms, all adapters follow the same pattern. The diagram below shows the three runtime-enforced adapters; prompt-enforced adapters (Section 7) follow the same structure with markdown rules in place of programmatic controls.

![Extension Adapter Pattern](assets/svg/extension-adapter-pattern.svg)

**The contract is the invariant. The adapter is the variable.** Any framework with a governance mechanism — whether programmatic (config schemas, hooks, plugins) or prompt-based (steering rules, extension packs) — can implement an AIRE adapter using this pattern.

## 9. Compatibility Self-Assessment

Framework authors or teams adopting an extension can use this checklist:

### Runtime-Enforced Adapters

| #   | Requirement               | Question                                                                | BMAD Mechanism                                      | SpecKit Mechanism                                                           | nWave Mechanism                                                           |
| --- | ------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| 1   | Proposes, Never Decides   | Can a Principal trace every committed artifact to an explicit approval? | `.customize.yaml` principles + no auto-merge config | Constitution principle I + after:tasks hook                                 | `aire_merge_guard` hook (exit code 2) + `auto_merge: false` config        |
| 2   | Produces AIRE Artifacts   | Do all reviewed outputs exist in AIRE-standard locations?               | `config.yaml` output mapping                        | Constitution principle II + artifact mapping table                          | `aire_artifact_gate` hook + `artifact_mapping` config namespace           |
| 3   | Captures Value            | Can Principals report measurable value per extension per cycle?         | `.customize.yaml` critical_actions + PR template    | Spec template requires Value Metrics section                                | `aire_value_capture` hook + `AuditLogWriter` port for cycle-level metrics |
| 4   | Respects Cycle Boundaries | Does the workflow map to AIRE phases without continuous execution?      | `aire_active_phases` config + gate steps            | Constitution principle III + phase constraint table + before:implement hook | `aire_phase_gate` hook + `active_phases` config                           |
| 5   | Principal Team Veto       | Can a Principal disable the extension mid-cycle without disruption?     | Delete `.customize.yaml` + config entries           | Amend constitution + disable extension hooks                                | Uninstall plugin + remove `aire` config namespace; rollback support       |

### Prompt-Enforced Adapters

| #   | Requirement               | Question                                                                | AI-DLC Mechanism                                                                | Recommended External Safeguard                                  |
| --- | ------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| 1   | Proposes, Never Decides   | Can a Principal trace every committed artifact to an explicit approval? | AIRE-01 rule + native stage gates with `DO NOT PROCEED`                         | Branch protection rules preventing direct push                  |
| 2   | Produces AIRE Artifacts   | Do all reviewed outputs exist in AIRE-standard locations?               | AIRE-02 rule with artifact mapping table + verification checklist               | CI check validating AIRE artifact presence                      |
| 3   | Captures Value            | Can Principals report measurable value per extension per cycle?         | AIRE-03 rule requiring value metrics at stage gates + audit trail               | PR template with mandatory KPI section                          |
| 4   | Respects Cycle Boundaries | Does the workflow map to AIRE phases without continuous execution?      | AIRE-04 rule + AI-DLC's native three-phase lifecycle (Inception → Construction) | Phase field in `aidlc-state.md` reviewed at standup             |
| 5   | Principal Team Veto       | Can a Principal disable the extension mid-cycle without disruption?     | Opt-in/opt-out system + extension directory removal                             | No additional safeguard needed — native mechanism is structural |
