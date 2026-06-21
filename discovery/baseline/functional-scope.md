# Functional Scope — Spring PetClinic

**Date**: 2026-06-21
**Author**: DISCOVERY_ANALYST
**Status**: Draft — Pending Principal Approval
**Source**: Brownfield codebase analysis (`aire-brownfield-inspect` + `aire-brownfield-deep-dive`)
**Companion**: `docs/requirements.md` (AI Native SDLC format for downstream workflows)

---

## Overview

Spring PetClinic is a veterinary clinic management system — a Spring Boot 4.0.3 reference
application managing owners, pets, visit bookings, and a read-only veterinarian directory.
The application is a layered MVC monolith with Thymeleaf server-side rendering, backed by
an H2 (dev), MySQL, or PostgreSQL relational database.

This document captures the **complete functional scope as observed in the existing codebase**,
serving as the AIRE Functional Scope artifact for stakeholder review and as the baseline from
which enhancement work will be scoped.

---

## Personas

### ACTOR-001: Clinic Staff / Receptionist

**Role**: The primary human actor. Uses the web application to manage the clinic's operational
records day-to-day.

**Goals**:
- Register new clients (owners) quickly
- Add pets to owner records and keep them current
- Book future vet visit appointments for specific pets
- Look up owner and pet records by last name
- Verify vet availability via the veterinarian directory

**Constraints**:
- Currently no authentication — any user with network access can perform any operation
- No role differentiation — there is no distinction between a receptionist and a manager
- Operates via web browser only; no mobile app

---

### ACTOR-002: Pet Owner / Clinic Customer

**Role**: Beneficiary of the records managed by clinic staff. Their personal details, pet
records, and visit history are stored in the system. They do not directly interact with the
application (no client-facing login portal exists).

**Goals**:
- Have accurate personal and pet information on file
- Have upcoming visit appointments correctly recorded

**Constraints**:
- No self-service access — all record management performed by clinic staff on their behalf

---

### ACTOR-003: API Consumer / Integrating System

**Role**: An external system or integration that reads veterinarian data programmatically.

**Goals**:
- Fetch the full veterinarian list with specialties as JSON (`GET /vets`)

**Constraints**:
- Read-only access to vet data only; no write access via API
- No authentication required (same network access model as the web UI)

---

### ACTOR-004: System Administrator / DevOps

**Role**: Responsible for deployment, configuration, and operational monitoring.

**Goals**:
- Deploy the application via Docker Compose (dev/test) or Kubernetes (production)
- Monitor application health, metrics, and environment via Spring Boot Actuator
- Run CI/CD pipelines (GitHub Actions) for build, test, and deployment validation

**Constraints**:
- Actuator currently fully exposed (`include=*`) — must be restricted before production
- Database profile selection is environment-driven (`spring.profiles.active`)

---

## Workflows

### Workflow 1: Register a New Owner

**Actor**: Clinic Staff (ACTOR-001)
**Entry point**: Navigation → "Find Owners" → "Add Owner" button → `/owners/new`

1. Staff opens the "New Owner" form.
2. Staff enters: first name, last name, address, city, telephone (10-digit).
3. System validates all fields — displays inline errors on any violation.
4. On success: system saves the owner record and redirects to the owner's detail page with
   a "New Owner Created" confirmation message.
5. On failure: system returns the form with field-level error indicators.

**Business Rules**:
- First name and last name: required, max 30 characters each
- Address and city: required
- Telephone: required, exactly 10 digits (`\d{10}`)
- Entity ID cannot be set via form submission (blocked by `@InitBinder`)

---

### Workflow 2: Search for an Owner

**Actor**: Clinic Staff (ACTOR-001)
**Entry point**: `/owners/find` → search form

1. Staff enters a last-name prefix (partial or full) and submits.
2. System performs a `LIKE 'prefix%'` query, paginated at 5 results per page.
3. **0 results**: system shows "not found" error on the search form.
4. **1 result**: system auto-redirects to that owner's detail page.
5. **Multiple results**: system shows a paginated list with navigation controls.

**Business Rules**:
- Search is last-name prefix-only — no first-name, address, or phone search
- Page size is fixed at 5 (hardcoded — enhancement opportunity)

---

### Workflow 3: View Owner Detail

**Actor**: Clinic Staff (ACTOR-001)
**Entry point**: Search result → `/owners/{ownerId}`

1. System loads the owner record with all pets (EAGER) and each pet's full visit history
   (EAGER, ordered by date ascending).
2. Staff can see: owner contact info, list of pets with birth dates and types, and all
   historical visits per pet with dates and descriptions.
3. Staff can navigate to: edit owner, add pet, edit pet, book visit.

---

### Workflow 4: Add a Pet to an Owner

**Actor**: Clinic Staff (ACTOR-001)
**Entry point**: Owner detail → "Add New Pet" → `/owners/{ownerId}/pets/new`

