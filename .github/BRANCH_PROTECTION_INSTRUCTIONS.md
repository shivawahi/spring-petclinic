---
classification: "Proprietary"
license: "Proprietary - 3Pillar Background IP"
---

<!--
  PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY

  This file contains 3Pillar Pre-Existing Materials. When used in client
  deliveries, this component is licensed pursuant to the Master Services
  Agreement between 3Pillar Global and the client.

  Unauthorized use, reproduction, or distribution is strictly prohibited.
-->

# Repository Settings Setup — aire-build

**Repository:** [3PillarGlobal/aire-build](https://github.com/3PillarGlobal/aire-build)
**Requested by:** Derek Tiffany (@derektiffany)
**Date:** 2026-02-15

> **Note:** This repository is on a **legacy per-repository GitHub plan**, so we need **classic branch protection rules** (not rulesets). Rulesets are not available on this plan.
>
> **Plan compatibility:** Most settings below are standard branch protection features available with any paid plan. However, **"Require review from Code Owners"** is listed as a Team-tier feature on GitHub's pricing page. If this option does not appear in the branch protection settings, the legacy plan may not include it. In that case, the CODEOWNERS file will still auto-request reviews from code owners on PRs, but approval won't be _enforced_ by GitHub — reviewers will need to follow the process manually.

---

## 1. Enable Template Repository

This allows teams to create new AIRE Build projects by clicking **"Use this template"** instead of cloning.

1. Go to the repository: <https://github.com/3PillarGlobal/aire-build>
2. Click **Settings** (gear icon, top nav)
3. Under **General** (top of left sidebar), scroll to the **Template repository** section
4. Check **Template repository**
5. Click **Save**

Once enabled, a green **"Use this template"** button will appear on the repository's main page, allowing anyone with access to generate a new repository with the same directory structure and files.

---

## 2. Configure Merge Strategies (Merge Commits Only)

These settings are repository-wide (not part of branch protection).

1. In **Settings** → **General**, scroll to the **Pull Requests** section
2. Check **Allow merge commits** (set default commit message to "Default message")
3. Uncheck **Allow squash merging**
4. Uncheck **Allow rebase merging**
5. Click **Save**

This ensures all merges preserve full commit history — no rebasing or fast-forward merges.

---

## 3. Add Branch Protection Rule

### Navigate to Branch Protection Settings

1. Go to the repository: <https://github.com/3PillarGlobal/aire-build>
2. Click **Settings** (gear icon, top nav)
3. In the left sidebar, click **Branches** (under "Code and automation")
4. Under **Branch protection rules**, click **Add classic branch protection rule**

### Configure the Rule

#### Branch name pattern

```text
main
```

#### Protect matching branches — check these boxes

| Setting                                                            | Value   | Notes                                                                                             |
| ------------------------------------------------------------------ | ------- | ------------------------------------------------------------------------------------------------- |
| **Require a pull request before merging**                          | Checked | Prevents direct pushes to main                                                                    |
| — Require approvals                                                | Checked |                                                                                                   |
| — Required number of approvals                                     | **1**   | At least one code owner must approve                                                              |
| — Dismiss stale pull request approvals when new commits are pushed | Checked | Forces re-review after changes                                                                    |
| — Require review from Code Owners                                  | Checked | Enforces the CODEOWNERS file so @scott-d-young or @derektiffany must approve (**see note below**) |
| **Require conversation resolution before merging**                 | Checked | All review comments must be resolved                                                              |
| **Do not allow bypassing the above settings**                      | Checked | Applies rules to admins too                                                                       |

> **If "Require review from Code Owners" is not available:** This option may require a Team-tier plan. If it does not appear, skip it — the CODEOWNERS file will still cause GitHub to auto-request reviews from @scott-d-young and @derektiffany on every PR. Approval just won't be enforced at the platform level; the team will need to follow the review process by convention.

### Save the Branch Protection Rule

Click **Create** (or **Save changes** if editing an existing rule).

### Verify the CODEOWNERS File

A `CODEOWNERS` file has been added at `.github/CODEOWNERS`. Once merged to `main`, GitHub will automatically use it to assign reviewers on pull requests.

The file designates **@scott-d-young** and **@derektiffany** as owners of all files (`*`). Any PR will require approval from at least one of them.

---

## Summary of What This Achieves

- **Template repository** — teams can create new AIRE Build projects via "Use this template"
- **No direct pushes to main** — all changes go through pull requests
- **Code owner review** — @scott-d-young or @derektiffany are auto-requested as reviewers on every PR (enforced if the plan supports it)
- **Merge commits only** — no rebasing, squashing, or fast-forward merges
- **Stale approvals dismissed** — pushing new commits requires re-approval
- **Comments must be resolved** — no merging with open review threads

---

## After Setup — Verification

Once configured, verify by:

1. Confirming the green **"Use this template"** button appears on the repository's main page
2. Creating a test branch and opening a PR against `main`
3. Confirming that the PR shows code owner reviewers auto-requested
4. Confirming that the "Merge" button is blocked until approvals pass
5. Confirming that only the "Create a merge commit" option is available (no squash or rebase)

---

## Questions?

Contact Derek Tiffany (@derektiffany) or Scott Young (@scott-d-young).
