---
copyright: "Copyright © 2026 3Pillar Global, Inc."
license: "Proprietary - 3Pillar Background IP"
date: "2026-02-13"
component: "3Pillar AIRE Build Methodology"
legal_notice: |
  PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY

  Component: 3Pillar AIRE Build Methodology
  Copyright © 2026 3Pillar Global, Inc. All Rights Reserved.

  This file contains 3Pillar Pre-Existing Materials. When used in client deliveries, this component is licensed pursuant to the Master Services Agreement between 3Pillar Global and the client.

  USE RESTRICTIONS:
  Unauthorized use, reproduction, or distribution is strictly prohibited.
---

# Secret Scanning

This repository uses [gitleaks](https://github.com/gitleaks/gitleaks) to prevent accidental commits of secrets such as API keys, tokens, passwords, and private keys.

## Three Layers of Protection

| Layer               | Tool                                | When It Runs             | Purpose                                              |
| ------------------- | ----------------------------------- | ------------------------ | ---------------------------------------------------- |
| **Pre-commit hook** | gitleaks via native git hook        | Before each `git commit` | Blocks secrets before they enter local history       |
| **CI workflow**     | gitleaks via configured CI provider | On every push and PR     | Safety net if hooks are skipped                      |
| **`.gitignore`**    | Git                                 | Always                   | Prevents common secret file types from being tracked |

## Developer Setup

### 1. Install gitleaks

gitleaks is a standalone binary with no runtime dependencies:

| Platform | Command                                                                                              |
| -------- | ---------------------------------------------------------------------------------------------------- |
| macOS    | `brew install gitleaks`                                                                              |
| Linux    | `snap install gitleaks` or `apt install gitleaks`                                                    |
| Windows  | `scoop install gitleaks` or `choco install gitleaks`                                                 |
| Any OS   | Download from [github.com/gitleaks/gitleaks/releases](https://github.com/gitleaks/gitleaks/releases) |

### 2. Enable the git hooks

Run this once per clone to point git at the shared hooks directory:

```bash
git config core.hooksPath .githooks
```

That's it. Gitleaks will now scan every commit for secrets before it is created.

> **Note:** If gitleaks is not installed, the hook will print a warning but will not block your commit. The CI workflow provides a safety net regardless.

## What Happens When a Secret Is Detected

### During a Commit (Pre-commit Hook)

The commit is **blocked** and gitleaks prints the finding:

```
Finding:     AKIAIOSFODNN7EXAMPLE
Secret:      AKIAIOSFODNN7EXAMPLE
RuleID:      aws-access-key-id
File:        config/settings.yml
Line:        12
```

The secret never enters git history. Remove the secret from the file and commit again.

### During CI

The **Secret Scanning** check fails on the push or pull request. The workflow logs show which file and line contain the detected secret.

## If a Secret Has Already Been Committed

**Do NOT simply delete the secret and commit again.** The secret is already in git history.

1. **Rotate the credential immediately.** Generate a new key, token, or password.
2. **Remove the secret from git history** using [git filter-repo](https://github.com/newren/git-filter-repo) or [BFG Repo-Cleaner](https://rtyley.github.io/bfg-repo-cleaner/).
3. **Add the file pattern to `.gitignore`** if the file should never be tracked.
4. **If the secret was pushed to a remote**, consider the credential compromised regardless of how quickly you act.

## Customizing the Configuration

The gitleaks configuration lives in [`.gitleaks.toml`](../.gitleaks.toml) at the repository root.

### Adding Allowlist Entries

If gitleaks reports a false positive, add a targeted allowlist entry:

```toml
[allowlist]
  # Existing entries...

  # Example: allowlist a specific test fixture
  paths = [
    '''test/fixtures/example\.txt$''',
  ]
```

Prefer path-based or regex-based allowlists over disabling entire rules.

### Template Placeholders

The AIRE Build templates use `{{PLACEHOLDER}}` syntax (e.g., `{{CLIENT_LEGAL_NAME}}`, `{{DATE}}`). These are allowlisted in `.gitleaks.toml` to avoid false positives.

## Configuration Files

| File                                 | Purpose                                                                  |
| ------------------------------------ | ------------------------------------------------------------------------ |
| `.gitleaks.toml`                     | Gitleaks rules and allowlists                                            |
| `.githooks/pre-commit`               | Native git pre-commit hook script                                        |
| `context-project/ci-provider.md`     | Declares the active CI provider — determines which workflow file applies |
| `.github/workflows/secrets-scan.yml` | GitHub Actions CI workflow (when CI provider is `github-actions`)        |
| `bitbucket-pipelines.TEMPLATE.yml`   | BitBucket Pipelines CI (when CI provider is `bitbucket-pipelines`)       |
| `.gitignore`                         | File-level exclusions for secret file types                              |
