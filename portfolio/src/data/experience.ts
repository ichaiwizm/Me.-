export type Experience = {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
};

export const EXPERIENCES: Experience[] = [
  {
    id: "phonegs",
    company: "PhoneGS",
    position: "Software Engineer",
    location: "Jerusalem, Israel",
    startDate: "2023",
    endDate: "",
    current: true,
    description: "Only engineer on an enterprise VoIP platform, from the real-time layer to the infrastructure it runs on.",
    responsibilities: [
      "Only engineer on an enterprise VoIP platform: 11 microservices in React, Node.js and Laravel, self-hosted on a Proxmox cluster",
      "Built the real-time layer on Asterisk, FusionPBX and WebRTC. It holds 500 concurrent calls at under 100 ms P95 signaling latency.",
      "Since 2023 I make every architecture decision and run every deployment, across backend, frontend and infrastructure.",
    ],
    technologies: ["React", "Node.js", "Laravel", "Asterisk", "FusionPBX", "WebRTC", "Proxmox", "Docker"],
  },
  {
    id: "freelance-ai",
    company: "Freelance — AI Agents & Automation",
    position: "Independent Software Engineer",
    location: "Jerusalem, remote (France / UK / US)",
    startDate: "2023",
    endDate: "",
    current: true,
    description: "AI agents and platforms built for paying clients in three countries.",
    responsibilities: [
      "Emet Expertise (accounting firm, France). An agent that codes supplier invoices inside Pennylane. It handles 80 to 90% of them on its own at 95 to 98% accuracy, for less than $1 per 10,000 invoices. Measured against a full year of the firm's real invoices.",
      "AIVA Tech Labs (UK). Lync, a platform that helps small businesses adopt AI. It profiles the company, names the tools that fit its trade, writes the playbook step by step, and books a vetted adviser for owners who would rather be shown than read. I built both sides, business and adviser.",
      "Formalyon (professional training, France). Trainer and trainee module on their CRM: attendance sheets, automatic reminders when a sheet goes unsigned, referral tracking.",
      "Genius Prep (test prep, US). SEO and the lead engine behind it, on a monthly retainer. Every inbound lead is checked automatically: where the traffic came from, the network it came through, whether the phone number is real. The client only calls back real people.",
    ],
    technologies: ["Next.js", "TypeScript", "Python", "PocketBase", "Claude Agent SDK", "Playwright"],
  },
  {
    id: "freelance",
    company: "Freelance",
    position: "Full-Stack Developer & Automation Engineer",
    location: "France",
    startDate: "2020",
    endDate: "2023",
    current: false,
    description: "Built SaaS platforms, automation systems, and custom tooling for a range of clients.",
    responsibilities: [
      "Built SaaS products and custom web apps for French clients, from first sketch to production server.",
      "Wrote scraping and automation systems in Playwright and Puppeteer to replace manual data work.",
      "Wired in payment, CRM and marketing APIs, and built the back offices that ran on top of them.",
    ],
    technologies: ["React", "Node.js", "Python", "PHP", "PostgreSQL", "Playwright"],
  },
];

export const EDUCATION = [
  {
    id: "self-taught",
    institution: "Independent",
    degree: "Self-taught Software Engineering",
    location: "",
    year: "2018–2020",
  },
  {
    id: "webschool",
    institution: "WebSchool",
    degree: "Web Development Training — Full-Stack",
    location: "France",
    year: "2019",
  },
];
