<!-- TEMPLATE: Configure this file during repository onboarding. Set the CI provider
     and status for this downstream repository. AI agents and rules read this file to
     determine which CI operations, trigger mechanisms, and status reporting to use.

     Rename to ci-provider.md after populating. -->

# CI Provider

## Active Provider

| Setting       | Value                 |
| ------------- | --------------------- |
| Provider      | `none`                |
| Status        | `none`                |
| Configuration | —                     |
| SCM Provider  | See `scm-provider.md` |

## Supported Providers

| Provider                | Config Location                        | Trigger Mechanism      | Notes                                         |
| ----------------------- | -------------------------------------- | ---------------------- | --------------------------------------------- |
| `github-actions`        | `.github/workflows/`                   | Native (push/PR)       | Requires GitHub plan with Actions enabled     |
| `github-actions-remote` | `.github/workflows/` (in aire-ci repo) | Webhook                | Uses 3PillarGlobalInternal/aire-ci; see below |
| `bitbucket-pipelines`   | `bitbucket-pipelines.yml`              | Native (push/PR)       | Included with BitBucket Cloud                 |
| `aws-codepipeline`      | `buildspec.yml` / IaC                  | Webhook or EventBridge | Requires AWS account access                   |
| `none`                  | —                                      | —                      | No remote CI — see Pre-commit Hooks below     |

> **Not in initial scope:** Azure DevOps Pipelines (expected in a future release).
> **Not supported:** AWS CodeCommit (deprecated by AWS).

## Status Values

| Status    | Meaning                                                                                         |
| --------- | ----------------------------------------------------------------------------------------------- |
| `active`  | CI pipeline is configured, running, and producing results                                       |
| `planned` | CI provider selected but not yet configured                                                     |
| `blocked` | CI cannot be set up due to access or licensing constraints — document the reason in Notes below |
| `none`    | No CI in place — **this is a delivery risk for production-bound projects**                      |

### Risk: Projects Without CI

Projects with `status: none` or `status: blocked` are operating without a safety net. For production-bound projects, this should be treated as a delivery risk and escalated during cycle planning.

When remote CI is unavailable, **pre-commit hooks become the primary quality gate**. They are the only shared enforcement mechanism that can coordinate checks across team members. See `.ai/guides/ci-cd-extensibility.md` for hook configuration. While hooks cannot replace CI (no PR-level gating, no status reporting to SCM, no artifact storage), they provide a minimum level of local enforcement that prevents the most common classes of breakage.

Teams in this state should:

1. Configure pre-commit hooks immediately (lint, secrets scan at minimum)
2. Document the reason CI is unavailable in the Notes section below
3. Track CI enablement as a blocking item in the project backlog
4. Reassess each cycle — access or licensing constraints may resolve over time

## Enabled Checks

Declare which checks are running in CI (or pre-commit hooks if `status: none`). The bar for `status: active` is intentionally low: **a pipeline that runs on push/PR and produces a result**. Even lint + secrets scan qualifies.

| Check             | Enabled | Where           | Notes |
| ----------------- | ------- | --------------- | ----- |
| Markdown lint     | ☐       | CI / Pre-commit |       |
| Secrets scan      | ☐       | CI / Pre-commit |       |
| Code lint         | ☐       | CI / Pre-commit |       |
| Unit tests        | ☐       | CI              |       |
| Integration tests | ☐       | CI              |       |
| Security scan     | ☐       | CI              |       |
| Build             | ☐       | CI              |       |
| Deploy (dev)      | ☐       | CI              |       |
| Deploy (staging)  | ☐       | CI              |       |
| Deploy (prod)     | ☐       | CI              |       |

> Add project-specific checks as rows. Remove rows that don't apply.

## Notes

<!-- Document any constraints, decisions, or context about the CI setup.
     Examples:
     - "GitHub org is on legacy plan without Actions; using aire-ci webhook pattern"
     - "Client requires all CI to run in their AWS account"
     - "Blocked on VPN access to client CI environment" -->

## Provider-Specific Configuration

### github-actions

Native GitHub Actions running in the same repository. Requires a GitHub plan with Actions enabled.

- Workflows: `.github/workflows/`
- Trigger: `on: push` / `on: pull_request`
- Status: Reported as check runs on the PR automatically
- Extensibility: See `.ai/guides/ci-cd-extensibility.md`

### github-actions-remote

For repositories in GitHub organizations without Actions (e.g., 3PillarGlobal legacy per-repo plan). Workflows run in a separate repository (3PillarGlobalInternal/aire-ci) triggered by webhooks.

- Workflows: In the aire-ci repository, not in this repo
- Trigger: Repository webhook on push/PR events → aire-ci receives and dispatches
- Status: Reported back to this repo via GitHub commit status API or check runs API
- Trade-offs: Cross-org latency; requires webhook configuration; status reporting requires a token with access to the source repo

> **This is an advanced pattern.** It requires a translation proxy, cross-org GitHub App authentication, and dedicated infrastructure. Teams should not attempt this without guidance — contact the AIRE Build methodology team before adopting this approach. In most cases, evaluating a GitHub plan upgrade (Option A in the aire-ci architecture) or AWS CodePipeline is a simpler path.

See `.ai/rules/ci-abstraction.md` for the operation mapping.

### bitbucket-pipelines

Native BitBucket Pipelines running in the same repository.

- Config: `bitbucket-pipelines.yml` (repository root)
- Trigger: Branch push / Pull request events
- Status: Reported as build status on the PR automatically
- Extensibility: See `.ai/guides/ci-cd-extensibility.md`

### aws-codepipeline

AWS CodePipeline with CodeBuild, triggered externally.

- Config: `buildspec.yml` (repository root) or infrastructure-as-code (CDK/CloudFormation/Terraform)
- Trigger: Webhook from SCM provider, or EventBridge rule
- Status: Must be reported back to SCM via commit status API (not automatic)
- Trade-offs: Requires AWS account access; more infrastructure to manage; powerful for deployment pipelines

## How Agents Use This File

Agents and rules reference `context-project/ci-provider.md` to determine:

1. Which CI provider is active and how to interact with it
2. Whether CI is operational — and flag risk if it is not
3. Which checks are enabled, to avoid recommending checks that are already running
4. Whether to use native triggers or webhook-based patterns
5. How status is reported back to the SCM provider (automatic vs. API-based)
6. Whether pre-commit hooks are the primary enforcement mechanism (when `status: none`)

If this file is absent, agents should assume CI status is unknown and recommend configuring it.
