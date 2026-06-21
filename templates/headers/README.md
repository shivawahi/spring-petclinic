# File Header Templates

This directory contains file header templates for marking intellectual property ownership in AIRE Build project files.

## Purpose

Every file in a client project repository should have a header that clearly indicates:

- **Copyright ownership**
- **License type** (Background IP vs Work Product)
- **Usage restrictions**
- **Legal notices** per Master Services Agreement (MSA)

## Header Types

### Background IP Headers

Use for files that contain 3Pillar AIRE methodology, framework, or pre-existing materials:

- [`MARKDOWN-BACKGROUND-IP.md`](MARKDOWN-BACKGROUND-IP.md) - For .md documentation files
- [`CODE-BACKGROUND-IP.txt`](CODE-BACKGROUND-IP.txt) - For .js, .sh, .py, and other code files

**Examples of Background IP files:**

- AIRE methodology documentation (`methodology/*.md`)
- AGENTS.md file
- AIRE framework configuration
- Agentic workflow logic
- Template structures from this repository

### Work Product Headers

Use for files containing custom client deliverables:

- [`MARKDOWN-WORK-PRODUCT.md`](MARKDOWN-WORK-PRODUCT.md) - For .md documentation files
- [`CODE-WORK-PRODUCT.txt`](CODE-WORK-PRODUCT.txt) - For .js, .sh, .py, and other code files

**Examples of Work Product files:**

- Custom business logic
- Client-specific UI components
- Integration code
- Client-specific documentation
- Test files for client features

---

## Usage Guide

### For Markdown Files (.md)

**Format:** YAML frontmatter (structured metadata at top of file)

**1. Copy the appropriate template:**

```bash
# For AIRE methodology files
cat templates/headers/MARKDOWN-BACKGROUND-IP.md

# For client deliverable files
cat templates/headers/MARKDOWN-WORK-PRODUCT.md
```

**2. Add to top of .md file** (must be first thing in file, before any content)

**3. Customize placeholders:**

- `{{CLIENT_LEGAL_NAME}}` → Client's legal entity name (e.g., "Acme Corporation, Inc.")
- `{{DATE}}` → ISO 8601 date (e.g., "2026-02-13")

**Example result:**

```yaml
---
copyright: "Copyright © 2026 3Pillar Global, Inc."
license: "Proprietary - 3Pillar Background IP"
date: "2026-02-13"
component: "3Pillar AIRE Build Methodology"
legal_notice: |
  PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY
  ...
---
# Document Title

Document content starts here...
```

### For Code Files (.js, .py, .sh, etc.)

**Format:** C-style block comments (or language-appropriate comments)

**1. Copy the appropriate template:**

```bash
# For AIRE framework code
cat templates/headers/CODE-BACKGROUND-IP.txt

# For client deliverable code
cat templates/headers/CODE-WORK-PRODUCT.txt
```

**2. Add to top of code file** (immediately after shebang if present)

**3. Customize placeholders:**

- `{{CLIENT_LEGAL_NAME}}` → Client's legal entity name
- Year is already in template (update if needed)

**Example result:**

```javascript
/******************************************************************************
 * PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY
 *
 * Component: 3Pillar AIRE Build Methodology
 * Copyright (c) 2026 3Pillar Global, Inc. All Rights Reserved.
 * ...
 ******************************************************************************/

// Code starts here
function example() {
  ...
}
```

---

## Decision Guide: Which Header to Use?

Use this flowchart to determine the correct header:

```
┌─────────────────────────────────────────────────┐
│ Is this file part of the AIRE methodology,     │
│ framework, templates, or agentic workflow?     │
└─────────────────────────────────────────────────┘
           YES ↓                    ↓ NO
┌─────────────────────┐   ┌─────────────────────┐
│ Background IP       │   │ Was this file       │
│ Header              │   │ created specifically│
│                     │   │ for this client?    │
│ - AIRE docs         │   └─────────────────────┘
│ - Framework code    │            YES ↓
│ - Templates         │   ┌─────────────────────┐
│ - AGENTS.md         │   │ Work Product Header │
└─────────────────────┘   │                     │
                          │ - Custom code       │
                          │ - Client docs       │
                          │ - Integrations      │
                          │ - Tests             │
                          └─────────────────────┘
```

### Still Unsure?

**Ask these questions:**

1. **Did this file exist in the AIRE Build template repository?**
   - Yes → Background IP
   - No → Work Product

2. **Could this file be reused in other client projects?**
   - Yes (generic AIRE content) → Background IP
   - No (client-specific) → Work Product

