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
description: QA - Validate Implementation. Run validation against test plan for full implementation, specific epic, or specific story.
---

# QA - Validate Implementation

## File Format Guidance

- **Documentation and artifacts**: Use `.md` (markdown) — standard, renderable, lintable
- **Structured data**: Prefer `.toon` over `.json` where token optimization matters

---

## Agent

**QA** - Read `AI-Native-SDLC/agents/AIRE_QA.md`

## Before Starting

1. Read `AI-Native-SDLC/agents/AIRE_QA.md`
2. Read `AI-Native-SDLC/rulebooks/aire-qa-rulebook.md`
3. Read `docs/requirements.md`

---

## Tell Me the Scope

**IMPORTANT**: Always ask the user to choose the scope before proceeding.

Present these options:

```
What scope should be validated?

📋 FULL IMPLEMENTATION:
  1. "full" - Validate entire implementation (uses test-plan-full.md)

📦 EPIC-LEVEL:
  2. "epic [N]" - Validate a specific epic (uses test-plan-epic-[N].md)

📝 STORY-LEVEL:
  3. "story [N.M]" - Validate a specific story (uses test-plan-story-[N.M].md)

Type your choice:
```

Based on the user's choice, set:

- **Scope**: `full` | `epic-[N]` | `story-[N.M]`
- **Input test plan**:
  - full → `docs/testing/test-plan-full.md`
  - epic → `docs/testing/test-plan-epic-[N].md`
  - story → `docs/testing/test-plan-story-[N.M].md`
- **Output file**:
  - full → `docs/testing/validation-report-full-[YYYY-MM-DD].md`
  - epic → `docs/testing/validation-report-epic-[N]-[YYYY-MM-DD].md`
  - story → `docs/testing/validation-report-story-[N.M]-[YYYY-MM-DD].md`

**If the corresponding test plan does not exist**, inform the user:

```
⚠️ No test plan found for [scope].
Run aire-qa-test-plan first to create: docs/testing/test-plan-[scope].md

Would you like to:
1. Create the test plan first (run aire-qa-test-plan)
2. Proceed without a test plan (not recommended)
```

---

## Process

### Phase 1: Pre-Validation Checks

- [ ] Read the input test plan for chosen scope
- [ ] Read `docs/requirements.md` — identify requirements in scope
- [ ] Confirm all implementation steps are complete for the scope
- [ ] Identify test commands/scripts to run
- [ ] Confirm code is committed

### Phase 2: Test Execution

- [ ] Run unit tests — capture full output
- [ ] Run integration tests — capture full output
- [ ] Run E2E tests (if applicable) — capture full output
- [ ] Generate coverage reports
- [ ] Capture logs as evidence

### Phase 3: Requirements Verification

- [ ] For each requirement in scope: verify at least one passing test
- [ ] Document evidence per requirement
- [ ] Identify any gaps in coverage

### Phase 4: Quality Gate Verification

- [ ] Unit test coverage ≥85%
- [ ] All integration tests passing (100%)
- [ ] 0 critical bugs open
- [ ] ≤2 high bugs (with workarounds)
- [ ] Security scan passed (if applicable)
- [ ] Performance benchmarks met (if applicable)

### Phase 5: Functional Testing

- [ ] Happy path scenarios from test plan
- [ ] Edge cases from test plan
- [ ] Error handling scenarios
- [ ] Integration points

### Phase 6: Non-Functional Testing (if applicable)

- [ ] Performance testing
- [ ] Security testing
- [ ] Accessibility testing
- [ ] Browser compatibility

## Severity Levels

| Level       | Description                                          | Response    | Release Impact |
| ----------- | ---------------------------------------------------- | ----------- | -------------- |
| 🔴 Critical | Blocks release / major broken / data loss / security | Immediate   | BLOCKS RELEASE |
| 🟠 High     | Significant, workaround exists, many users affected  | 24h         | Should fix     |
| 🟡 Medium   | Some users impacted, fixable post-release            | 1 week      | Can release    |
| 🟢 Low      | Minor / cosmetic / few users                         | As capacity | Safe           |

---

### Phase 7: Issue Identification

- [ ] Document bugs found with severity (🔴 Critical: BLOCKS / 🟠 High: should fix / 🟡 Medium: can release / 🟢 Low: safe)
- [ ] Write reproduction steps
- [ ] Attach evidence (logs, screenshots)

### Phase 8: Generate Validation Report

**Output file path** (determined by scope chosen above):

- `docs/testing/validation-report-full-[YYYY-MM-DD].md`
- `docs/testing/validation-report-epic-[N]-[YYYY-MM-DD].md`
- `docs/testing/validation-report-story-[N.M]-[YYYY-MM-DD].md`

---

## Validation Report Template

