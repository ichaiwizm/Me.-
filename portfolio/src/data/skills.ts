export type SkillCategory = {
  label: string;
  skills: string[];
};

export const SKILL_CATEGORIES: Record<string, SkillCategory> = {
  languages: {
    label: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "PHP"],
  },
  frontend: {
    label: "Frontend",
    skills: ["React", "Next.js", "Vite", "Tailwind CSS"],
  },
  backend: {
    label: "Backend",
    skills: ["Node.js", "Fastify", "Laravel", "REST APIs", "SSE"],
  },
  infra: {
    label: "Infra & Data",
    skills: ["Docker", "PocketBase", "Redis", "BullMQ", "PostgreSQL", "SQLite"],
  },
  ai: {
    label: "AI Systems",
    skills: [
      "LLM integrations",
      "Provider abstraction",
      "RAG pipelines",
      "Workflow orchestration",
    ],
  },
  other: {
    label: "Other",
    skills: ["Playwright", "Electron", "WebRTC", "Asterisk/VoIP", "PDF pipelines"],
  },
};
