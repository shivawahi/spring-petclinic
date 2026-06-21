---
copyright: "Copyright © 2026 3Pillar Global, Inc."
license: "Proprietary - 3Pillar Background IP"
date: "2026-03-22"
component: "3Pillar AIRE Build Methodology"
legal_notice: |
  PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY

  Component: 3Pillar AIRE Build Methodology
  Copyright © 2026 3Pillar Global, Inc. All Rights Reserved.

  This file contains 3Pillar Pre-Existing Materials. When used in client deliveries, this component is licensed pursuant to the Master Services Agreement between 3Pillar Global and the client.

  USE RESTRICTIONS:
  Unauthorized use, reproduction, or distribution is strictly prohibited.
---

# Versioning Strategy

This document defines versioning conventions for the aire-build template repository and provides guidance for downstream client repositories versioning their own releases.

## Table of Contents

- [aire-build (Template Repository)](#aire-build-template-repository)
- [Downstream Repositories (Client Projects)](#downstream-repositories-client-projects)
- [Example Tag Timeline](#example-tag-timeline)
- [Automated Release Notes](#automated-release-notes)
- [BitBucket Downstream Repos](#bitbucket-downstream-repos)

---

## aire-build (Template Repository)

The aire-build template follows [SemVer](https://semver.org) (`MAJOR.MINOR.PATCH`).

### Tags

Tags use the form `vMAJOR.MINOR.PATCH`:

```
v0.1.0    # current stable release
v0.2.0    # next minor release
v1.0.0    # first major release
```

Pre-release tags use standard SemVer conventions only:

```
v1.0.0-alpha     # early preview
v1.0.0-beta      # feature-complete, stabilizing
v1.0.0-rc.1      # release candidate
```

### When to Bump

| Increment | When to use                                                                                                                    |
| --------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **PATCH** | Typo fixes, formatting, non-substantive doc changes                                                                            |
| **MINOR** | New templates, new methodology sections, new agents or skills, meaningful guidance additions                                   |
| **MAJOR** | Breaking changes to repo structure, methodology philosophy shifts, template contract changes that require downstream migration |

### Creating a Release

Use GitHub's CLI to create a release from the tag and generate release notes automatically from merged PRs and their linked issues:

```bash
# Tag the commit
git tag v0.2.0
git push origin v0.2.0

# Create the GitHub Release with auto-generated notes
gh release create v0.2.0 \
  --title "v0.2.0" \
  --generate-notes
```

Release notes are categorized by downstream impact using `.github/release.yml`. See [Automated Release Notes](#automated-release-notes) below.

---

## Downstream Repositories (Client Projects)

Downstream repos follow [SemVer](https://semver.org) for their own application or deliverable releases, with **cycle-based pre-release identifiers** tied to AIRE Build phases.

### Cycle-Based Pre-Release Tags

Pre-release identifiers map directly to AIRE Build lifecycle phases:

| Tag pattern           | Phase       | When to apply                                                                |
| --------------------- | ----------- | ---------------------------------------------------------------------------- |
| `v0.1.0-discovery.1`  | Discovery   | Initial scaffold after Discovery kickoff                                     |
| `v0.1.0-discovery.2`  | Discovery   | Post-Discovery baseline (prototype, architecture, functional scope complete) |
| `v0.1.0-build.1`      | Build Cycle | End of Build Cycle 1 wrap-up                                                 |
| `v0.1.0-build.2`      | Build Cycle | End of Build Cycle 2 wrap-up                                                 |
| `v0.1.0-build.3-rc.1` | Build Cycle | Release candidate within a Build Cycle if needed                             |
| `v0.1.0`              | Deployment  | Stable release at Deployment                                                 |

### When to Bump the Version Segment

The version number (`MAJOR.MINOR.PATCH`) in a downstream repo reflects application releases, not methodology cycles:

| Increment | When to use                                                                             |
| --------- | --------------------------------------------------------------------------------------- |
| **PATCH** | Bug fixes, minor corrections, patches deployed out-of-cycle                             |
| **MINOR** | Each Deployment that adds new functional scope                                          |
| **MAJOR** | Significant architecture changes, breaking API changes, major pivots in delivered scope |

### Tracking the Upstream Template Version

Downstream repos should record which aire-build template version they were forked from, and the last version they synced to. Add this to your project's README or `context-project/` docs:

```markdown
## Template Lineage

- Forked from: aire-build v0.1.0
- Last synced: aire-build v0.2.0 (2026-04-01)
```

This gives any team member (human or AI) the context to understand which template improvements have been pulled in and which may still be pending.

### Creating a Downstream Tag

```bash
# Tag the end of Build Cycle 2
git tag v0.1.0-build.2
git push origin v0.1.0-build.2

# Tag a stable Deployment release
git tag v0.1.0
git push origin v0.1.0

# Create a GitHub or BitBucket Release from the tag (optional but recommended)
gh release create v0.1.0 \
  --title "v0.1.0 — First Deployment" \
  --notes "Delivers the features scoped in Build Cycles 1 and 2."
```

---

## Example Tag Timeline

A typical downstream project tag history from start through first Deployment:

```
v0.0.1-discovery.1    # Initial scaffold after Discovery kickoff
v0.0.1-discovery.2    # Post-Discovery baseline: prototype, architecture, functional scope
v0.1.0-build.1        # End of Build Cycle 1 wrap-up
v0.1.0-build.2        # End of Build Cycle 2 wrap-up
v0.1.0-rc.1           # Release candidate before first Deployment
v0.1.0                # First Deployment (stable release)
v0.2.0-build.1        # Next set of Build Cycles begins
```

> **Note on SemVer sort order:** SemVer pre-release sorting is lexical. `build` sorts before `discovery` alphabetically, which is cosmetically backwards from lifecycle order. Teams should rely on the numeric suffix and chronological context — not alphabetical order — when reading tag history.

---

## Automated Release Notes

aire-build is configured to generate release notes from merged PRs automatically using `.github/release.yml`. Notes are grouped by downstream sync impact, aligned with the sync categories in `TEMPLATE-MANIFEST.md`:

| Category                   | Label                 | What it means for downstream teams                                                        |
| -------------------------- | --------------------- | ----------------------------------------------------------------------------------------- |
| **Must-Sync Changes**      | `sync: must-sync`     | Changes to files downstream repos should always pull (methodology, security, AI configs)  |
| **Customize-File Changes** | `sync: customize`     | Changes to files downstream teams review and merge selectively (READMEs, configs, agents) |
| **Scaffold-Only Changes**  | `sync: scaffold-only` | Changes to seed structure files — downstream-owned after init, typically no action needed |
| **Other Changes**          | `sync: other`         | Repo-only changes that don't affect downstream (CI, tooling, release housekeeping)        |

When cutting a release, add the appropriate `sync:` label to each PR before generating notes. The label should reflect which `TEMPLATE-MANIFEST.md` category the changed files belong to. If a PR touches files across multiple categories, use the highest-impact label (must-sync > customize > scaffold-only > other).

Content-type labels (`methodology`, `documentation`, `enhancement`, `bug`, `governance`, `dx`) remain available for general issue and PR triage but do not affect release note grouping.

---

## BitBucket Downstream Repos

> **Experimental / Untested**

The core versioning strategy (SemVer + cycle-based pre-release tags) works identically on BitBucket — `git tag` and `git push origin <tag>` behave the same regardless of SCM provider.

The following BitBucket-specific features have **not been validated** and are deferred for a follow-up:

- **CI tag triggers** — Triggering the CI provider (e.g., BitBucket Pipelines, GitHub Actions) automatically on tag push (see `context-project/ci-provider.md` for the active provider)
- **Releases UI** — BitBucket does not have a GitHub Releases equivalent; release artifacts and notes require a different approach
- **API-driven release note generation** — No native equivalent to `gh release create --generate-notes`

For now, BitBucket downstream teams should use the git tagging commands above and document release notes manually (or use the draft release notes cookbook prompt as a starting point — see `methodology/prompt-cookbook.md`).
