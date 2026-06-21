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

# Security References and Standards

This document lists the standards, frameworks, and resources that inform the security rules in this repository.

## Primary Frameworks

### CoSAI Project CodeGuard

- **Website:** [project-codeguard.org](https://project-codeguard.org/)
- **Repository:** [github.com/cosai-oasis/project-codeguard](https://github.com/cosai-oasis/project-codeguard)
- **Description:** Open-source, model-agnostic security framework for AI coding agent workflows. Provides security rules, IDE conversion tools, and validators across eight security domains. Donated by Cisco to the Coalition for Secure AI (CoSAI), an OASIS Open Project.

### OpenSSF Secure Coding Guide for AI Assistants

- **Website:** [best.openssf.org/Security-Focused-Guide-for-AI-Code-Assistant-Instructions](https://best.openssf.org/Security-Focused-Guide-for-AI-Code-Assistant-Instructions)
- **Description:** Comprehensive guide from the Open Source Security Foundation for writing security-focused instructions for AI coding assistants. Covers input validation, authentication, error handling, dependency management, and language-specific considerations.

### OWASP Top 10

- **Website:** [owasp.org/www-project-top-ten](https://owasp.org/www-project-top-ten/)
- **Description:** The standard awareness document for web application security. The current version (2021) identifies the ten most critical security risks.

### OWASP Application Security Verification Standard (ASVS)

- **Website:** [owasp.org/www-project-application-security-verification-standard](https://owasp.org/www-project-application-security-verification-standard/)
- **Description:** A framework of security requirements for designing, developing, and testing web applications and services.

### OWASP API Security Top 10

- **Website:** [owasp.org/www-project-api-security](https://owasp.org/www-project-api-security/)
- **Description:** The ten most critical API security risks, with guidance on prevention.

## Vulnerability Databases

### Common Weakness Enumeration (CWE)

- **Website:** [cwe.mitre.org](https://cwe.mitre.org/)
- **Description:** Community-developed list of common software and hardware weakness types. Referenced throughout our security rules for precise vulnerability identification.

### Common Vulnerabilities and Exposures (CVE)

- **Website:** [cve.mitre.org](https://cve.mitre.org/)
- **Description:** Dictionary of publicly known cybersecurity vulnerabilities. Used for tracking specific vulnerabilities in dependencies.

### National Vulnerability Database (NVD)

- **Website:** [nvd.nist.gov](https://nvd.nist.gov/)
- **Description:** U.S. government repository of standards-based vulnerability management data, built on CVE.

## AI Agent Security

### OWASP Top 10 for Agentic Applications

- **Website:** [genai.owasp.org](https://genai.owasp.org/)
- **Description:** Framework for securing autonomous, tool-using AI systems. Covers agentic supply chain vulnerabilities, code execution risks, memory poisoning, and trust exploitation.

### OWASP AI Agent Security Cheat Sheet

- **Website:** [cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html)
- **Description:** Practical guidance on nine critical threat categories for autonomous AI agents, including prompt injection, tool abuse, and data exfiltration.

## Additional Frameworks

### SecureCodeWarrior AI Security Rules

- **Repository:** [github.com/SecureCodeWarrior/ai-security-rules](https://github.com/SecureCodeWarrior/ai-security-rules)
- **Description:** Free, open-source security rule files for multiple AI coding tools.

### AGENTS.md Standard

- **Website:** [agents.md](https://agents.md/)
- **Description:** Open standard for AI coding agent instructions, adopted by 60,000+ projects. Provides a machine-readable manifest format for interoperable, auditable agent guidelines.

### NIST Cybersecurity Resources

- **SP 800-63B:** [Digital Identity Guidelines - Authentication](https://pages.nist.gov/800-63-3/sp800-63b.html)
- **SP 800-131A:** [Transitioning Cryptographic Algorithms](https://csrc.nist.gov/publications/detail/sp/800-131a/rev-2/final)
- **Post-Quantum Cryptography:** [csrc.nist.gov/projects/post-quantum-cryptography](https://csrc.nist.gov/projects/post-quantum-cryptography)

### SLSA Framework

- **Website:** [slsa.dev](https://slsa.dev/)
- **Description:** Supply chain Levels for Software Artifacts. A security framework for increasing supply chain integrity through incremental levels of assurance.

### CIS Benchmarks

- **Website:** [cisecurity.org/cis-benchmarks](https://www.cisecurity.org/cis-benchmarks)
- **Description:** Consensus-based security configuration guides for operating systems, cloud platforms, databases, and applications.
