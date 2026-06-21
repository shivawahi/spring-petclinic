---
copyright: "Copyright © 2026 3Pillar Global, Inc."
license: "Proprietary - 3Pillar Background IP"
date: "2026-03-21"
component: "3Pillar AIRE Build Methodology"
description: Review culture standards for AIRE Build repositories — policy reference for human and agentic change review
legal_notice: |
  PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY

  Component: 3Pillar AIRE Build Methodology
  Copyright © 2026 3Pillar Global, Inc. All Rights Reserved.

  This file contains 3Pillar Pre-Existing Materials. When used in client deliveries, this component is licensed pursuant to the Master Services Agreement between 3Pillar Global and the client.

  USE RESTRICTIONS:
  Unauthorized use, reproduction, or distribution is strictly prohibited.
---

# Review Culture

![Review Culture Tiers: governance rigor scales from Discovery through Build Cycles to Deployment](assets/svg/review-culture-tiers.svg)

Consistent, high-quality change review is a forcing function for code quality, knowledge sharing, and team alignment. This document establishes the review culture standards that all AIRE Build repositories inherit. It applies equally to human reviewers and AI-assisted (agentic) reviews.

## Purpose

Every proposed change — regardless of author — benefits from a second pair of eyes. Reviews catch defects, spread knowledge across the team, and create a written record of _why_ decisions were made. When review quality is inconsistent or reviews are skipped, defects escape, context stays siloed, and trust erodes.

These standards exist to make reviews predictable, efficient, and valuable for everyone involved.

## Review Tiers

Review rigor scales with the phase of work:

| Tier       | Phase                  | Review expectation                                                                                      |
| ---------- | ---------------------- | ------------------------------------------------------------------------------------------------------- |
| **Tier 1** | Discovery / Innovation | Lightweight — focus on clarity, direction, and methodology alignment. Branch protection optional.       |
| **Tier 2** | Build Cycles           | Standard — required reviews, CI checks, agentic pre-review. Branch protection enforced.                 |
| **Tier 3** | Deployment             | Strict — all Tier 2 requirements plus security review, CODEOWNERS approval, and change-size discipline. |

Downstream repos configure branch protection rules to match their tier. The methodology provides the framework; the repo enforces it.

## Who Reviews

Every contributor's work gets reviewed, including the AI Principal's. No exceptions. Self-review (running the change-reviewer agent against your own PR) is encouraged but does not replace a human review — it _prepares_ the PR for human review by catching mechanical issues early.

## Review Tone and Style

Reviews are learning opportunities, not just gatekeeping. The tone should be short, professional, and human-readable — whether the reviewer is a person or an agent.

### Do

- Use standard review prefixes: `nit:`, `question:`, `suggestion:`, `issue:`, `praise:`
- Ask genuine questions — "What was the reasoning for X?" is better than "X is wrong"
- Frame as knowledge-sharing: "For future reference, the AIRE Build convention is..."
- Use `lgtm` (looks good to me) and similar standard shorthand
- Be specific — reference line numbers, file names, methodology sections
- Acknowledge good work briefly: "Clean separation of concerns here" (no effusive praise)

### Don't

- Excessive emojis (a single checkmark or warning sign is fine; a row of party poppers is not)
- Horizontal rules between every section (at most one optional separator before the attribution footer; the footer itself uses a blockquote, not extra rules)
- Imperative tone: "Fix this immediately" — instead: "This needs attention before merge"
- AI-typical filler: "Great question!", "Absolutely!", "I'd be happy to..."
- Restating the obvious — don't summarize what the diff already shows unless adding insight
- Sycophantic approval: "This is an excellent PR!" — instead: "lgtm" or specific praise

Standard phrases are fine and encouraged — they help newcomers learn review conventions.

## Posted vs. Local Reviews

### Posted reviews

Posted reviews appear on the PR for all reviewers to see. They should be:

- Short and professional
- Redacted of secrets or credentials
- Inline comments on specific lines where applicable
- Human-and-agent-readable — other agents may parse review threads

### Local reviews

Local reviews output to stdout for the individual contributor. They can be:

- More direct and detailed
- Targeted at catching errors before committing
- Used as a pre-flight check before opening a PR

## Review Naming Convention

Every agentic review summary comment starts with a bold label that gives immediate context:

- **Initial Agentic Review** — first automated pass on a new PR
- **Agentic Self-Review** — author-requested review of their own PR
- **Agentic Re-Review** — follow-up review after changes were pushed
- **Agentic Batch Review** — part of a multi-PR sweep
- **Agentic Review (Product Principal)** — domain-scoped review (substitute the actual Principal role)

The label appears as the first line of the summary comment (bold text, not a heading).

## "Suggested for Human Review"

