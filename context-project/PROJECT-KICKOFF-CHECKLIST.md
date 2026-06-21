# Project Kickoff Checklist

**Project:** {{PROJECT_NAME}}
**Client:** {{CLIENT_LEGAL_NAME}}
**Kickoff Date:** {{DATE}}
**Prepared By:** {{AUTHOR}}

---

## Purpose

This checklist ensures all operational prerequisites are in place before build cycles begin. Completing these items reduces friction, prevents delays, and establishes the foundation for effective collaboration.

---

## Document Status

**Current Status:** Template - Not Yet Populated

This is the **working copy** for your project — populate it here.

1. Replace all `{{PLACEHOLDERS}}` with actual values
2. Work through each section, checking off items as completed
3. Add project-specific items as needed
4. Remove this "Document Status" section when populated

The reference copy (canonical checklist items, receives upstream improvements via template sync) lives at `templates/PROJECT-KICKOFF-CHECKLIST.md`.

---

## 1. Communication Channels

Establish the communication infrastructure for the project team.

### Primary Channels

| Channel Type         | Platform                      | Name/Link        | Owner     | Status       |
| -------------------- | ----------------------------- | ---------------- | --------- | ------------ |
| Team Chat            | Slack / Teams / GChat         | {{CHANNEL_NAME}} | {{OWNER}} | ☐ Created    |
| Client Communication | Slack / Teams / GChat / Email | {{CHANNEL_NAME}} | {{OWNER}} | ☐ Created    |
| Urgent/Escalation    | Phone / Pager                 | {{CONTACT_INFO}} | {{OWNER}} | ☐ Documented |

### Checklist

- [ ] Primary team chat channel created
- [ ] Client communication channel established
- [ ] All team members added to appropriate channels
- [ ] Client stakeholders added to shared channels
- [ ] Channel naming conventions documented
- [ ] Notification preferences configured (working hours, urgency levels)
- [ ] Escalation path documented and communicated

---

## 2. Team Access & Onboarding

Ensure all team members have the access they need.

### Team Roster

| Name     | Role                  | Email     | Start Date | Onboarded |
| -------- | --------------------- | --------- | ---------- | --------- |
| {{NAME}} | Engineering Principal | {{EMAIL}} | {{DATE}}   | ☐         |
| {{NAME}} | Product Principal     | {{EMAIL}} | {{DATE}}   | ☐         |
| {{NAME}} | Implementer           | {{EMAIL}} | {{DATE}}   | ☐         |

### Checklist

- [ ] Team roster finalized and documented
- [ ] All team members have corporate email/accounts
- [ ] Team introductions completed (internal)
- [ ] Client introductions completed
- [ ] Rename `context-project/roles.TEMPLATE.md` → `context-project/roles.md` and populate team roles
- [ ] Roles and responsibilities documented (see `context-project/roles.md`)
- [ ] Time tracking/reporting requirements communicated
- [ ] PTO/availability calendar shared

---

## 3. Repository & Version Control

Set up the project repository and access.

### Repository Details

| Item              | Value              |
| ----------------- | ------------------ |
| Repository URL    | {{REPO_URL}}       |
| Default Branch    | `main`             |
| Branch Protection | ☐ Configured       |
| CI/CD Platform    | {{CI_CD_PLATFORM}} |

### Checklist

- [ ] Repository created from AIRE Build template
- [ ] All team members have appropriate access (write/admin)
- [ ] Client stakeholders have read access (if applicable)
- [ ] Branch protection rules configured (see `.github/BRANCH_PROTECTION_INSTRUCTIONS.md`)
- [ ] Git hooks configured (`git config core.hooksPath .githooks`)
- [ ] `.gitignore` reviewed and updated for project stack
- [ ] Initial commit structure established
- [ ] README updated with project-specific information

---

## 4. Development Environments

Provision and configure development, staging, and production environments.

### Environment Inventory

| Environment | URL/Endpoint    | Purpose                | Owner          | Status        |
| ----------- | --------------- | ---------------------- | -------------- | ------------- |
| Local Dev   | localhost       | Individual development | Each developer | ☐ Documented  |
| Shared Dev  | {{DEV_URL}}     | Integration testing    | {{OWNER}}      | ☐ Provisioned |
| Staging     | {{STAGING_URL}} | UAT / Demo             | {{OWNER}}      | ☐ Provisioned |
| Production  | {{PROD_URL}}    | Live system            | {{OWNER}}      | ☐ Provisioned |

### Checklist

