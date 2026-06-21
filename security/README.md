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

This directory contains security rules that AI coding assistants use to generate more secure code. These rules are based on industry standards from [CoSAI Project CodeGuard](https://github.com/cosai-oasis/project-codeguard), [OWASP](https://owasp.org/), and the [OpenSSF Secure Coding Guide](https://best.openssf.org/Security-Focused-Guide-for-AI-Code-Assistant-Instructions).

## How It Works

When an AI coding tool (Claude Code, Cursor, GitHub Copilot, Windsurf) operates in a repository that includes these rules, it reads them as context and applies them during code generation and review. This means:

- AI assistants will prefer secure coding patterns by default
- Insecure patterns will be flagged or avoided automatically
- Security best practices are built into the development workflow

**No additional configuration is required.** The rules activate automatically when the AI tool recognizes the corresponding configuration files.

## Quick Start

If you cloned this template repository, the security rules are already in place. To verify:

1. Check that tool-specific rule files exist:
   - `AGENTS.md` (Claude Code)
   - `.cursor/rules/security.mdc` (Cursor)
   - `.github/copilot-instructions.md` (GitHub Copilot)
   - `.windsurf/rules/security.md` (Windsurf)
2. Open a file in your AI-assisted editor and ask it to write code — it will apply these security rules

## Security Domains

The rules cover eight security domains, each with its own detailed rule file:

| Domain                | Rule File                                                | What It Covers                                              |
| --------------------- | -------------------------------------------------------- | ----------------------------------------------------------- |
| **Input Validation**  | [rules/input-validation.md](rules/input-validation.md)   | SQL injection, XSS, command injection, path traversal, SSRF |
| **Authentication**    | [rules/authentication.md](rules/authentication.md)       | Password handling, sessions, MFA, OAuth/OIDC, API auth      |
| **Authorization**     | [rules/authorization.md](rules/authorization.md)         | Access control, IDOR, RBAC/ABAC, privilege escalation       |
| **Cryptography**      | [rules/cryptography.md](rules/cryptography.md)           | Encryption algorithms, key management, TLS, random numbers  |
| **Data Protection**   | [rules/data-protection.md](rules/data-protection.md)     | PII handling, encryption at rest/in-transit, logging safety |
| **Supply Chain**      | [rules/supply-chain.md](rules/supply-chain.md)           | Dependency security, SBOM, vulnerability scanning           |
| **Cloud Security**    | [rules/cloud-security.md](rules/cloud-security.md)       | IaC hardening, container security, IAM, network security    |
| **Platform Security** | [rules/platform-security.md](rules/platform-security.md) | API security, HTTP headers, CORS, mobile apps               |

## For Non-Technical Contributors

You don't need to understand every rule to benefit from this system. Here's what you need to know:

- **The rules work automatically** — AI tools read them in the background
- **No setup required** — If you're working in a repo that has these files, you're covered
- **You can read them** — Each rule file is written in plain English with examples
- **If you see a security warning from an AI tool**, take it seriously and ask a developer to review

For more details, see [docs/security-rules.md](../docs/security-rules.md).

## Customizing for Your Project

To add project-specific security rules:

1. Create a new `.md` file in the `rules/` directory
2. Follow the format of existing rule files
3. Update the tool-specific files to reference your new rules
4. Document the rationale for project-specific rules

## Directory Structure

```
security/
├── README.md            # This file
├── references.md        # Links to standards and frameworks
└── rules/               # Unified security rules (source of truth)
    ├── input-validation.md
    ├── authentication.md
    ├── authorization.md
    ├── cryptography.md
    ├── data-protection.md
    ├── supply-chain.md
    ├── cloud-security.md
    └── platform-security.md
```

## Related Resources

- [AGENTS.md](../AGENTS.md) — AI assistant guidelines (includes security skills summary)
- [docs/security-rules.md](../docs/security-rules.md) — Detailed contributor documentation
- [docs/secret-scanning.md](../docs/secret-scanning.md) — Gitleaks secret scanning setup
- [security/references.md](references.md) — Standards and framework references
