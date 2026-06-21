---
name: aire-agents
description: >
  Manage the agent registry — list, add, enable/disable, and sync agents. Reads
  and updates `context-project/agents.md` as the single source of truth for which
  agents are active in this project. Scaffolds new local agent files in
  `.ai/agents/` and can sync them to `.agents/` and IDE-specific folders.
argument-hint: "[list | add | sync | enable <name> | disable <name>]"
license: "Proprietary - 3Pillar Background IP"
metadata:
  copyright: "Copyright © 2026 3Pillar Global, Inc."
  date: "2026-04-03"
  component: "3Pillar AIRE Build Methodology"
  legal: "PROPERTY OF 3PILLAR GLOBAL, INC. — CONFIDENTIAL & PROPRIETARY. Unauthorized use, reproduction, or distribution is strictly prohibited."
---

Manage the project's agent registry. Read `context-project/agents.md` to understand the current state, then perform the requested action.

## Actions

### List (`/aire-agents list` or just `/aire-agents`)

1. Read `context-project/agents.md`.
2. Present the **Upstream Agents** table with each agent's name and status.
3. Present the **Local Agents** table with each agent's name, scope, and status.
4. Summarize counts: total agents, active, disabled, always-on.

### Add (`/aire-agents add`)

1. Ask the user for:
   - **Agent name** — lowercase, kebab-case (e.g. `api-designer`)
   - **Purpose** — one-sentence description
   - **IDE targets** — which IDE agent folders to sync to (default: `claude, cursor`)
   - **Scope** — `artifact producer` (writes AIRE deliverables) or `utility` (helper tooling, no contract needed)
2. Scaffold a new file at `.ai/agents/<name>.md` with this structure:

   ```markdown
   ---
   name: <name>
   description: "<purpose>"
   ---

   # <Name>

   <!-- TODO: Replace this with the agent's full instructions. -->

   You are the <Name> agent. <purpose>

   ## Instructions

   1. …
   ```

   If scope is **artifact producer**, append an additional section:

   ```markdown
   ## AIRE Compatibility Contract

   <!-- This agent produces AIRE deliverables. Document the contract here.
        See methodology/contracts/ for the Compatibility Contract template. -->

   - **Deliverables**: …
   - **Upstream dependencies**: …
   - **Downstream consumers**: …
   ```

3. Add a row to the **Local Agents** table in `context-project/agents.md`:
   | `<name>` | `<purpose>` | `<scope>` | `active` |
4. Print a confirmation and remind the user to run `/aire-agents sync` or `aire agents sync`.

### Sync (`/aire-agents sync`)

Sync copies active agent and skill files from their source locations to `.agents/` (the cross-tool directory) and to IDE-specific folders.

1. Read `context-project/agents.md`.
2. **Always-on agents** — always copy regardless of registry status:
   - `.ai/agents/aire-build.md` to `.agents/aire-build.md`
   - `.ai/agents/change-reviewer.md` to `.agents/change-reviewer.md`
3. **Always-on skills** — copy to `.agents/skills/` and `.claude/skills/`:
   - For each skill in `.ai/agents/skills/*/SKILL.md`:
     - Copy to `.agents/skills/<name>/SKILL.md`
     - Copy to `.claude/skills/<name>/SKILL.md`
   - Do **not** copy skills to `.claude/agents/skills/` — Claude Code reads skills from `.claude/skills/`, not from the agents subdirectory.
4. For each agent row in the registry with status `active` or `always-on`:
   - Read the source file from the path in the Source column (e.g. `.ai/agents/design-principal.md` or `AI-Native-SDLC/agents/AIRE_DEV.md`)
   - Copy it to `.agents/<filename>`
   - Copy it to each IDE-specific folder listed in the IDE Targets column:
     - `claude` to `.claude/agents/<filename>`
     - `cursor` to `.cursor/agents/<filename>`
     - `windsurf` to `.windsurf/agents/<filename>`
     - `github` to `.github/agents/<filename>`
     - `antigravity` to `.agent/agents/<filename>`
     - `kiro` to `.kiro/agents/<filename>`
   - Create target directories if they do not exist.
5. Skip agents with status `disabled`.
6. Report what was copied, skipped, and any missing source files.

### Enable (`/aire-agents enable <name>`)

1. Read `context-project/agents.md`.
2. Find the agent row matching `<name>` (case-insensitive).
3. If the agent is in the **Upstream Agents** table, set its Status to `active`.
4. If the agent is in the **Local Agents** table, set its Status to `active`.
5. If not found, report the error and list available agents.
6. Remind the user to run `/aire-agents sync` or `aire agents sync` to apply.

### Disable (`/aire-agents disable <name>`)

1. Read `context-project/agents.md`.
2. Find the agent row matching `<name>` (case-insensitive).
3. If its status is `always-on`, report that this agent cannot be disabled.
4. Otherwise, set its Status to `disabled`.
5. If not found, report the error and list available agents.
6. Remind the user to run `/aire-agents sync` or `aire agents sync` to apply.

## Guardrails

- **Never modify non-Principal upstream agent source files.** Agents such as aire-build, change-reviewer, pre-review, developer-setup, and discovery-facilitator originate from the aire-build template. Do not edit them locally.
- **Principal agents are the exception — customize them.** Principal agent files (product-principal, design-principal, engineering-principal, and all configurable principal agents) are classified as `customize` in `TEMPLATE-MANIFEST.md`. Fill in the `## Customize This` section and update the Customized column in the registry.
- **Never delete rows from the registry.** To remove an agent, disable it instead.
- **Always-on agents cannot be disabled.** The `aire-build`, `change-reviewer`, and `/aire-agents` skill are always present in `.agents/` regardless of registry status.
- **Artifact-producer agents must include the Compatibility Contract section.** When scaffolding an agent with scope `artifact producer`, always include the `## AIRE Compatibility Contract` section.
- **Registry is the source of truth.** All changes flow through `context-project/agents.md`. The sync action copies files to `.agents/` and IDE-specific folders (`.claude/agents/`, `.cursor/agents/`, etc.).