```
# Validation Report - [Scope: Full / Epic N / Story N.M]

**Date**: [YYYY-MM-DD]
**Tested By**: QA Agent
**Scope**: [Full implementation / Epic N: <name> / Story N.M: <name>]
**Test Plan Used**: [path to test plan]
**Environment**: [Dev/Staging/Production]

---

## Executive Summary

**Overall Status**: 🔴 FAIL / 🟡 PARTIAL / 🟢 PASS

**Summary**: [2-3 sentence summary of validation results]

**Recommendation**:
- [ ] ✅ READY FOR RELEASE
- [ ] ⚠️ READY WITH MINOR ISSUES (documented below)
- [ ] ❌ NOT READY - CRITICAL ISSUES MUST BE FIXED
- [ ] 🚫 BLOCKED - [Describe blocker]

---

## Requirements Coverage

| Requirement ID | Description | Test Status | Evidence | Notes |
|----------------|-------------|-------------|----------|-------|
| REQ-1 | [text] | ✅ Pass | [test output ref] | - |
| REQ-2 | [text] | ❌ Fail | [bug ref] | See BUG-001 |

**Coverage Summary**:
- Total Requirements: [X]
- Fully Covered: [Y]
- Partially Covered: [Z]
- Not Covered: [W]
- Coverage %: [Y/X * 100]%

---

## Test Execution Summary

### Unit Tests
- Total: [X] | Passed: [Y] ([Z]%) | Failed: [W] | Skipped: [V]
- Coverage: [XX]%
- Evidence: [test output]

### Integration Tests
- Total: [X] | Passed: [Y] ([Z]%) | Failed: [W] | Skipped: [V]
- Evidence: [test output]

### E2E Tests (if applicable)
- Total: [X] | Passed: [Y] ([Z]%) | Failed: [W] | Skipped: [V]
- Evidence: [test output]

---

## Quality Gate Status

| Quality Gate | Target | Actual | Status | Notes |
|--------------|--------|--------|--------|-------|
| Unit Test Coverage | ≥85% | [X]% | ✅/❌ | - |
| Integration Tests | 100% pass | [X]% | ✅/❌ | - |
| Critical Bugs | 0 | [N] | ✅/❌ | - |
| High Bugs | ≤2 | [N] | ✅/❌ | - |
| Security Scan | No critical | [result] | ✅/❌ | - |

**Overall Quality Gate**: ✅ PASSED / ❌ FAILED

---

## Functional Testing Results

### Happy Path Scenarios
- [x] ✅ Scenario 1: [Description] - PASS
- [ ] ❌ Scenario 2: [Description] - FAIL (BUG-001)

### Edge Cases
- [x] ✅ Edge case 1 - PASS
- [x] ⚠️ Edge case 2 - PARTIAL

### Error Handling
- [x] ✅ Invalid input handling - PASS
- [x] ✅ Network failure handling - PASS

### Integration Points
- [x] ✅ API integration - PASS
- [ ] ❌ Third-party service - FAIL (BUG-002)

---

## Issues Found

| ID | Severity | Category | Description | Reproduction Steps | Status |
|----|----------|----------|-------------|-------------------|--------|
| BUG-001 | 🔴 Critical | Functional | [Description] | [Steps] | Open |
| BUG-002 | 🟠 High | Integration | [Description] | [Steps] | Open |

---

## Test Evidence

### Test Logs
[Paste relevant test output]

### Coverage Reports
- Unit Test Coverage: [result]

---

## Recommendations

### Must Fix Before Release (Blockers)
1. [BUG-001: description]

### Should Fix Before Release
1. [BUG-002: description]

### Can Fix After Release
1. [Minor issues]

---

## Sign-Off

**QA Agent**
**Date**: [Date]
**Status**: APPROVED / CONDITIONAL / REJECTED
**Notes**: [Additional comments]
```

---

## Output

**Location**: `docs/testing/`

- `validation-report-full-[YYYY-MM-DD].md`
- `validation-report-epic-[N]-[YYYY-MM-DD].md`
- `validation-report-story-[N.M]-[YYYY-MM-DD].md`

---

## Rules

- 🔴 ALWAYS read the corresponding test plan first
- 🔴 ACTUALLY run tests — never assume they pass
- 🔴 Capture evidence (logs, coverage output) for every gate
- 🔴 Every requirement must have documented test evidence
- 🔴 Critical bugs = release blocked, no exceptions
- 🔴 Write ONLY to `docs/testing/` and `docs/reviews/`
- 🔴 Output file name MUST reflect chosen scope and date

---

## After Validation

Once the report is generated, always tell the user:

> 📋 Validation complete. Run `aire-qa-regression` to ensure existing functionality is unbroken

---

#### Status Updates

- [ ] Update `docs/status.md` per `AI-Native-SDLC/templates/STATUS_FORMAT.md` — set QA row to ✅ Done (or 🟡 In Progress if blockers found) with evidence link to validation report; update Current Step Details, Completed Steps, Agent Activity (QA).

---

**Tell me the scope (full / epic N / story N.M), then type "proceed".**
