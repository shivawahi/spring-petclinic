# Deep-Dive — owner Module

**Date**: 2026-06-21
**Analyzed By**: ARCHITECT
**Status**: Draft

---

## Module Overview

**Purpose**: The largest and most feature-rich module. Manages the full lifecycle of owners,
their pets, pet types, and vet visits. All write paths in the application flow through this
module. It owns the primary aggregate root (`Owner`) and persists the entire owner→pet→visit
object graph via a single `OwnerRepository.save()` call.

**Path**: `src/main/java/org/springframework/samples/petclinic/owner/`

**Key Files**: 11 files

---

## Component Breakdown

| Component | File | Responsibility |
|-----------|------|----------------|
| `Owner` | `owner/Owner.java` | Aggregate root — owns pets, delegates visit adds |
| `Pet` | `owner/Pet.java` | Child entity — owns visits |
| `PetType` | `owner/PetType.java` | Reference data (Cat, Dog, etc.) |
| `Visit` | `owner/Visit.java` | Leaf entity — vet visit record |
| `OwnerController` | `owner/OwnerController.java` | HTTP CRUD for owners + paginated search |
| `PetController` | `owner/PetController.java` | HTTP CRUD for pets under an owner |
| `VisitController` | `owner/VisitController.java` | HTTP CRUD for visits under owner/pet |
| `OwnerRepository` | `owner/OwnerRepository.java` | Spring Data JPA — findByLastNameStartingWith, findById |
| `PetTypeRepository` | `owner/PetTypeRepository.java` | Spring Data JPA — findPetTypes (JPQL, ordered) |
| `PetValidator` | `owner/PetValidator.java` | Custom Spring `Validator` for Pet forms |
| `PetTypeFormatter` | `owner/PetTypeFormatter.java` | Spring `Formatter` — converts pet type name ↔ PetType object |

---

## Key Workflows

### Workflow 1: Create Owner

```mermaid
sequenceDiagram
  participant Browser
  participant OC as OwnerController
  participant Validator as Bean Validation
  participant OR as OwnerRepository
  participant DB

  Browser->>OC: GET /owners/new
  OC->>Browser: 200 owners/createOrUpdateOwnerForm (new Owner)

  Browser->>OC: POST /owners/new (firstName, lastName, address, city, telephone)
  OC->>Validator: validate(@Valid Owner)
  alt Validation errors
    Validator-->>OC: BindingResult has errors
    OC-->>Browser: 200 createOrUpdateOwnerForm (with errors)
  else Valid
    Validator-->>OC: no errors
    OC->>OR: save(owner)
    OR->>DB: INSERT owners
    DB-->>OR: generated id
    OR-->>OC: saved Owner
    OC-->>Browser: 302 redirect /owners/{id} + flash "New Owner Created"
  end
```

### Workflow 2: Search Owners (Paginated)

```mermaid
sequenceDiagram
  participant Browser
  participant OC as OwnerController
  participant OR as OwnerRepository
  participant DB

  Browser->>OC: GET /owners?lastName=Franklin&page=1
  OC->>OR: findByLastNameStartingWith("Franklin", PageRequest(0,5))
  OR->>DB: SELECT * FROM owners WHERE last_name LIKE 'Franklin%' LIMIT 5
  DB-->>OR: Page<Owner>
  OR-->>OC: Page<Owner>

  alt 0 results
    OC-->>Browser: 200 findOwners + BindingResult error "not found"
  else 1 result
    OC-->>Browser: 302 redirect /owners/{id}
  else many results
    OC->>OC: addPaginationModel(page, model, results)
    OC-->>Browser: 200 ownersList (currentPage, totalPages, listOwners)
  end
```

### Workflow 3: Add Pet to Owner

