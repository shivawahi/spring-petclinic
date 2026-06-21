# System Overview - Spring PetClinic

**Date**: 2026-06-21
**Analyzed By**: ARCHITECT
**Status**: Draft

---

## Executive Summary

Spring PetClinic is a Spring Boot 4.0.3 web application demonstrating best practices for the
Spring ecosystem. It implements a veterinary clinic management system — managing owners, pets,
visits, and veterinarians — as a layered MVC monolith backed by an embedded or external
relational database. The application is a reference implementation: production-deployable via
Docker Compose or Kubernetes, with multi-database support (H2, MySQL, PostgreSQL) and
GraalVM native-image compatibility.

---

## System Architecture

### Architecture Diagram

```mermaid
flowchart TB
  subgraph Client["Browser / API Client"]
    Browser[Web Browser]
    APIClient[REST Client]
  end

  subgraph App["Spring Boot Application (port 8080)"]
    subgraph Web["Presentation Layer (Spring MVC + Thymeleaf)"]
      WC[WelcomeController\n/]
      OC[OwnerController\n/owners/**]
      PC[PetController\n/owners/{id}/pets/**]
      VC[VisitController\n/owners/{id}/pets/{id}/visits/**]
      VetC[VetController\n/vets, /vets.html]
      CC[CrashController\n/oups]
    end

    subgraph Infra["System / Infrastructure"]
      Cache[CacheConfiguration\nJCache + Caffeine]
      I18n[WebConfiguration\nLocale Interceptor]
      Hints[PetClinicRuntimeHints\nGraalVM]
    end

    subgraph Domain["Domain Layer (JPA Entities)"]
      Owner[Owner]
      Pet[Pet]
      Visit[Visit]
      PetType[PetType]
      Vet[Vet]
      Specialty[Specialty]
      BaseEntity[BaseEntity\nNamedEntity\nPerson]
    end

    subgraph Data["Data Access Layer (Spring Data JPA)"]
      OR[OwnerRepository\nJpaRepository]
      PTR[PetTypeRepository]
      VR[VetRepository\nRepository + @Cacheable]
    end

    subgraph Cross["Cross-Cutting"]
      Actuator[Spring Boot Actuator\n/actuator/**]
      Validation[Bean Validation\nJakarta + PetValidator]
    end
  end

  subgraph DB["Database (Profile-Driven)"]
    H2[(H2 — default/dev)]
    MySQL[(MySQL 9.6)]
    Postgres[(PostgreSQL 18.3)]
  end

  subgraph Infra2["Infrastructure"]
    Docker[Docker Compose]
    K8s[Kubernetes]
  end

  Browser -->|HTTP GET/POST| WC
  Browser -->|HTTP GET/POST| OC
  Browser -->|HTTP GET/POST| PC
  Browser -->|HTTP GET/POST| VC
  Browser -->|HTML| VetC
  APIClient -->|JSON GET| VetC

  OC --> OR
  PC --> OR
  PC --> PTR
  VC --> OR
  VetC --> VR

  OR --> Owner
  OR --> Pet
  PTR --> PetType
  VR --> Vet

  Owner --> Pet
  Pet --> Visit
  Pet --> PetType
  Vet --> Specialty

  Data -->|JDBC/JPA| H2
  Data -->|JDBC/JPA| MySQL
  Data -->|JDBC/JPA| Postgres

  Docker --> MySQL
  Docker --> Postgres
  K8s --> App
```

### Architecture Style

**Layered Monolith** (MVC pattern, no separate service layer)

- **Presentation**: Spring MVC controllers + Thymeleaf server-side rendering
- **Domain**: JPA entities with embedded validation and business logic
- **Data Access**: Spring Data JPA repositories (derived query methods)
- **Notable**: No service layer — controllers interact with repositories directly. Domain objects (Owner, Pet) carry lightweight business logic (addPet, addVisit, getPet lookups).

---

## Technology Stack

