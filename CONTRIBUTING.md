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

# Contributing to AIRE Build Methodology

Thank you for your interest in contributing to the AIRE Build Methodology! This repository serves as both documentation for the methodology and a template for teams using AIRE Build.

## Table of Contents

- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Legal and IP Compliance](#legal-and-ip-compliance)
- [How to Contribute](#how-to-contribute)
- [Contribution Guidelines](#contribution-guidelines)
- [Security](#security)
- [Working with AI Assistants](#working-with-ai-assistants)
- [Pull Request Process](#pull-request-process)
- [Versioning](#versioning)
- [Style Guide](#style-guide)
- [Questions and Support](#questions-and-support)

## Getting Started

1. **Set up your development environment** (⚡ ~5 min):

   ```bash
   ./scripts/setup-dev-environment.sh
   ```

   This sets up git hooks, dependencies, and validation. See [Development Setup](#development-setup) for details or manual steps.

2. **Familiarize yourself with AIRE Build**: Read [methodology/README.md](methodology/README.md) and [methodology/AIRE-Build.md](methodology/AIRE-Build.md)

3. **Understand the repository structure**: Review [methodology/repo-structure.md](methodology/repo-structure.md)

4. **Check existing issues**: Look for open issues or discussions related to your contribution

5. **Review this guide**: Make sure you understand the contribution process and standards

6. **Understand legal requirements**: Review [Legal and IP Compliance](#legal-and-ip-compliance) section below

## Development Setup

### Quick Setup (Automated)

The fastest way to set up your development environment:

```bash
./scripts/setup-dev-environment.sh
```

This script will:

- Detect your SCM provider and install CLI tools
- Configure git hooks and pre-commit framework
- Install Node.js dependencies
- Validate that everything is working

**Prefer manual setup?** Follow the steps below.

---

This section walks you through setting up the tools that enforce markdown formatting and quality in this repository. The pre-commit hook and CI pipeline use these tools, so setting them up locally helps you catch issues before pushing.

### What These Tools Do

- **[markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2)** — checks markdown files for structural issues (heading hierarchy, list style, blank lines, code fences). Configured in `.markdownlint-cli2.jsonc`.
- **[prettier](https://prettier.io/)** — formats markdown files for consistent spacing, indentation, and emphasis markers. Configured in `.prettierrc.json`.
- **[EditorConfig](https://editorconfig.org/)** — sets baseline editor settings (indentation, line endings, charset). Configured in `.editorconfig` and supported natively by most editors.

### Step 1: Install Node.js

These tools run on [Node.js](https://nodejs.org/). We recommend using **[Volta](https://volta.sh/)** to manage your Node.js version — it automatically switches to the correct version when you enter this repository.

**Install Volta (recommended):**

- **macOS / Linux:**

  ```bash
  curl https://get.volta.sh | bash
  ```

- **Windows:**

  Download the installer from [https://volta.sh/](https://volta.sh/)

Once Volta is installed, it will automatically use the Node.js version pinned in this project's `package.json` (currently Node 24, the active LTS). No additional steps are needed.

> **Downstream repos:** The Node version pin lives in `package.json` (`volta.node`) and `.nvmrc`. Edit those files to pin to whatever version your team uses. Prefer pinning to a major line (e.g., `24` in `.nvmrc`) rather than `latest` or `lts` aliases — those can silently jump major versions (e.g., from 24 to 25) and break your build.

**Alternative — nvm (macOS / Linux only):**

If you prefer [nvm](https://github.com/nvm-sh/nvm), run `nvm use` in the repository root. The `.nvmrc` file will set the correct version.

> **Note:** [nvm-windows](https://github.com/coreybutler/nvm-windows) is not recommended. Use Volta on Windows instead.

### Step 2: Install Dependencies

From the repository root, run:

```bash
npm install
```

This installs markdownlint-cli2 and prettier into the `node_modules/` directory (which is git-ignored).

### Step 3: Enable Pre-commit Hooks

If you haven't already set up the hooks path for secret scanning, run:

```bash
git config core.hooksPath .githooks
```

The pre-commit hook now runs both secret scanning (gitleaks) and markdown checks. If Node.js or dependencies are not installed, the markdown checks are skipped with a warning — they will not block your commits.

### Step 4: Verify Your Setup

```bash
npm run check
```

This runs both markdownlint and prettier in check-only mode. If it passes with no output, you're all set.

### Available Scripts

| Script               | Description                            |
| -------------------- | -------------------------------------- |
| `npm run lint`       | Check markdownlint rules (no changes)  |
| `npm run lint:fix`   | Auto-fix markdownlint violations       |
| `npm run format`     | Check prettier formatting (no changes) |
| `npm run format:fix` | Auto-fix prettier formatting           |
| `npm run check`      | Run both checks                        |
| `npm run fix`        | Run both auto-fixes                    |

### How the Pre-commit Hook Works

When you commit changes to `.md` files, the pre-commit hook will:

1. **Auto-fix** trivial issues (trailing whitespace, list markers, blank lines)
2. **Re-stage** the fixed files
3. **Check** for remaining issues that cannot be auto-fixed
4. **Block the commit** only if unfixable issues remain

If the hook blocks your commit, run `npm run fix` to attempt auto-repair, then review any remaining issues with `npm run check`.

## Legal and IP Compliance

The AIRE Build Methodology is **proprietary intellectual property** of 3Pillar Global, Inc. All contributions must comply with these requirements:

### File Headers Required

**All new or modified files must include appropriate headers:**

- **Markdown files (.md)**: Use YAML frontmatter (see [templates/headers/MARKDOWN-BACKGROUND-IP.md](templates/headers/MARKDOWN-BACKGROUND-IP.md))
- **Code files (.js, .py, .sh, etc.)**: Use language-appropriate comments (see [templates/headers/CODE-BACKGROUND-IP.txt](templates/headers/CODE-BACKGROUND-IP.txt))

**Why?** File headers ensure proper intellectual property attribution and legal compliance.

**How?** See [templates/headers/README.md](templates/headers/README.md) for detailed instructions.

### Intellectual Property Guidelines

When contributing to this repository:

✅ **DO:**

- Add Background IP headers to all new AIRE methodology files
- Maintain existing headers when editing files
- Review [docs/legal-guidelines.md](docs/legal-guidelines.md) for comprehensive guidance
- Consult 3Pillar Legal if unsure about IP issues

❌ **DON'T:**

- Remove or modify existing legal headers without approval
- Include client-specific information in this template repository
- Add third-party code without proper attribution (update [NOTICES.md](NOTICES.md))
- Copy proprietary content from other sources without permission

### For 3Pillar Employees

- All contributions are considered work-for-hire under your employment agreement
- AIRE Build methodology is 3Pillar proprietary IP
- Do not share this repository publicly without Legal approval

### For External Contributors

- Contact 3Pillar Legal before contributing
- Contributor License Agreement (CLA) may be required
- All contributions become property of 3Pillar Global, Inc.

**For detailed legal guidance, see [docs/legal-guidelines.md](docs/legal-guidelines.md)**

## How to Contribute

We welcome contributions in several areas:

### Documentation Improvements

- Clarifying existing methodology content
- Fixing typos, grammar, or formatting issues
- Adding examples or case studies
- Improving navigation or organization
- Updating outdated information

### Templates and Examples

- Build cycle templates
- Discovery phase worksheets
- Context House examples
- Project structure templates
- Artifact templates

### Methodology Enhancements

- Proposing refinements to AIRE Build practices
- Adding new patterns or approaches
- Documenting lessons learned
- Contributing research or validation data

**Note**: Significant changes to core methodology require discussion with maintainers first.

## Contribution Guidelines

### Before You Start

1. **Search existing issues** to avoid duplicate work
2. **Open an issue** for significant changes to discuss the approach
3. **Fork the repository** if you're an external contributor
4. **Create a feature branch** using the format `contributor/brief-summary` (e.g., `derek/improve-discovery-docs`, `claude-code/add-build-cycle-template`) — do **not** use type prefixes like `docs/` or `feat/`

### Making Changes

#### Documentation Standards

- Use clear, professional language
- Write for a technical audience (developers, product owners, engineering leaders)
- Keep explanations concise but complete
- Use examples to illustrate concepts
- Maintain consistency with existing content

#### Markdown Formatting

These rules are enforced automatically by markdownlint and prettier (see [Development Setup](#development-setup)). Run `npm run fix` to auto-fix most issues.

**Prose and line wrapping:**

- Do not hard-wrap paragraphs at a specific column width. Respect manual line breaks and let each sentence or clause flow naturally. The tools use `proseWrap: "preserve"` — they will not reflow your text.

**Headings:**

- Use ATX-style headings (`# Heading`, not underline style)
- Keep heading levels sequential — do not skip levels (e.g., `#` then `###` without an `##` in between)
- Surround headings with blank lines above and below

**Lists:**

- Use dashes (`-`) for unordered lists, not asterisks (`*`)
- Use 2-space indentation for nested lists
- Surround lists with blank lines above and below

**Emphasis:**

- Use underscores for _italic_ (`_italic_`)
- Use double asterisks for **bold** (`**bold**`)

**Code blocks:**

- Use backtick fences (` ``` `), not tilde fences (`~~~`)
- Include a language tag when the content has a specific language: ` ```bash `
- Language tags may be omitted for generic text (commit messages, placeholders)

**Tables:**

- Prettier auto-formats table alignment — run `npm run format:fix` to apply
- Do not manually pad table cells; let the formatter handle spacing

**Links and images:**

- Use relative links for internal references: `[text](path/to/file.md)`
- Include alt text for images: `![description](path/to/image.png)`

**Other:**

- End every file with a single newline
- Use `---` for horizontal rules (not `***` or `___`)

#### File Organization

- Place files in appropriate directories based on content type
- Update relevant README.md files when adding new content
- Use clear, descriptive file names (kebab-case: `build-cycle-template.md`)
- Include front matter or headers explaining file purpose

### Testing Your Changes

Before submitting:

- [ ] Preview markdown rendering locally or in your fork
- [ ] Verify all internal links work correctly
- [ ] Check that images display properly
- [ ] Ensure code examples are accurate and tested
- [ ] Run a spell-check on documentation
- [ ] Confirm formatting is consistent with existing files
- [ ] Run `npm run check` to verify markdown lint and formatting
- [ ] No secrets, credentials, or private keys included in changes

## Security

### Secret Scanning

This repository uses [gitleaks](https://github.com/gitleaks/gitleaks) to prevent accidental secret commits at two levels:

- **Pre-commit hook**: Blocks commits containing detected secrets (requires one-time setup: `git config core.hooksPath .githooks`)
- **CI check**: Scans all pushes and pull requests via the project's configured CI provider (see `context-project/ci-provider.md`)

For full details, see [docs/secret-scanning.md](docs/secret-scanning.md).

### Security Rules for AI Coding Agents

This repository includes security rules that AI coding assistants (Claude Code, Cursor, GitHub Copilot, Windsurf) read automatically during code generation. The rules cover input validation, authentication, authorization, cryptography, data protection, supply chain, cloud security, and platform security.

- **Detailed rules**: [security/rules/](security/rules/) (source of truth for all security domains)
- **How it works**: [docs/security-rules.md](docs/security-rules.md)
- **Standards referenced**: [security/references.md](security/references.md)

When maintaining or updating security rules:

1. Edit the unified rule files in `security/rules/` first
2. Propagate changes to all tool-specific files (`.cursor/rules/security.mdc`, `.github/copilot-instructions.md`, `.windsurf/rules/security.md`, and the Security Skills section in `AGENTS.md`)
3. Document the rationale in your commit message

### Commit Guidelines

Write clear, meaningful commit messages using conventional commit format (required — not optional):

```
<type>: <short summary>

<optional detailed description>

<optional footer>
```

For full details, see [.ai/rules/git-workflow.md](.ai/rules/git-workflow.md).

**Types and their scope:**

- `docs`: Any documentation file (README, guides, design docs, methodology pages)
- `feat`: New features, templates, or capabilities
- `fix`: Bug fixes or corrections
- `refactor`: Restructuring without changing meaning
- `style`: Formatting, typos (no content changes)
- `chore`: Infrastructure, tooling, CI/CD, dependency updates (not documentation)

**Examples:**

```
docs: clarify build cycle scheduling process

Added examples and diagrams to better explain how teams should
schedule and coordinate build cycles across multiple streams.

Fixes #42
```

```
feat: add discovery phase template

Created a new template for teams starting the discovery phase,
including key questions, artifacts, and success criteria.
```

## Working with AI Assistants

This repository is designed to be maintained with the help of AI assistants like Claude.

For end-to-end workflow automation (branch management, pre-review checks, draft PR creation, cycle scoping, and PR review), use the invocable skills in `.ai/agents/skills/`. Type `/` in Claude Code, Cursor, or Windsurf to see available skills. See [methodology/prompt-cookbook.md](methodology/prompt-cookbook.md) for the full cookbook and an explanation of when to use skills vs. natural language requests.

### For Human Contributors Using AI Tools

When using AI assistants:

- **Review AI-generated content carefully** before committing
- **Verify factual accuracy** against AIRE Build principles
- **Ensure consistency** with existing methodology
- **Test all examples** to confirm they work
- **Maintain the methodology's integrity** - AI tools should help, not change core concepts

### For AI Assistants

If you're an AI assistant working on this repository:

- **Read [AGENTS.md](AGENTS.md)** for detailed guidelines
- **Maintain documentation quality** and consistency
- **Preserve methodology integrity** - this is an established methodology
- **Follow existing patterns** in style, structure, and terminology
- **Be transparent** about your limitations and uncertainties

### AI Assistant Configuration Files

This repository maintains multiple AI assistant configuration files for cross-tool compatibility. Understanding their purpose helps you maintain them correctly.

#### File Ecosystem Overview

- **`.rules`** - Universal configuration for AI assistants without tool-specific configs (Zed, Aider, etc.)
- **`AGENTS.md`** - Comprehensive guide for Claude Code with methodology context and security rules
- **`.cursor/rules/security.mdc`** - Cursor-specific security rules (MDC format with frontmatter)
- **`.windsurf/rules/security.md`** - Windsurf-specific security rules (with trigger frontmatter)
- **`.github/copilot-instructions.md`** - GitHub Copilot security rules and guidelines
- **`security/rules/*.md`** - **Source of truth** for all security rules (8 domain-specific files)

#### When to Update Each File

**For general repository changes** (methodology, structure, conventions):

- Update `AGENTS.md` with detailed context and guidance
- Update `.rules` if the change affects cross-tool compatibility
- Tool-specific directories typically don't need updates

**For security rule changes** (the most common scenario):

1. **First**: Edit the source files in `security/rules/` (these are the canonical source)
2. **Then propagate** changes to all tool-specific files:
   - `.cursor/rules/security.mdc`
   - `.windsurf/rules/security.md`
   - `.github/copilot-instructions.md`
   - `AGENTS.md` (Security Skills section near the end of the file)
   - `.rules` (if adding new security domains or major structural changes)
3. **Verify**: Ensure rules are consistent across all formats

**Why this structure?**

Different AI tools read configuration from different locations:

- Claude Code automatically reads `AGENTS.md`
- Cursor looks for `.cursor/rules/*.mdc` files
- Windsurf looks for `.windsurf/rules/*.md` files
- GitHub Copilot reads `.github/copilot-instructions.md`
- Zed and other tools may read `.rules` as a fallback

By maintaining all formats, we ensure security rules and context are available regardless of which tool contributors use.

See `.rules` for detailed explanations of each file's purpose and maintenance guidelines.

### Attribution

When AI assists with contributions:

- Disclose AI assistance in PR descriptions
- Use co-authorship for AI-assisted commits, using the appropriate tag for your tool:

  ```
  Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
  Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>
  Co-Authored-By: GitHub Copilot <noreply@github.com>
  Co-Authored-By: Cursor AI <noreply@cursor.sh>
  Co-Authored-By: Windsurf AI <noreply@codeium.com>
  ```

  Include only the tool(s) that assisted with the work. Use the specific model name when known (e.g., `Claude Sonnet 4.5`, `Claude Opus 4.6`). For tools not listed above, use the format `Co-Authored-By: Tool Name <noreply@vendor-domain.com>`.

## Pull Request Process

### Creating a Pull Request

1. **Push your changes** to your feature branch
2. **Create a PR** against the `main` branch
3. **Fill out the PR template** (if available) or include:
   - Clear description of changes
   - Rationale and context
   - Related issues or discussions
   - Testing performed
   - Screenshots (if UI/formatting changes)

### PR Title Format

```
<type>: <clear summary of changes>
```

Examples:

- `docs: improve build cycle documentation`
- `feat: add discovery phase template`
- `fix: correct broken links in methodology`

### Review Process

1. **Automated checks** must pass (if configured)
2. **Maintainer review** - at least one approval required
3. **Address feedback** - make requested changes or discuss concerns
4. **Final approval** - maintainer will merge when ready

### What Reviewers Look For

- Accuracy and alignment with AIRE Build methodology
- Clarity and quality of documentation
- Consistency with existing content and style
- Completeness (no broken links, missing sections)
- Value to users of the template repository

## Versioning

aire-build uses [SemVer](https://semver.org) (`MAJOR.MINOR.PATCH`) for template releases. Tags take the form `v0.1.0`, `v0.2.0`, etc.

**When to bump:**

- **PATCH**: Typo fixes, formatting, non-substantive doc changes
- **MINOR**: New templates, methodology sections, agents/skills, meaningful guidance additions
- **MAJOR**: Breaking changes to repo structure, methodology philosophy shifts, or template contract changes that require downstream migration

For the full versioning strategy — including downstream repo cycle-based tags (`-discovery.N`, `-build.N`), the example tag timeline, and automated release notes configuration — see [docs/versioning.md](docs/versioning.md).

## Style Guide

### Language and Tone

- **Professional but approachable**: Clear and direct
- **Active voice**: "Create a build cycle" not "A build cycle should be created"
- **Present tense**: "The team defines" not "The team will define"
- **Inclusive language**: "team members," "developers," "contributors"
- **Avoid jargon**: Explain technical terms on first use

### AIRE Build Terminology

Use these terms consistently:

| Use This        | Not This                             |
| --------------- | ------------------------------------ |
| Build Cycle     | Sprint, Iteration                    |
| Context House   | Architecture Document, System Design |
| Principal Team  | Tiny Team, Small Team, Squad         |
| Discovery Phase | Research Phase, Investigation        |
| AIRE Build      | Agile, Scrum                         |

### Formatting Conventions

- **Headings**: Capitalize major words
- **Lists**: Use parallel structure (all phrases or all sentences)
- **Code/Commands**: Use `backticks` for inline code
- **Emphasis**: Use **bold** for key concepts, _italic_ for subtle emphasis
- **Links**: Use descriptive text: `[read the overview](link)` not `[click here](link)`

### File Naming

- Use kebab-case: `discovery-template.md`
- Be descriptive: `build-cycle-planning-guide.md` not `guide.md`
- Avoid special characters: use only lowercase letters, numbers, hyphens

## Questions and Support

### Where to Get Help

- **Methodology questions**: Review [methodology/README.md](methodology/README.md)
- **Contribution questions**: Open an issue with the `question` label
- **Technical issues**: Open an issue with the `bug` label
- **General discussion**: Use GitHub Discussions (if enabled)

### Contact

- **Repository maintainers**: See [README.md](README.md) for contact information
- **3Pillar Global**: For organizational or licensing questions

## Recognition

Contributors who significantly improve the AIRE Build Methodology may be recognized in:

- Release notes
- CONTRIBUTORS.md file (if created)
- Special acknowledgment in documentation

---

## License

By contributing to this repository, you agree that your contributions will be licensed under the same terms as the project (see [LICENSE.md](LICENSE.md)).

---

**Together We Create Incredible.**

Thank you for helping make AIRE Build better for teams everywhere!
