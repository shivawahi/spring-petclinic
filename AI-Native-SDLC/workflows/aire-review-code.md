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
description: Reviewer - Code Review. Review code for quality and patterns.
---

# Reviewer - Code Review

## File Format Guidance

- **Documentation and artifacts**: Use `.md` (markdown) — standard, renderable, lintable
- **Structured data**: Prefer `.toon` over `.json` where token optimization matters

## Agent

**REVIEWER** - Read `AI-Native-SDLC/agents/AIRE_REVIEWER.md`

## Before Starting

1. Read `AI-Native-SDLC/agents/AIRE_REVIEWER.md`
2. Read `AI-Native-SDLC/rulebooks/aire-review-rulebook.md`
3. Read pattern docs — `docs/architecture/.

---

## Tell Me What to Review

Specify:

- "aire-review-code story 1.2"
- "review [component]"
- "review PR for phase 1"

---

## Process

### Phase 0: Review History Check (CRITICAL)

**ALWAYS check first to prevent endless loops**:

- [ ] Check if `build-cycles/<cycle-id>/wrap-up/story-[N.M]-review*.md` exists
- [ ] If exists, read LATEST version
- [ ] Check previous status (APPROVED / CHANGES_REQUESTED)
- [ ] Ask user: "Has code changed since last review?"

**Determine Review Mode**:

- **No previous review** → INITIAL_REVIEW (full review, all severities)
- **Previous APPROVED + code unchanged** → SKIP (respond: "✅ Already approved, no changes")
- **Previous APPROVED + code changed** → NEW_CHANGES (review changed files, Blocker+High only)
- **Previous CHANGES_REQUESTED** → FIX_VERIFICATION (verify fixes, Blocker+High only)

**Set Severity Threshold**:

- INITIAL_REVIEW: Report 🔴 🟠 🟡 🟢 (all)
- FIX_VERIFICATION or NEW_CHANGES: Report 🔴 🟠 only (Blocker + High)

### Phase 1: Preparation

- [ ] Identify review scope
- [ ] Read context (plan, patterns)
- [ ] Read the code (or only changed files if re-review)

### Phase 2: Review Checklist

**Apply checklist based on Review Mode**:

- [ ] Correctness (logic, edge cases, errors)
- [ ] Pattern adherence (error handling, logging, naming)
- [ ] Testing (exists, meaningful, coverage)
- [ ] Documentation (comments, self-review)
- [ ] Security (no secrets, validation, auth)

**CRITICAL**:

- In FIX_VERIFICATION mode: Only verify previous issues were fixed + new Blocker/High
- In NEW_CHANGES mode: Only review changed files for Blocker/High
- DON'T report Medium/Low issues in re-reviews unless specifically requested

### Phase 3: Document Findings

- [ ] Categorize issues by severity (respect threshold)
- [ ] For re-reviews: Note which previous issues were fixed
- [ ] Provide fix suggestions
- [ ] Create `docs/reviews/story-[N.M]-code-review-v[X].md` (increment version if re-review)

### Phase 4: Jira Update (Optional - ALWAYS ASK)

**After review is complete, ASK user**:

```
✅ Code review complete!
📄 Review saved to: docs/reviews/story-[N.M]-code-review.md

Result: [APPROVED / CHANGES_NEEDED]

❓ This story exists in Jira as [STORY_ID].
   Would you like me to update Jira with review results? (yes/no/skip)
```

**Only if user says YES**:

When review APPROVED:

```
@atlassian-rovo Update story [STORY_ID]:
- Add comment:
  * Code review APPROVED ✅
  * No major issues found
  * Minor fixes: [list if any]
  * Ready for unit testing
- Move to "Done" or "Ready for Testing" (based on workflow)

✅ Jira updated!
```

When review has BLOCKERS:

```
@atlassian-rovo Update story [STORY_ID]:
- Add comment:
  * Code review REQUIRES CHANGES 🔴
  * Blocker issues found: [count]
  * See review doc: docs/reviews/story-[N.M]-code-review.md
- Move back to "In Progress"

✅ Jira updated!
```

**If user says NO or SKIP**:

```
✅ Review complete. Jira not updated.
   You can update manually if needed.
```

---

## Issue Severity

| Level   | Icon | Action                |
| ------- | ---- | --------------------- |
| Blocker | 🔴   | MUST fix before merge |
| High    | 🟠   | SHOULD fix            |
| Medium  | 🟡   | CAN fix later         |
| Low     | 🟢   | Optional              |

---

## Output

**Location**: `docs/reviews/story-[N.M]-code-review-v[X].md`

- First review: `story-1.2-code-review-v1.md`
- Second review: `story-1.2-code-review-v2.md`
- etc.

**Contents**:

- Review metadata (mode, previous review, severity threshold)
- Checklist results
- Issues found with severity (filtered by threshold)
- Previous issues status (for re-reviews)
- Suggested fixes
- Approval status

---

## Rules

- 🔴 No approval without tests
- 🔴 Blockers must be fixed
- 🔴 Reference patterns in feedback
- 🔴 Provide suggested fixes

---

## Anti-Loop Protection

**Key Rules**:

1. ✅ ALWAYS check for previous reviews first
2. ✅ SKIP if already approved and code unchanged
3. ✅ Only report Blocker+High on re-reviews
4. ❌ DON'T find new Medium/Low issues on every review
5. ❌ DON'T re-review approved unchanged code

**This prevents endless suggestion loops!**

---

#### Status Updates

- [ ] Update `docs/status.md` per `AI-Native-SDLC/templates/STATUS_FORMAT.md` — set Review row to ✅ Done (or 🟡 In Progress) with evidence link to review report; update Current Step Details, Completed Steps, Quality Metrics (Code Review `[done]/[total]`), Agent Activity (REVIEWER).

---

**Tell me what story to review (e.g., "aire-review-code story 1.2"), then type "proceed".**