| Category | Technology | Version | Notes |
|----------|------------|---------|-------|
| Language | Java | 17 | LTS, minimum enforced by Maven |
| Framework | Spring Boot | 4.0.3 | Parent POM |
| Web | Spring MVC (`spring-boot-starter-webmvc`) | 4.0.3 | Server-side MVC |
| Templating | Thymeleaf (`spring-boot-starter-thymeleaf`) | 4.0.3 | HTML mode |
| Persistence | Spring Data JPA (`spring-boot-starter-data-jpa`) | 4.0.3 | Hibernate ORM |
| Validation | Jakarta Bean Validation (`spring-boot-starter-validation`) | 4.0.3 | + custom `PetValidator` |
| Cache | Caffeine (JCache) (`spring-boot-starter-cache`) | 4.0.3 | JCache API, stats via JMX |
| Database (dev) | H2 | runtime | Embedded, schema/data SQL scripts |
| Database (prod) | MySQL | 9.6 (Docker) | `application-mysql.properties` |
| Database (prod) | PostgreSQL | 18.3 (Docker) | `application-postgres.properties` |
| Monitoring | Spring Boot Actuator | 4.0.3 | All endpoints exposed (dev only) |
| Hot Reload | Spring Boot DevTools | 4.0.3 | Dev-only, optional dependency |
| Frontend CSS | Bootstrap | 5.3.8 | Via WebJars |
| Frontend Icons | Font Awesome | 4.7.0 | Via WebJars |
| Native Image | GraalVM native-maven-plugin | 4.0.3 | `PetClinicRuntimeHints` |
| Build (primary) | Maven (`mvnw`) | Spring Boot parent | Wrapper included |
| Build (alt) | Gradle (`gradlew`) | — | Alternative build |
| Code Quality | Spring Java Format | 0.0.47 | Validates on `mvn validate` |
| Code Quality | Checkstyle + nohttp | 12.3.1 / 0.0.11 | HTTP-link checker |
| Test Coverage | JaCoCo | 0.8.14 | Reports on `prepare-package` |
| Testing | JUnit 5 + Spring Boot Test | 4.0.3 | Unit + MVC slice tests |
| Testing | Testcontainers | — | MySQL + Docker integration tests |
| Load Testing | JMeter | — | `src/test/jmeter/petclinic_test_plan.jmx` |
| Containerization | Docker Compose | — | MySQL + PostgreSQL services |
| Orchestration | Kubernetes | — | `k8s/petclinic.yml` + `k8s/db.yml` |
| SBOM | CycloneDX Maven Plugin | 4.0.3 | Auto-generates CycloneDX SBOM |

---

## Module Overview

| Module/Package | Path | Responsibility | Key Dependencies |
|----------------|------|----------------|-----------------|
| **Root** | `petclinic/` | Application bootstrap, GraalVM hints | Spring Boot |
| **model** | `petclinic/model/` | Shared JPA base classes: `BaseEntity`, `NamedEntity`, `Person` | Jakarta Persistence |
| **owner** | `petclinic/owner/` | Owner, Pet, PetType, Visit entities; CRUD controllers + repositories | model, Spring Data JPA |
| **vet** | `petclinic/vet/` | Vet, Specialty entities; paginated list + JSON endpoint; cached repository | model, Spring Cache |
| **system** | `petclinic/system/` | Cache config, i18n/locale interceptor, crash test controller, welcome page | Spring Cache, Spring MVC |

### Domain Model Hierarchy

```mermaid
classDiagram
  class BaseEntity {
    +Integer id
    +boolean isNew()
  }
  class NamedEntity {
    +String name
  }
  class Person {
    +String firstName
    +String lastName
  }
  class Owner {
    +String address
    +String city
    +String telephone
    +List~Pet~ pets
    +addPet(Pet)
    +addVisit(Integer, Visit)
    +getPet(String)
    +getPet(Integer)
  }
  class Pet {
    +String name
    +LocalDate birthDate
    +PetType type
    +List~Visit~ visits
    +addVisit(Visit)
  }
  class PetType {
    +String name
  }
  class Visit {
    +LocalDate date
    +String description
  }
  class Vet {
    +Set~Specialty~ specialties
    +getNrOfSpecialties()
  }
  class Specialty {
    +String name
  }

  BaseEntity <|-- NamedEntity
  NamedEntity <|-- Person
  Person <|-- Owner
  BaseEntity <|-- Pet
  NamedEntity <|-- PetType
  BaseEntity <|-- Visit
  Person <|-- Vet
  NamedEntity <|-- Specialty

  Owner "1" --> "*" Pet : owns
  Pet "1" --> "*" Visit : has
  Pet "*" --> "1" PetType : of type
  Vet "*" --> "*" Specialty : has
```

---

## Entry Points

| Type | Path / Command | Description |
|------|----------------|-------------|
| HTTP | `PetClinicApplication.main()` → port 8080 | Main Spring Boot entry point |
| Web GET | `GET /` | Welcome page (`WelcomeController`) |
| Web GET/POST | `GET|POST /owners/**` | Owner CRUD + search (`OwnerController`) |
| Web GET/POST | `GET|POST /owners/{id}/pets/**` | Pet CRUD (`PetController`) |
| Web GET/POST | `GET|POST /owners/{id}/pets/{id}/visits/**` | Visit CRUD (`VisitController`) |
| Web GET | `GET /vets.html` | Paginated vet list HTML (`VetController`) |
| JSON GET | `GET /vets` | All vets as JSON (`VetController`) |
| Web GET | `GET /oups` | Deliberate error trigger (`CrashController`) |
| Actuator | `GET /actuator/**` | All actuator endpoints (monitoring) |
| CLI/Maven | `./mvnw spring-boot:run` | Run via Maven wrapper |
| CLI/Gradle | `./gradlew bootRun` | Run via Gradle wrapper |

