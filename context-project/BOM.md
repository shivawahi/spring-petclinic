# Bill of Materials (BOM)

**Project:** {{PROJECT_NAME}}
**Client:** {{CLIENT_LEGAL_NAME}}
**Generated:** {{DATE}}
**Version:** {{VERSION}}

---

## Purpose

This Bill of Materials (BOM) documents all software components, libraries, and dependencies used in this project. It serves as:

- A comprehensive inventory for compliance and auditing
- A reference for security vulnerability tracking
- Documentation for license compliance
- A manifest for supply chain security

---

## Document Status

**Current Status:** Template - Not Yet Populated

This is the **working copy** for your project — populate it here.

1. Replace all `{{PLACEHOLDERS}}` with actual values
2. Populate the component tables below with actual dependencies
3. Update regularly as dependencies change
4. Remove this "Document Status" section when populated

The reference copy (canonical BOM structure, receives upstream improvements via template sync) lives at `templates/BOM.md`.

---

## Component Categories

### 1. AIRE Background IP (3Pillar Pre-Existing Materials)

Components from the AIRE Build methodology framework.

| Component               | Version | License     | Copyright                   | Source           |
| ----------------------- | ------- | ----------- | --------------------------- | ---------------- |
| AIRE Methodology        | 1.0     | Proprietary | © 2026 3Pillar Global, Inc. | 3Pillar Internal |
| AGENTS.md Configuration | 1.0     | Proprietary | © 2026 3Pillar Global, Inc. | 3Pillar Internal |
| Build Cycle Templates   | 1.0     | Proprietary | © 2026 3Pillar Global, Inc. | 3Pillar Internal |

**License Summary:** These components remain the exclusive property of 3Pillar Global, Inc. Client is granted a limited license per MSA Section 5.

### 2. Client Work Product

Custom components developed specifically for {{CLIENT_LEGAL_NAME}}.

| Component             | Version     | License              | Copyright                        | Source             |
| --------------------- | ----------- | -------------------- | -------------------------------- | ------------------ |
| {{COMPONENT_NAME}}    | {{VERSION}} | Proprietary (Client) | © {{YEAR}} {{CLIENT_LEGAL_NAME}} | Custom Development |
| _Add components here_ |             |                      |                                  |                    |

**License Summary:** Ownership transfers to {{CLIENT_LEGAL_NAME}} upon payment per MSA Section 5.

### 3. Open Source Dependencies

Third-party open-source components used in this project.

#### Frontend Libraries

| Component           | Version | License | Copyright              | Source                | Usage        |
| ------------------- | ------- | ------- | ---------------------- | --------------------- | ------------ |
| React               | 18.2.0  | MIT     | © Meta Platforms, Inc. | <https://reactjs.org> | UI Framework |
| _Example - replace_ |         |         |                        |                       |              |

#### Backend Libraries

| Component           | Version | License | Copyright        | Source                  | Usage      |
| ------------------- | ------- | ------- | ---------------- | ----------------------- | ---------- |
| Express.js          | 4.18.2  | MIT     | © TJ Holowaychuk | <https://expressjs.com> | Web Server |
| _Example - replace_ |         |         |                  |                         |            |

#### Development Tools

| Component           | Version | License | Copyright        | Source                   | Usage      |
| ------------------- | ------- | ------- | ---------------- | ------------------------ | ---------- |
| Webpack             | 5.75.0  | MIT     | © Tobias Koppers | <https://webpack.js.org> | Build Tool |
| _Example - replace_ |         |         |                  |                          |            |

#### Testing Frameworks

| Component           | Version | License | Copyright              | Source              | Usage   |
| ------------------- | ------- | ------- | ---------------------- | ------------------- | ------- |
| Jest                | 29.3.1  | MIT     | © Meta Platforms, Inc. | <https://jestjs.io> | Testing |
| _Example - replace_ |         |         |                        |                     |         |

### 4. Commercial/Proprietary Dependencies

Third-party commercial software or services.

