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

# Cryptography Security Rules

**Prevents:** Use of Broken Crypto (CWE-327), Insufficient Key Size (CWE-326), Hard-Coded Credentials (CWE-798), Improper Certificate Validation (CWE-295)

**References:** OWASP Cryptographic Failures A02:2021, NIST SP 800-131A, NIST Post-Quantum Cryptography Standards

## Core Principles

1. **Use well-established libraries** — Never implement custom cryptographic algorithms
2. **Use current, strong algorithms** — Avoid deprecated or weak algorithms
3. **Manage keys properly** — Keys are the weakest link in most cryptographic systems
4. **Plan for algorithm agility** — Algorithms become obsolete; design for easy migration

## Rules

### Approved Algorithms

| Purpose               | Use                                | Do NOT Use                         |
| --------------------- | ---------------------------------- | ---------------------------------- |
| Symmetric encryption  | AES-256-GCM, ChaCha20-Poly1305     | DES, 3DES, RC4, Blowfish, AES-ECB  |
| Hashing (general)     | SHA-256, SHA-3, BLAKE2             | MD5, SHA-1                         |
| Password hashing      | Argon2id, bcrypt, scrypt           | MD5, SHA-\*, plain PBKDF2-SHA1     |
| Asymmetric encryption | RSA-4096+, ECDSA (P-256+), Ed25519 | RSA-1024, DSA                      |
| Key exchange          | ECDH (P-256+), X25519              | DH with small primes               |
| TLS                   | TLS 1.2+ (prefer 1.3)              | SSL 2.0, SSL 3.0, TLS 1.0, TLS 1.1 |

### Encryption Best Practices

- **Use authenticated encryption** (AES-GCM, ChaCha20-Poly1305) — Never use AES-ECB or unauthenticated modes
- **Never reuse nonces/IVs** — Generate a unique nonce for every encryption operation using a CSPRNG
- Use the highest-level API your library provides — avoid raw/low-level crypto primitives
- Encrypt sensitive data at rest and in transit

**Insecure:**

```python
from Crypto.Cipher import AES
cipher = AES.new(key, AES.MODE_ECB)  # ECB mode is insecure
```

**Secure:**

```python
from cryptography.fernet import Fernet
key = Fernet.generate_key()
f = Fernet(key)
ciphertext = f.encrypt(plaintext)
```

### Key Management

- **Never hard-code cryptographic keys, passwords, or secrets in source code**
- Store keys in dedicated secret management systems (AWS KMS, Azure Key Vault, HashiCorp Vault, GCP Secret Manager)
- Rotate keys regularly — Define and enforce key rotation schedules
- Use separate keys for separate purposes (encryption vs. signing vs. authentication)
- Protect keys with appropriate access controls — Principle of least privilege

### Random Number Generation

- **Always use cryptographically secure random number generators (CSPRNG)** for security-sensitive operations
- Use `secrets` module (Python), `crypto.randomBytes` (Node.js), `SecureRandom` (Java), `crypto/rand` (Go)
- **Never use** `random` (Python), `Math.random()` (JavaScript), `java.util.Random` (Java) for security purposes

### TLS and Certificate Validation

- **Enforce TLS 1.2 or higher** for all network connections
- **Never disable certificate validation** — Even in development; use self-signed certs properly
- Pin certificates or public keys for high-security connections
- Use strong cipher suites — Prefer forward secrecy (ECDHE)

**Insecure:**

```python
requests.get(url, verify=False)  # Disables certificate validation
```

**Secure:**

```python
requests.get(url, verify=True)  # Default; validates certificates
```

### Post-Quantum Considerations

- For new systems with long data lifetimes (>10 years), consider hybrid approaches combining classical and post-quantum algorithms
- Monitor NIST Post-Quantum Cryptography standards (ML-KEM, ML-DSA, SLH-DSA)
- Design for cryptographic agility — Isolate crypto choices so algorithms can be swapped

## Language-Specific Notes

| Language              | Library Guidance                                                                                                                             |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Python                | Use `cryptography` library (not PyCrypto/PyCryptodome). Use `secrets` for random values. Use `bcrypt` or `argon2-cffi` for passwords.        |
| JavaScript/TypeScript | Use Node.js built-in `crypto` module. Use `webcrypto` API in browsers. Use `bcryptjs` or `argon2` for passwords.                             |
| Java                  | Use `javax.crypto` with `Cipher.getInstance("AES/GCM/NoPadding")`. Use `SecureRandom`. Use `BCryptPasswordEncoder` (Spring Security).        |
| Go                    | Use `crypto/*` standard library packages. Use `crypto/rand` for random values. Use `golang.org/x/crypto/bcrypt` for passwords.               |
| C#                    | Use `System.Security.Cryptography`. Use `Rfc2898DeriveBytes` with SHA-256 for key derivation. Use `RandomNumberGenerator` for random values. |
