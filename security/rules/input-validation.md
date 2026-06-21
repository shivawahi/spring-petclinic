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

# Input Validation Security Rules

**Prevents:** SQL Injection (CWE-89), Cross-Site Scripting/XSS (CWE-79), Command Injection (CWE-78), Path Traversal (CWE-22), XML External Entity/XXE (CWE-611), Server-Side Request Forgery/SSRF (CWE-918)

**References:** OWASP Top 10 A03:2021 (Injection), OpenSSF Secure Coding Guide

## Core Principles

1. **Never trust external input** — Validate all data from users, APIs, files, environment variables, and third-party services
2. **Validate on the server side** — Client-side validation improves UX but is not a security control
3. **Use allowlists over denylists** — Define what is allowed rather than trying to block what is dangerous
4. **Validate early, reject fast** — Check input at the system boundary before processing

## Rules

### SQL Injection Prevention

- **Always use parameterized queries or prepared statements** — never concatenate user input into SQL strings
- Use your framework's ORM or query builder (e.g., SQLAlchemy, Prisma, ActiveRecord) for database operations
- If raw SQL is unavoidable, use parameter binding (`?` or `$1` placeholders)

**Insecure:**

```python
query = f"SELECT * FROM users WHERE name = '{user_input}'"
cursor.execute(query)
```

**Secure:**

```python
cursor.execute("SELECT * FROM users WHERE name = %s", (user_input,))
```

### Cross-Site Scripting (XSS) Prevention

- **Always escape output** rendered in HTML, JavaScript, CSS, or URL contexts
- Use framework auto-escaping (React JSX, Django templates, Jinja2 autoescape)
- Never use `dangerouslySetInnerHTML` (React), `v-html` (Vue), or `innerHTML` without sanitization
- Apply Content Security Policy (CSP) headers to restrict inline scripts

**Insecure:**

```javascript
element.innerHTML = userInput;
```

**Secure:**

```javascript
element.textContent = userInput;
// Or use a sanitization library like DOMPurify if HTML is required
element.innerHTML = DOMPurify.sanitize(userInput);
```

### Command Injection Prevention

- **Never pass user input to shell commands** — use language-native APIs instead
- If shell execution is required, use parameterized execution (e.g., `subprocess.run` with a list, not a string)
- Avoid `os.system()`, `eval()`, `exec()`, backtick execution, and `child_process.exec()` with user data

**Insecure:**

```python
os.system(f"ping {user_input}")
```

**Secure:**

```python
subprocess.run(["ping", "-c", "1", validated_hostname], capture_output=True)
```

### Path Traversal Prevention

- **Validate and canonicalize file paths** before accessing the filesystem
- Reject paths containing `..`, null bytes, or absolute paths when relative paths are expected
- Use `os.path.realpath()` or equivalent and verify the result stays within allowed directories

**Insecure:**

```python
with open(f"/uploads/{filename}") as f:
    return f.read()
```

**Secure:**

```python
safe_path = os.path.realpath(os.path.join("/uploads", filename))
if not safe_path.startswith("/uploads/"):
    raise ValueError("Invalid file path")
with open(safe_path) as f:
    return f.read()
```

### SSRF Prevention

- **Validate and restrict URLs** before making server-side HTTP requests
- Maintain an allowlist of permitted domains or IP ranges
- Block requests to private/internal IP ranges (127.0.0.0/8, 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16)
- Disable HTTP redirects or validate redirect targets

### General Validation Patterns

- **Validate data types** — Ensure numbers are numbers, dates are dates, etc.
- **Enforce length limits** — Set maximum lengths for all string inputs
- **Use regular expressions carefully** — Anchor patterns (`^...$`) and watch for ReDoS
- **Validate file uploads** — Check file type, size, and content (not just extension)
- **Sanitize for the output context** — HTML encoding, URL encoding, JSON encoding as appropriate

## Language-Specific Notes

| Language              | Framework Guidance                                                                                                                                               |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Python                | Use parameterized queries with `psycopg2`/`SQLAlchemy`. Use `shlex.quote()` only as last resort for shell args. Use `bleach` or template auto-escaping for HTML. |
| JavaScript/TypeScript | Use parameterized queries with `pg` or Prisma. Use `textContent` over `innerHTML`. Use DOMPurify for HTML sanitization. Enable CSP headers.                      |
| Java                  | Use `PreparedStatement` for SQL. Use OWASP Java Encoder for output encoding. Use `ProcessBuilder` with explicit args for commands.                               |
| Go                    | Use `database/sql` with `?` placeholders. Use `html/template` (auto-escapes). Use `exec.Command` with explicit args.                                             |
| C#                    | Use `SqlCommand` with `SqlParameter`. Use Razor auto-encoding. Use `Process.Start` with explicit arguments.                                                      |
