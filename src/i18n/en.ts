import type { Translations } from "./types";
import { experience } from "../data/experience";
import { projects } from "../data/projects";
import { skillGroups } from "../data/skills";

const skillGroupNames: Record<string, string> = {
  frontend: "Frontend",
  css: "CSS & UI",
  state: "State Management",
  backend: "Backend",
  infra: "Databases & Infra",
  tools: "Tools & Protocols",
  practices: "Practices",
  ai: "AI Tools",
};

export const en: Translations = {
  lang: "en",
  meta: {
    title: "Ivan Tkachenko - Senior Full Stack Engineer",
    description:
      "Senior Full Stack Engineer with 15 years building products teams actually ship. React, Vue, TypeScript, Node.js, Go. Open to remote.",
  },
  nav: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    contact: "Contact",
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
    title: "Senior Full Stack Engineer",
    location: "Buenos Aires, Argentina",
    timezone: "UTC−3",
    bio: ["Web", "Mobile", "Backend", "AI-first", "15 YoE"],
    available: "Open to remote",
  },
  about: {
    title: "About",
    paragraphs: [
      "For 15 years I've been building products for startups and enterprise companies. I've built web and mobile apps from scratch and moved large projects from legacy to a modern stack. I set up development processes, reviewed code, owned releases and led a team of 5 engineers.",
      "My experience covers the whole development stack: web and mobile apps, browser extensions and design systems, APIs, databases and third-party integrations.",
      "I've worked in production with React, React Native, Vue, TypeScript, Node.js, Go, PHP and more. I actively use AI in development, working with Claude Code in a spec-driven way (I prefer OpenSpec).",
    ],
  },
  experience: {
    title: "Experience",
    present: "Present",
    items: experience.map((e) => ({
      company: e.company,
      skills: e.skills,
      ...e.en,
      url: e.en.url ?? e.url,
    })),
  },
  projects: {
    title: "Projects",
    items: projects.map((p) => ({
      name: p.name,
      logo: p.logo,
      stack: p.stack,
      github: p.github,
      demo: p.demo,
      ...p.en,
    })),
  },
  skills: {
    title: "Skills",
    groups: skillGroups.map((g) => ({ name: skillGroupNames[g.key] ?? g.key, items: g.items })),
  },
  contact: {
    title: "Contact",
    text: "Open to remote full-time or contract. Reach out via email or Telegram - I reply within 24 hours.",
    downloadCv: "Download CV",
  },
};
