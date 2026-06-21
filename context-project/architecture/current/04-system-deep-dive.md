# Deep-Dive — system Module + Application Bootstrap

**Date**: 2026-06-21
**Analyzed By**: ARCHITECT
**Status**: Draft

---

## Module Overview

**Purpose**: The `system` package provides application-wide cross-cutting infrastructure:
caching configuration, internationalization (i18n), the welcome home page, and a deliberate
error-triggering controller for testing error handling. The root package (`petclinic`) holds
the Spring Boot entry point and GraalVM native image hints.

**Paths**:
- `src/main/java/org/springframework/samples/petclinic/system/` — cross-cutting concerns
- `src/main/java/org/springframework/samples/petclinic/` — application bootstrap

**Key Files**: 7 files (5 in `system/`, 2 in root package)

---

## Component Breakdown

| Component | File | Responsibility |
|-----------|------|----------------|
| `PetClinicApplication` | `petclinic/PetClinicApplication.java` | Spring Boot entry point — `@SpringBootApplication`, `main()` |
| `PetClinicRuntimeHints` | `petclinic/PetClinicRuntimeHints.java` | GraalVM native image — registers resource patterns + serializable types |
| `CacheConfiguration` | `system/CacheConfiguration.java` | JCache + Caffeine — creates `"vets"` cache with stats enabled |
| `WebConfiguration` | `system/WebConfiguration.java` | i18n — `SessionLocaleResolver` + `LocaleChangeInterceptor` (`?lang=XX`) |
| `WelcomeController` | `system/WelcomeController.java` | `GET /` → `welcome` Thymeleaf template |
| `CrashController` | `system/CrashController.java` | `GET /oups` → throws `RuntimeException` (error page demo) |
| `package-info.java` | `system/package-info.java` | Package-level Javadoc |

---

## Key Workflows

### Workflow 1: Application Startup

```mermaid
sequenceDiagram
  participant JVM
  participant Main as PetClinicApplication.main()
  participant SB as SpringApplication
  participant CC as CacheConfiguration
  participant WC as WebConfiguration
  participant JPA as Spring Data JPA
  participant DB as Database (H2/MySQL/Postgres)

  JVM->>Main: main(args)
  Main->>SB: SpringApplication.run(PetClinicApplication.class, args)
  SB->>SB: scan components under petclinic.*
  SB->>CC: petclinicCacheConfigurationCustomizer() → create "vets" JCache
  SB->>WC: localeResolver() + localeChangeInterceptor()
  SB->>JPA: initialize Hibernate SessionFactory
  JPA->>DB: execute schema.sql + data.sql (spring.sql.init.*)
  SB->>SB: register all controllers (Owner, Pet, Visit, Vet, Welcome, Crash)
  SB-->>JVM: ApplicationContext ready → HTTP server listening on 8080
```

### Workflow 2: Locale Change via URL Parameter

```mermaid
sequenceDiagram
  participant Browser
  participant LCI as LocaleChangeInterceptor
  participant SLR as SessionLocaleResolver
  participant Session as HTTP Session
  participant Controller

  Browser->>LCI: GET /owners?lang=de
  LCI->>LCI: detect param "lang" = "de"
  LCI->>SLR: setLocale(request, response, Locale.GERMAN)
  SLR->>Session: store Locale.GERMAN in session
  LCI->>Controller: forward request
  Controller->>Browser: render page with German message bundle (messages_de.properties)

  Note over Browser: subsequent requests in same session use Locale.GERMAN
  Note over Browser: until ?lang=XX changes it again or session expires
```

### Workflow 3: Error Handling (CrashController + Spring Boot error page)

```mermaid
sequenceDiagram
  participant Browser
  participant CC as CrashController
  participant SB as Spring Boot BasicErrorController
  participant Thymeleaf

  Browser->>CC: GET /oups
  CC->>CC: throw RuntimeException("Expected: controller used to showcase...")
  CC-->>SB: exception bubbles up to Spring MVC DispatcherServlet
  SB->>SB: error page resolution (/error → BasicErrorController)
  SB->>Thymeleaf: render templates/error.html
  Thymeleaf-->>Browser: 500 error.html (error message, status, path)
```

### Workflow 4: GraalVM Native Image Hint Registration

```mermaid
sequenceDiagram
  participant AOT as Spring AOT (compile time)
  participant Hints as PetClinicRuntimeHints
  participant GraalVM

  AOT->>Hints: registerHints(RuntimeHints, ClassLoader)
  Hints->>GraalVM: resources.registerPattern("db/*")
  Hints->>GraalVM: resources.registerPattern("db/*/*")
  Hints->>GraalVM: resources.registerPattern("messages/*")
  Hints->>GraalVM: resources.registerPattern("mysql-default-conf")
  Hints->>GraalVM: serialization.registerType(BaseEntity.class)
  Hints->>GraalVM: serialization.registerType(Person.class)
  Hints->>GraalVM: serialization.registerType(Vet.class)
  Note over GraalVM: native-image includes these resources + serialization metadata
```

