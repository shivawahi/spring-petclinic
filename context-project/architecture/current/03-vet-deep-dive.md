# Deep-Dive — vet Module

**Date**: 2026-06-21
**Analyzed By**: ARCHITECT
**Status**: Draft

---

## Module Overview

**Purpose**: Manages veterinarian profiles and their specialties. Exposes two endpoints:
a paginated HTML list (`/vets.html`) and a JSON collection endpoint (`/vets`). The vet list
is cached with JCache + Caffeine — the only cached data in the system. Vets are read-only
from the UI perspective; no create/update/delete flows exist for vets in this application.

**Path**: `src/main/java/org/springframework/samples/petclinic/vet/`

**Key Files**: 6 files

---

## Component Breakdown

| Component | File | Responsibility |
|-----------|------|----------------|
| `Vet` | `vet/Vet.java` | Entity — vet with M:N specialties; XML/JSON marshaling support |
| `Specialty` | `vet/Specialty.java` | Reference data entity — vet specialty (e.g., dentistry, surgery) |
| `Vets` | `vet/Vets.java` | Wrapper POJO — `@XmlRootElement` list of Vet for JSON/XML serialization |
| `VetController` | `vet/VetController.java` | Two endpoints: HTML paginated list + JSON collection |
| `VetRepository` | `vet/VetRepository.java` | Spring Data `Repository<Vet, Integer>` with `@Cacheable` |
| `package-info.java` | `vet/package-info.java` | Package-level Javadoc |

---

## Key Workflows

### Workflow 1: Paginated Vet List (HTML)

```mermaid
sequenceDiagram
  participant Browser
  participant VetC as VetController
  participant VR as VetRepository
  participant Cache as Caffeine JCache ("vets")
  participant DB

  Browser->>VetC: GET /vets.html?page=1
  VetC->>VetC: findPaginated(page=1) → PageRequest(0, 5)
  VetC->>VR: findAll(Pageable)
  VR->>Cache: lookup "vets" key
  alt Cache hit
    Cache-->>VR: List<Vet> (cached)
  else Cache miss
    Cache-->>VR: null
    VR->>DB: SELECT vets + vet_specialties + specialties (EAGER)
    DB-->>VR: all Vet records
    VR->>Cache: store result
    Cache-->>VR: ok
  end
  VR-->>VetC: Page<Vet>
  VetC->>VetC: addPaginationModel(page, paginated, model)
  VetC-->>Browser: 200 vets/vetList (currentPage, totalPages, listVets)
```

### Workflow 2: Vet List as JSON (REST)

```mermaid
sequenceDiagram
  participant Client as REST Client / Browser
  participant VetC as VetController
  participant VR as VetRepository
  participant Cache as Caffeine JCache ("vets")
  participant DB

  Client->>VetC: GET /vets (Accept: application/json)
  VetC->>VR: findAll() [Collection<Vet>]
  VR->>Cache: lookup "vets" key
  alt Cache hit
    Cache-->>VR: Collection<Vet>
  else Cache miss
    VR->>DB: SELECT vets + vet_specialties + specialties
    DB-->>VR: all Vet records
    VR->>Cache: store result
  end
  VR-->>VetC: Collection<Vet>
  VetC->>VetC: populate Vets wrapper
  VetC-->>Client: 200 JSON [{id, firstName, lastName, specialties:[...]}]
```

### Workflow 3: Cache Lifecycle

```mermaid
sequenceDiagram
  participant App as Application Startup
  participant CC as CacheConfiguration
  participant JCM as JCacheManager (Caffeine)
  participant VR as VetRepository
  participant Cache as "vets" Cache

  App->>CC: petclinicCacheConfigurationCustomizer()
  CC->>JCM: createCache("vets", MutableConfiguration[statisticsEnabled=true])
  JCM->>Cache: initialise empty cache

  Note over Cache: Cache lives in memory, no TTL configured → eternal until restart

  VR->>Cache: @Cacheable("vets") — first call → miss → DB load → populate
  VR->>Cache: @Cacheable("vets") — subsequent calls → hit → return cached
```

---

## Data Models

### Vet (`vets` table)

| Field | Type | Constraint | JPA | Description |
|-------|------|------------|-----|-------------|
| `id` (inherited) | `Integer` | PK auto | `@Id @GeneratedValue(IDENTITY)` | Surrogate key |
| `firstName` (inherited) | `String` | `@NotBlank @Size(max=30)` | `@Column(length=30)` | First name |
| `lastName` (inherited) | `String` | `@NotBlank @Size(max=30)` | `@Column(length=30)` | Last name |
| `specialties` | `Set<Specialty>` | — | `@ManyToMany EAGER @JoinTable(vet_specialties)` | Specialty set (unordered internally, sorted in getter) |

