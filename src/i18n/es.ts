import type { Translations } from "./types";
import { experience } from "../data/experience";
import { projects } from "../data/projects";
import { skillGroups } from "../data/skills";

const skillGroupNames: Record<string, string> = {
  frontend: "Frontend",
  css: "CSS & UI",
  state: "Gestión de estado",
  backend: "Backend",
  infra: "BD e infraestructura",
  tools: "Herramientas y protocolos",
  practices: "Prácticas",
  ai: "Herramientas AI",
};

export const es: Translations = {
  lang: "es",
  meta: {
    title: "Ivan Tkachenko - Desarrollador Senior Full Stack",
    description:
      "Desarrollador Senior Full Stack con 15 años de experiencia. React, Vue, TypeScript, Node.js, Go. Disponible para trabajo remoto.",
  },
  nav: {
    about: "Sobre mí",
    experience: "Experiencia",
    projects: "Proyectos",
    skills: "Habilidades",
    contact: "Contacto",
    blog: "Blog",
  },
  blog: {
    title: "Blog",
    allPosts: "All Posts",
    backToBlog: "← Back to Blog",
    readMore: "Read more",
  },
  sidebar: {
    name: "Ivan Tkachenko",
    title: "Senior Full Stack Developer",
    location: "Buenos Aires, Argentina",
    timezone: "UTC−3",
    bio: ["Web", "Mobile", "Backend", "AI-first", "15 años"],
    available: "Disponible para trabajo remoto",
  },
  about: {
    title: "Sobre mí",
    paragraphs: [
      "Llevo 15 años creando productos para startups y grandes empresas. Desarrollé aplicaciones web y móviles desde cero y migré proyectos grandes de sistemas legacy a un stack moderno. Armé procesos de desarrollo, hice code review, me ocupé de los releases y lideré un equipo de 5 ingenieros.",
      "Mi experiencia abarca todo el stack de desarrollo: apps web y móviles, extensiones de navegador y sistemas de diseño, APIs, bases de datos e integraciones con servicios externos.",
      "Trabajé en producción con React, React Native, Vue, TypeScript, Node.js, Go, PHP y más. Uso activamente la IA en el desarrollo: trabajo con Claude Code siguiendo spec-driven development (prefiero OpenSpec).",
    ],
  },
  experience: {
    title: "Experiencia",
    present: "Presente",
    items: experience.map((e) => ({
      company: e.company,
      skills: e.skills,
      ...e.es,
      url: e.es.url ?? e.url,
    })),
  },
  projects: {
    title: "Proyectos",
    items: projects.map((p) => ({
      name: p.name,
      logo: p.logo,
      stack: p.stack,
      github: p.github,
      demo: p.demo,
      ...p.es,
    })),
  },
  skills: {
    title: "Habilidades",
    groups: skillGroups.map((g) => ({ name: skillGroupNames[g.key] ?? g.key, items: g.items })),
  },
  contact: {
    title: "Contacto",
    text: "Disponible para trabajo remoto a tiempo completo o por contrato. Escríbeme por email o Telegram — respondo en menos de 24 horas.",
    downloadCv: "Descargar CV",
  },
};
