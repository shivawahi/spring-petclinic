# Requirements — Spring PetClinic

Date: 2026-06-21 | Author: DISCOVERY_ANALYST | Status: Draft
Sources: Brownfield codebase analysis (aire-brownfield-inspect + aire-brownfield-deep-dive, 2026-06-21)
Source documents: `context-project/architecture/current/00-system-overview.md`,
`01-model-deep-dive.md`, `02-owner-deep-dive.md`, `03-vet-deep-dive.md`, `04-system-deep-dive.md`

---

## Project Overview

Spring PetClinic is a Spring Boot 4.0.3 web application that implements a veterinary clinic
management system. It is a reference application demonstrating Spring ecosystem best practices.
The system manages owners, their pets, vet visit bookings, and a read-only veterinarian
directory. It is a layered MVC monolith backed by H2 (dev), MySQL, or PostgreSQL.

The application is production-deployable via Docker Compose or Kubernetes, GraalVM
native-image compatible, and fully internationalized (9 languages). It ships with a
comprehensive test pyramid including JUnit 5 MVC slice tests, JPA integration tests,
Testcontainers, and JMeter load tests.

This requirements document captures the **as-built functional scope** of the existing
application and the **enhancement opportunities and gaps** identified during brownfield
analysis. It serves as the input to `aire-brownfield-architecture` and downstream
build-cycle planning.

---

## Stakeholders & Roles

| Role | Description | Source |
|------|-------------|--------|
| Clinic Staff / Receptionist | Primary system user — registers owners, adds pets, books vet visits | Inferred from owner/PetController, VisitController — 2026-06-21 |
| Pet Owner / Clinic Customer | Beneficiary — their records are managed by clinic staff | Inferred from Owner entity, visit booking workflows — 2026-06-21 |
| API Consumer | Reads vet list via JSON endpoint `/vets` — system-to-system integration | Observed from VetController.showResourcesVetList() — 2026-06-21 |
| System Administrator / DevOps | Manages deployment (Docker, Kubernetes), monitors via Actuator | Observed from docker-compose.yml, k8s/, Actuator config — 2026-06-21 |
| Veterinarian | Referenced in the system (specialties, visit association) but not a system user | Observed from Vet entity, VetController — 2026-06-21 |

---

## Functional Scope

### 1. Owner Management

**Status**: In Scope (implemented)

**Requirements**:

- The system shall allow clinic staff to register a new owner with first name, last name,
  address, city, and telephone (10-digit). — Source: OwnerController.processCreationForm(),
  Owner entity — 2026-06-21
- The system shall validate all required owner fields before persisting; display inline
  field-level errors on failure. — Source: Owner bean validation, OwnerController — 2026-06-21
- The system shall allow clinic staff to search owners by last name (prefix match),
  paginated at 5 results per page. — Source: OwnerController.processFindForm(),
  OwnerRepository.findByLastNameStartingWith() — 2026-06-21
- The system shall auto-redirect to the owner detail page when a search returns exactly
  one result. — Source: OwnerController.processFindForm() single-result branch — 2026-06-21
- The system shall display a paginated owner list with navigation when search returns
  multiple results. — Source: OwnerController.addPaginationModel() — 2026-06-21
- The system shall allow clinic staff to view full owner details including all pets and
  their visit histories. — Source: OwnerController.showOwner(), Owner.getPets() EAGER — 2026-06-21
- The system shall allow clinic staff to edit owner contact information (first name,
  last name, address, city, telephone). — Source: OwnerController.processUpdateOwnerForm() — 2026-06-21
- The system shall guard against owner ID tampering on edit form submission. — Source:
  OwnerController ID mismatch check, @InitBinder disallowedFields("id") — 2026-06-21

**Open Items**:
- Owner deletion is not implemented in the current codebase — no DELETE endpoint exists
- Owner search is last-name prefix only — no first-name, phone, or address search

---

### 2. Pet Management

**Status**: In Scope (implemented)

**Requirements**:

- The system shall allow clinic staff to add a new pet to an existing owner, specifying
  name, birth date (past only), and pet type. — Source: PetController.processCreationForm(),
  PetValidator — 2026-06-21
- The system shall enforce that pet names are unique within an owner's pet list. — Source:
  Owner.addPet() duplicate-name guard, PetController — 2026-06-21
