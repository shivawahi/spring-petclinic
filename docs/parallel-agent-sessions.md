---
copyright: "Copyright © 2026 3Pillar Global, Inc."
license: "Proprietary - 3Pillar Background IP"
date: "2026-03-16"
component: "3Pillar AIRE Build Methodology"
legal_notice: |
  PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY

  Component: 3Pillar AIRE Build Methodology
  Copyright © 2026 3Pillar Global, Inc. All Rights Reserved.

  This file contains 3Pillar Pre-Existing Materials. When used in client deliveries, this component is licensed pursuant to the Master Services Agreement between 3Pillar Global and the client.

  USE RESTRICTIONS:
  Unauthorized use, reproduction, or distribution is strictly prohibited.
---

# Parallel AI Agent Sessions and Git Worktree Isolation

## Problem Statement

When multiple AI coding agents (Claude Code, Cursor, etc.) operate on the same repository directory simultaneously, they share a single git working tree. This creates race conditions around git state that cause silent work loss:

- **Branch switching collisions** — Agent A switches to branch X while Agent B is mid-edit on branch Y. Agent B's uncommitted changes are either lost or stashed without its knowledge.
- **Stash conflicts** — Both agents use `git stash` to context-switch, creating an unpredictable stash stack where `stash pop` restores the wrong changeset.
- **Index contention** — Concurrent `git add` and `git commit` operations from separate agents can produce commits with unintended file combinations.
- **HEAD races** — `git checkout`, `git switch`, and `git merge` all mutate `.git/HEAD`. Two agents targeting different branches will overwrite each other's HEAD pointer.

These failures are insidious because they do not produce error messages — the agent simply operates against the wrong branch state and produces changes that silently disappear or land on the wrong branch.

## Observed Impact

During parallel development on a production project, two Claude Code sessions working on independent feature branches (a UX audit workstream and a prototype enhancement workstream) in the same repository directory caused:

1. **Lost commits** — Phase 5 accessibility changes were applied but then lost when the other session's branch operation reset the working tree.
2. **Branch disappearance** — The Phase 5 branch appeared to lose all its changes, requiring the work to be re-applied from scratch.
3. **Wasted context window** — Re-doing work consumed valuable context in the agent's conversation, eventually triggering context compaction and further loss of state.

The root cause was not agent miscommunication or coordination failure — it was a shared mutable resource (`.git/HEAD` and the working tree) being modified by two independent processes.

## Solution: Git Worktrees

Git worktrees allow a single repository to have multiple working directories, each checked out to a different branch, with independent index and working tree state. They share the object store and refs but do not interfere with each other's checkout state.

### Setup

```bash
# From the main repo directory, create a worktree for each parallel workstream
git worktree add ../project-feature-a feature-branch-a
git worktree add ../project-feature-b feature-branch-b
```

Each worktree is a full working directory that can be used independently:

```
~/project/              # Main worktree (e.g., audit work)
~/project-feature-a/    # Worktree for feature A (Agent 1)
~/project-feature-b/    # Worktree for feature B (Agent 2)
```

### Key Properties

- **Isolated HEAD** — Each worktree has its own `HEAD`, so branch switches in one do not affect others.
- **Isolated index** — `git add` and `git commit` in one worktree do not interfere with another.
- **Shared refs** — Branches, tags, and remotes are shared. A commit pushed from one worktree is immediately visible to others.
- **Shared object store** — No disk duplication of git objects. Worktrees are lightweight.
- **Branch locking** — Git prevents two worktrees from checking out the same branch simultaneously, eliminating a class of race conditions.

### Lifecycle

```bash
# List active worktrees
git worktree list

# Remove a worktree when done (from any worktree)
git worktree remove ../project-feature-a

# Prune stale worktree references
git worktree prune
```

## Recommended Workflow for Parallel Agent Sessions

### When to Use Worktrees

Use a dedicated worktree when:

- Two or more AI agent sessions will operate on the same repository concurrently
- The sessions target different branches or feature areas
- Either session may need to switch branches, stash, or commit independently

### Naming Convention

Name worktrees by appending a short suffix to the repo name:

```
~/project/              # Primary worktree
~/project-trial/        # Worktree for trial/experimental work
~/project-audit/        # Worktree for audit workstream
```

### Agent Assignment

Point each AI agent session at its own worktree directory. In a terminal-based agent like Claude Code:

```bash
# Terminal 1 — audit workstream
cd ~/project
# Claude Code operates here

# Terminal 2 — trial workstream
cd ~/project-trial
# Claude Code operates here
```

Each agent sees only its own branch and working tree. No coordination protocol is needed because the isolation is structural.

### Stash Migration

If work was started in the shared directory before worktrees were set up, stashed changes can be applied in the correct worktree:

```bash
# In the main repo, list stashes
git stash list

# In the target worktree, apply the relevant stash
cd ~/project-trial
git stash pop --index stash@{0}
```

## Alternatives Considered

| Approach                        | Trade-off                                                                                                |
| ------------------------------- | -------------------------------------------------------------------------------------------------------- |
| **Separate clones**             | Works but duplicates the full object store. Heavier on disk and requires separate remote tracking.       |
| **Agent coordination protocol** | Adds complexity to agent prompts without eliminating the physical race condition. Fragile.               |
| **Sequential work**             | Eliminates collisions but wastes developer time waiting for one agent to finish before starting another. |
| **Git worktrees**               | Lightweight structural isolation. No duplication, no coordination overhead, no waiting. Recommended.     |

## Integration with AI Tooling

### Claude Code

Some AI coding tools support automatic worktree isolation for sub-operations within a single session. For example, Claude Code's `Agent` tool offers an `isolation: "worktree"` parameter that creates a temporary worktree for subagent tasks. Check your tool's current documentation to verify availability and syntax. For parallel _sessions_ (separate terminal windows), manual worktree setup as described above is still required.

### General Guidance

Any AI coding tool that operates via a shell in a git repository is susceptible to the shared-working-tree problem. The worktree solution is tool-agnostic — it works with Claude Code, Cursor, Windsurf, GitHub Copilot CLI, Aider, or any combination.
