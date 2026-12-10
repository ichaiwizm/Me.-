import { motion } from "framer-motion";
import { PERSONAL_INFO } from "@/data/personal-info";
import { ArrowDown, FileText } from "lucide-react";

export function HomePage() {
  const info = PERSONAL_INFO;

  return (
    <div className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-24 pb-16">
      <div className="max-w-4xl">
        {/* Name */}
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {info.fullName}
        </motion.h1>

        {/* Title — single strong sentence */}
        <motion.p
          className="text-lg md:text-xl text-ink-light font-medium mb-3 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          Software Engineer. I build AI agents that run in production for clients.
        </motion.p>

        {/* One-liner positioning */}
        <motion.p
          className="text-base text-ink-faint max-w-2xl leading-relaxed mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          An invoice agent for an accounting firm in France, a B2B platform for a company in the UK, a lead engine for a test-prep business in the US. Since 2023 I am also the only engineer on an enterprise VoIP platform.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap gap-4 mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <button
            onClick={() => {
              window.dispatchEvent(new CustomEvent("app:navigate", { detail: { page: "projets" } }));
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-ink text-surface text-sm font-medium rounded-lg hover:bg-ink-light transition-colors"
          >
            View Projects
            <ArrowDown className="w-4 h-4" />
          </button>
          <a
            href="/Ichai_Wizman_AI_Engineer.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border-strong text-ink-light text-sm font-medium rounded-lg hover:bg-surface-alt transition-colors"
          >
            <FileText className="w-4 h-4" />
            Download CV
          </a>
        </motion.div>

        {/* Proof chips */}
        <motion.div
          className="flex flex-col gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          {info.proofPoints.map((point, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-3 text-sm text-ink-muted"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.55 + i * 0.08 }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-ink-ghost flex-shrink-0" />
              {point}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
