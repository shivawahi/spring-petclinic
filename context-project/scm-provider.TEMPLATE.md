<!-- TEMPLATE: Configure this file during repository onboarding. Set the provider
     that hosts this downstream repository. AI agents and rules read this file to
     determine which CLI, API, and workflow conventions to use. -->

# SCM Provider

- **Provider:** github <!-- Agents read this value to determine the active SCM. Use "github" or "bitbucket". -->
- **Host:** github.com
- **Organization / Workspace:** {{ORG_OR_WORKSPACE}}
- **Repository:** {{REPO_NAME}}

## Supported Values

| Field        | `github` (default)        | `bitbucket`                          |
| ------------ | ------------------------- | ------------------------------------ |
| **Provider** | `github`                  | `bitbucket`                          |
| **Host**     | `github.com`              | `bitbucket.org`                      |
| **CLI**      | `gh` (GitHub CLI)         | REST API (no official CLI)           |
| **Auth**     | `gh auth login`           | Workspace Access Token (see below)   |
| **PRs**      | Pull Requests             | Pull Requests                        |
| **CI/CD**    | GitHub Actions            | BitBucket Pipelines                  |
| **Reviews**  | Inline comments + summary | Summary comment only (inline future) |

## Provider Notes

### github

GitHub is the default provider for AIRE Build repositories. All agent definitions,
skills, and rules work out of the box with no additional configuration.

- CLI: `gh` — [cli.github.com](https://cli.github.com)
- Auth: `gh auth login` (interactive) or `GITHUB_TOKEN` environment variable
- PR template: `.github/PULL_REQUEST_TEMPLATE.md`
- CI/CD: `.github/workflows/`
- Code owners: `.github/CODEOWNERS`

### bitbucket

BitBucket support is opt-in. Set **Provider** to `bitbucket` above and configure
authentication per `.ai/rules/scm-developer-setup.md`.

- CLI: None — use BitBucket REST API v2.0 directly
- Auth: Workspace Access Token with `pullrequest:write` scope
- PR template: Not natively supported — agents populate PR descriptions from a local template
- CI/CD: `bitbucket-pipelines.yml` (repository root)
- Code owners: Not natively supported — use BitBucket's "default reviewers" workspace setting

**Important:** App Passwords are being deprecated by Atlassian (final cutoff: June 2026).
Use Workspace Access Tokens instead.

## How Agents Use This File

Agents and rules reference `context-project/scm-provider.md` to determine:

1. Which CLI tool or API to use for PR operations
2. Which authentication method to expect
3. Whether inline review comments are supported (GitHub) or only summary comments (BitBucket)
4. Where CI/CD configuration lives
5. How to format PR descriptions (template file vs. agent-populated body)

If this file is absent or contains the default `github` provider, all tooling
behaves as it does today — no breaking changes.
