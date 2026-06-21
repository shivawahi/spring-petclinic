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

# Data Protection Security Rules

**Prevents:** Sensitive Data Exposure (CWE-200), Cleartext Storage (CWE-312), Cleartext Transmission (CWE-319), Insufficient Data Masking (CWE-359)

**References:** OWASP Top 10 A02:2021 (Cryptographic Failures), GDPR, CCPA, HIPAA

## Core Principles

1. **Classify data by sensitivity** — Know what data you have and how sensitive it is
2. **Minimize data collection** — Only collect and store what you actually need
3. **Protect data at rest and in transit** — Encrypt, mask, and control access
4. **Plan for data lifecycle** — Include retention limits and secure deletion

## Rules

### Data Classification

Before writing code that handles data, identify the sensitivity level:

| Level            | Examples                                           | Handling                                                           |
| ---------------- | -------------------------------------------------- | ------------------------------------------------------------------ |
| **Public**       | Marketing content, open-source docs                | No special handling required                                       |
| **Internal**     | Internal emails, non-sensitive configs             | Access control required                                            |
| **Confidential** | Customer data, business strategy, PII              | Encryption at rest and in transit, access logging                  |
| **Restricted**   | Passwords, payment card data, health records, SSNs | Encryption, strict access control, auditing, regulatory compliance |

### Encryption at Rest

- **Encrypt all Confidential and Restricted data** stored in databases, files, or object storage
- Use transparent data encryption (TDE) or application-level encryption depending on threat model
- Encrypt database backups and snapshots
- Use envelope encryption — encrypt data keys with a master key stored in a key management service

### Encryption in Transit

- **Use TLS 1.2+ for all network communication** — No exceptions for "internal" services
- Enforce HTTPS with HSTS headers (`Strict-Transport-Security`)
- Use certificate pinning for mobile apps and high-security connections
- Encrypt inter-service communication in microservice architectures

### Personally Identifiable Information (PII)

- **Minimize PII collection** — Only collect what is required for the specific business purpose
- Implement data masking for logs, error messages, and non-production environments
- Support data subject access requests (DSAR) — Users should be able to view, export, and delete their data
- Apply data retention policies — Do not store PII indefinitely

**Insecure:**

```python
logger.info(f"User login: email={email}, ssn={ssn}, card={card_number}")
```

**Secure:**

```python
logger.info(f"User login: email={mask_email(email)}, user_id={user_id}")
```

### Secrets in Code and Configuration

- **Never hard-code secrets** — API keys, database passwords, tokens, encryption keys
- Use environment variables or secret management services for runtime configuration
- Scan for secrets in CI/CD pipelines (this repository uses gitleaks)
- Rotate exposed secrets immediately

### Logging and Error Handling

- **Never log sensitive data** — Passwords, tokens, credit card numbers, SSNs, health data
- Mask or redact PII in log output (show only last 4 digits of card numbers, etc.)
- Return generic error messages to users — Detailed errors go to internal logs only
- Do not include stack traces, database queries, or internal paths in API error responses

**Insecure:**

```python
except DatabaseError as e:
    return {"error": str(e)}  # Leaks DB schema and query details
```

**Secure:**

```python
except DatabaseError as e:
    logger.error(f"Database error: {e}", exc_info=True)
    return {"error": "An internal error occurred. Please try again."}
```

### Secure Deletion

- When deleting sensitive data, ensure it is actually removed (not just marked as deleted)
- Overwrite sensitive data in memory after use where possible
- Consider cryptographic erasure — Delete the encryption key to render encrypted data unrecoverable
- Clear sensitive data from temporary files, caches, and swap

### Database Security

- **Use parameterized queries** — See [Input Validation rules](input-validation.md)
- Apply column-level encryption for Restricted data (passwords, SSNs, payment data)
- Use read-only database replicas for reporting to limit write access
- Implement row-level security for multi-tenant data
- Regularly back up databases and test restore procedures

## Language-Specific Notes

| Language              | Guidance                                                                                                                                              |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Python                | Use `cryptography.fernet` for application-level encryption. Use `python-dotenv` for env vars. Use `structlog` with custom processors for log masking. |
| JavaScript/TypeScript | Use `crypto.createCipheriv` for encryption. Use `dotenv` for env vars. Use `pino` or `winston` with redaction for logs.                               |
| Java                  | Use JCE for encryption. Use Spring Vault or AWS SDK for secrets. Use SLF4J with custom layouts for log masking.                                       |
| Go                    | Use `crypto/aes` with GCM mode. Use `os.Getenv` or Viper for config. Use structured logging (`slog`) with custom handlers for redaction.              |
