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

# Supply Chain Security Rules

**Prevents:** Use of Vulnerable Components (CWE-1395), Dependency Confusion (CWE-427), Typosquatting, Malicious Packages

**References:** OWASP Top 10 A06:2021 (Vulnerable and Outdated Components), SLSA Framework, OpenSSF Scorecard

## Core Principles

1. **Know your dependencies** — Maintain a complete inventory of all third-party components
2. **Verify before trusting** — Evaluate packages before adding them to your project
3. **Keep dependencies current** — Outdated components are a leading source of vulnerabilities
4. **Monitor continuously** — New vulnerabilities are discovered in existing packages daily

## Rules

### Dependency Evaluation (Before Adding)

Before adding any new dependency, evaluate:

- **Popularity and maintenance** — Is it actively maintained? When was the last release? How many contributors?
- **Security track record** — Check for past CVEs and how quickly they were addressed
- **License compatibility** — Verify the license is compatible with your project (see [legal-guidelines.md](../../docs/legal-guidelines.md))
- **Dependency tree** — What transitive dependencies does it bring in? Prefer packages with fewer deps
- **Alternatives** — Can you use a standard library feature instead? Fewer dependencies = smaller attack surface

**Before adding:**

```
Ask yourself:
1. Does the standard library provide this functionality?
2. Is this a well-known, actively maintained package?
3. Are there fewer than 3 alternatives that are more established?
4. Is the license compatible with our project?
5. Does the OpenSSF Scorecard rate it favorably?
```

### Dependency Pinning and Lock Files

- **Pin exact dependency versions** in production — Use lock files (`package-lock.json`, `Pipfile.lock`, `go.sum`, `Cargo.lock`)
- Commit lock files to version control
- Do not use overly broad version ranges (e.g., `*` or `>=1.0.0`) for production dependencies
- Review dependency updates before merging — Don't auto-merge without review

### Vulnerability Scanning

- **Scan dependencies for known vulnerabilities** as part of CI/CD
- Use tools like `npm audit`, `pip-audit`, `go vuln check`, Snyk, or Dependabot
- Set severity thresholds — Block merges for critical/high vulnerabilities
- Establish a process for handling vulnerability reports (triage, patch, update)

### Software Bill of Materials (SBOM)

- **Maintain an SBOM** for all projects — See [templates/BOM.md](../../templates/BOM.md) and [NOTICES.md](../../NOTICES.md)
- Generate SBOMs automatically as part of the build process where possible
- Include direct and transitive dependencies
- Update the SBOM when dependencies change

### Package Manager Security

- **Use official package registries** — npm, PyPI, Maven Central, crates.io
- Configure package managers to verify checksums and signatures
- Use scoped packages or private registries for internal packages to prevent dependency confusion
- Enable 2FA on package registry accounts for package publishers

### Container and Base Image Security

- **Use minimal, official base images** — `alpine`, `distroless`, or vendor-maintained images
- Pin image versions by digest, not just tag (e.g., `node:24-alpine@sha256:...`)
- Scan container images for vulnerabilities before deployment (Trivy, Snyk Container, Grype)
- Do not run containers as root — Use `USER` directive in Dockerfiles
- Rebuild images regularly to pick up base image security patches

### Build Pipeline Security

- **Verify the integrity of build tools and CI/CD configurations**
- Use signed commits and require them for release branches
- Review CI/CD configuration changes with the same rigor as code changes
- Limit CI/CD pipeline permissions to the minimum required
- Protect secrets in CI/CD — Use built-in secret management, not environment variables in logs

## Language-Specific Notes

| Language              | Tools and Practices                                                                                                                                        |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Python                | Use `pip-audit` for vulnerability scanning. Use `pip freeze` or `Pipfile.lock` for pinning. Use `pip install --require-hashes` for integrity verification. |
| JavaScript/TypeScript | Use `npm audit` or `yarn audit`. Commit `package-lock.json`. Use `.npmrc` to configure registry settings. Consider `socket.dev` for supply chain analysis. |
| Java                  | Use OWASP Dependency-Check or Snyk. Use Maven/Gradle dependency locking. Verify artifact signatures from Maven Central.                                    |
| Go                    | Use `govulncheck` for vulnerability scanning. Commit `go.sum` for integrity verification. Use Go module proxy and checksum database.                       |
| Rust                  | Use `cargo audit` for vulnerability scanning. Commit `Cargo.lock`. Use `crates.io` with verified publishers.                                               |