Every agentic review (posted mode) must include a "Suggested for human review" section near the top of the summary comment. This gives human reviewers a concrete starting point — the 1-3 specific areas where human judgment matters most:

- Ambiguous requirements
- Security implications
- Domain-specific trade-offs
- Architectural decisions with long-term consequences
- Areas where the diff alone does not tell the full story

This is not optional. It is the primary value-add of agentic review.

## "Reviewable Without Deep Technical Context"

On technical PRs, agentic reviews should include an optional section listing areas a non-technical reviewer can meaningfully evaluate:

- PR description accurately describes the changes
- Documentation updates are clear and complete
- Naming and terminology follow AIRE Build conventions
- User-facing copy or messaging is appropriate
- Test descriptions are readable and match acceptance criteria

This lowers the barrier for non-technical team members to participate in reviews. An "lgtm" from a non-technical reviewer does NOT mean they are vouching for code correctness — it means they reviewed what they could, and that is valuable.

## Reciprocity Nudge

When a contributor opens a PR or requests a review, the agent suggests open PRs from other contributors that the requester could review while waiting. This is a gentle cultural mechanism to shift from single-person-centric review requests toward mutual participation.

The nudge is informational, not blocking. Example:

> While waiting for review, you might look at these open PRs:
>
> - #42 by @teammate — "Add discovery template" (open 3 days, no reviews yet)
> - #45 by @another — "Fix broken links in methodology" (open 1 day)

## Agent Tags

Standardized HTML comments provide machine-readable metadata that helps other agents parse review threads:

```html
<!-- agent:review-metadata {"tool": "Claude Code", "model": "claude-opus-4-6", "type": "self-review", "scope": "comprehensive", "agent_id": "derek/claude-code/opus-4-6"} -->
```

The JSON blob inside the comment is structured and parseable. Human-readable attribution appears below it (see Attribution Standard).

## Attribution Standard

### In commits

```
Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>
```

Existing standard from `.ai/rules/git-workflow.md` — no change.

### In PR descriptions

```markdown
**AI Assistance:** This PR was created with assistance from [Tool] ([Model]).
```

### In review comments (summary comment footer)

Use a blockquote for the human-readable lines so the SCM provider renders the footer smaller and more muted than body text (GitHub and BitBucket both render blockquotes this way). Do not wrap the footer in `---` lines (they become full-width horizontal rules).

```markdown
<!-- agent:review-metadata {"tool": "Claude Code", "model": "claude-opus-4-6", "type": "self-review", "scope": "comprehensive", "agent_id": "derek/claude-code/opus-4-6"} -->

> Reviewed with Claude Code (Claude Opus 4.6)  
> _AI-assisted review — treat as non-authoritative input._  
> _Validate business and domain implications before approval._
```

The `type` field distinguishes self-review, external, batch, etc. The `scope` field distinguishes comprehensive from domain-specific (e.g., `"scope": "product-principal"`).

The optional `agent_id` field identifies who initiated the agent action: `<contributor>/<tool-slug>/<model-slug>` (e.g., `"agent_id": "derek/claude-code/opus-4-6"`). This traces which human triggered which agentic review as team usage scales. Omit if unknown.

The `model` field in the JSON uses the API model ID (e.g., `claude-opus-4-6`) — the machine-parseable identifier. The human-readable `Reviewed with` line uses the display name for the **model that actually ran** (e.g., `Claude Opus 4.6`), in the same spirit as commit `Co-Authored-By` trailers. For multi-model IDEs (Cursor, Zed, Windsurf, Copilot, Claude Code, etc.), use the model shown in the tool for that session, or omit the parenthetical if unsure of the model. If the tool or model cannot be named reliably, use `Reviewed with AI assistance` — see `.ai/rules/change-review.md`.

### In inline review comments

No per-comment attribution. The summary comment covers the batch. This avoids noise.

## @ Mentions and Team Communication

When a review identifies items needing specific expertise, suggest `@username` mentions with rationale:

> suggestion: Consider tagging @derektiffany for the security implications here — the auth middleware changes affect session handling.

When asking the team for review, agents should suggest reviewers based on CODEOWNERS and changed-file paths.

## Domain-Specific Reviews

