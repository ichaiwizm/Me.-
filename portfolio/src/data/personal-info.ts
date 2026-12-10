export const PERSONAL_INFO = {
  fullName: "Ichai Wizman",
  title: "Software Engineer — AI Agents & Automation",
  subtitle: "AI agents that run in production, and the systems they run on",

  contact: {
    email: "ichaiwizm@gmail.com",
    phone: "+33 7 66 00 28 89",
    location: "Jerusalem, Israel",
  },

  bio: {
    short:
      "I build AI agents that run in production for clients: an invoice agent for an accounting firm in France, a B2B platform for a company in the UK, a lead engine for a test-prep business in the US.",

    long: `I build AI agents that run in production for clients: an invoice agent for an accounting firm in France, a B2B platform for a company in the UK, a lead engine for a test-prep business in the US.

Since 2023 I am also the only engineer on an enterprise VoIP platform: 11 microservices in React, Node.js and Laravel, a real-time layer on Asterisk, FusionPBX and WebRTC, self-hosted on a Proxmox cluster. Every architecture decision and every deployment is mine.

On my own time I am building Ariane, a personal operating system. Twenty-one modules cover my mail, WhatsApp, calendar, contacts, Drive, bank accounts, documents, app stores and my own machines. They expose 256 typed actions, and every one of them goes through a single broker, with each call logged and each access granted per project.

Self-taught, six years.`,
  },

  proofPoints: [
    "Invoice agent handling 80 to 90% of a firm's invoices at 95 to 98% accuracy",
    "500 concurrent calls at under 100 ms P95 signaling latency",
    "256 typed actions behind one broker, every call logged",
    "Self-taught, six years, four paying clients in production",
  ],

  languages: [
    { name: "French", level: "Native" },
    { name: "English", level: "Fluent" },
    { name: "Hebrew", level: "Beginner" },
  ],

  social: {
    github: "https://github.com/ichaiwizm",
    linkedin: "https://www.linkedin.com/in/icha%C3%AF-wizman-892478323/",
  },
} as const;
