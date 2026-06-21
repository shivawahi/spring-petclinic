---
name: review-pr
description: >
  Review a pull request using the change-reviewer agent. Reads the diff and PR
  description, provides inline comments, a summary assessment, and a
  "Suggested for human review" section. Optionally reviews as a specific
  Principal role (Product, Design, or Engineering).
argument-hint: "[#PR-number in owner/repo, optionally: as Product|Design|Engineering Principal]"
license: "Proprietary - 3Pillar Background IP"
metadata:
  copyright: "Copyright © 2026 3Pillar Global, Inc."
  date: "2026-03-22"
  component: "3Pillar AIRE Build Methodology"
  legal: "PROPERTY OF 3PILLAR GLOBAL, INC. — CONFIDENTIAL & PROPRIETARY. Unauthorized use, reproduction, or distribution is strictly prohibited."
---

Review the proposed changes for $ARGUMENTS.

Read `context-project/scm-provider.md` to determine the active SCM provider, then read `.ai/agents/change-reviewer.md` for the review persona and standards, and `.ai/rules/scm-abstraction.md` for provider-specific API operations. Then:

1. Summarize what changed and the stated motivation (based on diff and PR description)
2. Provide inline comments on specific lines where you see issues, risks, or questions (GitHub only — BitBucket does not yet support inline comments; include all findings in the summary instead)
3. Write a summary comment with overall assessment, items requiring human judgment, and suggested next steps
4. Include a "Suggested for human review" section highlighting the 2–3 areas where human judgment matters most

If a Principal role was specified (Product, Design, or Engineering), focus on that role's concerns:

- **Product Principal**: Requirements alignment, scope impact, user-facing implications, acceptance criteria coverage
- **Design Principal**: UI consistency, accessibility, design system adherence, user experience
- **Engineering Principal**: Architecture fit, code quality, security, performance, test coverage

Post the review to the PR. Use the attribution format from `.ai/rules/change-review.md`.