---

## Data Models

The `system` module has no JPA entities. It is purely infrastructure configuration.

### i18n Message Bundles

| File | Language | Locale |
|------|----------|--------|
| `messages.properties` | Default (English) | — |
| `messages_en.properties` | English | `en` |
| `messages_de.properties` | German | `de` |
| `messages_es.properties` | Spanish | `es` |
| `messages_fa.properties` | Farsi | `fa` |
| `messages_ko.properties` | Korean | `ko` |
| `messages_pt.properties` | Portuguese | `pt` |
| `messages_ru.properties` | Russian | `ru` |
| `messages_tr.properties` | Turkish | `tr` |

**Switch via URL**: `?lang=de`, `?lang=es`, etc.
**Default**: English (`Locale.ENGLISH` in `SessionLocaleResolver`).
**Storage**: User's locale is stored in the HTTP session — persists across requests in the same session.

### JCache Configuration

| Cache Name | Implementation | Eviction | Statistics | Created By |
|------------|---------------|----------|------------|-----------|
| `vets` | Caffeine (JCache provider) | None (no TTL) | Enabled (JMX) | `CacheConfiguration.petclinicCacheConfigurationCustomizer()` |

---

## Pattern Catalog

### Pattern 1: @SpringBootApplication as Minimal Entry Point

**Pattern**: The main class is deliberately minimal — only the `@SpringBootApplication`
annotation and a `main()` method that delegates to `SpringApplication.run()`. All
configuration is handled by auto-configuration and `@Configuration` classes.

**Example** (`petclinic/PetClinicApplication.java:29`):

```java
// DO: Keep main class minimal — one annotation, one method
@SpringBootApplication
@ImportRuntimeHints(PetClinicRuntimeHints.class)
public class PetClinicApplication {
    public static void main(String[] args) {
        SpringApplication.run(PetClinicApplication.class, args);
    }
}

// DON'T: Put @Bean definitions or business logic in the main class
```

### Pattern 2: @Configuration(proxyBeanMethods = false) for Lightweight Configs

**Pattern**: `CacheConfiguration` uses `@Configuration(proxyBeanMethods = false)`. This
disables CGLIB proxying — `@Bean` methods are called directly, not intercepted. Appropriate
when `@Bean` methods don't call each other (no cross-method dependency injection needed).

**Example** (`system/CacheConfiguration.java:31`):

```java
// DO: Use proxyBeanMethods = false for simple @Configuration classes
// with no inter-bean method calls — avoids CGLIB overhead
@Configuration(proxyBeanMethods = false)
@EnableCaching
class CacheConfiguration {
    @Bean
    public JCacheManagerCustomizer petclinicCacheConfigurationCustomizer() {
        return cm -> cm.createCache("vets", cacheConfiguration());
    }
}

// DON'T: Use proxyBeanMethods = false if one @Bean method calls another @Bean method
// — the second call won't return the singleton, it will create a new instance
```

### Pattern 3: SessionLocaleResolver for Sticky Language Selection

**Pattern**: `WebConfiguration` wires a `SessionLocaleResolver` (stores locale in
HTTP session) and a `LocaleChangeInterceptor` (reads `?lang=` param). Together they
enable language switching via URL without changing the URL structure.

**Example** (`system/WebConfiguration.java:33`):

```java
// DO: Use SessionLocaleResolver + LocaleChangeInterceptor for ?lang=XX switching
@Bean
public LocaleResolver localeResolver() {
    SessionLocaleResolver resolver = new SessionLocaleResolver();
    resolver.setDefaultLocale(Locale.ENGLISH);
    return resolver;
}

@Bean
public LocaleChangeInterceptor localeChangeInterceptor() {
    LocaleChangeInterceptor interceptor = new LocaleChangeInterceptor();
    interceptor.setParamName("lang");
    return interceptor;
}

@Override
public void addInterceptors(InterceptorRegistry registry) {
    registry.addInterceptor(localeChangeInterceptor());
}

// DON'T: Use CookieLocaleResolver in a stateless/REST API — it leaks browser state
// DON'T: Use AcceptHeaderLocaleResolver when you want user-controlled language (not browser)
```

### Pattern 4: CrashController as Deliberate Error Showcase

**Pattern**: A `@Controller` that deliberately throws `RuntimeException` to demonstrate
Spring Boot's default error handling and the `error.html` template. This is a testing/demo
pattern — not production error handling.