- The system shall require pet type selection only when creating a new pet (not when
  editing). — Source: PetValidator.validate() isNew() conditional — 2026-06-21
- The system shall allow clinic staff to edit a pet's name, birth date, and type. — Source:
  PetController.processUpdateForm() — 2026-06-21
- The system shall display all available pet types (from reference data) as a dropdown
  on pet creation/edit forms, sorted alphabetically. — Source: PetTypeRepository.findPetTypes()
  JPQL ORDER BY, PetTypeFormatter — 2026-06-21
- The system shall display a pet's full visit history on the owner detail page, sorted
  by visit date ascending. — Source: Pet.visits @OrderBy("date ASC") EAGER — 2026-06-21

**Open Items**:
- Pet deletion is not implemented — no DELETE endpoint exists
- Pet type management (adding/editing types) is not in scope — reference data is seed-only

---

### 3. Visit / Appointment Management

**Status**: In Scope — create only (no edit/delete implemented)

**Requirements**:

- The system shall allow clinic staff to book a new vet visit for a specific pet under
  a specific owner, with a date (must be in the future) and a description. — Source:
  VisitController.processNewVisitForm(), Visit.date defaulting to tomorrow — 2026-06-21
- The system shall default the visit date to tomorrow when the booking form is opened. — Source:
  Visit constructor (LocalDate.now().plusDays(1)) — 2026-06-21
- The system shall reject visit dates that are today or in the past with a validation
  error. — Source: VisitController date-after-today check — 2026-06-21
- The system shall require a non-blank description for every visit. — Source: Visit.description
  @NotBlank — 2026-06-21
- The system shall display a confirmation flash message after a visit is successfully booked
  and redirect to the owner detail page. — Source: VisitController flash attribute — 2026-06-21

**Open Items (Gaps)**:
- Visit editing is not implemented — no GET/POST `/visits/{id}/edit` endpoint
- Visit deletion is not implemented — no DELETE endpoint
- Visit-to-veterinarian assignment is not modelled — visits have no vet FK in the database

---

### 4. Veterinarian Directory

**Status**: In Scope — read-only (no create/edit/delete)

**Requirements**:

- The system shall display a paginated list of veterinarians (5 per page) including their
  names and specialties, accessible via `/vets.html`. — Source: VetController.showVetList(),
  findPaginated(), addPaginationModel() — 2026-06-21
- The system shall expose the full veterinarian list as a JSON collection at `/vets` for
  API consumers. — Source: VetController.showResourcesVetList() @ResponseBody — 2026-06-21
- The system shall cache the veterinarian list in memory (JCache + Caffeine) to minimise
  database load for this read-heavy, rarely-changing dataset. — Source: VetRepository
  @Cacheable("vets"), CacheConfiguration — 2026-06-21
- The system shall display each vet's specialties sorted alphabetically. — Source: Vet.getSpecialties()
  sorted stream — 2026-06-21

**Open Items (Gaps)**:
- Vet management (add, edit, deactivate) is not in scope
- Cache has no TTL — stale vet data persists until application restart
- No visit-to-vet assignment link exists in data model

---

### 5. Internationalization (i18n)

**Status**: In Scope (implemented)

**Requirements**:

- The system shall support 9 languages: English (default), German, Spanish, Farsi, Korean,
  Portuguese, Russian, Turkish. — Source: messages_*.properties bundles — 2026-06-21
- The system shall allow the active language to be changed via the `?lang=XX` URL parameter
  on any page. — Source: LocaleChangeInterceptor paramName="lang" — 2026-06-21
- The system shall persist the selected language for the duration of the user's HTTP session. — Source:
  SessionLocaleResolver — 2026-06-21
- All language bundles must maintain key consistency — no missing translations silently
  fall back without detection. — Source: I18nPropertiesSyncTest — 2026-06-21

---

### 6. System / Infrastructure

**Status**: In Scope (implemented)

**Requirements**:

- The system shall provide a welcome home page at `/`. — Source: WelcomeController — 2026-06-21
- The system shall expose Spring Boot Actuator endpoints for health, info, and metrics
  monitoring. — Source: application.properties management.endpoints.web.exposure.include=* — 2026-06-21
- The system shall support three database profiles: H2 (default/dev), MySQL (`mysql` profile),
  PostgreSQL (`postgres` profile). — Source: application-mysql.properties,
  application-postgres.properties — 2026-06-21
