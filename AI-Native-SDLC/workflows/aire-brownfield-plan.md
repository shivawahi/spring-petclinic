---
copyright: "Copyright © 2026 3Pillar Global, Inc."
license: "Proprietary - 3Pillar Background IP"
date: "2026-04-24"
component: "3Pillar AIRE Build Methodology"
legal_notice: |
  PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY

  Component: 3Pillar AIRE Build Methodology
  Copyright © 2026 3Pillar Global, Inc. All Rights Reserved.

  This file contains 3Pillar Pre-Existing Materials. When used in client deliveries, this component is licensed pursuant to the Master Services Agreement between 3Pillar Global and the client.

  USE RESTRICTIONS:
  Unauthorized use, reproduction, or distribution is strictly prohibited.
description: Brownfield - Implementation Planning. Create detailed execution plan for changes to existing codebase
---

# Brownfield - Implementation Plan

## File Format Guidance

- **Documentation and artifacts**: Use `.md` (markdown) — standard, renderable, lintable
- **Structured data**: Prefer `.toon` over `.json` where token optimization matters

## Agent

**PRODUCT_OWNER** - Read `AI-Native-SDLC/agents/AIRE_PRODUCT_OWNER.md`

## Before Starting

1. Read `AI-Native-SDLC/agents/AIRE_PRODUCT_OWNER.md`
2. Read `AI-Native-SDLC/rulebooks/aire-brownfield-rulebook.md`
3. **CRITICAL**: Read `AI-Native-SDLC/templates/IMPLEMENTATION_PLAN_FORMAT.md` for mandatory format
4. Read `docs/requirements.md` — NFRs, success criteria, technical constraints
5. Read `discovery/baseline/functional-scope.md` — primary scope input (personas, workflows, feature list)
6. Read architecture — **all files** in `context-project/architecture/current/` (the authoritative brownfield architecture set produced by `aire-brownfield-inspect` / `aire-brownfield-deep-dive`):
   - Read `context-project/architecture/current/00-system-overview.md` (from `aire-brownfield-inspect`)
   - Read any `context-project/architecture/current/01-*-deep-dive.md` files (from `aire-brownfield-deep-dive`)
   - **Read**: `docs/architecture/design/02-target-architecture-brownfield.md`. contains target architecture of the system
   - **Read**: `docs/architecture/design/03-patterns-and-standards-brownfield.md`. contains pattern to follow while implementing changes in the brownfield project

7. **Check `discovery/prototype/`** - for UI/UX reference
8. **OPTIONAL UI/UX**: Ask user if UI/UX design needed (see § UI/UX Design Step below)
9. **IF UI/UX DONE**: Read `docs/ui-ux/ui-ux-spec.md` for design tokens
10. **SEQUENTIAL NUMBERING**: Check existing epics/stories, ask user for starting numbers

**⚠️ PREREQUISITES** (run before this workflow):

- `discovery/baseline/functional-scope.md` must exist. If not, ask user to run `aire-discovery` first.
- `context-project/architecture/current` should be populated. For brownfield: ask user to  run `aire-brownfield-inspect` then `aire-brownfield-deep-dive`.
- `docs/requirements.md` must exist.
7. `docs/architecture/design/02-target-architecture-brownfield.md` must exist, if not ask user to run "aire-brownfield-architecture" first.
8. `docs/architecture/design/03-patterns-and-standards-brownfield.md` must exist, if not ask user to run 'aire-brownfield-patterns'.

---

## 🔄 STEP 0a: Select Build Cycle (ALWAYS DO THIS FIRST)

**Ask the user which Build Cycle to plan for:**

```
❓ Which Build Cycle are you planning?

Available cycles:
[List all folders in build-cycles/ — e.g., cycle-1, cycle-2, etc.]

Enter cycle number (e.g., 1):
```

1. Always ask the user which Build Cycle to plan for, do not assume or default and then execute the below steps.
2. Read `build-cycles/cycle-[N]/cycle-plan.md` — this defines the scope for this cycle and follow this scope only.
3. Read `discovery/baseline/functional-scope.md` — full functional scope for cross-reference
4. **Only plan stories for features listed in THIS cycle's scope** — do not include features from other cycles
5. All stories must include `**Build Cycle**: Cycle [N]` in their header

