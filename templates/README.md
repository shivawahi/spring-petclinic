# AIRE Build Legal Templates

This directory contains legal templates for creating client-specific project repositories from the AIRE Build methodology template.

## Purpose

When 3Pillar delivers a project using the AIRE Build methodology, the resulting repository contains two types of intellectual property:

1. **3Pillar Background IP (AIRE)** - The AIRE methodology, framework, templates, and agentic workflow components (owned by 3Pillar Global, Inc.)
2. **Client Work Product** - Custom software, documentation, and deliverables developed specifically for the client (owned by client upon payment per MSA)

These templates ensure proper legal attribution and compliance with Master Services Agreements (MSAs).

---

## Quick Start: Creating a Client Repository

Follow these steps when creating a new client project repository from the AIRE Build template:

### 1. Replace Root LICENSE.md

**Action:** Replace the template's [`LICENSE.md`](../LICENSE.md) with [`LICENSE-CLIENT-PROJECT.md`](LICENSE-CLIENT-PROJECT.md)

**Customize:**

```bash
# Copy the template
cp templates/LICENSE-CLIENT-PROJECT.md LICENSE.md

# Replace placeholders
# - {{CLIENT_LEGAL_NAME}} → e.g., "Acme Corporation, Inc."
# - {{YEAR}} → e.g., "2026"
```

### 2. Apply File Headers

**Action:** Add appropriate headers to all files using templates from [`headers/`](headers/)

**Two types of headers:**

- **Background IP** - For AIRE methodology files (use `headers/MARKDOWN-BACKGROUND-IP.md` or `CODE-BACKGROUND-IP.txt`)
- **Work Product** - For client-specific files (use `headers/MARKDOWN-WORK-PRODUCT.md` or `CODE-WORK-PRODUCT.txt`)

**See:** [`headers/README.md`](headers/README.md) for detailed instructions

### 3. Document Third-Party Dependencies

**Action:** If using third-party libraries or components, create `NOTICES.md` using [`NOTICES.md`](NOTICES.md) template

### 4. Optional: Create Bill of Materials

**Action:** For projects with complex dependencies or compliance requirements, use [`BOM.md`](BOM.md) template

---

## Template Files

### [`LICENSE-CLIENT-PROJECT.md`](LICENSE-CLIENT-PROJECT.md)

Master license file for client deliveries. Explains dual ownership model:

- Work Product ownership (transfers to client upon payment)
- Background IP ownership (retained by 3Pillar, licensed to client)

**When to use:** Every client project repository

**Customization required:** Yes - replace `{{CLIENT_LEGAL_NAME}}` and `{{YEAR}}`

### [`headers/`](headers/) Directory

File header templates for marking ownership at the file level.

**Contents:**

- `MARKDOWN-BACKGROUND-IP.md` - Header for AIRE methodology documentation
- `MARKDOWN-WORK-PRODUCT.md` - Header for client-specific documentation
- `CODE-BACKGROUND-IP.txt` - Header for AIRE framework code
- `CODE-WORK-PRODUCT.txt` - Header for client-specific code
- `README.md` - Detailed usage guide

**When to use:** All formal documentation and code files in client projects

### [`NOTICES.md`](NOTICES.md)

Template for documenting third-party components, open-source libraries, and their licenses.

**When to use:** When project includes third-party dependencies

**Customization required:** Yes - list actual dependencies used

### [`BOM.md`](BOM.md)

Bill of Materials template for tracking all software components.

**When to use:**

- Projects with extensive dependencies
- Clients with strict compliance requirements
- Government or regulated industry projects

**Customization required:** Yes - comprehensive dependency listing

### [`PROJECT-KICKOFF-CHECKLIST.md`](PROJECT-KICKOFF-CHECKLIST.md)

Operational checklist for project setup before build cycles begin.

**When to use:** Every client project — complete before the first build cycle

**Covers:**

- Communication channels (Slack, Teams, etc.)
- Team access and onboarding
- Repository and version control setup
- Development environments (dev, staging, prod)
- CI/CD pipeline configuration
- Project management tools (Jira, Figma, etc.)
- External services and integrations
- Security and compliance prerequisites
- Meeting cadences and recurring ceremonies
- Documentation and context setup

**Usage:** This is the **reference copy** — it stays in `templates/` and receives upstream improvements. Your project's working copy lives at `context-project/PROJECT-KICKOFF-CHECKLIST.md`. Populate the working copy; leave this one pristine.

---

## Workflow: Applying Templates to a New Client Project

```
┌─────────────────────────────────────────────────────┐
│ 1. Clone AIRE Build Template Repository             │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│ 2. Replace LICENSE.md with CLIENT-PROJECT version   │
│    - Customize {{CLIENT_LEGAL_NAME}}                │
│    - Update {{YEAR}}                                │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│ 3. Identify File Types                              │
│    - AIRE Background IP (methodology/, AGENTS.md)   │
│    - Work Product (src/, custom docs/)              │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│ 4. Apply Headers                                    │
│    - Background IP headers to AIRE files            │
│    - Work Product headers to deliverables           │
│    - Use scripts/add-headers.sh for automation      │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│ 5. Document Dependencies                            │
│    - Create NOTICES.md if third-party code used     │
│    - Create BOM.md if compliance required           │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│ 6. Tag Initial Baseline                             │
│    - Git tag: baseline-aire-v1.0                    │
│    - Marks initial AIRE framework delivery          │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│ 7. Review & Deliver                                 │
│    - Legal review if MSA has non-standard terms     │
│    - Deliver to client repository                   │
└─────────────────────────────────────────────────────┘
```