- The system shall be deployable via Docker Compose (MySQL 9.6 + PostgreSQL 18.3 services). — Source:
  docker-compose.yml — 2026-06-21
- The system shall be deployable to Kubernetes via the provided Deployment + NodePort
  manifests. — Source: k8s/petclinic.yml, k8s/db.yml — 2026-06-21
- The system shall be buildable as a GraalVM native image with correct runtime hints
  for classpath resources and serializable types. — Source: PetClinicRuntimeHints,
  native-maven-plugin — 2026-06-21

---

## Confirmed Out of Scope

- Owner deletion — Source: no DELETE endpoint observed — 2026-06-21
- Pet deletion — Source: no DELETE endpoint observed — 2026-06-21
- Visit editing — Source: no edit endpoint observed — 2026-06-21
- Visit deletion — Source: no DELETE endpoint observed — 2026-06-21
- Vet management (create/edit/deactivate) — Source: VetRepository is read-only (Repository<Vet,Integer>) — 2026-06-21
- Pet type management (CRUD) — Source: PetType is reference/seed data only — 2026-06-21
- Specialty management — Source: Specialty is reference/seed data only — 2026-06-21
- User authentication / authorization — Source: no Spring Security dependency in pom.xml — 2026-06-21
- Visit-to-veterinarian assignment — Source: no vet_id FK in visits table schema — 2026-06-21
- Reporting / analytics — Source: not implemented — 2026-06-21
- Email / notification — Source: not implemented — 2026-06-21

---

## Open Items (Unresolved)

| Item | Last Discussed | Impact |
|------|----------------|--------|
| Owner deletion — intentional omission or gap? | 2026-06-21 brownfield analysis | Medium — no way to remove erroneous owner records |
| Visit edit/delete — scope limitation or deliberate? | 2026-06-21 brownfield analysis | High — clinic staff cannot correct a wrongly booked visit |
| Actuator security — all endpoints exposed | 2026-06-21 brownfield analysis | Critical before internet-facing deployment |
| Cache TTL — vets cache has no eviction | 2026-06-21 brownfield analysis | Medium — stale vet data without restart |
| Page size hardcoded to 5 | 2026-06-21 brownfield analysis | Low — configuration-only change |
| No service layer — controllers talk directly to repositories | 2026-06-21 brownfield analysis | Medium — growth risk, testability constraint |
| Authentication / role-based access control | 2026-06-21 brownfield analysis | High — no RBAC exists; any user can edit any record |

---

## Non-Functional Requirements

| Category | Requirement | Source |
|----------|-------------|--------|
| Performance | Vet list must be served from cache after first load — no DB roundtrip on subsequent requests | VetRepository @Cacheable("vets") — 2026-06-21 |
| Performance | Owner + vet paginated queries use server-side paging (Page/Pageable) — no in-memory filtering | OwnerController, VetController — 2026-06-21 |
| Scalability | Application must be deployable to Kubernetes with liveness/readiness probes at /livez /readyz | k8s/petclinic.yml — 2026-06-21 |
| Reliability | Database schema managed via SQL init scripts, not Hibernate DDL auto — ddl-auto=none | application.properties — 2026-06-21 |
| Observability | All Actuator endpoints exposed in dev; must restrict to health+info in production | application.properties — 2026-06-21 |
| Security | Entity IDs must not be bindable from form submissions (@InitBinder disallowedFields) | All controllers — 2026-06-21 |
| Security | No authentication layer exists — must be added before production deployment | pom.xml — 2026-06-21 |
| Testability | Test coverage target ≥85% (JaCoCo configured) | pom.xml JaCoCo config — 2026-06-21 |
| Portability | Must build and run with Java 17 minimum | Maven enforcer plugin — 2026-06-21 |
| Portability | Must be buildable as GraalVM native image for sub-second startup | PetClinicRuntimeHints — 2026-06-21 |
| Internationalization | Must support 9 language locales switchable at runtime without restart | WebConfiguration, messages_*.properties — 2026-06-21 |
| Build | SBOM (CycloneDX) must be auto-generated on every build for supply chain transparency | pom.xml CycloneDX plugin — 2026-06-21 |

---

## Technical Constraints