### Specialty (`specialties` table)

| Field | Type | Constraint | JPA | Description |
|-------|------|------------|-----|-------------|
| `id` (inherited) | `Integer` | PK auto | `@Id @GeneratedValue(IDENTITY)` | Surrogate key |
| `name` (inherited) | `String` | `@NotBlank` | `@Column` | Specialty name (e.g., dentistry) |

### Vets (wrapper POJO — not a JPA entity)

| Field | Type | Description |
|-------|------|-------------|
| `vets` | `List<Vet>` | The list of vets; lazy-initialized on first call to `getVetList()` |

**Purpose**: `Vets` exists solely as an `@XmlRootElement` wrapper to support XML and JSON
serialization in a single controller method. Spring's `@ResponseBody` + Jackson serializes
the `Vets` object to JSON automatically.

### Entity Relationship

```mermaid
erDiagram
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

  VETS ||--o{ VET_SPECIALTIES : "has"
  SPECIALTIES ||--o{ VET_SPECIALTIES : "assigned to"
```

---

## Pattern Catalog

### Pattern 1: Dual-Format Endpoint (HTML + JSON on different URL paths)

**Pattern**: Two separate `@GetMapping` methods serve the same data in different formats.
`/vets.html` returns a Thymeleaf view; `/vets` returns `@ResponseBody Vets` (JSON).
No content negotiation — the format is determined by the URL path.

**Example** (`vet/VetController.java:44`):

```java
// DO: Separate URL paths for HTML vs JSON — unambiguous, no Accept-header negotiation
@GetMapping("/vets.html")
public String showVetList(@RequestParam(defaultValue = "1") int page, Model model) {
    // returns Thymeleaf view name
    return addPaginationModel(page, findPaginated(page), model);
}

@GetMapping({"/vets"})
public @ResponseBody Vets showResourcesVetList() {
    // returns JSON body
    Vets vets = new Vets();
    vets.getVetList().addAll(this.vetRepository.findAll());
    return vets;
}

// DON'T: Use a single endpoint with content negotiation (Accept header)
// It works but is harder to test and reason about; path-based separation is explicit
```

### Pattern 2: @Cacheable on Repository Methods

**Pattern**: Both `findAll()` methods on `VetRepository` are annotated `@Cacheable("vets")`.
The first call loads from the DB; subsequent calls return the cached `Collection<Vet>`
without hitting the DB.

**Example** (`vet/VetRepository.java:45`):

```java
// DO: Cache read-heavy, rarely-changing reference data at the repository level
@Transactional(readOnly = true)
@Cacheable("vets")
Collection<Vet> findAll() throws DataAccessException;

@Transactional(readOnly = true)
@Cacheable("vets")
Page<Vet> findAll(Pageable pageable) throws DataAccessException;

// DON'T: Cache in the controller — harder to evict, bypasses the repository contract
// Also DON'T: Cache at entity level with @Entity-level caching without explicit TTL
```

### Pattern 3: Repository<T,ID> (Minimal) vs JpaRepository (Full)

**Pattern**: `VetRepository` extends `Repository<Vet, Integer>` — the minimal Spring Data
marker interface. This exposes only the methods explicitly declared, keeping the repository
surface minimal (no accidental `delete`, `deleteAll`, etc.).
`OwnerRepository` and `PetTypeRepository` extend `JpaRepository`, which exposes the full CRUD API.

**Example** (`vet/VetRepository.java:38` vs `owner/OwnerRepository.java:36`):

```java
// DO: Use minimal Repository<T,ID> when you only need read operations
// Prevents accidental writes through the repo interface
public interface VetRepository extends Repository<Vet, Integer> {
    Collection<Vet> findAll();
    Page<Vet> findAll(Pageable pageable);
}

// CONTRAST: Use JpaRepository when full CRUD is needed
public interface OwnerRepository extends JpaRepository<Owner, Integer> {
    Page<Owner> findByLastNameStartingWith(String lastName, Pageable pageable);
    Optional<Owner> findById(Integer id);
}
```

### Pattern 4: Specialty Sort in Getter (Not at Persistence Layer)