**Example** (`system/CrashController.java:32`):

```java
// DO (demo pattern): Use a dedicated controller to show error page behaviour
@GetMapping("/oups")
public String triggerException() {
    throw new RuntimeException("Expected: controller used to showcase " +
        "what happens when an exception is thrown");
}
// → Spring Boot's BasicErrorController catches this and renders templates/error.html

// DON'T: Use this pattern for business error handling
// DO (production): Use @ExceptionHandler or @ControllerAdvice for domain exceptions
```

### Pattern 5: RuntimeHintsRegistrar for GraalVM Native Image

**Pattern**: `PetClinicRuntimeHints` implements `RuntimeHintsRegistrar` to register
classpath resources and serializable types that are needed at runtime but would be
removed by GraalVM's static analysis (dead-code elimination). Registered via
`@ImportRuntimeHints` on the main class.

**Example** (`petclinic/PetClinicRuntimeHints.java:27`):

```java
// DO: Register dynamically-accessed resources and serializable types explicitly
public class PetClinicRuntimeHints implements RuntimeHintsRegistrar {
    @Override
    public void registerHints(RuntimeHints hints, ClassLoader classLoader) {
        hints.resources().registerPattern("db/*");      // SQL scripts loaded dynamically
        hints.resources().registerPattern("db/*/*");    // nested db/h2, db/mysql, db/postgres
        hints.resources().registerPattern("messages/*"); // i18n bundles
        hints.serialization().registerType(BaseEntity.class); // JCache serialization
        hints.serialization().registerType(Person.class);
        hints.serialization().registerType(Vet.class);
    }
}

// DON'T: Forget serialization hints for any class stored in JCache —
// GraalVM native image will fail at runtime trying to serialize unknown types
```

---

## Testing Patterns

### System Controller Tests

**Location**: `src/test/java/.../system/CrashControllerTests.java`, `CrashControllerIntegrationTests.java`

**Pattern**: Two levels — `@WebMvcTest` slice test (no DB) and full integration test.

```java
// DO: Slice test for controller behaviour
@WebMvcTest(CrashController.class)
class CrashControllerTests {
    @Autowired MockMvc mockMvc;

    @Test
    void shouldReturn500WhenSendingBadRequest() throws Exception {
        mockMvc.perform(get("/oups"))
            .andExpect(status().isInternalServerError());
    }
}
```

### i18n Bundle Consistency Test

**Location**: `src/test/java/.../system/I18nPropertiesSyncTest.java`

**Pattern**: Verifies that all `messages_*.properties` files contain the same keys
as the default `messages.properties` — prevents silent missing-translation bugs.

```java
// DO: Test that all language bundles have the same keys as the default bundle
// This catches the common error where a key is added to English but not translated
@Test
void allBundlesShouldHaveSameKeysAsDefault() {
    // load messages.properties, then compare key sets with each messages_XX.properties
    // fail if any locale is missing a key or has an extra key
}
```

---

## Entry Points

| Entry | Path | Method | Description |
|-------|------|--------|-------------|
| Welcome page | `/` | GET | Renders `templates/welcome.html` |
| Error demo | `/oups` | GET | Throws `RuntimeException` → `templates/error.html` |
| Language switch | `?lang=XX` (any URL) | GET | Changes session locale via `LocaleChangeInterceptor` |
| Actuator | `/actuator/**` | GET | All actuator endpoints (health, info, metrics, env, etc.) |
| Main | `PetClinicApplication.main()` | — | JVM entry; starts Spring Boot on port 8080 |

---

## Recommendations

1. **Lock down Actuator in production**: `management.endpoints.web.exposure.include=*`
   exposes `/actuator/env`, `/actuator/heapdump`, `/actuator/shutdown` etc. Before any
   internet-facing deployment, restrict to safe endpoints only:
   ```properties
   management.endpoints.web.exposure.include=health,info
   management.endpoint.health.show-details=when-authorized
   ```

2. **Add @ControllerAdvice for domain exceptions**: Currently only `CrashController`
   demonstrates error handling via Spring Boot's default error page. As the app grows,
   a `@ControllerAdvice` class should handle `IllegalArgumentException` (thrown by all
   controllers when an entity is not found by ID) to return a structured error response
   rather than a raw 500.

3. **Cache TTL**: `CacheConfiguration` creates the `vets` cache with no expiry. Add TTL
   via `spring.cache.caffeine.spec=maximumSize=100,expireAfterWrite=10m` in
   `application.properties` to prevent indefinitely stale data without requiring restart.

4. **i18n consistency CI gate**: The `I18nPropertiesSyncTest` is a good pattern. Consider
   adding it as a required check in the GitHub Actions `maven-build.yml` to enforce bundle
   completeness on every PR.