3. **Does this file contain client business logic or data?**
   - Yes → Work Product
   - No → Background IP

**When in doubt:** Consult [`../../docs/legal-guidelines.md`](../../docs/legal-guidelines.md) or contact 3Pillar Legal.

---

## Automation

### Manual Application

For a single file:

```bash
# 1. Copy header content
cat templates/headers/MARKDOWN-BACKGROUND-IP.md

# 2. Edit target file and paste at top
vim methodology/new-document.md
```

### Scripted Application

Use the automation script for multiple files. Both a cross-platform Node.js version (`.mjs`, recommended) and a shell version (`.sh`) are available:

```bash
# Add Background IP headers to all AIRE methodology files
node scripts/add-headers.mjs --type background-ip --pattern "methodology/*.md"

# Add Work Product headers to all source files (dry run first)
node scripts/add-headers.mjs --type work-product --pattern "src/**/*.js" \
  --client "Acme Corporation, Inc." --dry-run

# Verify which files are missing headers
node scripts/add-headers.mjs --verify --pattern "**/*.{md,js,mjs,sh,py}"
```

**See:** [`../../scripts/add-headers.mjs`](../../scripts/add-headers.mjs) (cross-platform) or [`../../scripts/add-headers.sh`](../../scripts/add-headers.sh) (shell) for usage details

### CI/CD Validation

Recommended: Add header validation to your build pipeline:

```bash
# Check that all files have headers
./scripts/verify-headers.sh

# Fail build if headers missing
./scripts/verify-headers.sh --strict
```

---

## File Types and Header Formats

| File Type  | Extension       | Header Template     | Format                          |
| ---------- | --------------- | ------------------- | ------------------------------- |
| Markdown   | `.md`           | MARKDOWN-\*.md      | YAML frontmatter                |
| JavaScript | `.js`, `.mjs`   | CODE-\*.txt         | `/* ... */`                     |
| Python     | `.py`           | CODE-\*.txt (adapt) | `"""..."""` or `# ...`          |
| Shell      | `.sh`, `.bash`  | CODE-\*.txt (adapt) | `# ...`                         |
| TypeScript | `.ts`, `.tsx`   | CODE-\*.txt         | `/* ... */`                     |
| JSON       | `.json`         | N/A                 | No comments; document in README |
| YAML       | `.yml`, `.yaml` | CODE-\*.txt (adapt) | `# ...`                         |

**Note:** For file types not listed, adapt CODE-\*.txt template to use appropriate comment syntax.

---

## Excluded Files

**Do NOT add headers to:**

- Binary files (`.png`, `.jpg`, `.pdf`, etc.)
- Generated files (build outputs, compiled code)
- Third-party library files (already have their own licenses)
- Package manager files that prohibit comments (some strict JSON configs)
- `.gitignore`, `.dockerignore` (too small/trivial)

**Instead:** Document binary file ownership in commit messages and root LICENSE.md

---

## Updating Headers

### Changing Copyright Year

At the start of each calendar year, update headers:

```bash
# Automated update (use with caution)
./scripts/update-copyright-year.sh 2027

# Manual update
# Find and replace "2026" with "2027" in file headers
```

### Ownership Transfer (Upon Client Payment)

When client payment is received and Work Product ownership transfers:

1. **Work Product headers remain unchanged** - they already indicate client ownership
2. **Update root LICENSE.md** if it contains "pending payment" language
3. **Do NOT change Background IP headers** - AIRE remains 3Pillar property

---

## Best Practices

### ✅ DO

- Apply headers to ALL formal documentation and code files
- Use correct header type (Background IP vs Work Product)
- Keep headers at the very top of files (frontmatter must be first in .md files)
- Replace placeholders (`{{CLIENT_LEGAL_NAME}}`, `{{DATE}}`)
- Update headers when file ownership changes
- Validate headers in CI/CD pipeline

### ❌ DON'T

- Mix header types in the same file (choose one)
- Add headers to binary or generated files
- Modify legal language in templates without Legal approval
- Forget to update `{{DATE}}` when adding headers
- Skip headers on "small" files - add them everywhere

---

## Questions?

**Legal questions about headers:**

- Contact: 3Pillar Global Legal Department (<legal@3pillarglobal.com>)

**Technical questions about applying headers:**

- See: [`../../docs/legal-guidelines.md`](../../docs/legal-guidelines.md)
- See: [`../README.md`](../README.md)

**Template updates:**

- Headers are legal-approved text - do NOT modify without Legal review
- Submit suggestions via AIRE Build repository maintainers

---

**Proper file headers protect IP rights and ensure MSA compliance. When in doubt, add the header.**
