# Architecture Diagrams — Spring PetClinic System Overview

> Extracted from `context-project/architecture/current/00-system-overview.md`
> **Analyzed By**: ARCHITECT | **Date**: 2026-06-21

---

## Diagram 1: System Architecture (Component Flow)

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

---

## Diagram 2: Domain Model (Class Hierarchy)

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

## Diagram 3: Data Model (Entity Relationship)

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
