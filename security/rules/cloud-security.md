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

# Cloud Security Rules

**Prevents:** Cloud Misconfiguration (CWE-1032), Insecure Default Configuration (CWE-1188), Excessive Privileges (CWE-250), Unprotected Storage (CWE-922)

**References:** OWASP Top 10 A05:2021 (Security Misconfiguration), CIS Benchmarks, CSA Cloud Controls Matrix

## Core Principles

1. **Secure by default** — All cloud resources should be private and restricted until explicitly opened
2. **Infrastructure as Code** — Manage infrastructure declaratively and version-controlled
3. **Least privilege everywhere** — Minimize permissions for users, services, and applications
4. **Defense in depth** — Layer multiple security controls; don't rely on a single boundary

## Rules

### Infrastructure as Code (IaC) Security

- **Define all infrastructure in code** — Terraform, CloudFormation, Pulumi, or CDK
- Scan IaC templates for misconfigurations before deployment (Checkov, tfsec, cfn-lint)
- Never hard-code secrets in IaC templates — Use secret references or parameter stores
- Version control all IaC and review changes through PRs

**Insecure:**

```hcl
resource "aws_db_instance" "main" {
  password = "my-db-password-123"  # Hard-coded secret
  publicly_accessible = true       # Exposed to internet
}
```

**Secure:**

```hcl
resource "aws_db_instance" "main" {
  password = data.aws_secretsmanager_secret_version.db.secret_string
  publicly_accessible = false
  storage_encrypted   = true
}
```

### Cloud Storage Security

- **Block public access by default** on all storage buckets/blobs/containers
- Enable server-side encryption for all stored objects
- Enable access logging on storage buckets
- Use pre-signed URLs for temporary, scoped access instead of public ACLs
- Implement lifecycle policies to automatically delete or archive old data

### Container and Kubernetes Security

- **Run containers as non-root users** — Set `runAsNonRoot: true` in pod security contexts
- Use read-only root filesystems where possible
- Set resource limits (CPU, memory) on all containers to prevent DoS
- Use network policies to restrict pod-to-pod communication
- Scan images before deployment and enforce image signing/verification
- Do not use `latest` tags — Pin to specific image versions

```yaml
# Secure Kubernetes pod security context
securityContext:
  runAsNonRoot: true
  readOnlyRootFilesystem: true
  allowPrivilegeEscalation: false
  capabilities:
    drop: ["ALL"]
```

### IAM and Access Management

- **Apply least privilege** — Start with no permissions and add only what is required
- Use temporary credentials (IAM roles, workload identity) instead of long-lived keys
- Require MFA for all human access to cloud consoles
- Regularly audit and rotate access keys
- Use service accounts with scoped permissions for application access

### Network Security

- **Use private subnets** for databases, application servers, and internal services
- Restrict security group / firewall rules to specific IPs and ports — No `0.0.0.0/0` for SSH or RDP
- Use VPC endpoints or private links for accessing cloud services
- Enable flow logs for network traffic monitoring
- Implement Web Application Firewalls (WAF) for public-facing applications

### Logging and Monitoring

- **Enable cloud audit logging** (CloudTrail, Azure Activity Log, GCP Audit Logs) on all accounts
- Centralize logs and set up alerts for suspicious activity
- Monitor for unusual API calls, unauthorized access attempts, and configuration changes
- Retain logs according to compliance requirements

### Secrets Management

- **Use cloud-native secret management** — AWS Secrets Manager, Azure Key Vault, GCP Secret Manager
- Never store secrets in environment variables that are logged or visible in dashboards
- Rotate secrets automatically where supported
- Audit secret access logs

## Provider-Specific Notes

| Provider | Key Tools                                                                                                                               |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| AWS      | Use IAM Access Analyzer, Security Hub, GuardDuty, Config Rules. Enable S3 Block Public Access at account level. Use KMS for encryption. |
| Azure    | Use Defender for Cloud, Azure Policy, Key Vault. Enable Storage account public access blocking. Use Managed Identities.                 |
| GCP      | Use Security Command Center, Organization Policies, Cloud KMS. Enable uniform bucket-level access. Use Workload Identity.               |