Reviews can be scoped to a specific Principal perspective. The domains below reflect the default configuration (Product · Design · Engineering); for other [Configurable Principals](the-principal-team.md#configurable-principals) configurations, substitute the equivalent domain focus areas:

- **Product Principal** — requirements alignment, scope impact, user-facing implications, acceptance criteria coverage
- **Design Principal** — UI consistency, accessibility, design system adherence, user experience
- **Engineering Principal** — architecture fit, code quality, security, performance, test coverage

An unscoped review remains comprehensive and unbiased. Domain-specific reviews are additive — they focus attention, not limit it.

## Batch and Cross-Repo Reviews

Reviewing all open PRs across repos is a first-class workflow, not an edge case. This is the AI Principal's typical pattern and should be encouraged for all contributors to build cross-domain awareness and reduce "review my PR!" without reciprocal reviewing.

Batch reviews:

- Accept a list of repos (or default to a configured set)
- Iterate open PRs, perform rapid review on each
- Group output by repo, prioritize unreviewed and oldest PRs
- Summarize cross-repo patterns at the end

## Author Notes for Reviewers

The PR template covers standard cases, but authors often have context that does not fit neatly into a template section:

- "I may have additional changes coming"
- "Please merge ASAP — other team members are blocked on this"
- "I prefer to self-merge after review"
- "The approach in file X is intentionally temporary — tracking in #123"

These are signals of intent that help reviewers (human and agentic) calibrate their response. The review culture encourages a free-form "Note for reviewers" block in PR descriptions.

Agents should:

- When helping open a PR, prompt the author: "Any notes for reviewers?"
- When reviewing, check for and respect author notes — do not flag something the author already called out as intentionally temporary
- Surface author notes prominently in the agentic review summary so human reviewers see them early

## Team Review Conventions

Teams develop organic review patterns that differ across projects and people. Rather than prescribing a single convention, these standards acknowledge common patterns and help teams be explicit about their own.

### Approval with suggestions

Some reviewers approve but leave non-blocking suggestions. This is a valid pattern. The convention: if you approve, the author may merge without addressing every suggestion. If a suggestion is blocking, request changes instead of approving.

### Leave open vs. merge immediately

Some reviewers prefer to approve and leave the PR for the author to merge (in case they want to make follow-up changes). Others merge quickly, especially when waiting on the PR for their own work or to avoid merge conflicts. Both are valid — the tooling (branch protection, required approvals) determines when a PR _can_ merge; the human decides _when_.

### Non-technical reviewers on technical PRs

An "lgtm" from a non-technical reviewer does NOT mean they are vouching for the code's technical correctness. It means they reviewed what they could: PR description clarity, documentation changes, methodology alignment, naming consistency, user-facing impact. This is valuable and should be encouraged.

### Per-team customization

Downstream repos can add a `context-project/review-norms.md` (or similar) that documents their team's specific conventions. Agents should check for and respect this file. The methodology provides the framework; the team fills in their preferences.

### The test for a good norm

Can you explain it in one sentence? Can tooling enforce or surface it? Does it reduce ambiguity rather than add it? If all three: codify it. If not: it is a preference, and preferences should be documented as "our team does X" rather than "everyone must do X."

## Tooling-First Norms

If a norm cannot be enforced or surfaced by tooling, it probably should not be a norm. This is a core design principle:

- **"Green means merge-ready"** — if the SCM provider shows a merge-ready state (GitHub's green merge button, BitBucket's "Merge" button with all checks passed), the PR should actually be ready to merge. Do not create conventions that require people to remember "green doesn't really mean green."
- **Branch protection, required approvals, CI checks, code owners** — these are the real norms (configured via branch protection on the SCM provider and CI checks on the CI provider — see `context-project/scm-provider.md` and `context-project/ci-provider.md`). Everything else is guidance, not policy.
- **When tempted to add a convention**, ask: "Can we make the tooling enforce or surface this instead?" If yes, do that. If no, be honest that it is a cultural preference, not a rule.
- **Agentic reviews reinforce tooling signals**, not contradict them. If CI is green and approvals are met, the agentic review should not add blocking language like "do not merge until..."

## Change Size Discipline

Target <=400 lines of code per PR. Larger changes require an AI-generated summary comment to help reviewers parse the scope. This is a guideline, not a hard gate — some changes are inherently large (initial scaffolding, bulk renames). The summary helps regardless.

## Multi-SCM Support

This repository supports multiple SCM providers (GitHub and BitBucket). The review culture standards above are platform-agnostic. Provider-specific differences (API commands, inline comment support, draft PR conventions) are documented in `.ai/rules/scm-abstraction.md`. Read `context-project/scm-provider.md` to determine the active provider.

Key provider differences for reviews:

- **Inline comments:** Supported on GitHub; BitBucket currently supports summary comments only (inline planned for a future phase)
- **Draft PRs:** Native on GitHub (`--draft` flag); convention-based on BitBucket (`[DRAFT]` title prefix)
- **Code owners:** `.github/CODEOWNERS` file on GitHub; default reviewers workspace setting on BitBucket

## Forward-Looking Notes

- **Per-project linting extensibility** — downstream repos will be able to add project-specific pre-review checks via configuration. See the pre-review tooling (separate PR).