```mermaid
sequenceDiagram
  participant Browser
  participant PC as PetController
  participant PV as PetValidator
  participant OR as OwnerRepository
  participant PTR as PetTypeRepository
  participant DB

  Browser->>PC: GET /owners/{ownerId}/pets/new
  PC->>OR: findById(ownerId)
  PC->>PTR: findPetTypes()
  PTR->>DB: SELECT ptype FROM PetType ORDER BY name
  DB-->>PTR: List<PetType>
  PC-->>Browser: 200 pets/createOrUpdatePetForm (new Pet, types list)

  Browser->>PC: POST /owners/{ownerId}/pets/new (name, birthDate, type)
  PC->>PV: validate(pet)
  Note over PV: checks name not blank, type not null (if new), birthDate not null
  alt Duplicate name for same owner
    PC-->>Browser: 200 form with "duplicate" error
  else Birth date in future
    PC-->>Browser: 200 form with "typeMismatch.birthDate" error
  else Valid
    PC->>OR: owner.addPet(pet) then save(owner)
    OR->>DB: INSERT pets + UPDATE owners cascade
    DB-->>OR: ok
    OR-->>PC: saved Owner
    PC-->>Browser: 302 redirect /owners/{ownerId} + flash "New Pet has been Added"
  end
```

### Workflow 4: Book a Visit

```mermaid
sequenceDiagram
  participant Browser
  participant VC as VisitController
  participant OR as OwnerRepository
  participant DB

  Browser->>VC: GET /owners/{ownerId}/pets/{petId}/visits/new
  Note over VC: @ModelAttribute loadPetWithVisit runs first
  VC->>OR: findById(ownerId)
  OR->>DB: SELECT owner + pets + visits (EAGER)
  DB-->>OR: Owner with pets/visits
  VC->>VC: owner.getPet(petId) → pet
  VC->>VC: new Visit() (date defaults to tomorrow), pet.addVisit(visit)
  VC-->>Browser: 200 pets/createOrUpdateVisitForm (pet, owner, minVisitDate=tomorrow)

  Browser->>VC: POST /owners/{ownerId}/pets/{petId}/visits/new (date, description)
  VC->>VC: validate date is after today
  alt Date is today or past
    VC-->>Browser: 200 form with "typeMismatch.visitDate" error
  else Valid
    VC->>OR: owner.addVisit(petId, visit) then save(owner)
    OR->>DB: INSERT visits (cascade from pets)
    DB-->>OR: ok
    VC-->>Browser: 302 redirect /owners/{ownerId} + flash "Your visit has been booked"
  end
```

### Workflow 5: Update Owner (ID Mismatch Guard)

```mermaid
sequenceDiagram
  participant Browser
  participant OC as OwnerController
  participant OR as OwnerRepository
  participant DB

  Browser->>OC: POST /owners/{ownerId}/edit (form data)
  OC->>OC: validate(@Valid Owner)
  alt Validation errors
    OC-->>Browser: 200 form with errors
  else owner.getId() ≠ pathOwnerId
    OC-->>Browser: 302 redirect back to edit form + flash "Owner ID mismatch"
  else Valid and ID matches
    OC->>OC: owner.setId(ownerId)
    OC->>OR: save(owner)
    OR->>DB: UPDATE owners SET ...
    DB-->>OR: ok
    OC-->>Browser: 302 redirect /owners/{ownerId} + flash "Owner Values Updated"
  end
```

---

## Data Models

### Owner (`owners` table)

| Field | Type | Constraint | JPA | Description |
|-------|------|------------|-----|-------------|
| `id` (inherited) | `Integer` | PK auto | `@Id @GeneratedValue(IDENTITY)` | Surrogate key |
| `firstName` (inherited) | `String` | `@NotBlank @Size(max=30)` | `@Column(length=30)` | First name |
| `lastName` (inherited) | `String` | `@NotBlank @Size(max=30)` | `@Column(length=30)` | Last name |
| `address` | `String` | `@NotBlank` | `@Column` | Street address |
| `city` | `String` | `@NotBlank` | `@Column` | City |
| `telephone` | `String` | `@Pattern(\\d{10})` | `@Column` | 10-digit phone |
| `pets` | `List<Pet>` | CascadeType.ALL, FetchType.EAGER | `@OneToMany @JoinColumn(owner_id) @OrderBy("name")` | Owned pets |