---

## Directory Structure Examples

IP separation relies on two complementary mechanisms:

1. **File headers** (always required) — The authoritative, per-file record of IP ownership
2. **Directory conventions** (strongly recommended) — Organizational structure that makes IP boundaries visible

Choose the structure that best fits your project type. See [`../docs/legal-guidelines.md`](../docs/legal-guidelines.md) for detailed guidance on each tier.

### Methodology-Only Projects

For projects where AIRE is process guidance only (no embedded AIRE code):

```
project/
├── LICENSE.md                          # ← From LICENSE-CLIENT-PROJECT.md
├── AGENTS.md                           # ← Background IP (at root for tool discovery)
├── NOTICES.md                          # ← Third-party attributions
├── methodology/                        # ← Background IP (AIRE docs)
│   └── *.md
├── build-cycles/                       # ← Background IP (AIRE templates)
│   └── *.md
├── discovery/                          # ← May contain both (use headers)
│   └── *.md
├── context-project/                    # ← Client-specific context
│   └── *.md
└── solution/                           # ← Client Work Product
    └── src/
```

### Embedded AIRE Code Projects (Most Common)

For projects where AIRE agent code ships as part of the deliverable. Follows 3Pillar Legal's recommended directory separation.

```
project/
├── LICENSE.md                          # ← From LICENSE-CLIENT-PROJECT.md
├── AGENTS.md                           # ← Background IP (at root for tool discovery)
├── NOTICES.md                          # ← Third-party attributions
├── methodology/                        # ← Background IP (AIRE docs)
│   └── *.md
├── src/                                # ← Client Work Product
│   ├── components/                    #    (all have Work Product headers)
│   ├── services/
│   └── lib/
│       └── aire/                      # ← Background IP (AIRE framework code)
│           ├── LICENSE-AIRE.md        #    License travels with the code
│           └── *.js                   #    (all have Background IP headers)
├── docs/                               # ← Client Work Product
│   └── *.md
└── tests/                              # ← Client Work Product
```

### Package/Namespace Projects

For monorepos or microservice architectures:

```text
project/
├── LICENSE.md                          # ← From LICENSE-CLIENT-PROJECT.md
├── AGENTS.md                           # ← Background IP (at root for tool discovery)
├── packages/
│   ├── @aire/core/                    # ← Background IP (scoped package)
│   │   ├── LICENSE-AIRE.md
│   │   └── src/
│   └── @client/app/                   # ← Client Work Product
│       └── src/
└── docs/                               # ← Client Work Product
```

---

## Important Notes

### IP Separation Best Practices

- **File headers are always required** and serve as the authoritative record of IP ownership
- **Directory separation reinforces headers** by making IP boundaries visible to developers, auditors, and automated tools
- **Place a `LICENSE-AIRE.md`** inside AIRE code directories so the license travels with the code
- **AGENTS.md must stay at the repository root** where AI coding tools can discover it
- **Use namespace conventions** where the language supports them (e.g., `@aire/`, `com.threepillar.aire.*`)
- **Adapt to framework constraints** — do not restructure working code solely for IP categorization; rely on file headers when directory separation is impractical

**See:** [`../docs/legal-guidelines.md`](../docs/legal-guidelines.md) for comprehensive guidance including CI/CD validation and framework adaptation strategies

### Placeholder Conventions

All templates use the following placeholder format:

| Placeholder             | Example Value          | Description                     |
| ----------------------- | ---------------------- | ------------------------------- |
| `{{CLIENT_LEGAL_NAME}}` | Acme Corporation, Inc. | Full legal entity name from MSA |
| `{{YEAR}}`              | 2026                   | Current year for copyright      |
| `{{DATE}}`              | 2026-02-13             | ISO 8601 date format            |

### MSA Compliance

- All templates reference "Master Services Agreement (MSA)"
- Ensure MSA is in place before using these templates
- Consult 3Pillar Legal if MSA has non-standard terms
- Some clients may require customized license language

### Automation

Use [`../scripts/add-headers.sh`](../scripts/add-headers.sh) to:

- Add headers to multiple files at once
- Validate existing headers
- Update copyright years

---

## Questions or Issues?

**Legal Questions:**

- Contact: 3Pillar Global Legal Department (<legal@3pillarglobal.com>)

**Technical Questions:**

- See: [`../docs/legal-guidelines.md`](../docs/legal-guidelines.md)
- See: [`headers/README.md`](headers/README.md)

**Template Updates:**

- Submit PR to AIRE Build repository
- Templates are reviewed and approved by Legal

---

**Remember:** Proper legal attribution protects both 3Pillar's IP and client investments. When in doubt, consult Legal.
