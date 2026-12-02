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

## اللغات
الموقع بالعربية (RTL) والإنجليزية (LTR). زر **EN / ع** في الهيدر يبدّل اللغة، والاختيار ينحفظ في المتصفح.
تقدر تفتح أي لغة مباشرة: `http://localhost:4200/?lang=en`

- نصوص الواجهة: `frontend/src/app/core/i18n.service.ts`
- المحتوى (الأخبار، الأسئلة، …): من الباك إند، وكل endpoint يقبل `?lang=ar|en` (الافتراضي عربي)

## النشر (Render)
الموقع كامل (Angular + Spring Boot) يتبني في صورة Docker وحدة (`Dockerfile`) ويشتغل كخدمة وحدة برابط واحد.
1. سجّل في https://render.com بحساب GitHub
2. **New → Blueprint** واختر الريبو؛ Render يقرأ `render.yaml` تلقائياً
3. **Apply**، وبعد ما يخلص البناء يطلع لك الرابط

> مشروع تعليمي غير تابع لإكسبو 2030 الرياض. التصميم: Linah Albugami · التطوير: Ghala Alnemari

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
