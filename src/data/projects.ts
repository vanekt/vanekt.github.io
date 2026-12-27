// Source of truth for projects.
// To add/edit a project — edit only this file.

export interface ProjectEntry {
  name: string;
  logo?: string;
  stack: string[];
  github?: string;
  demo?: string;
  en: { description: string };
  ru: { description: string };
  es: { description: string };
}

export const projects: ProjectEntry[] = [
  {
    name: "GabbyBird",
    logo: "/logos/gabbybird.png",
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Reanimated",
      "React",
      "Vite",
      "Ant Design",
      "Supabase",
      "PostgreSQL",
      "Drizzle ORM",
      "Cloudflare",
      "Google Cloud",
      "Google Play",
      "AdMob",
    ],
    demo: "https://gabbybird.app/",
    en: {
      description:
        "Speech development app for young children, on Android and the web, in three languages. Built the app and a complex admin panel for editing, previewing and publishing lessons, with analytics, orders and feedback.",
    },
    ru: {
      description:
        "Приложение для развития речи малышей на Android и в вебе, на трёх языках. Разработал приложение и сложную админку, где редактируются, проверяются и публикуются уроки, с аналитикой, заказами и отзывами.",
    },
    es: {
      description:
        "App para el desarrollo del habla en niños pequeños, en Android y web, en tres idiomas. Desarrollé la app y un panel de administración complejo para editar, previsualizar y publicar lecciones, con métricas, pedidos y comentarios.",
    },
  },
  {
    name: "Mitramite Status",
    logo: "/logos/mitramite.png",
    stack: ["JavaScript", "Manifest V3", "Chrome", "Firefox"],
    github: "https://github.com/vanekt/mitramite-form",
    demo: "https://chromewebstore.google.com/detail/mitramite-renaper-status/afjbckgljnnaimdckbgaigfjnnmlobai",
    en: {
      description:
        "Browser extension that restores the status lookup for Argentine DNI and passports on the RENAPER website: progress stages, tracking history and recent lookups.",
    },
    ru: {
      description:
        "Расширение для браузера, которое возвращает на сайт RENAPER проверку статуса аргентинских DNI и паспортов: этапы изготовления, история отслеживания и недавние запросы.",
    },
    es: {
      description:
        "Extensión de navegador que recupera en el sitio de RENAPER la consulta del estado del DNI y del pasaporte argentino: etapas, historial de seguimiento y consultas recientes.",
    },
  },
  {
    name: "PrivacyPick",
    logo: "/logos/privacypick.png",
    stack: ["Astro", "Tailwind CSS", "TypeScript", "Cloudflare"],
    demo: "https://privacypick.com/",
    en: {
      description:
        "Review and comparison site for privacy and security tools: VPNs, browsers, password managers, messengers and more.",
    },
    ru: {
      description:
        "Сайт с обзорами и сравнениями инструментов для приватности и безопасности: VPN, браузеры, менеджеры паролей, мессенджеры и другое.",
    },
    es: {
      description:
        "Sitio de reseñas y comparaciones de herramientas de privacidad y seguridad: VPNs, navegadores, gestores de contraseñas, apps de mensajería y más.",
    },
  },
  {
    name: "Fornex Hosting",
    logo: "/logos/fornex.svg",
    stack: ["Vue 3", "Pinia", "Headless UI", "Tailwind CSS", "Vue Router", "VueUse"],
    demo: "https://fornex.com/",
    en: {
      description:
        "Client portal for a hosting provider: VPS, dedicated servers, VPN, S3, domains and DNS. Migrated key modules from a legacy Vue 2 monorepo to a modern Vue 3 stack, replacing Django-rendered views with a fully client-side architecture.",
    },
    ru: {
      description:
        "Личный кабинет хостинг-провайдера: VPS, выделенные серверы, VPN, S3, домены и DNS. Мигрировал ключевые модули с legacy Vue 2 монорепозитория на современный стек Vue 3, заменив серверный рендеринг на клиентскую архитектуру.",
    },
    es: {
      description:
        "Área de clientes de un proveedor de hosting: VPS, servidores dedicados, VPN, S3, dominios y DNS. Migré módulos clave de un monorepo legacy en Vue 2 a Vue 3, reemplazando vistas renderizadas en Django por una arquitectura del lado del cliente.",
    },
  },
  {
    name: "GymTeam",
    logo: "/logos/gymteam.png",
    stack: ["TypeScript", "React", "Next.js", "Node.js", "Go", "PostgreSQL"],
    demo: "https://gymteam.ru/sections",
    en: {
      description:
        "Online fitness platform. Built the web interface and admin panel from scratch, developed a component library, a dozen embeddable widgets, and integration libraries for third-party services. Led frontend architecture and collaborated with design on the UI system.",
    },
    ru: {
      description:
        "Платформа онлайн-фитнеса. С нуля разработал веб-интерфейс и панель администратора, создал библиотеку компонентов, около десятка встраиваемых виджетов и библиотеки интеграции со сторонними сервисами. Руководил frontend-архитектурой и работал с дизайнерами над UI-системой.",
    },
    es: {
      description:
        "Plataforma de fitness online. Desarrollé desde cero la interfaz web y el panel de administración, una biblioteca de componentes, una docena de widgets embebibles y bibliotecas de integración con servicios externos. Lideré la arquitectura frontend y colaboré con diseño en el sistema de interfaz.",
    },
  },
  {
    name: "Citeck ECOS",
    logo: "/logos/citeck.svg",
    stack: ["React", "Redux", "JavaScript", "Webpack", "bpmn-js", "formio.js"],
    github: "https://github.com/Citeck",
    en: {
      description:
        "Open-source platform for managing business processes, employees and company documents. Designed and built a new SPA from scratch, migrated the legacy stack, and developed a BPMN process editor and a custom form builder.",
    },
    ru: {
      description:
        "Open-source платформа для управления бизнес-процессами, сотрудниками и документами компании. Спроектировал и разработал новый SPA с нуля, мигрировал legacy-стек, создал редактор BPMN-процессов и конструктор форм.",
    },
    es: {
      description:
        "Plataforma open source para gestionar procesos de negocio, empleados y documentos. Diseñé y construí una nueva SPA desde cero, migré el stack legacy y desarrollé un editor de procesos BPMN y un constructor de formularios.",
    },
  },
  {
    name: "iRecommend.ru",
    logo: "/logos/irecommend.png",
    stack: ["React", "React Native", "Go", "PHP", "gRPC", "PostgreSQL"],
    demo: "https://irecommend.ru/",
    en: {
      description:
        "Review platform for products and services. Developed the SPA and a React Native mobile app prototype. Contributed to a Golang microservices framework and a cross-platform RPC protocol based on gRPC.",
    },
    ru: {
      description:
        "Платформа отзывов о товарах и услугах. Разработал SPA и прототип мобильного приложения на React Native. Участвовал в создании фреймворка микросервисов на Go и кроссплатформенного RPC-протокола на базе gRPC.",
    },
    es: {
      description:
        "Plataforma de reseñas de productos y servicios. Desarrollé la SPA y un prototipo de app móvil en React Native. Colaboré en un framework de microservicios en Go y en un protocolo RPC multiplataforma sobre gRPC.",
    },
  },
  {
    name: "Bonusway",
    logo: "/logos/bonusway.svg",
    stack: ["React", "PHP", "MySQL", "AWS", "Ionic"],
    demo: "https://bonusway.com/",
    en: {
      description:
        "The leading e-commerce cashback service in Europe. Built admin panel features including reports and partner network management, automated integrations with Admitad, Adtraction, Tradedoubler, and Tradetracker, browser extensions, and a hybrid mobile app.",
    },
    ru: {
      description:
        "Ведущий европейский кешбэк-сервис. Разработал функционал панели администратора: отчёты и управление партнёрскими сетями, фоновые скрипты интеграции Admitad, Adtraction, Tradedoubler, Tradetracker, расширения для браузеров и гибридное мобильное приложение.",
    },
    es: {
      description:
        "El servicio de cashback líder en Europa. Desarrollé funciones del panel de administración (reportes y redes de socios), integraciones automáticas con Admitad, Adtraction, Tradedoubler y Tradetracker, extensiones de navegador y una app móvil híbrida.",
    },
  },
  {
    name: "GRAM",
    stack: ["PHP", "Yii2", "MySQL", "jQuery"],
    en: {
      description:
        "CRM for a door manufacturer. Built an order configurator with a real-time visual preview of the assembled door - panels, hardware, and architraves. Included report generation, invoice and cutting sheet export, and role-based user access management.",
    },
    ru: {
      description:
        "CRM для производителя дверей. Конфигуратор заказов с визуальным превью собранной двери в реальном времени - полотно, фурнитура, наличники. Генерация отчётов, выгрузка счетов-фактур и листов раскроя, управление пользователями с разграничением прав доступа.",
    },
    es: {
      description:
        "CRM para un fabricante de puertas. Construí un configurador de pedidos con vista previa en tiempo real de la puerta armada: paneles, herrajes y marcos. Incluía reportes, exportación de facturas y hojas de corte y permisos por rol.",
    },
  },
  {
    name: "vanekt.github.io",
    stack: ["Astro", "Tailwind", "TypeScript", "Claude Code"],
    github: "https://github.com/vanekt/vanekt.github.io",
    demo: "https://vanekt.github.io",
    en: {
      description:
        "This site - a minimal, fast personal portfolio built with Astro, Tailwind CSS 4, and zero JS by default. Designed from a self-written PRD and Design Brief; scored Lighthouse 95+ on Performance, Accessibility, and SEO.",
    },
    ru: {
      description:
        "Этот сайт - минималистичное быстрое портфолио на Astro, Tailwind CSS 4, без JS по умолчанию. Спроектирован по собственному PRD и Design Brief; Lighthouse 95+ по Performance, Accessibility и SEO.",
    },
    es: {
      description:
        "Este sitio: un portfolio personal rápido y minimalista hecho con Astro y Tailwind CSS 4, sin JS por defecto. Diseñado a partir de un PRD y un Design Brief propios; Lighthouse 95+ en rendimiento, accesibilidad y SEO.",
    },
  },
];