---

## 🔢 STEP 0b: Epic/Story Numbering

**CRITICAL**: Before creating the implementation plan, determine the starting epic/story numbers.

### Check Existing Implementation Plan

1. **Read the existing plan** (if it exists):
   - Check if `docs/plans/implementation-plan.md` exists
   - If it exists, read the entire file
   - Find all Epic headers: `## EPIC N:` or `# Epic N:`
   - Find all Story headers: `### Story N.M:` or `## Story N.M:`
   - Identify the **highest Epic number** and **highest Story number**

2. **Determine next numbers**:
   - If **no implementation plan exists**: Start from Epic 1, Story 1.1 (first time)
   - If **plan exists with Epic X, Story X.Y as last**:
     - For adding stories to same epic: Epic X, Story X.(Y+1)
     - For new major feature: Epic (X+1), Story (X+1).1

3. **Ask User to Confirm**:

   ```
   📊 Current Implementation Plan Status:

   [If plan exists]
   ✓ Found existing implementation-plan.md
   ✓ Last Epic: Epic X
   ✓ Last Story: Story X.Y

   [If no plan exists]
   ℹ️  No existing implementation-plan.md found
   ℹ️  This will be the first implementation plan

   💡 Recommended Starting Point:

   For brownfield projects (adding features to existing code):
   - ALWAYS continue sequentially: Epic (X+1), Story (X+1).1
   - This maintains complete project history

   Options:
   1. Start new epic (Epic [X+1], Story [X+1].1) - recommended for new feature
   2. Continue in current epic (Epic [X], Story [X.Y+1]) - only if extending same feature
   3. Specify custom epic/story numbers

   Which option? (1-3):
   ```

4. **Confirm Final Numbers**:

   ```
   ✅ Confirmed: Starting implementation plan from:
   - First Epic: [N]
   - First Story: [N.1]

   Ready to proceed? (yes/no)
   ```

### CRITICAL Rules for Brownfield Sequential Numbering

- ✅ **ALWAYS continue sequentially** - never reset to Epic 1, Story 1.1 unless truly the first plan
- ✅ **Read the file first** - don't guess, actually read `docs/plans/implementation-plan.md`
- ✅ **Maintain history** - sequential numbering preserves complete project timeline
- ✅ **Ask user to confirm** - show what you found and what you'll use
- ❌ **NEVER reset numbering** - brownfield projects build on existing work
- ❌ **NEVER overwrite** existing epics - always increment


---

## MANDATORY FORMAT

**You MUST follow the exact format specified in `AI-Native-SDLC/templates/IMPLEMENTATION_PLAN_FORMAT.md`**

This ensures:

- ✅ Each story contains complete implementation details
- ✅ Code examples are included in every story
- ✅ Test requirements are comprehensive
- ✅ Each story file is self-contained — AI agents have full context without loading the entire plan


---

## UI/UX Design Step (Optional)

**When to Use**: Feature has significant UI changes (new screens, forms, dashboards, redesigns)

**Ask User**:

```
❓ Does this feature require UI/UX design specification?

[Y] Yes - Run aire-ui-ux-design workflow first
[N] No - Skip to planning (use existing patterns)
[S] Skip - Already have designs in discovery/prototype

Choose: Y/N/S
```

**If [Y]**:

1. Run `aire-ui-ux-design` workflow (see `AI-Native-SDLC/workflows/aire-ui-ux-design.md`)
2. Wait for `docs/ui-ux/ui-ux-spec.md` to be created
3. Return here and continue planning

**If [N] or [S]**: Continue to planning phase

---

## Process

### Phase 1: Plan Structure

- [ ] Review all documentation (requirements, architecture, functional scope, brownfield inspect/deep-dive, target architecture, patterns and standards)
- [ ] **Define epics using VERTICAL FEATURE SLICES (MANDATORY)**:
  - **Epic 1: Project Foundation** (if first cycle) - Setup scaffolding + verify connection (walking skeleton)
  - **Epic N+: One Feature Per Epic** - Each epic = ONE complete feature across ALL layers
  - Within each epic, order stories: Backend API → Frontend UI → Integration/Wiring