| Component             | Version | License    | Vendor | Agreement              | Usage          |
| --------------------- | ------- | ---------- | ------ | ---------------------- | -------------- |
| _Example: AWS SDK_    | 2.x     | Commercial | Amazon | Client's AWS Agreement | Cloud Services |
| _Add components here_ |         |            |        |                        |                |

---

## License Summary

### Open Source Licenses Used

**MIT License**

- Total components: [COUNT]
- Primary use: Frontend frameworks, build tools
- Compliance requirements: Attribution required
- Compatible with proprietary delivery: Yes

**Apache 2.0**

- Total components: [COUNT]
- Primary use: Backend libraries
- Compliance requirements: Attribution + NOTICE file
- Compatible with proprietary delivery: Yes

**BSD License**

- Total components: [COUNT]
- Primary use: Utilities
- Compliance requirements: Attribution required
- Compatible with proprietary delivery: Yes

**Others**

- [List any other licenses]

### License Compatibility

All third-party licenses have been reviewed for compatibility with:

- 3Pillar proprietary Background IP
- Client proprietary Work Product
- MSA terms and conditions

**Status:** Yes All licenses compatible | Review needed | Incompatible license found

---

## Security and Vulnerability Tracking

### Known Vulnerabilities

**As of {{DATE}}:**

| Component    | CVE ID | Severity | Status | Notes                   |
| ------------ | ------ | -------- | ------ | ----------------------- |
| _None known_ | -      | -        | -      | Regular scans performed |

### Vulnerability Scanning

- **Tool:** [npm audit / Snyk / etc.]
- **Frequency:** [Daily / Weekly / Per Build]
- **Last Scan:** {{DATE}}
- **Status:** [Clean / Issues Found]

---

## Dependency Management

### Package Managers

| Ecosystem    | Package Manager | Lock File         | Location           |
| ------------ | --------------- | ----------------- | ------------------ |
| JavaScript   | npm             | package-lock.json | /package-lock.json |
| Python       | pip             | requirements.txt  | /requirements.txt  |
| _Add others_ |                 |                   |                    |

### Update Policy

- **Security patches:** Applied immediately
- **Minor updates:** Reviewed monthly
- **Major updates:** Reviewed quarterly or as needed
- **Update approval:** Engineering Principal

---

## Compliance Notes

### Attribution Requirements

All components requiring attribution are listed in [NOTICES.md](../NOTICES.md) with full license text.

### Export Control

**Status:** [Review Pending / Compliant / Restricted]

- No components subject to export restrictions identified
- _Or list any restrictions_

### Data Privacy

**GDPR/CCPA Compliance:**

- No components processing personal data without consent
- _Or list data processing components_

---

## BOM Generation

### Manual Maintenance

This BOM is currently maintained manually. Update when:

- Adding new dependencies
- Updating existing dependencies
- Removing dependencies
- Major version releases

### Automated Generation (Future)

**TODO:** Consider implementing automated BOM generation using:

- SPDX format (Software Package Data Exchange)
- CycloneDX format (OWASP standard)
- Integration with CI/CD pipeline

**Tools to consider:**

- `npm-license-crawler` (JavaScript)
- `pip-licenses` (Python)
- `go-licenses` (Go)
- OWASP Dependency-Check

---

## Approval and Sign-Off

| Role                  | Name | Signature | Date |
| --------------------- | ---- | --------- | ---- |
| Engineering Principal |      |           |      |
| Product Principal     |      |           |      |
| 3Pillar Legal         |      |           |      |
| Client Representative |      |           |      |

---

## Revision History

| Version | Date     | Author     | Changes     |
| ------- | -------- | ---------- | ----------- |
| 1.0     | {{DATE}} | {{AUTHOR}} | Initial BOM |
|         |          |            |             |

---

## Questions or Issues?

**For questions about this BOM:**

- Contact: Engineering Principal
- Email: [engineering-principal@email.com]

**For legal questions:**

- Contact: 3Pillar Global Legal Department
- Email: <legal@3pillarglobal.com>

**For compliance questions:**

- See: [docs/legal-guidelines.md](../docs/legal-guidelines.md)

---

**Note:** This BOM must be kept up-to-date throughout the project lifecycle. Review and update monthly at minimum.