### Pet (`pets` table)

| Field | Type | Constraint | JPA | Description |
|-------|------|------------|-----|-------------|
| `id` (inherited) | `Integer` | PK auto | `@Id @GeneratedValue(IDENTITY)` | Surrogate key |
| `name` (inherited) | `String` | `@NotBlank` (PetValidator) | `@Column` | Pet name |
| `birthDate` | `LocalDate` | not null (PetValidator) | `@Column @DateTimeFormat(yyyy-MM-dd)` | Birth date |
| `type` | `PetType` | not null if new (PetValidator) | `@ManyToOne @JoinColumn(type_id)` | Pet species |
| `visits` | `Set<Visit>` | CascadeType.ALL, FetchType.EAGER | `@OneToMany @JoinColumn(pet_id) @OrderBy("date ASC")` | Visit history (chronological) |

### PetType (`types` table)

| Field | Type | Constraint | JPA | Description |
|-------|------|------------|-----|-------------|
| `id` (inherited) | `Integer` | PK auto | `@Id @GeneratedValue(IDENTITY)` | Surrogate key |
| `name` (inherited) | `String` | `@NotBlank` | `@Column` | Type name (cat, dog, etc.) |

### Visit (`visits` table)

| Field | Type | Constraint | JPA | Description |
|-------|------|------------|-----|-------------|
| `id` (inherited) | `Integer` | PK auto | `@Id @GeneratedValue(IDENTITY)` | Surrogate key |
| `date` | `LocalDate` | must be future (VisitController) | `@Column(visit_date) @DateTimeFormat(yyyy-MM-dd)` | Appointment date — defaults to tomorrow |
| `description` | `String` | `@NotBlank` | `@Column` | Reason for visit |

### Aggregate Relationship

```mermaid
graph TD
  Owner -->|"@OneToMany CASCADE ALL EAGER\nowner_id"| Pet
  Pet -->|"@ManyToOne\ntype_id"| PetType
  Pet -->|"@OneToMany CASCADE ALL EAGER\npet_id ORDER BY date"| Visit
```

---

## Pattern Catalog

### Pattern 1: Aggregate-Root Save (Cascade ALL)

**Pattern**: `Owner` is the aggregate root. All mutations to `Pet` and `Visit` objects
are persisted by calling `ownerRepository.save(owner)` — never by saving `Pet` or `Visit`
directly. `CascadeType.ALL` propagates the save down the graph.

**Example** (`owner/VisitController.java:109`):

```java
// DO: Mutate through root, save once
owner.addVisit(petId, visit);
this.owners.save(owner);  // cascades to pets → visits

// DON'T: Save a child entity directly (no child repository exists)
// visitRepository.save(visit); // There is no VisitRepository — by design
```

### Pattern 2: @ModelAttribute Pre-Loading

**Pattern**: `@ModelAttribute` methods run before every `@GetMapping`/`@PostMapping` in
the same controller. Used to hydrate the bound object (Owner, Pet, Visit) from the
repository before binding form data onto it.

**Example** (`owner/OwnerController.java:65`):

```java
// DO: Use @ModelAttribute to load entity once, reused by all handler methods
@ModelAttribute("owner")
public Owner findOwner(@PathVariable(name = "ownerId", required = false) Integer ownerId) {
    return ownerId == null ? new Owner()
        : this.owners.findById(ownerId)
            .orElseThrow(() -> new IllegalArgumentException("Owner not found..."));
}

// DON'T: Repeat findById() in every handler method
@GetMapping("/owners/{ownerId}/edit")
public String initUpdateOwnerForm(int ownerId, Model model) {
    Owner owner = owners.findById(ownerId).orElseThrow(...);  // duplicated
    model.addAttribute("owner", owner);
    return "...";
}
```

### Pattern 3: Custom Spring Validator (PetValidator)