**Pattern**: `Vet.specialties` is a `HashSet` (unordered). The public getter `getSpecialties()`
streams, sorts by name, and returns a `List`. Sorting happens in application code — not via
`@OrderBy` or a JPQL ORDER BY — because the data is cached and sort is applied to the
cached result.

**Example** (`vet/Vet.java:60`):

```java
// DO: Sort reference data in the getter for cached collections
@XmlElement
public List<Specialty> getSpecialties() {
    return getSpecialtiesInternal().stream()
        .sorted(Comparator.comparing(NamedEntity::getName))
        .collect(Collectors.toList());
}

// NOTE: @OrderBy would sort at query time — fine for uncached, but redundant here
// since the result comes from Caffeine after the first load
```

### Pattern 5: @XmlElement / @XmlRootElement for XML+JSON Dual Serialization

**Pattern**: `Vets` is annotated `@XmlRootElement`; `Vet.getSpecialties()` is annotated
`@XmlElement`. This supports both XML marshaling (via Jakarta XML Bind) and JSON serialization
(via Jackson) from the same POJOs. `PetClinicRuntimeHints` registers `Vet` for GraalVM
serialization to preserve this.

**Example** (`vet/Vets.java:31`, `vet/Vet.java:59`):

```java
// DO: Use @XmlRootElement / @XmlElement to enable XML + JSON from one class
@XmlRootElement
public class Vets {
    @XmlElement
    public List<Vet> getVetList() { ... }
}

// Jackson reads the same @XmlElement-annotated getter for JSON output
// No separate DTO needed for dual-format support
```

---

## Testing Patterns

### Controller Slice Tests

**Location**: `src/test/java/.../vet/VetControllerTests.java`

**Pattern**: `@WebMvcTest(VetController.class)` — loads only MVC layer, mocks
`VetRepository`.

```java
// DO: Mock repository to avoid cache/DB in MVC slice tests
@WebMvcTest(VetController.class)
class VetControllerTests {
    @Autowired MockMvc mockMvc;
    @MockitoBean VetRepository vetRepository;

    @Test
    void showVetList() throws Exception {
        mockMvc.perform(get("/vets.html"))
            .andExpect(status().isOk())
            .andExpect(model().attributeExists("listVets"))
            .andExpect(view().name("vets/vetList"));
    }

    @Test
    void showResourcesVetList() throws Exception {
        Vet vet = new Vet(); vet.setId(1);
        given(vetRepository.findAll()).willReturn(List.of(vet));
        mockMvc.perform(get("/vets").accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.vetList[0].id").value(1));
    }
}
```

### Domain Unit Tests

**Location**: `src/test/java/.../vet/VetTests.java`

**Pattern**: Plain JUnit 5 — no Spring context, tests `Vet` domain logic directly.

```java
// DO: Test entity behaviour without Spring context
@Test
void addSpecialty() {
    Vet vet = new Vet();
    Specialty s = new Specialty(); s.setName("dentistry");
    vet.addSpecialty(s);
    assertThat(vet.getNrOfSpecialties()).isEqualTo(1);
    assertThat(vet.getSpecialties()).extracting(Specialty::getName).contains("dentistry");
}
```

---

## Entry Points

| Entry | Path | Method | Format | Description |
|-------|------|--------|--------|-------------|
| Paginated vet list | `/vets.html` | GET | HTML (Thymeleaf) | Renders `vets/vetList` view with pagination |
| Vet collection | `/vets` | GET | JSON | Returns `Vets` wrapper serialized to JSON |

---

## Recommendations

1. **Cache eviction policy**: The `vets` cache has no TTL configured (`MutableConfiguration`
   with `statisticsEnabled=true` only). Stale vet data persists until the application
   restarts. For production, add a `maximumSize` and `expireAfterWrite` policy via the
   Caffeine configuration (e.g., through `application.properties`).

2. **No write endpoints**: Vet management (add, edit, retire) is outside the current scope.
   If ever added, all `@CachePut` / `@CacheEvict` annotations must be applied to the
   corresponding repository methods to keep the `vets` cache coherent.

3. **`VetRepository` extends `Repository` — correct and intentional**: Do not upgrade to
   `JpaRepository` unless write operations are added. The minimal interface is a deliberate
   guard against accidental mutations.

4. **`Vets` wrapper is a marshaling artifact**: If XML support is dropped in a future
   refactor, `Vets` can be replaced with a plain `List<Vet>` return type in the controller
   and the `@XmlRootElement` annotations can be removed.
