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

# Repository Settings Setup — BitBucket Cloud

**TEMPLATE:** Replace placeholders with your project details during onboarding.

**Workspace:** {{BB_WORKSPACE}}
**Repository:** {{BB_REPO}}
**Date:** {{DATE}}

> This is the BitBucket equivalent of `.github/BRANCH_PROTECTION_INSTRUCTIONS.md`.
> For the GitHub version, see that file.

---

## 1. Configure Merge Strategies (Merge Commits Only)

1. Go to **Repository settings** → **Merge strategies**
2. Enable **Merge commit** (default commit message)
3. Disable **Squash**, **Fast-forward**, and **Rebase**
4. Click **Save**

This ensures all merges preserve full commit history, matching the GitHub configuration.

---

## 2. Add Branch Permissions

### Navigate to Branch Permissions

1. Go to **Repository settings** → **Branch permissions**
2. Click **Add a branch permission**

### Configure the Permission

| Setting                              | Value                      | Notes                              |
| ------------------------------------ | -------------------------- | ---------------------------------- |
| **Branch**                           | `main`                     | Select "Branch" type, enter `main` |
| **Write access**                     | No one (or specific users) | Prevents direct pushes to main     |
| **Merge via pull request**           | Checked                    | All changes go through PRs         |
| **Minimum approvals**                | **1**                      | At least one reviewer must approve |
| **Reset approvals on source change** | Checked                    | New commits require re-approval    |

Click **Save**.

---

## 3. Configure Default Reviewers

BitBucket does not have a `CODEOWNERS` file equivalent. Instead, use **default reviewers**:

1. Go to **Repository settings** → **Default reviewers**
2. Add the team members who should review every PR (equivalent to CODEOWNERS `*` entry)
3. Set **Required approvals** if you want to enforce their approval

> **Note:** Default reviewers are auto-added to every PR, similar to how GitHub CODEOWNERS
> auto-requests reviews. However, unlike CODEOWNERS, BitBucket does not support
> path-based reviewer assignment natively.

---

## 4. Pipeline Configuration

If you need CI/CD:

1. Copy `bitbucket-pipelines.TEMPLATE.yml` from the repo root to `bitbucket-pipelines.yml`
2. Enable Pipelines: **Repository settings** → **Pipelines** → **Settings** → toggle **Enable Pipelines**
3. Pipelines will automatically run on pushes and PRs per the config

---

## Summary of What This Achieves

- **No direct pushes to main** — all changes go through pull requests
- **Default reviewer assignment** — designated team members are auto-added to every PR
- **Merge commits only** — no rebasing, squashing, or fast-forward merges
- **Approvals reset on push** — new commits require re-approval
- **CI/CD** — markdown linting and secret scanning via BitBucket Pipelines

---

## Differences from GitHub Setup

| Feature                         | GitHub                           | BitBucket                                     |
| ------------------------------- | -------------------------------- | --------------------------------------------- |
| Branch protection               | Branch protection rules          | Branch permissions                            |
| Code owners                     | `.github/CODEOWNERS` file        | Default reviewers (workspace setting)         |
| Require conversation resolution | Supported                        | Not natively supported                        |
| Template repository             | "Use this template" button       | Not supported — clone or fork instead         |
| Draft PRs                       | Native `--draft` flag            | Convention: `[DRAFT]` title prefix            |
| Bypass prevention for admins    | "Do not allow bypassing" setting | Branch permissions apply to all users equally |

---

## Questions?

Contact the repository maintainers listed in the default reviewers configuration.