- [ ] Local development setup documented (see `solution/README.md`)
- [ ] Development environment provisioned
- [ ] Staging environment provisioned
- [ ] Production environment provisioned (or timeline established)
- [ ] Environment variables documented (without secrets)
- [ ] Database instances created for each environment
- [ ] Environment-specific configuration files created
- [ ] SSL certificates provisioned (staging/production)
- [ ] Domain names configured (if applicable)

---

## 5. CI/CD Pipeline

Establish continuous integration and deployment infrastructure. The CI provider may differ from the SCM provider — see `context-project/ci-provider.TEMPLATE.md` for supported providers and status values.

### CI Provider Declaration

Rename `context-project/ci-provider.TEMPLATE.md` → `context-project/ci-provider.md` and populate:

| Setting       | Value              |
| ------------- | ------------------ |
| Provider      | {{CI_CD_PLATFORM}} |
| Status        | `planned`          |
| Configuration | {{CONFIG_PATH}}    |

> **Seed this from the `CI_CD_PLATFORM` value** in Section 3 (Repository Details) above. If the platform is unknown or unavailable, set Provider to `none` and Status to `none` — this flags a delivery risk.

### Pipeline Configuration

| Stage            | Tool     | Status       |
| ---------------- | -------- | ------------ |
| Build            | {{TOOL}} | ☐ Configured |
| Test             | {{TOOL}} | ☐ Configured |
| Security Scan    | {{TOOL}} | ☐ Configured |
| Deploy (Dev)     | {{TOOL}} | ☐ Configured |
| Deploy (Staging) | {{TOOL}} | ☐ Configured |
| Deploy (Prod)    | {{TOOL}} | ☐ Configured |

### Checklist

- [ ] `ci-provider.md` created and populated (provider, status, enabled checks)
- [ ] CI/CD platform access granted to all team members
- [ ] Build pipeline configured and tested — update `ci-provider.md` status to `active`
- [ ] Automated test execution configured
- [ ] Code quality checks enabled (linting, formatting)
- [ ] Security scanning enabled (secrets, vulnerabilities)
- [ ] Deployment to dev environment automated
- [ ] Deployment to staging configured (manual trigger or PR merge)
- [ ] Production deployment process documented
- [ ] Pipeline notifications configured (Slack/Teams/email)
- [ ] If CI is unavailable (`status: none`): pre-commit hooks configured as primary quality gate (see `.ai/guides/ci-cd-extensibility.md`)

---

## 6. Project Management Tools

Configure tools for tracking work and managing the project.

### Tool Access

| Tool          | Purpose        | URL     | Access Granted     |
| ------------- | -------------- | ------- | ------------------ |
| {{TOOL_NAME}} | Issue Tracking | {{URL}} | ☐ All team members |
| {{TOOL_NAME}} | Documentation  | {{URL}} | ☐ All team members |
| {{TOOL_NAME}} | Design Files   | {{URL}} | ☐ All team members |
| {{TOOL_NAME}} | Time Tracking  | {{URL}} | ☐ All team members |

### Checklist

- [ ] Issue tracking tool configured (Jira, Linear, GitHub Issues, etc.)
- [ ] Project/board created with appropriate workflow
- [ ] Initial backlog populated (from Discovery artifacts)
- [ ] Documentation platform access granted (Confluence, Notion, etc.)
- [ ] Design tool access granted (Figma, Sketch, etc.)
- [ ] Time tracking system access and project codes established
- [ ] Reporting dashboards configured (if applicable)

---

## 7. External Services & Integrations

Identify and provision third-party services the project requires.

### Service Inventory

| Service     | Purpose     | Account Owner | Status        |
| ----------- | ----------- | ------------- | ------------- |
| {{SERVICE}} | {{PURPOSE}} | {{OWNER}}     | ☐ Provisioned |
| {{SERVICE}} | {{PURPOSE}} | {{OWNER}}     | ☐ Provisioned |

### Checklist

- [ ] All required third-party services identified
- [ ] Accounts/subscriptions created or confirmed
- [ ] API keys generated and stored securely (not in code)
- [ ] Service credentials added to secret management
- [ ] Rate limits and quotas documented
- [ ] Sandbox/test accounts available for development
- [ ] Production accounts ready (or timeline established)

---

## 8. Security & Compliance

Ensure security prerequisites are in place.

### Checklist