---

## Data Model

```mermaid
erDiagram
  OWNERS {
    int id PK
    varchar first_name
    varchar last_name
    varchar address
    varchar city
    varchar telephone
  }
  PETS {
    int id PK
    varchar name
    date birth_date
    int type_id FK
    int owner_id FK
  }
  TYPES {
    int id PK
    varchar name
  }
  VISITS {
    int id PK
    int pet_id FK
    date visit_date
    varchar description
  }
  VETS {
    int id PK
    varchar first_name
    varchar last_name
  }
  SPECIALTIES {
    int id PK
    varchar name
  }
  VET_SPECIALTIES {
    int vet_id FK
    int specialty_id FK
  }

  OWNERS ||--o{ PETS : "owns"
  PETS }o--|| TYPES : "is of"
  PETS ||--o{ VISITS : "has"
  VETS ||--o{ VET_SPECIALTIES : "has"
  SPECIALTIES ||--o{ VET_SPECIALTIES : "assigned to"
```

---

## External Dependencies

### Maven Dependencies (Key Runtime)

| Artifact | Purpose |
|----------|---------|
| `spring-boot-starter-webmvc` | HTTP server + Spring MVC |
| `spring-boot-starter-data-jpa` | Hibernate ORM + Spring Data repositories |
| `spring-boot-starter-thymeleaf` | Server-side HTML templating |
| `spring-boot-starter-validation` | Bean Validation (Jakarta) |
| `spring-boot-starter-cache` | Spring Cache abstraction |
| `spring-boot-starter-actuator` | Health, metrics, info endpoints |
| `caffeine` | JCache implementation (Caffeine) |
| `h2` | Embedded database (dev profile) |
| `mysql-connector-j` | MySQL JDBC driver |
| `postgresql` | PostgreSQL JDBC driver |
| `bootstrap` (WebJar) | CSS framework 5.3.8 |
| `font-awesome` (WebJar) | Icon library 4.7.0 |

### External Services

| Service | Purpose | Integration |
|---------|---------|-------------|
| MySQL 9.6 | Production database (optional) | JDBC via `spring.profiles.active=mysql` |
| PostgreSQL 18.3 | Production database (optional) | JDBC via `spring.profiles.active=postgres` |
| Docker Compose | Local dev orchestration | `docker-compose.yml` |
| Kubernetes | Production orchestration | `k8s/petclinic.yml`, `k8s/db.yml` |

---

## Design References (Legacy Documentation)

`context-project/` files are unpopulated AIRE Build templates (all placeholders).
No pre-existing client architecture diagrams, design docs, or specification files were found
in `context-project/`. Analysis is based entirely on the source code.

| File | Type | Description | Relevance |
|------|------|-------------|-----------|
| `context-project/BOM.md` | Template | Bill of Materials — unpopulated | N/A |
| `context-project/PROJECT-KICKOFF-CHECKLIST.md` | Template | Kickoff checklist — unpopulated | N/A |

---

## Test Infrastructure

| Type | Location | Framework | Details |
|------|----------|-----------|---------|
| Unit — MVC Slice | `src/test/java/.../owner/` | JUnit 5, `@WebMvcTest` | OwnerController, PetController, VisitController, PetTypeFormatter, PetValidator tests |
| Unit — Domain | `src/test/java/.../model/ValidatorTests.java` | JUnit 5 + Hibernate Validator | Bean validation tests |
| Unit — Vet | `src/test/java/.../vet/VetControllerTests.java` | JUnit 5, `@WebMvcTest` | Vet list, JSON endpoint |
| Integration — Full | `src/test/java/.../PetClinicIntegrationTests.java` | Spring Boot Test, H2 | Full application context |
| Integration — MySQL | `src/test/java/.../MySqlIntegrationTests.java` | Testcontainers, MySQL | Real MySQL container |
| Integration — Postgres | `src/test/java/.../PostgresIntegrationTests.java` | Testcontainers, PostgreSQL | Real PostgreSQL container |
| Service/Repository | `src/test/java/.../service/ClinicServiceTests.java` | JUnit 5 | Repository-level tests |
| I18n | `src/test/java/.../system/I18nPropertiesSyncTest.java` | JUnit 5 | Message bundle consistency |
| Load | `src/test/jmeter/petclinic_test_plan.jmx` | JMeter | HTTP load test plan |
| Coverage | JaCoCo (`pom.xml`) | JaCoCo 0.8.14 | Reports generated at `prepare-package` |

