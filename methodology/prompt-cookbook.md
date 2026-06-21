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

# AIRE Build Prompt Cookbook

A library of proven prompts for common activities in the AIRE Build methodology. These prompts are organized by phase and can be adapted to your project's specific needs.

For a guided walkthrough of the full lifecycle, see [GETTING-STARTED.md](../GETTING-STARTED.md). For agent personas, see [methodology/agents/](agents/).

## How to Use This Cookbook

Each prompt below is a starting point. Before using any prompt:

1. Ensure your AI agent has access to the relevant methodology documents and project context
2. Replace bracketed placeholders `[like this]` with your project-specific information
3. Adjust the scope and detail level to match your needs

Prompts are tagged by the Principal role most likely to use them. These tags reflect the default configuration (Product · Design · Engineering); for other [Configurable Principals](the-principal-team.md#configurable-principals) configurations, map prompts to the equivalent domain:

- **PP** = Product Principal (scope-and-acceptance domain)
- **DP** = Design Principal (experience domain)
- **EP** = Engineering Principal (implementation domain)
- **All** = Any team member

### Cookbook Prompts vs. Natural Language

**Natural language requests** ("implement X and open a PR") get the task done but skip the guardrails. The AI will complete the work without enforcing branch naming, running pre-review checks, populating the PR template, or opening a draft.

**Cookbook prompts** are activation keys. They explicitly load the relevant rules, invoke the appropriate agents, and enforce the full workflow — including the draft PR flag, self-review checkbox, and PR template population. Use a cookbook prompt any time the process matters as much as the outcome.

**Workflow-critical prompts** (those that enforce guardrails) are available as invocable skills across Claude Code, Cursor, and Windsurf. Type `/` in your AI tool to see them:

| Skill              | What it does                                                       |
| ------------------ | ------------------------------------------------------------------ |
| `/aire-agents`     | Manage the agent registry — list, add, enable/disable, sync agents |
| `/propose-changes` | Full branch → pre-review → draft PR workflow                       |
| `/pre-review`      | Local quality and process safety checks before opening a PR        |
| `/scope-cycle`     | Scope a Build Cycle from Functional Scope and open items           |
| `/review-pr`       | Review a PR as a specific Principal role                           |

Skill definitions live in `.ai/agents/skills/` (the canonical location). See [CONTRIBUTING.md](../CONTRIBUTING.md) for the sync pattern.

---

## Discovery Phase

### Analyzing Source Materials

**PP — Extract requirements from an RFP:**

> Read the RFP in `context-solution/[filename]` and extract:
>
> 1. Explicit functional requirements (what the system must do)
> 2. Non-functional requirements (performance, security, compliance, scalability)
> 3. Integration requirements (external systems, APIs, data feeds)
> 4. Constraints (technology mandates, timeline, budget)
> 5. Evaluation criteria (how the client will judge success)
> 6. Ambiguities or contradictions that need clarification
>
> Format as a structured requirements summary that we can use as input for the Project Vision.

**EP — Analyze existing system documentation:**

> Read the technical documentation in `context-project/` and produce a technical assessment:
>
> 1. Current architecture summary (components, services, data stores)
> 2. Technology stack inventory with versions
> 3. Integration map (all external system connections and protocols)
> 4. Data model overview (key entities and relationships)
> 5. Known technical debt or architectural concerns
> 6. Risks for the proposed work (compatibility, migration, deprecated dependencies)

**PP — Synthesize stakeholder needs from a proposal:**

> Read the 3Pillar proposal in `context-solution/[filename]` and the client RFP. Identify:
>
> 1. Where our proposed scope differs from the client's request
> 2. Assumptions we made that need validation during Discovery
> 3. Risks we identified and how we proposed to mitigate them
> 4. The delivery timeline and key milestones
> 5. Stakeholders mentioned and their expected involvement

### Creating Discovery Artifacts

**PP — Draft the Project Vision:**

> Create a Project Vision document based on all materials in `context-solution/`. Follow the artifact description in `methodology/AIRE-Artifacts.md`. Structure it as:
>
> 1. **Product Purpose**: What problem are we solving and for whom?
> 2. **Business Outcomes**: What measurable results does the client expect?
> 3. **Scope Boundaries**: What is in scope and explicitly out of scope?
> 4. **User Roles and Personas**: Who will use the system and how?
> 5. **Constraints and Assumptions**: Technology, timeline, compliance, budget
> 6. **Success Criteria**: How will we know this project succeeded?
>
> Save to `discovery/baseline/project-vision.md`.

**EP — Define the initial architecture:**

> Based on the Project Vision and Functional Scope, define the system architecture:
>
> 1. **Architecture Overview**: High-level component diagram and rationale
> 2. **Technology Stack**: Framework, language, database, infrastructure choices with justification
> 3. **System Boundaries**: What we build vs. what we integrate with
> 4. **API Design**: Key API contracts (consider OpenAPI for REST endpoints)
> 5. **Data Model**: Core entities, relationships, and storage strategy
> 6. **Security Architecture**: Authentication, authorization, data protection approach
> 7. **Non-Functional Requirements**: Performance targets, scalability approach, availability expectations
> 8. **Infrastructure**: Hosting, CI/CD, environments, monitoring
>
> Favor commodity standard patterns and rapid-start frameworks. Save to `discovery/baseline/architecture.md`.

**DP — Establish the design system:**

> Based on the client's brand guidelines (if any) in `context-project/` and the design patterns in `context-house/`, establish the initial design system for this project:
>
> 1. **Color Palette**: Primary, secondary, semantic colors (success, error, warning, info)
> 2. **Typography**: Font families, scale, weights, line heights
> 3. **Spacing and Layout**: Grid system, spacing scale, breakpoints
> 4. **Component Inventory**: List the base components we'll need (buttons, inputs, cards, navigation, modals, etc.)
> 5. **Interaction Patterns**: Standard patterns for forms, tables, navigation, notifications
> 6. **Accessibility Standards**: WCAG level target, focus management approach, color contrast requirements

### Workshop Facilitation

**All — Generate a workshop agenda:**

> We have a Discovery workshop tomorrow on [topic]. Participants: [list]. Duration: [X] hours.
>
> Based on the current state of our Discovery artifacts and open items, propose an agenda that:
>
> 1. Opens with a review of relevant prior decisions and open items (15 min)
> 2. Focuses the main session on [topic] with specific discussion points
> 3. Includes time for real-time prototyping in Figma
> 4. Ends with a summary of decisions, new open items, and next steps (15 min)
>
> Flag any prerequisites — information or decisions we need before this session can be productive.

**All — Process a workshop transcript:**

> Read the workshop transcript in `discovery/transcripts/[filename]` and extract:
>
> 1. **Decisions Made**: Firm decisions with context and rationale
> 2. **Requirements Identified**: New or refined requirements
> 3. **Open Items**: Questions, unresolved discussions, action items (with owners if mentioned)
> 4. **Scope Changes**: Anything added, removed, or deferred
> 5. **Design Decisions**: UI patterns, flows, or visual directions agreed upon
> 6. **Technical Implications**: Architecture or implementation impacts from the discussion
>
> Update the Functional Scope and open items tracker with these findings.

---

## Build Cycle — Planning

**PP — Scope a Build Cycle:**

> Review the current Functional Scope, Architecture, and any open items from previous cycles. Propose the scope for Build Cycle [X]:
>
> 1. **Features to Build**: List specific features with brief descriptions
> 2. **Rationale**: Why these features in this order (dependencies, value, risk)
> 3. **Expected Outcome**: What will be demonstrable at the end of this cycle
> 4. **Prerequisites**: Information, decisions, or access needed before workshops
> 5. **Risks**: What could go wrong and how we'll mitigate it
> 6. **Estimated Effort**: High/Medium/Low complexity for each feature

**EP — Assess technical feasibility:**

> Review the proposed scope for Build Cycle [X] against the current architecture and codebase. For each feature:
>
> 1. Is it feasible within the cycle timeline?
> 2. What architectural changes or additions are needed?
> 3. Are there dependencies on other features or external systems?
> 4. What is the testing strategy?
> 5. Are there any security considerations?
>
> Flag any features that are at risk and suggest alternatives or scope reductions.

---

## Build Cycle — Preparation

**DP — Transfer prototype screens to code:**

> The following screens need to be implemented for Build Cycle [X]: [list screens].
>
> Using the established design system and component library:
>
> 1. Implement the page layouts and component structure
> 2. Use the correct design tokens (colors, spacing, typography)
> 3. Add responsive behavior for [target breakpoints]
> 4. Include loading states and empty states
> 5. Ensure semantic HTML and ARIA attributes for accessibility
> 6. Use placeholder data — business logic will be added during workshops
>
> Follow the coding standards in `context-house/`.

**EP — Prepare the technical foundation for a feature:**

> Before the Build Workshops, set up the technical foundation for [feature]:
>
> 1. Create the database migration for any new tables or columns
> 2. Stub out the API endpoints with request/response types
> 3. Create the service layer structure with placeholder implementations
> 4. Set up the test file structure with describe blocks for each endpoint
> 5. Update the API documentation
>
> This gives us a skeleton to fill in during workshops.

---

## Build Cycle — Build Workshops

**EP — Implement a feature end-to-end:**

> Implement [feature name] based on:
>
> - UI Prototype: [screen reference]
> - Functional Scope: [section reference]
> - Architecture: [API/data model reference]
>
> Acceptance Criteria:
>
> - [Criterion 1]
> - [Criterion 2]
> - [Criterion 3]
>
> Include:
>
> - Backend: API endpoint, validation, business logic, database operations
> - Frontend: UI implementation matching the prototype, form handling, error states
> - Tests: Unit tests for business logic, integration tests for API endpoints
> - Security: Input validation, authorization checks per `security/rules/`
>
> Follow coding standards in `context-house/`. Commit to the feature branch.

**DP — Refine a UI implementation after stakeholder feedback:**

> Based on today's workshop feedback on [feature/screen]:
>
> Changes requested:
>
> - [Change 1]
> - [Change 2]
>
> Update the implementation to reflect these changes. Ensure:
>
> 1. Design system consistency is maintained
> 2. Responsive behavior still works correctly
> 3. Accessibility is not degraded
> 4. The changes align with the overall UX patterns established in Discovery

**All — End-of-day workshop summary:**

> Summarize today's Build Workshop progress:
>
> 1. Features completed or substantially progressed
> 2. Decisions made during the session
> 3. Open items and blockers for tomorrow
> 4. Changes to acceptance criteria or scope
> 5. Code that was committed (list commits with brief descriptions)
> 6. Suggested focus for tomorrow's session

---

## Build Cycle — Wrap Up

**EP — Comprehensive code review:**

> Perform a comprehensive review of the Build Cycle [X] feature branch:
>
> 1. **Test Coverage**: Run tests and report coverage. Identify untested paths.
> 2. **Security Review**: Check against all rules in `security/rules/` — input validation, authentication, authorization, data protection.
> 3. **Code Quality**: Lint, format, and check for common issues (dead code, TODO comments, hardcoded values).
> 4. **Merge Readiness**: Check for conflicts with main branch. List files that need manual review.
> 5. **Documentation**: Verify as-built documentation is current (API docs, README updates, architecture changes).
> 6. **Performance**: Flag any obvious performance concerns (N+1 queries, missing indexes, large payloads).

**EP — Draft release notes:**

> Draft release notes for Build Cycle [X] based on:
>
> - The Cycle Plan (expected scope)
> - Actual commits on the feature branch
> - Open items and known issues
>
> Structure as:
>
> 1. **Features Delivered**: User-facing summary of what's new
> 2. **Technical Changes**: Infrastructure, dependency, or architectural changes
> 3. **Known Issues**: Bugs or limitations to be aware of
> 4. **Migration Steps**: Database migrations, configuration changes, deployment steps
> 5. **Next Cycle Preview**: What's planned for the next cycle

**PP — Prepare the handover meeting:**

> Prepare materials for the Build Cycle [X] handover meeting:
>
> 1. **Demo Script**: Step-by-step walkthrough of new features for the demonstration
> 2. **Acceptance Status**: Which acceptance criteria passed, which have open items
> 3. **Scope Summary**: What was planned vs. what was delivered
> 4. **Open Items**: Categorized list (bugs, deferred scope, technical debt)
> 5. **Deployment Checklist**: Steps for moving this cycle to production

### Versioning and Releases

**EP/All — Tag an aire-build template release:**

> We are ready to cut a new aire-build template release.
>
> 1. Review the merged PRs since the last tag (`git log <last-tag>..HEAD --oneline`) and determine the appropriate version bump:
>    - **PATCH**: Typo fixes, formatting, non-substantive doc changes
>    - **MINOR**: New templates, methodology sections, agents/skills, meaningful guidance additions
>    - **MAJOR**: Breaking repo structure changes, methodology philosophy shifts, template contract changes
> 2. Confirm the version number with me before tagging
> 3. Create a release branch and bump the version:
>
>    ```
>    git checkout -b release/vX.Y.Z
>    npm version X.Y.Z --no-git-tag-version
>    git add package.json package-lock.json
>    git commit -m "chore: bump version to vX.Y.Z"
>    ```
>
>    Open a PR for the release branch, merge it, then tag the resulting merge commit on `main`.
>
> 4. Check that each merged PR has a `sync:` label (`sync: must-sync`, `sync: customize`, `sync: scaffold-only`, or `sync: other`) — these drive release note categorization via `.github/release.yml`. Use `TEMPLATE-MANIFEST.md` to determine which category the changed files belong to. Add missing labels before generating notes.
> 5. Create the tag and push: `git tag vX.Y.Z && git push origin vX.Y.Z`
> 6. Create the GitHub Release: `gh release create vX.Y.Z --title "vX.Y.Z" --generate-notes`
> 7. Review the generated release notes and flag any PRs that are miscategorized (wrong label)
>
> Reference: `docs/versioning.md` for the full strategy. `.github/release.yml` for release note categories.

**EP/All — Tag a downstream cycle-based release:**

> Tag the current state of the downstream project repository at the end of this [Discovery/Build Cycle N/Deployment].
>
> 1. Confirm the appropriate tag from the cycle-based convention:
>    - End of Discovery: `vX.Y.Z-discovery.N`
>    - End of Build Cycle: `vX.Y.Z-build.N`
>    - Release candidate: `vX.Y.Z-rc.N`
>    - Deployment (stable): `vX.Y.Z`
> 2. Verify the current branch is clean and all wrap-up commits are in (`git status`, `git log --oneline -10`)
> 3. Confirm the tag name with me, then: `git tag <tag> && git push origin <tag>`
> 4. Optionally create a release: `gh release create <tag> --title "<tag>" --notes "<brief summary>"`
> 5. Update the template lineage record in README or `context-project/` if this follows a template sync
>
> Reference: `docs/versioning.md` for the full downstream tagging strategy and example timeline.

---

## Cross-Cutting Prompts

**All — Analyze a meeting transcript:**

> Read the transcript in `[path]` and extract actionable items:
>
> 1. Decisions that affect the current cycle scope or timeline
> 2. New requirements or requirement changes
> 3. Action items with owners and deadlines
> 4. Risks or concerns raised
> 5. Update the relevant artifacts (Functional Scope, Architecture, Cycle Plan, open items)

**EP — Security assessment:**

> Review [file/feature/PR] against the AIRE Build security rules in `security/rules/`:
>
> 1. Input validation — are all user inputs validated and sanitized?
> 2. Authentication — are endpoints properly protected?
> 3. Authorization — are access controls enforced at every layer?
> 4. Data protection — is sensitive data encrypted, logged safely, and handled per policy?
> 5. Supply chain — are dependencies current and free of known vulnerabilities?
>
> List findings by severity (critical, high, medium, low) with specific remediation steps.

**All — Project status summary:**

> Review the current state of the project across all artifacts and provide:
>
> 1. Completed Build Cycles and their outcomes
> 2. Current cycle status and progress
> 3. Outstanding open items and technical debt
> 4. Remaining functional scope not yet built
> 5. Risks and recommended mitigations
> 6. Suggested priorities for the next cycle

### Template Sync

Prompts for pulling updates from the aire-build template into a downstream project repository. Each prompt has a CLI alternative via `scripts/sync-downstream.mjs` — use whichever fits your workflow. For full background on the sync categories (must-sync, customize, scaffold-only) and conflict resolution, see `docs/downstream-sync.md`.

**All — Pull template updates:**

> A new version of the aire-build template has been released (or we haven't synced in a while). Pull the latest must-sync updates into this downstream repo.
>
> 1. Fetch the template remote: `git fetch template` (add it first if needed: `git remote add template https://github.com/3PillarGlobal/aire-build.git`)
> 2. Run the sync script to update must-sync files: `./scripts/sync-downstream.mjs sync`
> 3. Review the staged changes: `git diff --cached`
> 4. For each changed file, summarize what the template updated and whether it affects our project
> 5. Stage and commit: `git commit -m "chore: sync must-sync files from aire-build template vX.Y.Z"`
> 6. Check customize files for new content worth adopting: `./scripts/sync-downstream.mjs diff`
> 7. Update the template lineage record (README or `context-project/`) with the synced version and date
>
> CLI alternative: run `./scripts/sync-downstream.mjs sync` directly — it handles steps 2–5 automatically.

**All — Check template drift:**

> Check how far this downstream repo has drifted from the current aire-build template.
>
> 1. Fetch the template remote: `git fetch template`
> 2. Run the status check: `./scripts/sync-downstream.mjs status`
> 3. For each diverged must-sync file, explain what changed and whether we need to update
> 4. For diverged customize files, note what the template added that we might want to adopt
> 5. Summarize: how many files are out of sync, what is the risk of staying on the current version, and what is the recommended next action
>
> CLI alternative: `./scripts/sync-downstream.mjs status` gives the divergence summary directly.

**EP — Resolve template sync conflicts:**

> The template sync produced merge conflicts. Help me resolve them correctly.
>
> 1. List all conflicted files: `git diff --name-only --diff-filter=U`
> 2. For each conflicted file, check its sync category in `TEMPLATE-MANIFEST.md`:
>    - **must-sync**: Accept the template version — `git checkout --theirs <file>`
>    - **customize**: Review both versions, merge manually to preserve our project-specific changes
>    - **scaffold-only**: Keep our version — `git checkout --ours <file>`
> 3. After resolving each file, stage it: `git add <file>`
> 4. Verify no conflicts remain: `git diff --name-only --diff-filter=U`
> 5. Complete the commit with a clear message noting what was resolved
>
> If a must-sync file has project-specific customizations that conflict with the template update, flag it for discussion before accepting the template version wholesale.

---

## Local Development Setup

Prompts for setting up and troubleshooting your local development environment: SCM CLI tools, git hooks, pre-commit framework, and repo-specific tooling.

**All — Help me set up my development environment:**

> I just cloned this repo. Help me get my local environment set up so I can start coding.

This prompt walks you through:

1. **SCM CLI Setup** — GitHub CLI (`gh`), BitBucket API access, or Azure CLI (`az`), depending on your repo's provider (from `context-project/scm-provider.md`)
2. **Git Hooks** — Initialize `.githooks/` and the pre-commit framework
3. **Repo-Specific Tooling** — Install Node.js, Python, Go, or other dependencies based on what the repo uses
4. **Validation** — Run a checklist to confirm everything works

**Faster alternative:** Run the setup script directly:

```bash
./scripts/setup-dev-environment.sh
```

**All — How do I install pre-commit hooks?**

> I need to set up git pre-commit hooks. What's the quickest way?

This prompt explains:

- What the hooks do (markdown linting, secrets scanning, etc.)
- How to initialize them (`git config core.hooksPath .githooks` + `pre-commit install`)
- How to test them (`pre-commit run --all-files`)
- Troubleshooting if a hook fails

**All — How do I set up [Node.js/Python/Go]?**

> How do I install Node.js and npm for this project?
>
> How do I set up Python?
>
> How do I set up Go?

Language-specific setup prompts. Use the version that matches your repo.

**Node.js version:** Covers npm installation, `npm ci` for dependencies, running `npm run lint` and `npm test`.

**Python version:** Covers Python installation, pip or poetry for dependencies, running linters/tests.

**Go version:** Covers Go installation, `go mod download`, running `go test` and `go fmt`.

**All — How do I add custom CI/CD checks?**

> I want to add a linter / test suite / static analysis to the CI/CD pipeline. What's the process?

Points you to `.ai/guides/ci-cd-extensibility.md` with:

- Patterns for your CI provider (see `context-project/ci-provider.md` for supported providers)
- Examples of adding linters, tests, and custom checks
- How to extend local pre-commit hooks (essential for projects without remote CI)

**All — How do I troubleshoot pre-commit hook failures?**

> One of my pre-commit hooks is failing and blocking my commit. How do I debug it?

Troubleshooting guide covering:

- Running hooks with verbose output (`pre-commit run --all-files --verbose`)
- Understanding common failures (markdown formatting, secrets detected, etc.)
- Auto-fixing where possible
- When to bypass hooks (`git commit --no-verify`, only when necessary)

**All — How does the pre-commit setup work?**

> Can you explain how the pre-commit hooks in this repo are set up?

Educational prompt explaining:

- File structure (`.githooks/pre-commit`, `.pre-commit-config.yaml`, `.githooks/pre-commit-downstream`)
- How git triggers the hooks
- Why there are both git hooks AND pre-commit framework
- How downstream repos extend hooks without modifying aire-build files

---

## Change Review

Prompts for reviewing proposed changes (PRs), managing review workflows, and maintaining review health across repositories. These prompts work with the change-reviewer agent (`.ai/agents/change-reviewer.md`) and follow the standards in `methodology/review-culture.md`.

**All — Rapid change review:**

> Review the proposed changes on PR [#N] in [owner/repo]. Provide:
>
> 1. A brief summary of what changed and why (based on the diff and PR description)
> 2. Inline comments on specific lines where you see issues, risks, or questions
> 3. A summary comment with overall assessment, any items requiring human judgment, and suggested next steps
> 4. A "Suggested for human review" section highlighting the 2-3 specific areas where human judgment matters most
>
> Post the review to the PR. Use the standard attribution format from `.ai/rules/change-review.md`.

**All — Review as a specific Principal:**

> As a [Product/Design/Engineering] Principal, review PR [#N] in [owner/repo]. Focus on:
>
> - **Product Principal**: Requirements alignment, scope impact, user-facing implications, acceptance criteria coverage
> - **Design Principal**: UI consistency, accessibility, design system adherence, user experience
> - **Engineering Principal**: Architecture fit, code quality, security, performance, test coverage
>
> Post findings to the PR with inline comments where applicable.

**All — Outstanding proposed changes summary:**

> Show me all open proposed changes (PRs) in [owner/repo] that need review. For each:
>
> 1. PR number, title, author
> 2. How long it has been open
> 3. Current review status (approved, changes requested, awaiting review)
> 4. Size (files changed, lines added/removed)
> 5. Whether it exceeds the 400-LOC guideline
>
> Sort by longest-waiting first. Flag any with dismissed reviews that need re-review.

**All — Review debt dashboard:**

> Analyze the review backlog in [owner/repo]:
>
> 1. PRs awaiting initial review (no reviews yet)
> 2. PRs with dismissed reviews needing re-review
> 3. PRs older than [N] days
> 4. PRs exceeding 400 LOC without an AI summary comment
> 5. Average time-to-first-review over the last [N] PRs
>
> Suggest prioritization and flag any that are blocking downstream work.

**All — Batch review: all open PRs across repos:**

> Review all open PRs across the following repos: [owner/repo-1, owner/repo-2, ...].
> For each PR:
>
> 1. Fetch the diff and PR description
> 2. Provide a brief assessment (1-3 sentences): what changed, any concerns, and overall impression
> 3. Flag items that need deeper human review with a "Suggested for human review" callout
> 4. Note which PRs you have not yet commented on
>
> Group results by repo. Prioritize PRs with no reviews yet, then longest-waiting.
> At the end, summarize: total PRs reviewed, top concerns across the batch, and any cross-repo patterns.

**All — Batch review: unreviewed PRs I haven't seen:**

> Find all open PRs across [owner/repo-1, owner/repo-2, ...] where I (@[username]) have not yet commented or reviewed.
> For each:
>
> 1. Brief summary of what changed
> 2. Quick risk/impact assessment
> 3. "Suggested for human review" — the 1-2 specific things worth a closer look
> 4. Whether the PR is blocking other work or has been waiting unusually long
>
> Sort by priority: blocking PRs first, then oldest, then largest.
> This is a triage pass — keep each assessment to 3-5 sentences.

**All — Cross-repo review sweep:**

> Perform a review sweep across all AIRE Build downstream repos: [list repos or use org-level search].
>
> 1. List every open PR grouped by repo
> 2. For each PR: title, author, age, size, review status
> 3. Flag PRs with zero reviews (no one has looked)
> 4. Flag PRs where reviews were dismissed and not re-requested
> 5. For PRs with no agentic review yet, perform a rapid initial review and post it
>
> Summarize the overall health of the review pipeline across repos.

**All — Ask the team for review:**

> I've opened PR [#N] in [owner/repo]. Help me request reviews:
>
> 1. Based on CODEOWNERS and the files changed, suggest who should review
> 2. Draft a concise review request message I can post (Slack, Teams, or PR comment)
> 3. Summarize the key changes reviewers should focus on
> 4. Flag any areas that need domain-specific expertise
> 5. While waiting, suggest open PRs from other contributors that I could review in the meantime

**All — Help me review this proposed change:**

> I need to review PR [#N] in [owner/repo]. Help me by:
>
> 1. Surfacing any "Note for reviewers" the author included — show these first
> 2. Summarizing what changed and the stated motivation
> 3. Highlighting the highest-impact changes I should focus on ("Suggested for human review")
> 4. Flagging potential issues, risks, or questions
> 5. Suggesting inline comments I can adapt and post
> 6. Noting what I'd need domain knowledge to evaluate (so I can ask the author)

**All — Propose my changes (branch → pre-review → draft PR):**

> I'm ready to propose my changes. Walk me through the full process:
>
> 1. **Branch check** — What branch am I on? Do I have a feature branch?
>    - If on `main`: create a branch from latest `origin/main` using the
>      naming convention `[my-name]/[brief-summary]`
>      (e.g., `derek/add-discovery-template`). Ask me for the summary if unclear.
>    - If already on a feature branch: confirm the name looks right and continue.
> 2. **Commit check** — Are there uncommitted changes?
>    - Show me what is staged and unstaged. Help me stage and commit anything
>      that belongs in this PR. Use conventional commit format for the message.
> 3. **Pre-review** — Run pre-review checks on my changes (invoke the `pre-review` agent).
>    Resolve any blocking issues before continuing.
> 4. **Open a draft PR**:
>    - Read `context-project/scm-provider.md` to determine the active provider
>    - Read `.ai/rules/scm-abstraction.md` for the provider-specific "Create a PR" command
>    - Read the PR template and populate all applicable sections
>      (GitHub: `.github/PULL_REQUEST_TEMPLATE.md`; BitBucket: `.ai/templates/pr-description.md`)
>    - Load `.ai/rules/git-workflow.md` for PR description requirements
>    - Ask me: "Any notes for reviewers?" and include them in the description
>    - Create the PR as a draft (GitHub: `--draft` flag; BitBucket: `[DRAFT]` title prefix)
>    - Leave "I have reviewed my own changes" **unchecked** — I will check it myself
> 5. **Final reminder**: Tell me to promote from draft (GitHub: click "Ready for review";
>    BitBucket: remove `[DRAFT]` prefix) and check "I have reviewed my own changes"
>    only after I have personally reviewed the PR.

Use this prompt when you are starting from scratch or are unsure of your current
branch state. For contributors already on a feature branch with changes committed,
use "Open a PR with notes for reviewers" below.

**All — Open a PR with notes for reviewers:**

> I'm ready to propose my changes on branch [branch-name] in [owner/repo]. Help me open a PR:
>
> 1. Draft the PR title and description using the PR template (GitHub: `.github/PULL_REQUEST_TEMPLATE.md`; BitBucket: `.ai/templates/pr-description.md`)
> 2. Ask me: "Any notes for reviewers?" — things like:
>    - "I may have additional changes coming"
>    - "Please merge as soon as possible — [person/team] is blocked on this"
>    - "I prefer to self-merge after review"
>    - "The approach in [file] is intentionally temporary — see #[issue]"
>    - Or any other context that isn't obvious from the diff
> 3. Include my notes in a "Note for reviewers" section in the PR description
> 4. Suggest reviewers based on CODEOWNERS and changed files
> 5. Suggest open PRs from other contributors I could review while waiting

**All — Local pre-review check:**

> Run pre-review checks on my staged changes.

Invokes the `pre-review` agent (`.ai/agents/pre-review.md`). Runs quality
and process safety checks locally before a PR is opened: linting, secret
detection, unintentionally staged file detection, `.gitignore` gap analysis,
staged/unstaged delta, internal link verification, terminology consistency,
and frontmatter validation. Output goes to stdout only — nothing is posted
to the SCM provider. Report ends with PR creation reminders (draft flag, PR template,
self-review checkbox). See `.ai/rules/scm-abstraction.md` for provider-specific details.

---

## Documentation & Export

<!-- TODO(#26): Expand with full prompts for branded doc generation, Gem bundles,
     export pipeline workflows, and methodology review/consolidation. -->

Prompts for generating branded methodology documents, stakeholder presentations,
and AI knowledge bundles are being developed alongside the multi-format export
pipeline in [#26](https://github.com/3PillarGlobal/aire-build/issues/26).

Planned prompts include:

- Generating branded Google Docs and Slides from methodology content
- Preparing Google Gem knowledge bundles for AI-assisted document creation
- Consolidating and reviewing methodology exports across formats
- Creating stakeholder-ready summaries with 3Pillar visual identity
