# TODO

## Backlog

- [ ] **Страница услуг `/services/` (RU/EN/ES)** — фриланс-лендинг; черновик лежит локально и не закоммичен, доделать тексты и дизайн, после этого вернуть ссылку в меню главной
- [ ] **Language switcher — highlight current locale** — добавить подсветку активного языка (EN/RU/ES) в сайдбаре на десктопе и в нижнем баре на мобиле; сейчас непонятно на каком языке ты уже находишься
- [ ] **Mobile Skills — нет визуального разделения между категориями** — секция Skills на мобиле выглядит как сплошной поток тегов ~1000px; категории (FRONTEND, CSS, BACKEND...) слабо считываются; добавить больше отступа или горизонтальный разделитель между группами
- [ ] **Skills ranking for CV PDF** — add a `cvInclude: boolean` (or `tier: 1|2|3`) field to each skill in `skills.ts`; PDF page (`/cv/`) renders only tier-1 skills (~15-20 items), main site shows all. Proposed tier-1 shortlist: TypeScript, JavaScript, React, Vue 3, Next.js, React Native, Zustand, Pinia, TanStack Query, Node.js, Go, PostgreSQL, Docker, Vite, Git, REST, gRPC, Claude Code, Cursor.


## Done

- [x] **CV variants consolidated to Fullstack-only (EN+RU)** — `/cv/`, `/ru/cv/` now serve the former fullstack-positioned content directly; `/cv/frontend/`, `/ru/cv/frontend/` removed entirely; `/cv/fullstack/`, `/ru/cv/fullstack/` kept as thin re-export routes (temporary) pointing at `/cv/` and `/ru/cv/`; `cvContent.ts` reduced from 4 EN/RU content sets to 2; `/es/cv/` temporarily serves EN fullstack content pending an ES rewrite; GymTeam payments bullet reworded (dropped Dolyame, added Robokassa, same 5 providers on EN+RU)
- [x] **PDF text-extraction fixes for ATS parsing** — real `Geist-Italic.woff2` font-face added (was faux/synthetic italic on the context line, causing severe per-character spacing on copy/ATS parse); non-breaking hyphens (U+2011) in `multi‑series`, `rollup‑packaged`, `drag‑and‑drop`, `in‑memory`, `rollup‑пакеты` (regular hyphens were dropped when the word wrapped exactly at the PDF line-break); experience bullets now use literal `•` markers instead of CSS `list-disc` (marker wasn't in the PDF text layer); experience entry field order changed to Company → Role → Period → Location (was Company → Period → Role → Location) so title sits next to company name
- [x] **CV репозиционирование на Fullstack и Frontend (EN+RU)** — роуты `/cv/fullstack/`, `/cv/frontend/`, `/ru/cv/fullstack/`, `/ru/cv/frontend/` (не трогают `/cv/`, `/ru/cv/`, `/es/cv/`); отдельные `cvSummary*`/`cvSkills*`/`cvExperience*` в `cvContent.ts` для каждого варианта — fullstack с backend/infra-акцентом (JWT, OAuth2, Microservices Architecture, Kanban/Agile), frontend с минимизированным бэкендом; буллеты усилены подтверждёнными git-blame фактами; CV edit mode доработан: sticky-панель, sticky/fixed сайдбар с версиями (desktop справа, mobile вторым рядом), persistent diff-режим (не сбрасывается при переключении версий), кнопка Print, diff-разметка скрыта при печати; ES и PDF пока не в скоупе
- [x] **PDF resume** — PDF generation from site content; language-specific download on each locale page; Playwright CI step; download button in sidebar/mobile header/Contact; layout polish; ES locale support
- [x] **Spanish locale (ES)** — `/es/` + `/es/cv/` routes; UI strings translated from Russian; experience/projects reuse EN content; LangSwitcher updated for 3 languages; `cv-es.pdf` added to PDF generation
- [x] **WhatsApp contact** — added obfuscated wa.me link to CV header (EN + RU); number base64-encoded in `src/utils/email.ts`
- [x] **Unify CV bullets with main site** — moved context + bullets from `cvContent.ts` to `experience.ts`; main site Experience section now shows context + CV-quality bullets; `cvContent.ts` no longer duplicates data
- [x] **Redesign** — split-screen layout (40% fixed sidebar / 60% scrollable main), Geist font, dark/light mode, cursor spotlight, console easter egg, scroll-aware nav, scroll animations
- [x] **Location & status** — Buenos Aires, Argentina · UTC-3 · Open to remote in sidebar
- [x] **Social icons** — email, GitHub, Telegram, LinkedIn icons in sidebar bottom section
- [x] **Hero heading** — removed Hero section entirely; name/title moved to sidebar
- [x] **Projects section** — 8 projects with logos, descriptions (EN+RU), stack tags, links
- [x] **Bullet alignment** — added `items-start` to experience list items
- [x] **Auto theme** — three-mode toggle: auto (sun-moon icon) → light → dark → auto; system preference listener in auto mode
- [x] **Contact email** — real address set, bot-protected: no raw `mailto:` in HTML; base64-encoded in `src/utils/email.ts`, decoded in JS on click
- [x] **SVG icon components** — extracted 5 duplicate icons into `src/components/icons/`; removed unused `astro-icon` + `@iconify-json/lucide` packages
- [x] **Google Analytics 4** — подключён GA4 (G-NP7DFMHLN4) через gtag.js; async-загрузка, не блокирует рендер
- [x] **Blog section** — Content Collections (Astro Content Layer), EN+RU posts, BlogLayout, Shiki code highlighting, @tailwindcss/typography, nav links in Sidebar + MobileHeader
- [x] **Blog — упростить теги** — оставлён только "JavaScript" во всех текущих статьях
- [x] **Google Search Console** — верификация через HTML-файл; sitemap-index.xml добавлен и задеплоен; главная страница проиндексирована
- [x] **Blog — обложки/иллюстрации для статей** — поле `cover` в frontmatter, WebP в `public/blog/covers/`, отображение в шапке поста (aspect-video) и миниатюра в списке; OG-тег; `pnpm compress-cover` для конвертации
- [x] **OG meta — og:type=article + article:published_time** — для страниц блога передаётся через BlogLayout → Layout
- [x] **Mobile Download CV CTA** — sticky bottom bar с кнопкой "Download CV" на мобиле (только на главных страницах); иконка в Contact скрыта на мобиле
- [x] **CV edit mode** — `?edit` включает contenteditable на `/cv/`, `/ru/cv/`, `/es/cv/`; несколько именованных ревизий в localStorage с переключением и удалением; кнопка "Diff vs base" подсвечивает изменённые относительно исходного текста элементы