**Pattern**: `PetValidator` implements Spring's `Validator` interface (not Jakarta Bean
Validation annotations) to handle stateful rules (e.g., type is required only on new pets).
Registered via `@InitBinder` on the controller.

**Example** (`owner/PetValidator.java:37`, `owner/PetController.java:96`):

```java
// DO: Implement org.springframework.validation.Validator for conditional rules
public class PetValidator implements Validator {
    @Override
    public void validate(Object obj, Errors errors) {
        Pet pet = (Pet) obj;
        if (!StringUtils.hasText(pet.getName()))
            errors.rejectValue("name", "required");
        if (pet.isNew() && pet.getType() == null)   // conditional: only for new pets
            errors.rejectValue("type", "required");
        if (pet.getBirthDate() == null)
            errors.rejectValue("birthDate", "required");
    }
}

// DON'T: Use @NotNull on Pet.type — it would fail on edits where type is pre-populated
// @NotNull PetType type;  // breaks on update flow
```

### Pattern 4: Flash Attributes for Post-Redirect-Get Feedback

**Pattern**: All successful POST handlers use `RedirectAttributes.addFlashAttribute()` to
pass a success message across the redirect. The template reads `message` or `error` from
flash scope.

**Example** (`owner/OwnerController.java:85`):

```java
// DO: Use flash attributes for success/error messages across redirect
redirectAttributes.addFlashAttribute("message", "New Owner Created");
return "redirect:/owners/" + owner.getId();

// DON'T: Pass messages in URL query params (bookmarkable, leaks state)
return "redirect:/owners/" + owner.getId() + "?msg=created";
```

### Pattern 5: Paginated Queries via Spring Data Page/Pageable

**Pattern**: Both `OwnerController` and `VetController` use `Page<T>` + `Pageable` for
server-side pagination. Page size is hardcoded at 5.

**Example** (`owner/OwnerController.java:130`):

```java
// DO: Use PageRequest + Page for paginated queries
private Page<Owner> findPaginatedForOwnersLastName(int page, String lastname) {
    int pageSize = 5;
    Pageable pageable = PageRequest.of(page - 1, pageSize);
    return owners.findByLastNameStartingWith(lastname, pageable);
}

// DON'T: Load all records and paginate in memory
List<Owner> all = owners.findByLastNameStartingWith(lastname);
return all.subList((page-1)*5, page*5);  // O(n) load, wasteful
```

### Pattern 6: Formatter for Type Conversion (PetTypeFormatter)

**Pattern**: `PetTypeFormatter` converts a pet type name string from the form submission
into a `PetType` entity object (and back). Registered automatically with Spring MVC's
`ConversionService`.

**Example** (`owner/PetTypeFormatter.java` — inferred from usage in PetController):

```java
// DO: Implement org.springframework.format.Formatter for Spring MVC type conversion
public class PetTypeFormatter implements Formatter<PetType> {
    @Override
    public PetType parse(String text, Locale locale) throws ParseException {
        Collection<PetType> findPetTypes = this.petTypeRepository.findPetTypes();
        for (PetType type : findPetTypes) {
            if (type.getName().equals(text)) return type;
        }
        throw new ParseException("type not found: " + text, 0);
    }
    @Override
    public String print(PetType petType, Locale locale) {
        return petType.getName();
    }
}
```

### Pattern 7: @InitBinder — Disallow Binding of 'id'

**Pattern**: All controllers use `@InitBinder` to black-list the `id` field from web
binding. This prevents a user from setting entity IDs through the form submission.

**Example** (`owner/OwnerController.java:60`):

```java
// DO: Block id from web binding to prevent tampering
@InitBinder
public void setAllowedFields(WebDataBinder dataBinder) {
    dataBinder.setDisallowedFields("id", "*.id");
}

// DON'T: Omit @InitBinder — allows clients to set entity IDs in POST body
```

---

## Testing Patterns

### Controller Slice Tests (`@WebMvcTest`)

**Location**: `src/test/java/.../owner/OwnerControllerTests.java`, `PetControllerTests.java`, `VisitControllerTests.java`

