# Expo 2030 Riyadh — Website Redesign

> **An academic project** redesigning the Expo 2030 Riyadh website. Not affiliated with Expo 2030 Riyadh or the Bureau International des Expositions (BIE). Images and trademarks belong to their respective owners.

🔗 **Live demo:** https://expo2030-riyadh.onrender.com

| Role | Name |
|---|---|
| UI/UX Design | [Linah Albugami](https://www.linkedin.com/in/linah-a-132ab72a4) |
| Full-Stack Development | [Ghala Alnemari](https://www.linkedin.com/in/ghala-alnemari-5984b626a) |

This document explains **how the project is built**: the system architecture, the technologies used and why, the API, and the key ideas in the code. It is written for anyone who wants to learn from the project.

---

## Contents
1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Tech Stack](#tech-stack)
4. [Backend — Spring Boot](#backend--spring-boot)
5. [API Reference](#api-reference)
6. [Frontend — Angular](#frontend--angular)
7. [Arabic & English Support](#arabic--english-support)
8. [Interactive Effects](#interactive-effects)
9. [Deployment](#deployment)
10. [Project Structure](#project-structure)
11. [Key Takeaways](#key-takeaways)

---

## Overview

A single-page application that presents the Expo in a sequence of sections:

| Section | What it does |
|---|---|
| **Hero** | Full-bleed photo, a headline whose words animate in one by one, and a live countdown to opening day |
| **About** | Key figures: visits, countries, pavilions, site area |
| **What is the World Expo** | A sentence that lights up word by word as you scroll, beside a photo shaped like the Expo "X" mark |
| **Story** | Five full-screen chapters; each new photo opens through a growing diamond as you scroll |
| **Explore the destination** | The site map and its five districts; hovering a district highlights it and shows its theme |
| **Participate** | Participation tracks: countries, partners, volunteers |
| **News** | A news list with category filters |
| **FAQ** | An accordion of questions and answers |
| **Newsletter** | A sign-up form with email validation (demo mode: no emails are stored) |

All content (figures, chapters, news, FAQ…) **comes from the API** rather than being hard-coded in the UI, and the whole site is available in **Arabic and English**.

---

## Architecture

```mermaid
flowchart LR
    U[Browser] -->|HTML / JS / CSS| A[Angular SPA]
    A -->|"GET /api/...?lang=ar|en"| C[Spring Boot<br/>REST Controllers]
    A -->|"POST /api/newsletter"| C
    C --> R[Spring Data JPA<br/>Repositories]
    R --> D[(H2<br/>in-memory DB)]
    S[DataSeeder] -->|on startup| D
```

- **Frontend (Angular)** handles presentation and interaction only, and requests all data from the backend.
- **Backend (Spring Boot)** exposes a REST API and reads data from the database through JPA.
- **Database (H2)** runs in memory and is populated automatically at startup by `DataSeeder`.
- **In production** the Angular build is bundled inside the Spring Boot application, so the whole project runs as a single service on a single URL, and `/api` calls go to the same origin.

### Request flow

```mermaid
sequenceDiagram
    participant B as Browser
    participant NG as Angular (ContentService)
    participant API as ContentController
    participant DB as H2

    B->>NG: User clicks "EN"
    NG->>NG: I18nService.lang = 'en'
    NG->>API: GET /api/faq?lang=en
    API->>DB: findAllByOrderBySortOrderAsc()
    DB-->>API: FaqItem rows (Arabic + English)
    API-->>NG: [{ question, answer }] in English
    NG-->>B: Section re-renders automatically
```

---

## Tech Stack

| Layer | Technology | Version | Used for |
|---|---|---|---|
| Frontend | **Angular** | 19 | Standalone components, Signals, the new control flow (`@for` / `@if`) |
| Frontend | **TypeScript** | 5.7 | Application language |
| Frontend | **RxJS** | 7.8 | HTTP streams, re-fetching on language change (`switchMap`) |
| Frontend | **SCSS** | — | Styling, with CSS logical properties for RTL and LTR |
| Backend | **Spring Boot** | 3.4 | REST API |
| Backend | **Java** | 21 | Records and enums |
| Backend | **Spring Data JPA / Hibernate** | — | Data access without hand-written SQL |
| Backend | **Bean Validation** | — | Email validation (`@Email`, `@NotBlank`) |
| Database | **H2** | 2.3 | In-memory database |
| Deployment | **Docker** + **Render** | — | Multi-stage build, deployed as one service |

---

## Backend — Spring Boot

### Layers

```
controller/   ← handles HTTP requests and returns JSON
repository/   ← Spring Data JPA interfaces (queries derived from method names)
model/        ← entities and their API representations (View records)
config/       ← CORS settings and initial data seeding
```

### Entities

| Entity | Represents |
|---|---|
| `Stat` | A key figure (e.g. 197 participating countries) |
| `StoryChapter` | A story chapter: big figure, title, text, image |
| `Theme` | One of the five themes, with its map colour |
| `ParticipationOption` | A way to take part |
| `NewsArticle` | A news item with category, date and image |
| `FaqItem` | A question and its answer |
| `Subscriber` | A newsletter subscriber (unused in demo mode) |

### Bilingual content in one entity

Every text field has two columns, Arabic and English. The API never returns the entity itself; it returns a **View record** containing only the requested language:

```java
@Entity
public class FaqItem {
    private String question;
    private String questionEn;
    private String answer;
    private String answerEn;

    public record View(Long id, String question, String answer) {}

    public View view(Lang lang) {
        return new View(id, lang.pick(question, questionEn), lang.pick(answer, answerEn));
    }
}
```

`Lang` is a small enum that picks the right text and falls back to Arabic when no translation exists:

```java
public enum Lang {
    AR, EN;
    public static Lang of(String code) { return "en".equalsIgnoreCase(code) ? EN : AR; }
    public String pick(String ar, String en) { return this == EN && en != null ? en : ar; }
}
```

**Why this approach?** The frontend receives ready-to-display data in a single language, which keeps it simple. And separating the entity from the response shape keeps database details out of the API.

### Queries without SQL

Spring Data JPA derives each query from the method name:

```java
public interface NewsArticleRepository extends JpaRepository<NewsArticle, Long> {
    List<NewsArticle> findAllByOrderByPublishedOnDesc();
    List<NewsArticle> findByCategoryOrderByPublishedOnDesc(String category);
}
```

### Validation and error handling

The subscription request is validated declaratively. If validation fails, the API returns `400` with a message in the request's language:

```java
public record SubscribeRequest(@NotBlank @Email String email) {}

@ExceptionHandler(MethodArgumentNotValidException.class)
public ResponseEntity<Map<String, String>> invalid(WebRequest request) { ... }
```

### Configuration

| Property | Default | Purpose |
|---|---|---|
| `server.port` | `${PORT:8080}` | Takes the port from the hosting environment |
| `spring.h2.console.enabled` | `false` | Database console disabled on the public deployment |
| `app.newsletter.demo` | `true` | Newsletter runs in demo mode and stores no emails |
| `app.cors.allowed-origins` | `http://localhost:4200` | Allows the Angular dev server during development |

---

## API Reference

All endpoints live under `/api` and accept `lang=ar` or `lang=en` (default: Arabic).

| Method | Endpoint | Parameters | Description |
|---|---|---|---|
| `GET` | `/api/event` | — | Opening and closing dates (for the countdown) |
| `GET` | `/api/stats` | `lang` | Key figures |
| `GET` | `/api/story` | `lang` | The five story chapters |
| `GET` | `/api/themes` | `lang` | The five themes and their colours |
| `GET` | `/api/participation` | `lang` | Participation tracks |
| `GET` | `/api/news` | `lang`, `category` = `all` \| `international` \| `milestones` | News, newest first |
| `GET` | `/api/faq` | `lang` | Frequently asked questions |
| `POST` | `/api/newsletter` | `lang`; body `{ "email": "..." }` | Newsletter sign-up |

### Example responses

**`GET /api/event`**
```json
{ "openingDate": "2030-10-01", "closingDate": "2031-03-31" }
```

**`GET /api/stats?lang=en`**
```json
[
  { "id": 1, "value": "42+", "label": "million expected visits" },
  { "id": 2, "value": "197", "label": "participating countries" }
]
```

**`GET /api/story?lang=en`**
```json
[
  {
    "id": 1,
    "figure": "170+",
    "title": "years of ideas",
    "text": "From London 1851 to Osaka 2025, every edition of Expo has left a mark that changed the way the world lives.",
    "imageUrl": "assets/images/story-1.jpg"
  }
]
```

**`GET /api/themes?lang=en`**
```json
[
  {
    "id": 1,
    "title": "Technology",
    "description": "Exploring the opportunities new technologies create ...",
    "color": "#2342A0"
  }
]
```

**`GET /api/news?category=milestones&lang=en`**
```json
[
  {
    "id": 4,
    "title": "Four years to go… Expo 2030 Riyadh gets ready to welcome the world",
    "category": "milestones",
    "categoryLabel": "Milestones",
    "publishedOn": "2026-10-01",
    "imageUrl": "assets/images/scrub.jpg"
  }
]
```

**`POST /api/newsletter?lang=en`**

| Case | Response |
|---|---|
| Valid email | `200` — `{ "message": "This is a demo in an educational project. Your email was not stored." }` |
| Invalid email | `400` — `{ "message": "Please enter a valid email address." }` |

---

## Frontend — Angular

### Organisation

```
src/app/
├── core/
│   ├── content.service.ts   ← every API call in one place
│   ├── i18n.service.ts      ← current language and UI text in both languages
│   ├── models.ts            ← TypeScript types matching the API responses
│   └── reveal.directive.ts  ← animates elements in as they enter the viewport
└── sections/                ← one component per page section
    ├── header/  hero/  about/  scrub/  story/  themes/
    └── participate/  news/  faq/  newsletter/  footer/
```

### Standalone components and Signals

Each section is a standalone component (no `NgModule`), and state is managed with **Signals**: reactive values that update the view automatically when they change:

```ts
export class ThemesComponent {
  themes  = toSignal(inject(ContentService).themes(), { initialValue: [] });
  active  = signal(-1);                                   // selected district
  current = computed(() => this.themes()[this.active()]); // updates automatically
}
```

### Service layer (ContentService)

Every request re-runs automatically when the language changes, using `toObservable` and RxJS `switchMap`:

```ts
private localized<T>(path: string): Observable<T> {
  return this.lang$.pipe(switchMap(lang => this.get<T>(path, lang)));
}

stats(): Observable<Stat[]> { return this.localized('stats'); }
```

`switchMap` cancels the previous request if the language changes before it returns, so content never shows up in the wrong language.

### The new control flow

```html
@for (s of stats(); track s.id) {
  <div class="stat"><b>{{ s.value }}</b><small>{{ s.label }}</small></div>
} @empty {
  <p>No data yet</p>
}
```

---

## Arabic & English Support

| Part | Source |
|---|---|
| UI text (headings, buttons, menus) | A dictionary in `I18nService` |
| Content (news, FAQ, chapters…) | The API, via `?lang=` |
| Dates | `DatePipe` with the `ar` or `en` locale |

**When the language changes:**
1. The `lang` signal in `I18nService` updates.
2. `<html lang dir>` switches to `ar` / `rtl` or `en` / `ltr`.
3. All content requests re-run in the new language.
4. The choice is saved in the browser, and either language can be opened directly with `?lang=en`.

**Mirroring the layout (RTL ↔ LTR):**
- **CSS logical properties** such as `inset-inline-start` instead of `left`/`right` flip automatically with the text direction.
- Elements that sit on a specific side are flipped with `:host-context([dir="ltr"])` inside the component. Angular scopes each component's styles, so a plain selector like `[dir="ltr"] .rail` would not match the `<html>` element.
- Arrows flip: `←` in Arabic, `→` in English.
- Figures such as `42+` keep their shape inside Arabic text via `direction: ltr; unicode-bidi: isolate`.

---

## Interactive Effects

### Countdown
Computes the **calendar** difference (years, months, days) between today and the opening date from `/api/event`, accounting for months of different lengths, and recalculates every minute.

### Story (scroll-driven)
The section is several screens tall while its content is pinned with `position: sticky`. The scroll position is mapped to a number from `0` to `4` that selects the current chapter, and each new chapter's photo opens through a diamond-shaped `clip-path` that grows as you scroll:

```ts
clip(i: number) {
  const R = (this.reveal(i) * 101).toFixed(2);
  return `polygon(50% calc(50% - ${R}%), calc(50% + ${R}%) 50%,
                  50% calc(50% + ${R}%), calc(50% - ${R}%) 50%)`;
}
```

### Word-by-word text reveal
The sentence is split into words, and the scroll progress through the section decides how many words are shown at full colour. Selected words are highlighted in green.

### Photos inside the "X" mark
The Expo mark (an SVG) is used as a **CSS mask**, so the photo shows only inside the shape of the logo.

### Interactive map
Each district has a transparent hotspot over the image. On hover, the rest of the map is dimmed with a `radial-gradient` that leaves the selected district lit, and the theme card updates.

### Reveal on scroll
`RevealDirective` uses `IntersectionObserver` to animate elements in the first time they enter the viewport, with no external library. Animations are disabled for users who prefer reduced motion (`prefers-reduced-motion`).

---

## Deployment

The project ships as **one Docker image** built in several stages (`Dockerfile`):

```mermaid
flowchart LR
    A["Stage 1<br/>node:22<br/>build Angular"] -->|dist/browser| B["Stage 2<br/>Maven + JDK 21<br/>copy the UI into static/<br/>and build the jar"]
    B -->|app.jar| C["Stage 3<br/>JRE 21<br/>run the app"]
```

- Spring Boot serves the Angular files from `static/` and the API from `/api` on the same origin, so no CORS setup is needed in production.
- The final stage contains only the JRE and the application, which keeps the image small.
- `render.yaml` defines the service on **Render**; every merge into `main` triggers a redeploy.

---

## Project Structure

```
Expo2030/
├── backend/                         ← Spring Boot
│   ├── pom.xml
│   └── src/main/
│       ├── java/sa/expo/riyadh/
│       │   ├── ExpoApplication.java
│       │   ├── config/              ← WebConfig (CORS), DataSeeder
│       │   ├── controller/          ← ContentController, NewsletterController
│       │   ├── model/               ← entities + Lang
│       │   └── repository/          ← JPA interfaces
│       └── resources/application.properties
├── frontend/                        ← Angular
│   ├── public/assets/images/        ← photos and logo
│   └── src/
│       ├── index.html               ← title and link-preview tags
│       ├── styles.scss              ← colour tokens and global styles
│       └── app/                     ← core/ and sections/
├── Dockerfile                       ← builds the whole project into one image
└── render.yaml                      ← Render deployment config
```

---

## Key Takeaways

1. **Separation of concerns:** the frontend renders, the backend serves data, and each backend layer has a single job.
2. **View records instead of returning entities:** the API's shape is independent of the database tables.
3. **Localisation on both sides:** a dictionary for the UI, the API for content, and the page direction follows the language.
4. **Signals and RxJS together:** Signals for local state, RxJS for requests and cancelling them when the language changes.
5. **Scroll-driven effects without libraries:** `position: sticky`, `clip-path`, CSS masks and `IntersectionObserver`.
6. **Safe defaults for a public deployment:** port from the environment, database console disabled, and a form that stores no data.
7. **Multi-stage Docker build:** one service and one URL for the whole project.

---

<sub>An academic project for educational purposes only. Not affiliated with Expo 2030 Riyadh or the BIE. Images and trademarks belong to their respective owners.</sub>
