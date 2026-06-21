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

# Security Rules for AI Coding Agents

This guide explains the security rules included in this repository and how they work with AI coding assistants to produce more secure code.

## Quick Start (for Developers)

The security rules are already in place. When you use an AI coding tool in a repository that includes these files, the tool reads them automatically:

| AI Tool        | Rule File Read Automatically          |
| -------------- | ------------------------------------- |
| Claude Code    | `AGENTS.md` (Security Skills section) |
| Cursor         | `.cursor/rules/security.mdc`          |
| GitHub Copilot | `.github/copilot-instructions.md`     |
| Windsurf       | `.windsurf/rules/security.md`         |

**No setup required.** If the files are in your repository, the rules are active.

## What Are These Rules?

AI coding assistants generate code based on context — including instruction files in your repository. The security rules tell AI tools to follow established secure coding practices when generating or reviewing code. They cover:

1. **Input Validation** — Preventing SQL injection, XSS, command injection, path traversal
2. **Authentication** — Secure password handling, session management, multi-factor auth
3. **Authorization** — Access control, preventing unauthorized data access
4. **Cryptography** — Using strong algorithms, managing keys, enforcing TLS
5. **Data Protection** — Encrypting sensitive data, safe logging, privacy compliance
6. **Supply Chain** — Evaluating dependencies, scanning for vulnerabilities
7. **Cloud Security** — Infrastructure hardening, container security, least-privilege IAM
8. **Platform Security** — API security, HTTP headers, CORS, CSRF protection

Each domain has a detailed rule file in [security/rules/](../security/rules/) with:

- What the rule prevents (with CWE and OWASP references)
- What AI agents should do instead
- Secure vs. insecure code examples
- Language-specific guidance

## For Non-Technical Contributors

### What you need to know

- **The rules work in the background.** When a developer (or you) uses an AI coding tool in this repository, the tool automatically reads the security rules and applies them. You don't need to do anything to activate them.
- **You can read the rules.** Each file in `security/rules/` is written in plain English. The code examples show "insecure" and "secure" patterns side by side.
- **If an AI tool warns about a security issue**, take it seriously. Ask a developer on your team to review the concern.
- **The rules don't replace human judgment.** They guide AI tools toward better defaults, but developers still need to review generated code.

### How to tell if rules are active

If your repository contains the `security/` directory and the tool-specific files listed above, the rules are active. You can verify by asking your AI tool: "What security rules are you following?" — it should reference these files.

## How the Rules Are Organized

```
security/
├── README.md            ← Start here for an overview
├── references.md        ← Links to OWASP, CWE, OpenSSF, CodeGuard
└── rules/               ← Detailed rules (source of truth)
    ├── input-validation.md
    ├── authentication.md
    ├── authorization.md
    ├── cryptography.md
    ├── data-protection.md
    ├── supply-chain.md
    ├── cloud-security.md
    └── platform-security.md
```

The `security/rules/` files are the **source of truth**. The tool-specific files (`.cursor/rules/security.mdc`, `.github/copilot-instructions.md`, `.windsurf/rules/security.md`) are derived from them.

## Customizing for Your Project

### Adding project-specific rules

1. Create a new `.md` file in `security/rules/` following the format of existing files
2. Include the standard YAML frontmatter header
3. Reference CWE or OWASP identifiers where applicable
4. Add the rules to each tool-specific file so all AI tools pick them up
5. Update `security/README.md` to list the new rule file

### Modifying existing rules

1. Edit the unified rule file in `security/rules/` first
2. Propagate the change to all tool-specific files:
   - `.cursor/rules/security.mdc`
   - `.github/copilot-instructions.md`
   - `.windsurf/rules/security.md`
   - `AGENTS.md` (Security Skills section)
3. Document the rationale for the change in your commit message

### Removing rules that don't apply

If a rule domain doesn't apply to your project (e.g., cloud security for a desktop-only application), you may remove the corresponding rule file and update the tool-specific files. Keep a comment noting why the domain was excluded so future contributors understand the decision.

## Where These Rules Come From

The rules are derived from established industry standards:

- **[CoSAI Project CodeGuard](https://github.com/cosai-oasis/project-codeguard)** — Open-source security framework for AI coding agents, maintained by the Coalition for Secure AI (OASIS)
- **[OWASP Top 10](https://owasp.org/www-project-top-ten/)** — The standard awareness document for web application security
- **[OpenSSF Secure Coding Guide](https://best.openssf.org/Security-Focused-Guide-for-AI-Code-Assistant-Instructions)** — Security-focused instructions for AI code assistants from the Open Source Security Foundation
- **[CWE (Common Weakness Enumeration)](https://cwe.mitre.org/)** — Standardized identifiers for software weaknesses

For the complete list of references, see [security/references.md](../security/references.md).

## FAQ

### Do these rules guarantee my code is secure?

No. The rules are a defense-in-depth layer that guides AI tools toward more secure patterns. They reduce the likelihood of common vulnerabilities but do not replace human code review, security testing, or compliance audits.

### Do I need to install anything?

No. The rules are plain markdown files that AI tools read from the repository. No plugins, extensions, or additional software is required.

### What if my AI tool doesn't support rule files?

The rules still serve as documentation that developers can reference manually. The `security/rules/` directory contains human-readable security guidance regardless of which tools you use.

### Can I use these rules in a different repository?

Yes. Copy the `security/` directory and the relevant tool-specific files (`.cursor/rules/`, `.github/copilot-instructions.md`, `.windsurf/rules/`) to any repository. Update the rules as needed for your project's context.

### How do these relate to the secret scanning (gitleaks)?

Secret scanning and security rules serve different purposes:

- **Secret scanning** (gitleaks) is an automated enforcement tool — it blocks commits that contain detected secrets
- **Security rules** are guidance for AI agents — they tell AI tools how to write secure code in the first place

Both are complementary. See [docs/secret-scanning.md](secret-scanning.md) for details on gitleaks.

## Related Resources

- [security/README.md](../security/README.md) — Security rules overview
- [security/references.md](../security/references.md) — Standards and framework references
- [AGENTS.md](../AGENTS.md) — AI assistant guidelines (includes security skills)
- [docs/secret-scanning.md](secret-scanning.md) — Gitleaks secret scanning setup
- [CONTRIBUTING.md](../CONTRIBUTING.md) — Contribution guidelines
