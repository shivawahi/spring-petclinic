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

# Legal Guidelines for AIRE Build Projects

This document provides comprehensive guidance on intellectual property management, licensing, and legal compliance for projects using the AIRE Build Methodology.

## Table of Contents

- [Overview](#overview)
- [Dual Ownership Model](#dual-ownership-model)
- [File Header Requirements](#file-header-requirements)
- [Repository Structure Patterns](#repository-structure-patterns)
- [Licensing Approach](#licensing-approach)
- [Third-Party Dependencies](#third-party-dependencies)
- [MSA Compliance](#msa-compliance)
- [Quality Assurance](#quality-assurance)
- [Future Considerations](#future-considerations)

---

## Overview

AIRE Build projects delivered to clients contain **two distinct types of intellectual property**:

1. **3Pillar Background IP (AIRE)** - The AIRE methodology, framework, templates, and agentic workflow components
2. **Client Work Product** - Custom software, documentation, and deliverables developed specifically for the client

This dual ownership model is governed by the **Master Services Agreement (MSA)** between 3Pillar Global and the client.

### Key Principles

- **Clear Attribution**: Every file must clearly indicate its ownership and license
- **MSA Compliance**: All licensing terms follow the MSA
- **Separation of Concerns**: Background IP and Work Product should be clearly distinguishable
- **Audit Trail**: Changes to IP should be trackable through version control
- **Legal Review**: Consult 3Pillar Legal for non-standard situations

---

## Dual Ownership Model

![Dual Ownership Model](../methodology/assets/svg/dual-ownership-model.svg)

### 3Pillar Background IP (AIRE)

**Ownership:** 3Pillar Global, Inc. retains sole and exclusive ownership

**What it includes:**

- AIRE methodology documentation
- Framework and agentic workflow logic
- Templates and configuration files from aire-build repository
- `AGENTS.md` file and related guidance
- Build cycle processes and patterns
- Discovery phase templates

**Client Rights:**

- Non-exclusive, perpetual, royalty-free license
- Use solely as integrated into the Work Product
- For internal business operations only
- **Cannot** extract, decouple, or create standalone products from AIRE components

### Client Work Product

**Ownership:** Transfers to client **upon 3Pillar's receipt of full payment**

**What it includes:**

- Custom business logic and features
- Client-specific UI components
- Integration code with client systems
- Client-specific documentation
- Test suites for custom features
- Deployment scripts specific to client infrastructure

**Until Payment:**

- 3Pillar Global retains all rights
- Client has limited rights per MSA
- Work Product headers reflect conditional ownership

**After Payment:**

- Full ownership transfers to client
- Client can modify, distribute, sublicense
- 3Pillar Background IP remains 3Pillar property

---

## File Header Requirements

### Why Headers Matter

File headers provide:

- Legal notice at the source level
- Clear ownership indication for audits
- Machine-parseable metadata (frontmatter)
- MSA compliance evidence

### Required vs Optional Files

**✅ MUST have headers:**

- All markdown documentation (`.md`)
- All source code files (`.js`, `.ts`, `.py`, `.sh`, etc.)
- Configuration files with business logic
- SQL schemas and migration scripts

**❌ NO headers needed:**

- Binary files (`.png`, `.jpg`, `.pdf`)
- Generated/compiled files
- Third-party library files (have their own licenses)
- `.gitignore`, `.dockerignore` (too trivial)
- Some strict JSON configs that prohibit comments

### Header Format

#### For Markdown Files (.md)

Use **YAML frontmatter** (must be first thing in file):

```yaml
---
copyright: "Copyright © 2026 3Pillar Global, Inc."
license: "Proprietary - 3Pillar Background IP"
date: "2026-02-13"
component: "3Pillar AIRE Build Methodology"
legal_notice: |
  PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY

  Component: 3Pillar AIRE Build Methodology
  Copyright © 2026 3Pillar Global, Inc. All Rights Reserved.

  This file contains 3Pillar Pre-Existing Materials as defined in the Master Services Agreement (MSA) between 3Pillar Global and {{CLIENT_LEGAL_NAME}}.

  USE RESTRICTIONS:
  This documentation is licensed to {{CLIENT_LEGAL_NAME}} solely for internal use as part of the integrated application. Extraction, redistribution, or independent use of this component is strictly prohibited.
---
# Document Title
Content starts here...
```

#### For Code Files (.js, .py, .sh, etc.)

Use **C-style block comments** (or language-appropriate syntax):

```javascript
/******************************************************************************
 * PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY
 *
 * Component: 3Pillar AIRE Build Methodology
 * Copyright (c) 2026 3Pillar Global, Inc. All Rights Reserved.
 *
 * This file contains 3Pillar Pre-Existing Materials as defined in the Master Services Agreement (MSA) between 3Pillar Global and {{CLIENT_LEGAL_NAME}}.
 *
 * USE RESTRICTIONS:
 * This code is licensed to {{CLIENT_LEGAL_NAME}} solely for internal use as part of the integrated application. Extraction, redistribution, or independent use of this component is strictly prohibited.
 ******************************************************************************/

// Code starts here
```

### Using Header Templates

All header templates are in [`../templates/headers/`](../templates/headers/):

- `MARKDOWN-BACKGROUND-IP.md` - For AIRE methodology docs
- `MARKDOWN-WORK-PRODUCT.md` - For client-specific docs
- `CODE-BACKGROUND-IP.txt` - For AIRE framework code
- `CODE-WORK-PRODUCT.txt` - For client custom code

**See:** [templates/headers/README.md](../templates/headers/README.md) for detailed usage guide

---

## Repository Structure Patterns

IP separation relies on two complementary mechanisms that work together:

1. **File headers** (always required) - The authoritative, per-file indicator of IP ownership
2. **Directory conventions** (strongly recommended) - Organizational structure that makes IP boundaries visible to developers, auditors, and automated tools

File headers are always the definitive record of ownership. Directory conventions reinforce headers by making IP boundaries immediately visible when browsing the repository.

### Recommended Structures by Project Type

Choose the pattern that best fits your project. All patterns require file headers on every file.

#### Tier 1: Methodology-Only Projects

For projects that follow the AIRE Build process but do not embed AIRE framework code in the deliverable. The standard AIRE Build repository structure already provides natural IP separation.

**When to use:**

- Documentation-focused projects
- Projects where AIRE is process guidance only
- The AIRE Build template repository itself

**Structure:**

```
project/
├── LICENSE.md                # Dual ownership
├── AGENTS.md                 # Background IP (root for tool discovery)
├── NOTICES.md                # Third-party attributions
├── methodology/              # Background IP (AIRE docs and process)
│   └── *.md
├── build-cycles/             # Background IP (AIRE templates)
│   └── *.md
├── discovery/                # May contain both (use headers to distinguish)
│   └── *.md
├── context-project/          # Client-specific context
│   └── *.md
└── solution/                 # Client Work Product
    └── src/
```

**Guidelines:**

- `methodology/` and `build-cycles/` contain Background IP
- `solution/` contains Client Work Product
- `discovery/` may contain both; rely on file headers
- AGENTS.md stays at repository root for AI tool discovery

#### Tier 2: Embedded AIRE Code Projects

For projects where AIRE agent code, framework components, or tools are shipped as part of the software deliverable. This follows 3Pillar Legal's recommended directory separation pattern.

**When to use:**

- Software projects with AIRE agents or agentic workflows embedded in the application
- Projects where AIRE framework code runs as part of the delivered solution
- Most client delivery projects

**Structure:**

```
project/
├── LICENSE.md                # Dual ownership
├── AGENTS.md                 # Background IP (root for tool discovery)
├── NOTICES.md                # Third-party attributions
├── methodology/              # Background IP (AIRE process docs)
│   └── *.md
├── src/                      # Client Work Product
│   ├── components/
│   ├── services/
│   └── lib/
│       └── aire/             # Background IP (AIRE framework code)
│           ├── LICENSE-AIRE.md
│           └── *.js
├── docs/                     # Client Work Product
└── tests/                    # Client Work Product
```

**Guidelines:**

- Place all AIRE framework code in a dedicated subdirectory such as `src/lib/aire/` or `vendor/3pillar/`
- Include a `LICENSE-AIRE.md` file inside the AIRE directory so the license travels with the code
- `src/` (outside `lib/aire/`) is Client Work Product
- AGENTS.md stays at repository root (not inside the AIRE subdirectory)
- Use CI/CD linting to validate that files in the AIRE directory carry Background IP headers

#### Tier 3: Package/Namespace Projects

For monorepos, microservice architectures, or library-style projects where AIRE components are distributed as scoped packages.

**When to use:**

- Monorepos with multiple packages
- Projects using npm scopes, Java packages, or Go modules
- Microservice architectures with shared AIRE components

**Structure:**

```
project/
├── LICENSE.md                # Dual ownership
├── AGENTS.md                 # Background IP (root for tool discovery)
├── packages/
│   ├── @aire/core/           # Background IP (scoped package)
│   │   ├── LICENSE-AIRE.md
│   │   ├── package.json
│   │   └── src/
│   ├── @aire/agents/         # Background IP (scoped package)
│   │   ├── LICENSE-AIRE.md
│   │   ├── package.json
│   │   └── src/
│   └── @client/app/          # Client Work Product
│       ├── package.json
│       └── src/
└── docs/                     # Client Work Product
```

**Guidelines:**

- Use scoped package names to make IP visible at the import level (e.g., `@aire/core`, `com.threepillar.aire.*`)
- Each AIRE package includes its own `LICENSE-AIRE.md`
- Import statements make ownership clear: `import { engine } from '@aire/core'`
- CI/CD linting validates headers within AIRE package directories

### Always Required (All Tiers)

Regardless of which structure you choose:

- **File headers** on all source and documentation files (the authoritative IP record)
- **Root LICENSE.md** with dual ownership terms from [templates/LICENSE-CLIENT-PROJECT.md](../templates/LICENSE-CLIENT-PROJECT.md)
- **AGENTS.md at repository root** (required for AI tool discovery)
- **Payment-contingent ownership notice** in README or LICENSE
- **NOTICES.md** if third-party dependencies are used

### Adapting to Framework Constraints

Real-world projects use frameworks (Next.js, Django, Spring Boot, etc.) that impose their own directory structures. When a framework's conventions conflict with the patterns above:

1. **File headers remain required** and authoritative regardless of directory layout
2. **Place AIRE code in the closest natural location** (e.g., `src/lib/aire/` instead of a top-level directory)
3. **Use namespace conventions** where the language supports them (npm scopes, Java packages, Go modules)
4. **Document any deviations** from these patterns in the project's README or AGENTS.md
5. **Do not restructure working code** solely for IP categorization if it would break framework conventions

---

## Licensing Approach

### Template Repository (This Repo)

**License:** [LICENSE.md](../LICENSE.md) - 3Pillar proprietary only

**Purpose:** This repository contains only 3Pillar IP (AIRE methodology). When used as a template, the license changes.

### Client Project Repositories

**License:** Use [templates/LICENSE-CLIENT-PROJECT.md](../templates/LICENSE-CLIENT-PROJECT.md)

**Required Customizations:**

1. Replace `{{CLIENT_LEGAL_NAME}}` with client's legal entity name
2. Update `{{YEAR}}` with current year
3. Verify MSA alignment (consult Legal if non-standard MSA)
4. Remove "Instructions for Use" section after setup

**License explains:**

- Work Product ownership (conditional on payment)
- Background IP ownership (3Pillar retained rights)
- Client license to use Background IP
- Prohibited uses (extraction, decoupling)
- MSA governance

### Non-Standard Scenarios

**When to consult 3Pillar Legal:**

- MSA has custom IP terms
- Client requests modified license language
- Joint ownership arrangements
- Open source component integration
- Government contracts with special requirements
- Subcontractor involvement
- SaaS or cloud-hosted deployments affecting IP boundaries
- Client requests to distribute Work Product to third parties

---

## Third-Party Dependencies

### Documentation Requirements

**All third-party components must be documented in:**

- `NOTICES.md` - Human-readable attributions
- Optional: `BOM.md` - Machine-readable Bill of Materials

### NOTICES.md

**Purpose:** Fulfill legal attribution requirements for third-party licenses

**Format:** See [templates/NOTICES.md](../templates/NOTICES.md)

**Required Information:**

- Component name and version
- License type (MIT, Apache 2.0, BSD, etc.)
- Copyright notice
- Source URL
- Purpose/usage in project
- Full license text or reference

**Example:**

```markdown
## React

- Version: 18.2.0
- License: MIT License
- Copyright: © Meta Platforms, Inc.
- Source: https://github.com/facebook/react
- Usage: Frontend UI framework

Full MIT License text:
[Include full license or reference to node_modules/react/LICENSE]
```

### Bill of Materials (BOM.md)

**When to use:**

- Projects with 10+ dependencies
- Clients with strict compliance requirements
- Regulated industries (healthcare, finance, government)
- Security audit requirements

**Format Options:**

- Custom text format (simple)
- SPDX format (industry standard)
- CycloneDX (security-focused)

**See:** [templates/BOM.md](../templates/BOM.md) for template

### License Compatibility

#### Software Dependencies

**Safe to use with AIRE Build:**

- ✅ MIT License
- ✅ Apache 2.0
- ✅ BSD (2-clause, 3-clause)
- ✅ ISC License

**Requires Legal review:**

- ⚠️ GPL, LGPL (copyleft provisions)
- ⚠️ AGPL (network copyleft)
- ⚠️ Custom commercial licenses
- ⚠️ Dual-licensed components

**Generally prohibited:**

- ❌ Dependencies with no license
- ❌ "All Rights Reserved" libraries
- ❌ Licenses incompatible with proprietary delivery

#### Documentation & Creative Assets

**Safe to use:**

- ✅ CC0 (Public Domain)
- ✅ CC-BY (Attribution only, including CC-BY-4.0)

**Requires Legal review:**

- ⚠️ CC-BY-SA (ShareAlike - copyleft provisions)

**Generally prohibited:**

- ❌ CC-BY-NC (NonCommercial restrictions)
- ❌ CC-BY-ND (NoDerivatives restrictions)

---

## MSA Compliance

### Understanding the MSA

The **Master Services Agreement (MSA)** governs all IP and licensing terms. Key sections relevant to AIRE Build:

**Section 5: Intellectual Property**

- Defines "Work Product"
- Defines "3Pillar Pre-Existing Materials"
- Specifies ownership transfer conditions
- Outlines retained rights

**Section 6: Confidentiality**

- Defines "Confidential Information"
- Repository access restrictions
- Non-disclosure requirements

**Section 7: Warranties and Indemnification**

- IP ownership warranties
- Indemnification for IP infringement
- Limitations of liability

### Payment-Conditional Ownership

**Critical Requirement:** Work Product ownership is **conditional on payment**

**Until Payment:**

```
Copyright © 2026 CLIENT_NAME
Subject to MSA Section 5 - Ownership pending payment
```

**After Payment:**

```
Copyright © 2026 CLIENT_NAME
Owned by CLIENT_NAME per MSA Section 5
```

**Note:** Headers use conditional language by default. Update root LICENSE.md after payment received, but individual file headers generally do not need changes.

### Repository Access Control

Per MSA confidentiality provisions:

**Allowed:**

- 3Pillar team members assigned to project
- Client personnel authorized by stakeholder
- Third-party auditors with client approval

**Prohibited:**

- Public repositories (unless MSA explicitly allows)
- Sharing with other 3Pillar projects without client consent
- Personal forks on public platforms

**Recommendations:**

- Use private GitHub/GitLab repositories
- Implement branch protection rules
- Require 2FA for all contributors
- Regular access audits

---

## Quality Assurance

### Recommended Practices

#### 1. Linter/CI/CD Checks

**Purpose:** Automate header validation to prevent compliance gaps

**Implementation:**

```bash
# In CI/CD pipeline (e.g., GitHub Actions, GitLab CI)
- name: Validate File Headers
  run: ./scripts/verify-headers.sh --strict
```

**What to check:**

- All required files have headers
- Headers use correct format (Background IP vs Work Product)
- No files mixing IP types
- Copyright year is current
- Placeholders ({{CLIENT_NAME}}) are replaced

**See:** [scripts/add-headers.sh](../scripts/add-headers.sh) for automation

#### 2. AIRE Namespace/Directory

**Purpose:** Make IP boundaries "visible" in code structure

**Recommendations:**

- Use `.aire/` or `methodology/` for Background IP
- Use package namespaces: `com.threepillar.aire.*` (for Java)
- Use module prefixes: `@aire/` (for JavaScript)
- Keep AIRE components in dedicated directories

**Benefits:**

- Clear visual separation
- Prevents accidental modification of Background IP
- Easier to explain to client teams
- Supports automated validation

#### 3. Git Audit Trail

**Purpose:** Track what IP was delivered and when

**Initial Baseline Tag:**

```bash
# When first delivering AIRE components to client
git tag -a baseline-aire-v1.0 -m "Initial AIRE Framework delivery"
git push origin baseline-aire-v1.0
```

**Commit Messages:**

```bash
# Good: Clearly indicates IP type
git commit -m "feat(aire): add build cycle template from AIRE framework

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"

git commit -m "feat(client): implement customer dashboard feature

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

**Benefits:**

- Proves what was delivered and when
- Supports IP audits
- Helps resolve disputes
- Tracks evolution of each IP type

#### 4. Regular Legal Reviews

**Frequency:**

- Initial project setup
- Before major client deliveries
- When adding substantial third-party dependencies
- Upon MSA amendments

**Checklist:**

- [ ] All files have appropriate headers
- [ ] LICENSE.md reflects current IP status
- [ ] NOTICES.md lists all third-party components
- [ ] No prohibited licenses in dependencies
- [ ] Repository access properly restricted
- [ ] Headers reflect payment status accurately

---

## Future Considerations

### Multi-Vendor Scenarios

**Question:** What if client engages multiple vendors who all use proprietary frameworks?

**Considerations:**

- Separate namespaces for each vendor's IP
- Clear boundaries in directory structure
- Cross-vendor licensing agreements
- Client as IP integration point

**Status:** Not currently addressed. Consult Legal if this arises.

### Git Attribution for IP Tracking

**Question:** Should git commits track which company's employees authored which code?

**Current Approach:** All team members assumed to be 3Pillar

**Future Enhancement:**

- Co-author tags indicating company affiliation
- Separate git identities for contractors
- Automated attribution validation

**Example:**

```bash
git commit -m "..." --author="Jane Doe <jane@3pillarglobal.com>"
# vs
git commit -m "..." --author="John Smith <john@clientcompany.com>"
```

**Status:** Deferred. Document when needed.

### Open Source Contributions from AIRE Projects

**Question:** Can Work Product developed with AIRE be open-sourced by client?

**Answer:** Per MSA, client owns Work Product and can license as they choose (after payment).

**But:**

- AIRE Background IP cannot be open-sourced (remains 3Pillar property)
- Client must extract/remove Background IP before open-sourcing
- Consult Legal before client open-sources any Work Product

**Status:** Document guidance when first client requests this.

### SBOM Requirements (Software Bill of Materials)

**Trend:** Government and enterprise clients increasingly require SBOMs

**Current Approach:** Optional BOM.md template

**Future Enhancement:**

- Automated SBOM generation (SPDX or CycloneDX format)
- Integration with dependency scanning tools
- Continuous SBOM updates in CI/CD

**Status:** Document when client requires standardized SBOM.

---

## Summary Checklist

When creating a client project from AIRE Build template:

### Initial Setup

- [ ] Replace LICENSE.md with CLIENT-PROJECT version
- [ ] Customize {{CLIENT_LEGAL_NAME}} placeholders
- [ ] Apply Background IP headers to AIRE components
- [ ] Apply Work Product headers to custom code
- [ ] Create NOTICES.md if third-party dependencies exist
- [ ] Tag initial AIRE baseline: `git tag baseline-aire-v1.0`

### Ongoing Compliance

- [ ] Add headers to all new files
- [ ] Update NOTICES.md when adding dependencies
- [ ] Run header validation in CI/CD
- [ ] Regular legal review checkpoints
- [ ] Maintain audit trail in git commits

### Before Delivery

- [ ] Verify all headers are correct
- [ ] Ensure NOTICES.md is complete and accurate
- [ ] Confirm LICENSE.md reflects payment status
- [ ] Legal review if MSA has non-standard terms
- [ ] Final header validation pass

---

## Questions or Issues?

**Legal Questions:**

- Contact: 3Pillar Global Legal Department
- Email: <legal@3pillarglobal.com>

**Technical Questions about Headers/Templates:**

- See: [templates/README.md](../templates/README.md)
- See: [templates/headers/README.md](../templates/headers/README.md)

**AIRE Build Methodology Questions:**

- See: [methodology/README.md](../methodology/README.md)
- Contact: AIRE Build Program Office

---

**Remember:** Proper IP management protects both 3Pillar and our clients. When in doubt, consult Legal before proceeding.