- [ ] Break into stories (1-4 hours each)
- [ ] Patterns to follow (from `docs/architecture/design/03-patterns-and-standards-brownfield.md` if it exists, otherwise from deep-dive pattern catalog — include migration notes for [New adoption] patterns where relevant)

**❌ Example of FORBIDDEN PATTERNS (Horizontal/Layer-Based)**:

```
Epic 1: Backend Setup
  Story 1.1: Express server
  Story 1.2: Database models
  Story 1.3: All API endpoints
  Story 1.4: Authentication middleware

Epic 2: Frontend Setup
  Story 2.1: React scaffolding
  Story 2.2: All components
  Story 2.3: All pages
  Story 2.4: Routing

Epic 3: Integration
  Story 3.1: Connect everything
```

**Problem**: Nothing testable until Epic 3 complete

**✅ Example of REQUIRED PATTERNS (Vertical/Feature-Based)**:

```
Epic 1: Repository Management (Complete Feature)
  Story 1.1: Repository API (Backend - CRUD endpoints)
  Story 1.2: PAT Storage (Backend - secure token storage)
  Story 1.3: Repository Form (Frontend - add repo UI)
  Story 1.4: Repository List (Frontend - display repos)
  Story 1.5: Integration Test (End-to-end repo management)
  ✅ TESTABLE: User can add/view/delete repositories

Epic 2: Automated Review Pipeline (Complete Feature)
  Story 2.1: Webhook Receiver (Backend - GitHub events)
  Story 2.2: Review Queue (Backend - job queue)
  Story 2.3: LLM Analyzer (Backend - code analysis)
  Story 2.4: Comment Poster (Backend - GitHub API)
  Story 2.5: Review Status API (Backend - status endpoint)
  Story 2.6: Review Dashboard (Frontend - display reviews)
  Story 2.7: Review Detail View (Frontend - single review)
  Story 2.8: Integration Test (End-to-end review flow)
  ✅ TESTABLE: PR triggers review, results shown in dashboard
```

**Benefit**: Each epic delivers working, testable feature

**Within Each Epic** (Story Order):

1. Backend API/Logic stories first
2. Frontend UI stories next
3. Integration/Wiring stories last

This ensures backend is ready before frontend needs it, while keeping the epic focused on ONE feature.

### Phase 1.5: Story-Dependency Graph (MANDATORY when plan has 2+ stories)

Before writing any story files, produce `docs/plans/dependency-graph.yml` per `AI-Native-SDLC/templates/IMPLEMENTATION_PLAN_FORMAT.md`. The graph groups stories into **waves of independent work**. Each story carries a `wave: N` field that gets pushed to Jira / GitHub as a `wave-N` label in Phase 4 so the board can be filtered by wave.

**Scope of this phase**: produce the YAML, validate it manually against the rules below, and confirm with the user. **Story-file authoring stays one-at-a-time in Phase 3.**

The graph does NOT route work to specific developers. It declares which stories are independent. Anyone on the team can pick any story from the current ready wave on the Jira / GitHub board.

---

**Step 1 — Ask `team_size` (justify it explicitly):**

```
❓ How many developers will be working on this project?

   Used SOLELY as a story-granularity hint. The planner aims to split
   stories so each wave contains at least `team_size` independent stories
   where the architecture allows, so no developer is blocked waiting on
   another's work-in-progress.

   - Solo dev (team_size: 1): normal granularity; waves still group
     independent stories so you can pick the next safe story without
     manual dependency analysis.
   - 2+ devs: planner pushes harder to make wave members independent,
     and surfaces shared-file conflicts before they cause merge pain.

   This is NOT a routing setting. Stories are never auto-assigned to
   specific developers — anyone on the team can pick any story from the
   current ready wave on the Jira / GitHub board.
```

Record the answer in the YAML's `team_size:` field.

---

**Step 2 — For each story, populate the graph entry:**

