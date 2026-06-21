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

# Authentication Security Rules

**Prevents:** Broken Authentication (CWE-287), Credential Stuffing (CWE-307), Insufficient Session Expiration (CWE-613), Weak Password Requirements (CWE-521)

**References:** OWASP Top 10 A07:2021 (Identification and Authentication Failures), NIST SP 800-63B

## Core Principles

1. **Use established authentication libraries and services** — Do not build authentication from scratch
2. **Protect credentials at every stage** — In transit, at rest, and in memory
3. **Implement defense in depth** — Combine multiple controls (MFA, rate limiting, session management)
4. **Fail securely** — Authentication failures should not leak information about valid accounts

## Rules

### Password Handling

- **Never store plaintext passwords** — Always hash with bcrypt, scrypt, or Argon2id
- Use a minimum cost factor of 10 for bcrypt (or equivalent work factor for other algorithms)
- **Never log passwords** — Not in application logs, debug output, or error messages
- **Never include passwords in URLs** — Use POST bodies, not query parameters
- Enforce minimum password length of 8 characters; prefer 12+ with no maximum below 128

**Insecure:**

```python
# Storing password as MD5/SHA hash without salt
password_hash = hashlib.md5(password.encode()).hexdigest()
```

**Secure:**

```python
import bcrypt
password_hash = bcrypt.hashpw(password.encode(), bcrypt.gensalt(rounds=12))
```

### Session Management

- **Use framework-provided session management** — Do not implement custom session handling
- Generate session IDs with cryptographically secure random number generators
- Set session cookies with `HttpOnly`, `Secure`, and `SameSite=Strict` (or `Lax`) flags
- Implement session expiration — both idle timeout and absolute timeout
- Invalidate sessions on logout, password change, and privilege escalation
- Regenerate session IDs after successful authentication to prevent session fixation

### Multi-Factor Authentication (MFA)

- **Support MFA for all user accounts** — Require it for privileged accounts
- Prefer TOTP (authenticator apps) or WebAuthn/FIDO2 over SMS-based codes
- Implement backup/recovery codes for MFA lockout scenarios
- Rate-limit MFA code verification attempts

### OAuth 2.0 / OpenID Connect

- **Use the Authorization Code flow with PKCE** — Never use the Implicit flow
- Validate the `state` parameter to prevent CSRF attacks
- Verify ID tokens (signature, issuer, audience, expiration) before trusting claims
- Store tokens securely — use `HttpOnly` cookies or encrypted server-side storage; never localStorage
- Implement token refresh with rotation and revocation

### API Authentication

- **Use short-lived tokens** (JWTs with <15 minute expiry) with refresh token rotation
- Validate JWT signatures, issuer, audience, and expiration on every request
- Never store secrets in JWTs — they are base64-encoded, not encrypted
- Use API keys only for server-to-server authentication, not user authentication
- Transmit API keys in headers, never in URLs

### Rate Limiting and Brute-Force Protection

- **Implement rate limiting on all authentication endpoints** — Login, registration, password reset, MFA verification
- Use exponential backoff or account lockout after repeated failures
- Implement CAPTCHA after a threshold of failed attempts
- Log and alert on suspicious authentication patterns

### Error Messages

- **Use generic error messages** — "Invalid credentials" not "User not found" or "Wrong password"
- Do not reveal whether a username/email exists during login, registration, or password reset
- Return identical response times for valid and invalid usernames to prevent timing attacks

## Language-Specific Notes

| Language              | Framework Guidance                                                                                                     |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Python                | Use `passlib` or `bcrypt` for hashing. Use Django's auth system or Flask-Login. Use `python-jose` or `PyJWT` for JWTs. |
| JavaScript/TypeScript | Use `bcryptjs` or `argon2` for hashing. Use Passport.js, NextAuth, or Auth0 SDK. Use `jose` for JWTs.                  |
| Java                  | Use Spring Security or Apache Shiro. Use `BCryptPasswordEncoder`. Use `jjwt` or `nimbus-jose-jwt` for JWTs.            |
| Go                    | Use `golang.org/x/crypto/bcrypt`. Use established middleware for session management. Use `golang-jwt/jwt` for JWTs.    |