- **Java 17 minimum** — enforced by Maven Enforcer plugin (cannot run on Java 11 or earlier)
- **Spring Boot 4.0.3** — parent POM; all starters must be compatible
- **Jakarta EE namespace** — Spring Boot 4 uses Jakarta EE 10 (not javax.*); any new dependency must be Jakarta-compatible
- **No raw SQL in application code** — Spring Data derived queries only; schema managed via SQL init scripts
- **open-in-view=false** — lazy associations must be loaded within transaction scope; controllers cannot rely on view-time lazy loading
- **nohttp-checkstyle** — all URLs in source code must use HTTPS; any http:// reference fails the build
- **Spring Java Format** — code formatting validated on `mvn validate`; contributors must run the formatter
- **@InitBinder id blacklist** — entity IDs must never be bindable from HTTP form submissions (all controllers enforce this)

---

## Integration Points

| System | Type | Direction | Notes |
|--------|------|-----------|-------|
| H2 (embedded) | Relational DB | Read/Write | Default profile — schema from `db/h2/schema.sql` |
| MySQL 9.6 | Relational DB | Read/Write | `mysql` profile — via Docker Compose or external |
| PostgreSQL 18.3 | Relational DB | Read/Write | `postgres` profile — via Docker Compose or external |
| Spring Boot Actuator | Monitoring | Outbound | Health, metrics, info, env at `/actuator/**` |
| Docker Compose | Orchestration | Outbound | MySQL + PostgreSQL containers for local dev |
| Kubernetes | Orchestration | Outbound | Deployment + NodePort Service in `k8s/` |
| GitHub Actions CI | CI/CD | Outbound | 6 workflows: maven, gradle, deploy+test, secrets, headers, markdown |
| CycloneDX SBOM | Security | Outbound | Auto-generated on build — supply chain transparency |

---

## 3Pillar Standards Applicable

| Standard | Source | Applicability |
|----------|--------|---------------|
| Java coding standards | context-house/ (not populated for Java — only React/TypeScript templates exist) | Must define Java/Spring coding standards for this project |
| TypeScript ESLint config | context-house/typescript/.eslintrc.json | Not applicable (no TypeScript in this project) |
| React coding standards | context-house/coding-standards-react.TEMPLATE.md | Not applicable (no React in this project) |
| Test coverage ≥85% | AIRE Build methodology standard | JaCoCo configured — must validate threshold |
| Git workflow | .ai/rules/git-workflow.md | Standard branch naming, conventional commits |
| Security scan | .github/workflows/secrets-scan.yml | Gitleaks on every PR |
| Markdown lint | .github/workflows/markdown-lint.yml, .githooks/pre-commit | Enforced pre-commit |

**Gap**: No 3Pillar Java/Spring coding standards are defined in `context-house/`. This should
be populated before Build Cycle 1 to ensure consistent style across engineering deliverables.

---

## Success Criteria

Based on brownfield analysis — this section will be refined with stakeholders:

1. **Existing functionality preserved** — all existing endpoints (owners, pets, visits, vets) continue to pass their current test suites after any enhancement
2. **Test coverage ≥85%** — JaCoCo threshold must be met on `mvn verify`
3. **All CI checks pass** — Maven build, secrets scan, markdown lint, headers check
4. **Production-safe configuration** — Actuator restricted, service layer introduced, security baseline in place
5. **Enhancement features** — specific features TBD per `aire-brownfield-architecture` output

---

## Timeline Signals

No external timeline documents were found in `context-solution/`. Timeline is TBD pending:

- Stakeholder review and approval of this requirements document
- `aire-brownfield-architecture` output defining target state
- `aire-build-cycles` decomposition into deliverable cycle scopes

---

## Value Metrics

| KPI | Baseline (As-Built) | Target After Enhancement |
|-----|--------------------|-----------------------|
| Functional completeness | 4 functional areas implemented; 0 auth; 0 vet management | TBD post architecture |
| Test coverage | JaCoCo configured, exact % pending `mvn verify` | ≥85% (AIRE standard) |
| Security posture | 0 auth/authz; Actuator fully exposed | Security layer + Actuator restricted |
| Architectural clarity | Direct controller→repository (no service layer) | Service layer introduced |
| Cache reliability | No TTL on vets cache | TTL configured (e.g., expireAfterWrite=10m) |

> KPI source: `methodology/AIRE-KPIs.md`