1. System pre-loads the owner and displays the pet form with a dropdown of all pet types
   (alphabetically sorted from reference data).
2. Staff enters: pet name, birth date (past dates only), pet type (required for new pets).
3. System validates:
   - Name is not blank
   - Name is unique within this owner's existing pets
   - Type is selected (required for new, optional for edit)
   - Birth date is provided
4. On success: system saves the pet via the owner aggregate root (cascade) and redirects to
   the owner detail with "New Pet has been Added" message.
5. On failure: form re-displayed with errors.

**Business Rules**:
- Pet name must be unique per owner (duplicate check enforced in `Owner.addPet()`)
- Pet type is required on creation but not enforced on edit (stateful `PetValidator`)
- Birth date must be provided; future dates may be rejected by the date type binding

---

### Workflow 5: Edit a Pet

**Actor**: Clinic Staff (ACTOR-001)
**Entry point**: Owner detail → pet row → "Edit Pet" → `/owners/{ownerId}/pets/{petId}/edit`

1. System loads the owner and pet, pre-populates the edit form.
2. Staff modifies name, birth date, and/or type.
3. On success: updated via owner aggregate root cascade.
4. On failure: form re-displayed with errors.

**Business Rules**:
- Same as Workflow 4 except pet type is not required on edit (PetValidator isNew() conditional)

---

### Workflow 6: Book a Vet Visit

**Actor**: Clinic Staff (ACTOR-001)
**Entry point**: Owner detail → pet row → "Add Visit" → `/owners/{ownerId}/pets/{petId}/visits/new`

1. System loads the owner and target pet. Creates a new `Visit` with `date` defaulting to
   tomorrow. Adds it tentatively to the pet's visit list.
2. Form is displayed with: pet name, owner name, and the minimum visit date (tomorrow).
3. Staff enters a date (must be future) and a description.
4. System validates:
   - Date must be strictly after today
   - Description must not be blank
5. On success: visit saved via cascade through owner → pet → visits. Redirects to owner
   detail with "Your visit has been booked" message.
6. On failure: form re-displayed with errors.

**Business Rules**:
- Visit date must be tomorrow or later (strictly after `LocalDate.now()`)
- Description is required
- No veterinarian assignment — visits are not linked to a specific vet

---

### Workflow 7: Browse Veterinarian Directory (HTML)

**Actor**: Clinic Staff (ACTOR-001)
**Entry point**: Navigation → "Veterinarians" → `/vets.html`

1. System serves the vet list from cache (Caffeine JCache — no DB roundtrip after first load).
2. Displays a paginated list (5 per page) of vets with names and specialties (alphabetically
   sorted per vet).
3. Staff can navigate between pages.

---

### Workflow 8: Fetch Vet List as JSON

**Actor**: API Consumer (ACTOR-003)
**Entry point**: `GET /vets` (HTTP Accept: application/json)

1. System returns all vets as a JSON array (served from cache after first load).
2. Response includes: id, firstName, lastName, specialties[].

---

### Workflow 9: Change Display Language

**Actor**: Any authenticated user (ACTOR-001 or ACTOR-002)
**Entry point**: Any page + `?lang=XX` query parameter

1. User appends `?lang=de` (or any supported locale code) to any URL.
2. System's `LocaleChangeInterceptor` detects the `lang` parameter.
3. `SessionLocaleResolver` stores the new locale in the HTTP session.
4. All subsequent requests in the same session render in the chosen language.

**Supported locales**: `en` (default), `de`, `es`, `fa`, `ko`, `pt`, `ru`, `tr`

---

## Business Rules

| ID | Rule | Enforced By | Source |
|----|------|-------------|--------|
| BR-001 | Visit date must be strictly after today (minimum: tomorrow) | VisitController date validation | 02-owner-deep-dive.md |
| BR-002 | Pet name must be unique within an owner's pets | Owner.addPet() duplicate-name guard | 02-owner-deep-dive.md |
| BR-003 | Pet type is required when creating a new pet; optional when editing | PetValidator.isNew() conditional | 02-owner-deep-dive.md |
| BR-004 | Owner telephone must be exactly 10 digits | Owner.telephone @Pattern(\\d{10}) | 02-owner-deep-dive.md |
| BR-005 | Owner first name and last name are required; max 30 characters each | Person @NotBlank @Size(max=30) | 01-model-deep-dive.md |
| BR-006 | Visit description cannot be blank | Visit.description @NotBlank | 02-owner-deep-dive.md |
| BR-007 | Owner address and city are required | Owner @NotBlank | 02-owner-deep-dive.md |
| BR-008 | Entity IDs cannot be set via form submissions | @InitBinder setDisallowedFields("id") on all controllers | 02-owner-deep-dive.md |
| BR-009 | Vet data is served from in-memory cache; changes to vet records in DB require application restart to reflect | VetRepository @Cacheable, no TTL | 03-vet-deep-dive.md |
| BR-010 | All language bundle files must have the same keys as the default English bundle | I18nPropertiesSyncTest | 04-system-deep-dive.md |

