import type { Translations } from "./types";
import { experience } from "../data/experience";
import { projects } from "../data/projects";
import { skillGroups } from "../data/skills";

const skillGroupNames: Record<string, string> = {
  frontend: "Frontend",
  css: "CSS & UI",
  state: "Управление состоянием",
  backend: "Backend",
  infra: "БД и инфраструктура",
  tools: "Инструменты и протоколы",
  practices: "Практики",
  ai: "AI-инструменты",
};

export const ru: Translations = {
  lang: "ru",
  meta: {
    title: "Иван Ткаченко - Senior Full Stack разработчик",
    description:
      "Senior Full Stack разработчик с 15 годами опыта. React, Vue, TypeScript, Node.js, Go. Открыт к удалённой работе.",
  },
  nav: {
    about: "Обо мне",
    experience: "Опыт",
    projects: "Проекты",
    skills: "Навыки",
    contact: "Контакты",
    blog: "Блог",
  },
  blog: {
    title: "Блог",
    allPosts: "Все статьи",
    backToBlog: "← К статьям",
    readMore: "Читать",
  },
  sidebar: {
    name: "Иван Ткаченко",
    title: "Senior Full Stack разработчик",
    location: "Буэнос-Айрес, Аргентина",
    timezone: "UTC−3",
    bio: ["Web", "Mobile", "Backend", "AI-first", "15 лет опыта"],
    available: "Открыт к удалённой работе",
  },
  about: {
    title: "Обо мне",
    paragraphs: [
      "15 лет делаю продукты для стартапов и enterprise-компаний. Строил веб и мобильные приложения с нуля, переводил крупные проекты с легаси на современный стек. Выстраивал процессы разработки, проводил код-ревью, отвечал за релизы и руководил командой из 5 инженеров.",
      "Мой опыт охватывает весь стек разработки: веб и мобильные приложения, расширения для браузеров и дизайн-системы, API, базы данных и интеграции со сторонними сервисами.",
      "В продакшене работал с React, React Native, Vue, TypeScript, Node.js, Go, PHP и многим другим. Активно использую AI в разработке: работаю с Claude Code по принципу spec-driven development (предпочитаю OpenSpec).",
    ],
  },
  experience: {
    title: "Опыт работы",
    present: "н.в.",
    items: experience.map((e) => ({
      company: e.company,
      skills: e.skills,
      ...e.ru,
      url: e.ru.url ?? e.url,
    })),
  },
  projects: {
    title: "Проекты",
    items: projects.map((p) => ({
      name: p.name,
      logo: p.logo,
      stack: p.stack,
      github: p.github,
      demo: p.demo,
      ...p.ru,
    })),
  },
  skills: {
    title: "Навыки",
    groups: skillGroups.map((g) => ({ name: skillGroupNames[g.key] ?? g.key, items: g.items })),
  },
  contact: {
    title: "Контакты",
    text: "Открыт к удалённой full-time или контрактной работе. Пишите на email или в Telegram - отвечаю в течение 24 часов.",
    downloadCv: "Скачать CV",
  },
};
