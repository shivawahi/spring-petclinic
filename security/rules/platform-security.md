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

# Platform Security Rules

**Prevents:** Insecure API Design (CWE-1059), Missing Security Headers (CWE-693), CORS Misconfiguration (CWE-942), Insecure Deserialization (CWE-502)

**References:** OWASP Top 10 A04:2021 (Insecure Design), OWASP API Security Top 10, OWASP ASVS

## Core Principles

1. **Security is a design requirement** — Consider security from the initial design, not as an afterthought
2. **Secure defaults** — Default configurations should be restrictive; loosen only as needed
3. **Minimize attack surface** — Expose only what is necessary
4. **Defense in depth** — Layer multiple controls at different levels

## Rules

### API Security

- **Authenticate every API request** — No unauthenticated endpoints except public health checks and documentation
- **Rate limit all endpoints** — Protect against abuse and DoS
- **Validate request schemas** — Reject requests that don't match expected formats
- Use API versioning to maintain backward compatibility without security compromises
- Return minimal data — Only include fields the client needs
- Paginate list endpoints — Prevent resource exhaustion from unbounded queries

**Insecure:**

```python
@app.get("/api/users")
def list_users():
    return db.query(User).all()  # Returns all fields for all users, no pagination
```

**Secure:**

```python
@app.get("/api/users")
def list_users(
    page: int = 1,
    limit: int = Query(default=20, le=100),
    current_user: User = Depends(get_current_user)
):
    users = db.query(User).offset((page-1)*limit).limit(limit).all()
    return [UserPublicSchema.from_orm(u) for u in users]  # Only public fields
```

### HTTP Security Headers

Apply these headers on all responses:

| Header                      | Value                                        | Purpose                         |
| --------------------------- | -------------------------------------------- | ------------------------------- |
| `Content-Security-Policy`   | Restrict sources for scripts, styles, images | Prevents XSS and data injection |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains`        | Enforces HTTPS                  |
| `X-Content-Type-Options`    | `nosniff`                                    | Prevents MIME-type sniffing     |
| `X-Frame-Options`           | `DENY` or `SAMEORIGIN`                       | Prevents clickjacking           |
| `Referrer-Policy`           | `strict-origin-when-cross-origin`            | Controls referrer information   |
| `Permissions-Policy`        | Restrict camera, microphone, geolocation     | Limits browser features         |

### CORS Configuration

- **Never use `Access-Control-Allow-Origin: *`** on authenticated endpoints
- Allowlist specific trusted origins — Not wildcard or regex patterns
- Restrict allowed methods and headers to what your API actually uses
- Do not allow credentials with wildcard origins

**Insecure:**

```python
CORS(app, origins="*", supports_credentials=True)
```

**Secure:**

```python
CORS(app, origins=["https://app.example.com"], supports_credentials=True)
```

### Web Application Security

- **Implement CSRF protection** for all state-changing operations (POST, PUT, DELETE)
- Use `SameSite=Strict` or `SameSite=Lax` on cookies to mitigate CSRF
- Validate `Content-Type` headers on all requests — Reject unexpected types
- Implement request body size limits to prevent resource exhaustion
- Set appropriate cache headers — Do not cache sensitive data (`Cache-Control: no-store`)

### Deserialization Security

- **Never deserialize untrusted data** with unsafe deserializers
- Avoid Python `pickle`, Java `ObjectInputStream`, PHP `unserialize()`, Ruby `Marshal.load()` with user input
- Use data-only formats (JSON, Protocol Buffers) for data exchange
- If deserialization is required, validate the data schema strictly before processing

### Mobile Application Security

- **Do not store sensitive data in plaintext** on the device
- Use platform-provided secure storage (Keychain on iOS, EncryptedSharedPreferences on Android)
- Implement certificate pinning for API connections
- Obfuscate code to raise the barrier for reverse engineering
- Do not embed secrets in mobile app binaries — They will be extracted

### Error Handling and Information Disclosure

- **Return generic error messages** to clients — No stack traces, SQL queries, or internal paths
- Log detailed errors server-side for debugging
- Use standard error response formats (RFC 7807 Problem Details for HTTP APIs)
- Implement custom error pages — Default framework error pages leak version information

### File Upload Security

- **Validate file content, not just extension** — Use magic bytes / MIME detection
- Set maximum file size limits
- Store uploaded files outside the web root
- Generate random filenames — Do not use user-supplied filenames on the filesystem
- Scan uploads for malware in high-risk environments

## Framework-Specific Notes

| Framework   | Key Security Features                                                                                                |
| ----------- | -------------------------------------------------------------------------------------------------------------------- |
| Express.js  | Use `helmet` for security headers. Use `cors` middleware with explicit origins. Use `express-rate-limit`.            |
| Django      | Use built-in CSRF middleware. Use `django-cors-headers`. Set `SECURE_*` settings in production.                      |
| Spring Boot | Use Spring Security for headers and CSRF. Use `@CrossOrigin` with explicit origins. Configure `SecurityFilterChain`. |
| FastAPI     | Use `CORSMiddleware` with explicit origins. Use `slowapi` for rate limiting. Use Pydantic models for validation.     |
| ASP.NET     | Use built-in antiforgery tokens. Use CORS policy builder. Use `[Authorize]` attributes.                              |
