---
name: pre-review
description: >
  Local quality and process safety checks before opening a PR. Runs secret
  detection, unintentionally staged file checks, .gitignore gap analysis,
  staged/unstaged delta, linting, internal link verification, terminology
  consistency, and frontmatter validation. Output goes to stdout only —
  nothing is posted to the SCM provider.
license: "Proprietary - 3Pillar Background IP"
metadata:
  copyright: "Copyright © 2026 3Pillar Global, Inc."
  date: "2026-03-22"
  component: "3Pillar AIRE Build Methodology"
  legal: "PROPERTY OF 3PILLAR GLOBAL, INC. — CONFIDENTIAL & PROPRIETARY. Unauthorized use, reproduction, or distribution is strictly prohibited."
---

Run pre-review checks on my staged changes.

Read `.ai/agents/pre-review.md` for the full check list and output format, then execute all checks in order. Output the structured Pre-Review Report to stdout. Do not post anything to the SCM provider.