---

## Configuration

| File | Purpose |
|------|---------|
| `src/main/resources/application.properties` | Default config: H2 profile, Thymeleaf, JPA, Actuator, i18n |
| `src/main/resources/application-mysql.properties` | MySQL datasource override (profile: `mysql`) |
| `src/main/resources/application-postgres.properties` | PostgreSQL datasource override (profile: `postgres`) |
| `src/main/resources/db/h2/schema.sql` | H2 DDL |
| `src/main/resources/db/h2/data.sql` | H2 seed data |
| `src/main/resources/db/mysql/schema.sql` | MySQL DDL |
| `src/main/resources/db/postgres/schema.sql` | PostgreSQL DDL |
| `src/main/resources/messages/messages*.properties` | i18n bundles (en, de, es, fa, ko, pt, ru, tr) |
| `docker-compose.yml` | Local MySQL + PostgreSQL services |
| `k8s/petclinic.yml` | Kubernetes Deployment + NodePort Service |
| `k8s/db.yml` | Kubernetes database manifests |
| `pom.xml` | Maven build — Spring Boot 4.0.3, Java 17, JaCoCo, Checkstyle |
| `build.gradle` | Gradle alternative build |

---

## Key Observations

### Strengths

- **Package-by-feature**: `owner`, `vet`, `system` packages are self-contained — clear module boundaries
- **Spring Data derived queries**: `findByLastNameStartingWith` and `findById` — no raw SQL in application code
- **Multi-database support**: H2 for dev, MySQL/PostgreSQL for prod, all via Spring profiles
- **JCache + Caffeine**: `vets` cache with JMX statistics — appropriate for a read-heavy, rarely-changing dataset
- **Pagination built in**: both `OwnerController` and `VetController` use `Page<T>` + `Pageable`
- **Comprehensive test pyramid**: unit (WebMvcTest), service-level, integration (Testcontainers), i18n consistency, load (JMeter)
- **GraalVM native image ready**: `PetClinicRuntimeHints` and `native-maven-plugin` configured
- **i18n**: 9 language bundles (en, de, es, fa, ko, pt, ru, tr); locale switchable via `?lang=XX`
- **CycloneDX SBOM**: auto-generated on build for supply chain transparency
- **CI/CD**: GitHub Actions workflows for Maven, Gradle, deploy-and-test-cluster, secrets scanning

### Areas of Concern

- **No service layer**: Controllers talk directly to repositories. As business logic grows, this will cause controllers to accrete domain logic, violating separation of concerns.
- **Actuator fully exposed**: `management.endpoints.web.exposure.include=*` — exposes all endpoints including `/actuator/env`, `/actuator/shutdown`. Fine for dev/testing, **must be locked down before production**.
- **EAGER fetch on Owner→Pets**: `@OneToMany(fetch = FetchType.EAGER)` in `Owner.java` — loads all pets every time an owner is loaded. Acceptable at current scale; may become a performance issue with large pet lists.
- **`open-in-view=false`**: Correct production setting, but all lazy associations must be explicitly initialized within transaction boundaries — needs care if service layer is introduced later.

### Technical Debt

- **Missing service layer**: Introducing a `ClinicService` or per-module service classes would decouple business logic from HTTP concerns and make unit testing without web context easier.
- **Actuator security**: Must add endpoint security config (Spring Security or actuator roles) before any internet-facing deployment.
- **Vet cache invalidation**: `@Cacheable("vets")` has no eviction policy defined — stale vet data will persist until app restart unless explicitly evicted.
- **HTTP URLs in source**: `nohttp-checkstyle` enforces HTTPS links in code — any `http://` reference will fail the build (enforced, not just flagged).

---

## Value Metrics

| KPI | Baseline (Observed) | Target / Notes |
|-----|--------------------|--------------------|
| Architectural clarity (packages) | Package-by-feature, 5 packages | Maintain; no cross-package coupling detected |
| Test coverage (tool) | JaCoCo configured, exact % pending `mvn verify` | Target ≥85% per AIRE Build standard |
| Multi-DB support | 3 databases (H2, MySQL, PostgreSQL) | 100% — already achieved via profiles |
| Build reproducibility | `outputTimestamp` set in pom.xml | Reproducible builds enabled |
| CI pipeline coverage | 6 GitHub Actions workflows | Maven, Gradle, deploy, secrets, headers, markdown |

> KPI source: `methodology/AIRE-KPIs.md`