**Pattern**: Spring MVC slice — loads only the web layer, mocks repositories with `@MockitoBean`.

```java
// DO: Use @WebMvcTest for controller-only tests — fast, no DB
@WebMvcTest(OwnerController.class)
class OwnerControllerTests {
    @Autowired MockMvc mockMvc;
    @MockitoBean OwnerRepository owners;

    @Test
    void processCreationFormHasErrors() throws Exception {
        mockMvc.perform(post("/owners/new")
                .param("firstName", "Joe")
                .param("lastName", "Bloggs")
                .param("city", "London"))
            .andExpect(status().isOk())
            .andExpect(model().attributeHasFieldErrors("owner", "address", "telephone"))
            .andExpect(view().name("owners/createOrUpdateOwnerForm"));
    }
}
```

### Repository Integration Tests (`@DataJpaTest`)

**Location**: `src/test/java/.../service/ClinicServiceTests.java`

**Pattern**: JPA slice — loads only JPA context, uses real H2 (or real MySQL/Postgres if
profile active). Each test runs in its own transaction, auto-rolled back.

```java
// DO: Use @DataJpaTest with @AutoConfigureTestDatabase(replace=NONE) for real-DB tests
@DataJpaTest
@AutoConfigureTestDatabase(replace = Replace.NONE)
class ClinicServiceTests {
    @Autowired OwnerRepository owners;

    @Test @Transactional
    void shouldInsertOwner() {
        Owner owner = new Owner();
        owner.setFirstName("Sam"); owner.setLastName("Schultz");
        owner.setAddress("4, Evans Street"); owner.setCity("Wollongong");
        owner.setTelephone("4444444444");
        this.owners.save(owner);
        assertThat(owner.getId()).isNotZero();
    }
}
```

---

## Entry Points

| Entry | Path | Method | Description |
|-------|------|--------|-------------|
| New owner form | `/owners/new` | GET | Display empty owner form |
| Create owner | `/owners/new` | POST | Validate + persist owner |
| Find owners | `/owners/find` | GET | Display search form |
| Search owners | `/owners` | GET | Paginated last-name search |
| Owner detail | `/owners/{ownerId}` | GET | Show owner + pets + visits |
| Edit owner form | `/owners/{ownerId}/edit` | GET | Load edit form |
| Update owner | `/owners/{ownerId}/edit` | POST | Validate + update owner |
| New pet form | `/owners/{ownerId}/pets/new` | GET | Display empty pet form |
| Add pet | `/owners/{ownerId}/pets/new` | POST | Validate + add pet to owner |
| Edit pet form | `/owners/{ownerId}/pets/{petId}/edit` | GET | Load pet edit form |
| Update pet | `/owners/{ownerId}/pets/{petId}/edit` | POST | Validate + update pet |
| New visit form | `/owners/{ownerId}/pets/{petId}/visits/new` | GET | Display visit form |
| Book visit | `/owners/{ownerId}/pets/{petId}/visits/new` | POST | Validate + book visit |

---

## Recommendations

1. **Introduce a service layer**: `OwnerController` currently contains pagination helper
   methods (`findPaginatedForOwnersLastName`, `addPaginationModel`). As requirements grow,
   extracting an `OwnerService` would isolate business rules from HTTP concerns and improve
   testability without `MockMvc`.

2. **Review EAGER fetching**: Both `Owner.pets` and `Pet.visits` use `FetchType.EAGER`.
   Loading a paginated owner list (`GET /owners`) will eagerly load all pets and all visits
   for every owner on the page. At current seed-data scale this is fine; at 500+ owners
   per page this becomes a performance risk.

3. **Page size should be configurable**: Page size is hardcoded to `5` in two places
   (`OwnerController`, `VetController`). Externalise to `application.properties` to allow
   environment-level tuning without code changes.

4. **No visit update/delete**: The current implementation only supports creating visits
   (`POST /visits/new`). There are no edit or delete endpoints for visits. This is a known
   scope limitation of the reference app.