- `id`, `title`, `epic`: from the plan structure.
- `jira`: copy the Jira ID for Jira-sourced stories; else `LOCAL` (Phase 4 updates this).
- `github: null`: placeholder; Phase 4 updates it.
- `requires`: from architecture-natural ordering, informed by module dependencies discovered in the deep-dive. Apply the **TRUE-PARALLELISM RULES** below before finalizing.
- `enables`: reverse edges (informational).
- `files_touched`: from AIRE_ARCHITECT's File/Module Boundary Map in the brownfield patterns doc, intersected with the existing module each story touches.
- `wave`: filled in by Step 5.

---

**Step 3 — TRUE-PARALLELISM RULES (apply when computing `requires`):**

These rules prevent the two real failure modes: (a) artificial blocking that idles developers, and (b) cross-branch merge conflicts on shared files.

**R1. Seed-wave rule (BLOCKING — prevents unmergeable conflicts).** Any file in `shared_files` that does NOT yet exist in the repo must be **created** in a single "seed" story in wave 1, with every other wave-1 story `requires`-ing it. *Brownfield note*: in most brownfield projects the shared root files already exist, so R1 is a no-op for them. It applies when introducing a NEW shared file (a new central registry, a new shared types barrel, a new migrations dir).

**R2. Contract-not-implementation rule.** A story `requires` another only when it needs the other's **code to exist at compile/run time**, not just its API shape. If story B only needs A's request/response shape, B does NOT need `requires: [A]` — implement against the contract.

**R3. Frontend-may-mock rule.** A frontend story that calls a backend endpoint MAY drop `requires: [<backend story>]` when ALL of:
- The endpoint's contract is fixed, AND
- The frontend story's tests use MSW (or equivalent) handlers, AND
- A separate integration-test story verifies real-API wiring.

**R4. No-artificial-chains rule.** If two stories don't actually need each other's code, they get separate root nodes. Let real code dependencies decide ordering, not epic narrative.

**R5. Wave-width target.** Aim for each wave to contain at least `team_size` independent stories where architecture allows. Split chunky stories into 2 parallel ones over one big sequential one — but stop splitting when sub-stories drop below 1–2 hours.

---

**Step 4 — Identify `shared_files` (BLOCKING — do NOT skip):**

**4.1 Auto-detect overlap candidates.** Walk every story's `files_touched` and build a frequency map: any file path appearing in **2 or more** stories is a candidate.

**4.2 Add the always-shared baseline + brownfield-specific files.** The following must be in `shared_files` if they exist in this project:
- Every `package.json` (root + per-workspace)
- Every `tsconfig*.json`, lockfiles, lint/format configs
- Central route registries (discovered during deep-dive — use ACTUAL paths)
- Root app bootstrap files (discovered during deep-dive)
- Migrations index directory
- Shared type/interface barrel files
- Root config (`.env.example`, `.gitignore`, base tsconfig)
- CI/DevOps shared files
- **Brownfield-specific**: DI container / IoC registry, plugin registration file, feature-flag registry — typically already exist in the codebase and ARE shared.

**4.3 Present `shared_files` to the user for explicit confirmation.** Block on response.

**4.4 BLOCKING self-check.** For each pair of stories in the same candidate wave, check whether they overlap on any file NOT in `shared_files`. Resolve each overlap by adding to `shared_files` (if genuinely shared) or splitting/merging stories (if not). Re-run until zero illegal overlaps.

**4.5 Empty `shared_files` is forbidden for any plan with 2+ stories.**

---

**Step 5 — Compute waves and assign `wave: N` to each story:**

- Wave 1 = stories with `requires: []`.
- Wave N+1 = stories whose `requires` are entirely satisfied by waves ≤ N.
- Write the per-story `wave: N` field AND populate the top-level `waves:` block.

---

**Step 6 — Write `docs/plans/dependency-graph.yml`.**

---

**Step 7 — Final validation pass (BLOCKING — do all four checks manually):**

1. **Seed-wave check**: no two wave-1 stories list the same `shared_files` entry in their `files_touched`.
2. **Disjoint-files check**: for every pair of stories in the same wave, `files_touched` are disjoint modulo `shared_files`.
3. **Wave consistency check**: every story's `wave: N` field matches the wave it appears in inside the `waves:` block.
4. **Requires resolution check**: every story ID in any `requires` list exists in `stories:`.

---

