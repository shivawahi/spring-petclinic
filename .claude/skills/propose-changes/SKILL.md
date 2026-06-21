---
name: propose-changes
description: >
  Full branch → commit → pre-review → draft PR workflow with guardrails.
  Checks branch state, stages and commits changes, runs the pre-review agent,
  and opens a draft PR populated from the repository template.
argument-hint: "[optional notes for reviewers]"
license: "Proprietary - 3Pillar Background IP"
metadata:
  copyright: "Copyright © 2026 3Pillar Global, Inc."
  date: "2026-03-22"
  component: "3Pillar AIRE Build Methodology"
  legal: "PROPERTY OF 3PILLAR GLOBAL, INC. — CONFIDENTIAL & PROPRIETARY. Unauthorized use, reproduction, or distribution is strictly prohibited."
---

I'm ready to propose my changes. Walk me through the full process:

1. **Branch check** — What branch am I on? Do I have a feature branch?
   - If on `main`: create a branch from latest `origin/main` using the
     naming convention `[my-name]/[brief-summary]`
     (e.g., `derek/add-discovery-template`). Ask me for the summary if unclear.
   - If already on a feature branch: confirm the name looks right and continue.
2. **Commit check** — Are there uncommitted changes?
   - Show me what is staged and unstaged. Help me stage and commit anything
     that belongs in this PR. Use conventional commit format for the message.
3. **Pre-review** — Run pre-review checks on my changes (invoke the `pre-review` agent).
   Resolve any blocking issues before continuing.
4. **Open a draft PR**:
   - Read `context-project/scm-provider.md` to determine the active provider
   - Read `.ai/rules/scm-abstraction.md` for the provider-specific "Create a PR" command
   - Read the PR template and populate all applicable sections:
     - **GitHub:** `.github/PULL_REQUEST_TEMPLATE.md`
     - **BitBucket:** `.ai/templates/pr-description.md` if present, otherwise use the same section structure
   - Load `.ai/rules/git-workflow.md` for PR description requirements
   - Ask me: "Any notes for reviewers?" and include them in the description
     (or use `$ARGUMENTS` if provided)
   - Create the PR as a draft:
     - **GitHub:** use `--draft` flag
     - **BitBucket:** prefix the title with `[DRAFT]` (no native draft support)
   - Leave "I have reviewed my own changes" **unchecked** — I will check it myself
5. **Final reminder**: Tell me to promote from draft (GitHub: click "Ready for review";
   BitBucket: remove `[DRAFT]` prefix) and check "I have reviewed my own changes"
   only after I have personally reviewed the PR.
