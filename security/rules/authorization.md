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

# Authorization Security Rules

**Prevents:** Broken Access Control (CWE-284), Insecure Direct Object Reference/IDOR (CWE-639), Privilege Escalation (CWE-269), Missing Authorization (CWE-862)

**References:** OWASP Top 10 A01:2021 (Broken Access Control), NIST AC-3 Access Enforcement

## Core Principles

1. **Deny by default** — Access should be explicitly granted, never implicitly allowed
2. **Enforce authorization on the server side** — Client-side checks are for UX, not security
3. **Check authorization on every request** — Not just once at login
4. **Apply least privilege** — Grant only the minimum access required

## Rules

### Access Control Enforcement

- **Implement authorization checks in middleware or decorators** — Not inline in business logic
- Verify both authentication (who they are) AND authorization (what they can do) on every protected endpoint
- Never rely on hiding UI elements as a security control — always enforce on the server
- Return `403 Forbidden` (not `404 Not Found`) only when the resource existence is already known; otherwise use `404` to avoid information leakage

### Insecure Direct Object Reference (IDOR) Prevention

- **Always verify the requesting user has access to the specific resource** — Don't trust client-supplied IDs
- Use indirect references (UUIDs, slugs) instead of sequential database IDs where practical
- Check resource ownership or role-based permissions before returning data

**Insecure:**

```python
@app.get("/api/documents/{doc_id}")
def get_document(doc_id: int):
    return db.get_document(doc_id)  # No authorization check
```

**Secure:**

```python
@app.get("/api/documents/{doc_id}")
def get_document(doc_id: int, current_user: User = Depends(get_current_user)):
    doc = db.get_document(doc_id)
    if doc.owner_id != current_user.id and not current_user.has_role("admin"):
        raise HTTPException(status_code=404)
    return doc
```

### Role-Based Access Control (RBAC)

- **Define roles with explicit permissions** — Document what each role can do
- Use the principle of least privilege — Start with no access and add permissions
- Separate roles for reading vs. writing vs. administering
- Regularly audit role assignments and permissions

### Attribute-Based Access Control (ABAC)

- For complex authorization needs, consider ABAC policies that evaluate user attributes, resource attributes, and context
- Use policy engines (e.g., Open Policy Agent, Casbin) for complex rules
- Keep policies declarative and auditable

### API Authorization

- **Validate authorization for every API endpoint** — Including internal and admin endpoints
- Scope API tokens/keys to minimum required permissions
- Implement rate limiting per user/role to prevent abuse
- Log all authorization failures for security monitoring

### Multi-Tenancy

- **Enforce tenant isolation at the data layer** — Every query should include a tenant filter
- Never allow cross-tenant data access without explicit authorization
- Validate tenant context on every request, not just at session creation
- Use separate database schemas or row-level security where possible

### Horizontal and Vertical Privilege Escalation Prevention

- **Horizontal:** Prevent users from accessing other users' resources at the same privilege level
- **Vertical:** Prevent users from performing actions above their privilege level
- Validate that admin endpoints cannot be accessed by manipulating URLs, parameters, or headers
- Test authorization with different user roles as part of development

## Language-Specific Notes

| Language              | Framework Guidance                                                                                                                   |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Python                | Use Django's permission system or Flask decorators. Use `casbin` for ABAC. Apply `@login_required` and custom permission decorators. |
| JavaScript/TypeScript | Use middleware chains (Express) or guards (NestJS). Use CASL for frontend authorization. Never trust client-side role checks alone.  |
| Java                  | Use Spring Security's `@PreAuthorize` and method-level security. Use `@RolesAllowed` annotations.                                    |
| Go                    | Use middleware for authorization checks. Consider Casbin for policy management. Apply checks before business logic in handlers.      |