**Step 8 — Add `## Dependency Graph` section to the TOP of `docs/plans/implementation-plan.md`** with a Mermaid `graph TD` mirror (color-coded by wave) + wave summary table.

---

**Step 9 — Show the graph + wave analysis to the user and confirm:**

```
📊 Dependency Graph
   - Total stories: K
   - Waves: W (largest wave = M independent stories)
   - Root-independent stories: R
   - Longest dependency chain: L stories deep
   - team_size: N → average wave width: K/W (target ≥ N)

⚠️ Flag any wave with fewer than `team_size` stories. Acceptable only if
   architecture genuinely forces it. Otherwise return to Step 3 and split.

Proceed to story file authoring? (yes / revise graph)
```

Block until the user confirms `yes`.

---

### Phase 2: Detail Each Story

For each story include (see IMPLEMENTATION_PLAN_FORMAT.md for complete requirements):

- [ ] **Build Cycle**: `Cycle [N]` (from the selected cycle — ALWAYS include this)
- [ ] **Must Read Reference Files** (at the very top - images, specs, designs from `discovery/prototype/`)
- [ ] **Brownfield context files** (relevant files for this story's area)
- [ ] **Design Tokens and Icons to Use** (for frontend stories - from `docs/ui-ux/ui-ux-spec.md` if exists)
- [ ] Epic context (Epic number, Story ID)
- [ ] **Wave / Requires / Enables / Files Touched** in the story header — MUST mirror `docs/plans/dependency-graph.yml` exactly
- [ ] Story objective
- [ ] Acceptance Criteria (minimum 3-5 testable criteria)
- [ ] Prerequisites
- [ ] Context files to read (specific paths, including brownfield outputs, `docs/ui-ux/ui-ux-spec.md` and `discovery/prototype/` for frontend stories)
- [ ] Patterns to follow (from `docs/architecture/design/03-patterns-and-standards-brownfield.md` if it exists, otherwise from deep-dive pattern catalog — include migration notes for [New adoption] patterns where relevant)
- [ ] **Implementation Steps** (detailed, numbered, WITH code examples using existing patterns and design tokens)
- [ ] **Test Requirements** (unit tests WITH code examples + manual tests + existing test baseline to maintain)
- [ ] Quality Checks (ESLint, coverage, etc.)
- [ ] Explicitly OUT of Scope
- [ ] Completion Evidence (what to provide when done)

### Phase 3: Documentation

**⚠️ NEVER write all stories into one file — generates too many tokens and will exceed output limits.**

- [ ] Create `docs/plans/implementation-plan.md` as **lean index only** (epic titles + story titles + one-line objectives — NO full story content)
- [ ] Create each story as an individual file **one at a time**: `docs/plans/stories/epic-N-story-N.M-Story-Title.md`
  - **Always this naming** — no build number in filename (build tracked inside story content)
  - Write one story → confirm and ask to continue with next story → write next story (never batch all stories in one response)
- [ ] Present index to user for approval before writing story files

### Phase 4: Tracker Sync (Always ask)

After user approves plan, check `docs/status.md` for the **Project Tracking** block:

- If `**Tracking**: Jira` → follow the **Jira path** below.
- If `**Tracking**: GitHub Projects` → follow the **GitHub path** below.
- Otherwise → ask:
  ```
  ❓ Push stories to: 1) Jira   2) GitHub   3) Skip
  ```

#### Jira Path

#### 4.1 — Classify Stories by Origin

Scan all story files and split into two groups:
- **Jira-sourced stories**: Stories where `**Jira**:` is a real Jira ID (e.g., `PROJ-101`) — already exist in Jira
- **Local stories**: Stories where `**Jira**: LOCAL` — new, don't exist in Jira yet

#### 4.2 — Get Project Key

```
❓ Jira project key? (e.g., PROJ)
```

#### 4.3 — Sync Jira-Sourced Stories (Label + fixVersion Only)

For stories that already exist in Jira — **do NOT create duplicates**, just tag them:

```
@atlassian-rovo For each existing Jira issue:
- Add labels: epic-N, story-N.M, cycle-[N]
- Set `fixVersion` to `cycle-[N]` (e.g., cycle-1, cycle-2)
- Add comment: "Planned as Story N.M in AIRE implementation plan (BUILDID: CYCLE-N)"
```

#### 4.4 — Push Local Stories to Jira (Full Export)

For new stories that don't exist in Jira — create them:

1. Get assignees: `@atlassian-rovo list assignable users [PROJECT_KEY]`
2. Ask: `Assign to: 1) Auto-distribute 2) One person 3) Unassigned 4) Manual`
3. Execute:
```
@atlassian-rovo Create in [PROJECT_KEY]:
- Epics with descriptions (only if epic doesn't already exist)
- Stories with full details (objective, AC, steps, tests)
- Labels: epic-N, story-N.M, cycle-[N], **wave-N** (read each story's `wave:` field from `docs/plans/dependency-graph.yml` — every story MUST carry exactly one `wave-N` label)
- Set `fixVersion` to `cycle-[N]` (e.g., cycle-1, cycle-2) on EVERY new story
- Assignees per config
- Story points (auto or blank)
```

**CRITICAL Jira Fix Version Rule**: When stories have a BUILDID (e.g., CYCLE-1), the corresponding Jira `fixVersion` MUST be `cycle-1` (lowercase, hyphenated). If the version does not exist in the Jira project, create it first.

4. Show summary: updated issues, new issues created, fixVersion applied, cycle labels applied

---

#### GitHub Path

> **Rule for the agent: execute every `gh` / `gh api` command yourself via the Bash tool. Do NOT ask the user. If 422 "already exists", skip and continue.**

**Step 1 — Read tracking context**

From `docs/status.md`: `ORG`, `REPO`, `PROJECT_NUMBER`, `PROJECT_ID`, `RELEASE_FIELD_ID`, `PRIORITY_FIELD_ID`, `STORY_POINTS_FIELD_ID`.
From active cycle plan: `RELEASE_OPTION_ID_CYCLE_N`.

**Step 2 — Classify stories by origin**

Scan each `docs/plans/stories/epic-N-story-N.M-*.md`:
- **Already-linked**: header has `**GitHub**: #<number>` → **update** path
- **New**: header has `**GitHub**: LOCAL` or no GitHub field → **create** path

Print counts:

```
🔗 Already-linked: N stories (will update labels/milestone/project)
🆕 New:            M stories (will create fresh GitHub issues)
```

**Step 3 — Ensure `epic:N` and `cycle:N` labels + Epic Milestones exist**

```bash
gh label create "epic:N" --color "6F42C1" --repo "ORG/REPO" --force --description "Epic N"
gh label create "cycle:N" --color "5319E7" --repo "ORG/REPO" --force
# Ensure wave labels — one per distinct wave in docs/plans/dependency-graph.yml:
# For each wave N referenced by any story:
gh label create "wave:N" --color "0E8A16" --repo "ORG/REPO" --force --description "Wave N — independent ready set"
gh api repos/ORG/REPO/milestones --method POST \
  -f title="Epic N: <Epic Name>" \
  -f description="<objective>" \
  -f due_on="<YYYY-MM-DD>T23:59:59Z"
# If 422, fetch existing milestone number:
gh api "repos/ORG/REPO/milestones?state=all" --jq '.[] | select(.title=="Epic N: <Epic Name>") | .number'
```

**Step 4a — CREATE path (new local stories)**

> **⚠️ CRITICAL — two failure modes that have silently burned past runs:**
>
> 1. **`--milestone` takes the milestone TITLE STRING, not the integer number.** `gh issue create --milestone 1` fails with "could not resolve to a Milestone" and the issue is NOT created. Always pass the full title (e.g. `--milestone "Epic 1: Project Foundation"`).
> 2. **Never swallow the output of `gh issue create` into a variable without verifying both the exit code and that the captured value is a URL matching `https://github.com/<owner>/<repo>/issues/<number>`.** After every call, assert: (a) exit status is 0, and (b) captured output matches the issue-URL pattern. On mismatch, STOP the loop.

For each new story, run:

```bash
gh issue create --repo "ORG/REPO" \
  --title "Story N.M: <Title>" \
  --body "<AC + Prerequisites + Steps summary + Tests + Out of Scope + BUILDID: CYCLE-N>" \
   --label "story" --label "epic:N" --label "cycle:<N>" --label "wave:<W>" --label "<size>" --label "P<priority>" \
  --milestone "Epic N: <Epic Name>"
```

**Verify before continuing to the next story.** Two checks:

1. The exit status of `gh issue create` is 0.
2. The captured output matches `^https://github\.com/[^/]+/[^/]+/issues/\d+$`.

If either fails, STOP the loop and report. Only after both pass, extract the trailing `\d+` → `ISSUE_NUMBER`.

Then attach to the Project and set fields:

```bash
ISSUE_ID=$(gh api "repos/ORG/REPO/issues/ISSUE_NUMBER" --jq '.node_id')

ITEM_ID=$(gh api graphql -f query='
mutation($projectId:ID!,$contentId:ID!){
  addProjectV2ItemById(input:{projectId:$projectId,contentId:$contentId}){ item{ id } }
}' -f projectId="PROJECT_ID" -f contentId="$ISSUE_ID" --jq '.data.addProjectV2ItemById.item.id')

gh api graphql -f query='
mutation($projectId:ID!,$itemId:ID!,$fieldId:ID!,$optionId:String!){
  updateProjectV2ItemFieldValue(input:{projectId:$projectId,itemId:$itemId,fieldId:$fieldId,value:{singleSelectOptionId:$optionId}}){ projectV2Item{ id } }
}' -f projectId="PROJECT_ID" -f itemId="$ITEM_ID" -f fieldId="RELEASE_FIELD_ID" -f optionId="RELEASE_OPTION_ID_CYCLE_N"
```

Update the story file header: `**GitHub**: LOCAL` → `**GitHub**: #ISSUE_NUMBER`.

**Step 4b — UPDATE path (already-linked stories)**

For each story with an existing `**GitHub**: #N`:

```bash
# Add labels + cycle + assign milestone (no duplicate issue)
gh issue edit N --repo "ORG/REPO" \
  --add-label "cycle:<N>" --add-label "epic:N" \
  --milestone "Epic N: <Epic Name>"

# Add comment
gh issue comment N --repo "ORG/REPO" \
  --body "Planned as Story N.M in AIRE implementation plan (BUILDID: CYCLE-N)"
```

If the issue is not yet on the project, add it + set Release field (same GraphQL as Step 4a).

**Step 5 — Summary**

Print: updated issues, new issues created, project URL, Release Plan option tagged.

---

## Output

**Index** (`docs/plans/implementation-plan.md`): epic titles + story titles + one-line objectives; if builds present, group epics under `### Build N` sections

**Story files** (`docs/plans/stories/epic-N-story-N.M-Story-Title.md`):

- Naming always `epic-N-story-N.M-Story-Title.md`
- Every story includes `**Build Cycle**: Cycle [N]` header — tracks which cycle it belongs to
- Written **one at a time** — never all in one response

---

## Mandatory Rules

Every story MUST include:

- Tests WITH code (never postponed)
- Run tests after EVERY story
- Follow Patterns from `docs/architecture/design/03-patterns-and-standards-brownfield.md` if it exists, otherwise from deep-dive pattern catalog — include migration notes for [New adoption] patterns where relevant
- Maintain or improve existing test coverage baseline
- Update status with evidence
- Self-review document
- Epic review at epic end

---

## Next Steps

After plan approved:

- **DEV** starts implementation with `aire-dev-implement` — all code goes to `solution/`

---

#### Status Updates

- [ ] Update `docs/status.md` per `AI-Native-SDLC/templates/STATUS_FORMAT.md` — set Implementation Plan row to ✅ Done with evidence `docs/plans/implementation-plan.md`; Set  **Updated By** → `PRODUCT_OWNER`; update Current Step Details (epics + story counts), Completed Steps, Upcoming (`aire-dev-implement [N.M]`); create the **## Story Tracker** table with one row per story (BUILDID, Story number, Title, Start `—`, End `—`); set the **Stories** column in the **## Build Cycles** table to `0/[total]` for each affected cycle; update Agent Activity (PRODUCT_OWNER → Idle).

---

**Type "proceed" to generate implementation plan.**