---

## Feature Inventory

| Feature | Status | Functional Areas Covered |
|---------|--------|--------------------------|
| Owner Registration | ✅ Implemented | Workflow 1 |
| Owner Search (paginated) | ✅ Implemented | Workflow 2 |
| Owner Detail View | ✅ Implemented | Workflow 3 |
| Owner Edit | ✅ Implemented | Workflow 3 |
| Owner Delete | ❌ Not implemented | — |
| Pet Creation | ✅ Implemented | Workflow 4 |
| Pet Edit | ✅ Implemented | Workflow 5 |
| Pet Delete | ❌ Not implemented | — |
| Visit Booking (create) | ✅ Implemented | Workflow 6 |
| Visit Edit | ❌ Not implemented | — |
| Visit Delete | ❌ Not implemented | — |
| Vet Directory (HTML, paginated) | ✅ Implemented | Workflow 7 |
| Vet Directory (JSON API) | ✅ Implemented | Workflow 8 |
| Vet Management (CRUD) | ❌ Not implemented | — |
| Pet Type Management | ❌ Not implemented | — |
| Internationalization (9 locales) | ✅ Implemented | Workflow 9 |
| User Authentication | ❌ Not implemented | — |
| Role-Based Access Control | ❌ Not implemented | — |
| Visit-to-Vet Assignment | ❌ Not implemented | — |

---

## Gaps and Enhancement Opportunities

The following gaps were identified during brownfield analysis. These are candidates for future
build cycles.

| Gap | Severity | Type | Impact |
|-----|----------|------|--------|
| No authentication or authorization | High | Missing feature | Any user can modify any record; not production-safe |
| No service layer — controllers talk to repositories directly | Medium | Architecture | Growing business logic will accrete into controllers |
| Actuator fully exposed (`include=*`) | High | Security | `/actuator/env`, `/actuator/heapdump` accessible without auth |
| No cache TTL on vets cache | Medium | Configuration | Stale vet data persists indefinitely without restart |
| Visit edit and delete not implemented | High | Missing feature | Clinic staff cannot correct erroneously booked visits |
| Owner and pet delete not implemented | Medium | Missing feature | No way to remove incorrect or inactive records |
| Visit not linked to a veterinarian | Medium | Data model gap | Cannot report or filter visits by attending vet |
| Page size hardcoded to 5 | Low | Configuration | Cannot tune list size without code change |
| No Java/Spring coding standards in context-house/ | Medium | Process | Engineering standards undefined for this project |
| EAGER fetch on Owner→Pets→Visits | Medium | Performance | All pets and visits loaded on every owner query; risk at scale |
| No @ControllerAdvice for domain exceptions | Low | Architecture | IllegalArgumentException (entity not found) returns raw 500 |

---

## Technical Architecture Summary

**Architecture style**: Layered Monolith (MVC)

| Layer | Technology | Notes |
|-------|-----------|-------|
| Presentation | Spring MVC + Thymeleaf | Server-side HTML rendering; Post-Redirect-Get pattern |
| Domain | JPA entities (Owner, Pet, Visit, Vet, Specialty, PetType) | Owner is aggregate root; cascade ALL through pet→visit |
| Data Access | Spring Data JPA repositories | No service layer — controllers call repos directly |
| Cache | JCache (Caffeine) | Vets list only; no TTL |
| Database | H2 / MySQL / PostgreSQL | Profile-driven; schema managed via SQL init scripts |
| i18n | Spring MVC MessageSource + SessionLocaleResolver | 9 bundles |
| Build | Maven (primary) + Gradle (alternative) | Java 17 minimum |
| Deployment | Docker Compose / Kubernetes | GraalVM native image supported |

---

## Value Metrics

| KPI | Current Baseline | Target |
|-----|-----------------|--------|
| Functional coverage | 9 of 20 possible features implemented (45%) | 100% of prioritised features per build cycles |
| Security posture | 0 authentication, 0 authorization | Authentication + Actuator restricted |
| Test coverage | JaCoCo configured, threshold TBD | ≥85% (AIRE Build standard) |
| Architectural layering | 2 layers (controller → repository) | 3 layers (controller → service → repository) |
| Cache TTL | None (eternal) | TTL configured (e.g., expireAfterWrite=10m) |

> KPI source: `methodology/AIRE-KPIs.md`

---

## Next Steps

This document is a proposal for Principal review. Upon approval:

1. Run `aire-brownfield-architecture` to design the target-state architecture (service layer,
   security, cache TTL, API structure)
2. Run `aire-brownfield-patterns` to compare existing patterns against project rulebook and
   define enhancement coding standards
3. Run `aire-build-cycles` to scope and sequence build cycles from the gap list above