- [ ] Security requirements documented (from client or regulatory)
- [ ] Secret management solution selected and configured
- [ ] Team members completed security awareness (if required)
- [ ] Data handling requirements documented (PII, PHI, etc.)
- [ ] Compliance requirements identified (SOC2, HIPAA, GDPR, etc.)
- [ ] Penetration testing scheduled (if required)
- [ ] Security review checkpoints defined
- [ ] Incident response contacts identified

---

## 9. Meeting Cadences

Establish recurring meetings and ceremonies.

### Recurring Meetings

| Meeting           | Frequency     | Day/Time     | Duration     | Attendees     | Status      |
| ----------------- | ------------- | ------------ | ------------ | ------------- | ----------- |
| Daily Standup     | Daily         | {{DAY_TIME}} | 15 min       | Core team     | ☐ Scheduled |
| Client Sync       | {{FREQUENCY}} | {{DAY_TIME}} | {{DURATION}} | Team + Client | ☐ Scheduled |
| Cycle Planning    | Per cycle     | {{DAY_TIME}} | {{DURATION}} | Core team     | ☐ Scheduled |
| Cycle Review/Demo | Per cycle     | {{DAY_TIME}} | {{DURATION}} | Team + Client | ☐ Scheduled |
| Retrospective     | Per cycle     | {{DAY_TIME}} | {{DURATION}} | Core team     | ☐ Scheduled |

### Checklist

- [ ] Daily standup scheduled (internal team)
- [ ] Regular client sync scheduled
- [ ] Cycle planning sessions scheduled
- [ ] Cycle review/demo sessions scheduled
- [ ] Retrospective sessions scheduled
- [ ] Calendar invites sent to all participants
- [ ] Video conferencing links created (Zoom, Meet, Teams)
- [ ] Meeting notes location established

---

## 10. Documentation & Context

Ensure project context is accessible to all team members.

### Checklist

- [ ] `context-project/` populated with existing system documentation
- [ ] `context-house/` populated with applicable 3Pillar standards
- [ ] Discovery artifacts available in `discovery/`
- [ ] Architecture decisions documented
- [ ] API documentation location established
- [ ] Runbook/operational documentation started
- [ ] Client-provided documentation cataloged and accessible

---

## 11. Client-Specific Requirements

Capture any client-specific prerequisites or requirements.

### Checklist

- [ ] Client VPN access (if required)
- [ ] Client SSO integration (if required)
- [ ] Client code review requirements documented
- [ ] Client deployment approval process documented
- [ ] Client data access permissions granted
- [ ] NDA/legal agreements executed
- [ ] Client point-of-contact list documented

---

## Kickoff Readiness Summary

### Critical Items (Must Have Before Kickoff)

- [ ] Communication channels established
- [ ] Repository access for all team members
- [ ] At least one working environment (local or shared dev)
- [ ] Issue tracking configured
- [ ] Recurring meetings scheduled
- [ ] Discovery artifacts accessible
- [ ] `ci-provider.md` populated — CI status declared (even if `none` or `planned`)

### Important Items (Should Have Within First Cycle)

- [ ] CI/CD pipeline operational (`ci-provider.md` status: `active`)
- [ ] If CI unavailable: pre-commit hooks configured and documented as primary quality gate
- [ ] All environments provisioned
- [ ] External service integrations working
- [ ] Full documentation accessible

> **Risk signal:** Projects with `ci-provider.md` status `none` or `blocked` that are targeting production deployment should treat CI enablement as a blocking item. Escalate during cycle planning.

### Nice to Have (Can Follow)

- [ ] Production environment fully configured
- [ ] Automated deployment to all environments
- [ ] Full security audit complete

---

## Sign-Off

| Role                  | Name | Date | Signature |
| --------------------- | ---- | ---- | --------- |
| Engineering Principal |      |      |           |
| Product Principal     |      |      |           |
| Client Sponsor        |      |      |           |

---

## Revision History

| Version | Date     | Author     | Changes           |
| ------- | -------- | ---------- | ----------------- |
| 1.0     | {{DATE}} | {{AUTHOR}} | Initial checklist |
|         |          |            |                   |

---

## Questions or Issues?

**For process questions:**

- See: [methodology/AIRE-Build.md](../methodology/AIRE-Build.md)

**For repository setup:**

- See: [GETTING-STARTED.md](../GETTING-STARTED.md)

**For legal/compliance:**

- See: [docs/legal-guidelines.md](../docs/legal-guidelines.md)

---

**Note:** Complete critical items before the first build cycle begins. Track remaining items in your issue tracker and resolve within the first cycle.

**If you relocate this file** to a subdirectory, update the relative links in the "Questions or Issues?" section accordingly.
