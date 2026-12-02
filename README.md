# Expo 2030 Riyadh — Website Redesign

> An academic project, not affiliated with Expo 2030 Riyadh. Images and trademarks belong to their respective owners.

🔗 https://expo2030-riyadh.onrender.com

| Role | Name |
|---|---|
| Full-Stack Development | [Ghala Alnemari](https://www.linkedin.com/in/ghala-alnemari-5984b626a) |
| UI/UX Design | [Linah Albugami](https://www.linkedin.com/in/linah-a-132ab72a4) |

## About
A single-page site presenting the Expo in sections: a hero with a live countdown, key figures, a five-chapter scroll-driven story, an interactive map of the five districts, participation, news, FAQ and a newsletter.
All content is served by the API, and the site is available in Arabic and English.

## Tech Stack
| Layer | Technology |
|---|---|
| Frontend | Angular 19 (standalone components, Signals), TypeScript, RxJS, SCSS |
| Backend | Spring Boot 3.4, Java 21, Spring Data JPA, Bean Validation |
| Database | H2 (in-memory) |
| Deployment | Docker, Render |

## Architecture
```mermaid
flowchart LR
    A[Angular] -->|"/api?lang=ar|en"| B[Spring Boot]
    B --> C[JPA] --> D[(H2)]
```
- Angular handles presentation; Spring Boot serves the data through a REST API.
- Every text is stored in Arabic and English, and the API returns only the requested language.
- In production, the Angular build is bundled inside Spring Boot, so the whole project runs as one service on one URL.

## API
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/event` | Opening and closing dates |
| `GET` | `/api/stats` | Key figures |
| `GET` | `/api/story` | Story chapters |
| `GET` | `/api/themes` | The five themes |
| `GET` | `/api/participation` | Participation tracks |
| `GET` | `/api/news?category=` | News (`all` \| `international` \| `milestones`) |
| `GET` | `/api/faq` | Frequently asked questions |
| `POST` | `/api/newsletter` | Sign-up (demo, no emails stored) |

Every endpoint accepts `?lang=ar` or `?lang=en`.

```json
GET /api/stats?lang=en
[{ "id": 1, "value": "42+", "label": "million expected visits" }]
```

## Highlights
- **Bilingual:** one switch changes the UI text, the content and the page direction (RTL ↔ LTR).
- **Scroll effects without libraries:** `position: sticky`, `clip-path`, CSS masks and `IntersectionObserver`.
- **View records:** the API's shape is independent of the database tables.
- **Safe public deployment:** database console disabled, and the form stores no data.
