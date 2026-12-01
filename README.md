# Expo2030 — Riyadh (Spring Boot + Angular)

## التشغيل

**1. الباك إند (Spring Boot — Java 21):**
```bash
cd backend
mvn spring-boot:run        # http://localhost:8080
```

**2. الفرونت إند (Angular 19):**
```bash
cd frontend
npm install
npm start                  # http://localhost:4200  (يحوّل /api تلقائياً إلى 8080)
```

## الـ APIs
| Method | Path | الوصف |
|---|---|---|
| GET | `/api/event` | تاريخ الافتتاح والختام (للعد التنازلي) |
| GET | `/api/stats` | الأرقام (42+، 197، 226، 6~) |
| GET | `/api/story` | فصول القصة (170+، 2030، 197، 5، 42+) |
| GET | `/api/themes` | الموضوعات الخمسة |
| GET | `/api/faq` | الأسئلة الشائعة |
| GET | `/api/participation` | فرص المشاركة |
| GET | `/api/news?category=all\|international\|milestones` | الأخبار |
| POST | `/api/newsletter` `{ "email": "..." }` | الاشتراك في النشرة |

قاعدة البيانات H2 في الذاكرة، والمحتوى يتعبّى من `DataSeeder.java`.
لاستخدام MySQL/PostgreSQL غيّر `application.properties` وأضف الـ driver.

## الصور
كل الصور في `frontend/public/assets/images/`:
- `hero.jpg` الواجهة الرئيسية · `about-strip.jpg` الشريط الجانبي في "عن المعرض"
- `logo-x.svg` شعار X، ويُستخدم كقناع (mask) للصور والنقش
- `scrub.jpg` صورة "ما هو إكسبو الدولي" داخل شكل X
- `story-1/2/3/5.jpg` و `map.jpg` فصول القصة والخريطة (مواقع الأحياء في `themes.component.ts` ← `pins`)
- `partners.jpg` و `news-*.jpg` صور المشاركة والأخبار (مساراتها تجي من الباك إند)
