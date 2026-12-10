import { motion } from "framer-motion";
import { PROJECTS } from "@/data/projects";
import { ArrowLeft } from "lucide-react";

export function CaseStudyPage({ projectId, onBack }: { projectId: string; onBack: () => void }) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project?.caseStudy) return null;

  const cs = project.caseStudy;

  return (
    <div className="min-h-screen pt-28 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-3xl">
        {/* Back */}
        <motion.button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-ink-faint hover:text-ink-muted transition-colors mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </motion.button>

        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-medium text-ink-faint uppercase tracking-widest mb-3">
            Case Study
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-ink mb-4">
            {project.title}
          </h1>
          <p className="text-base text-ink-muted leading-relaxed">
            {project.oneLiner}
          </p>

          {/* Tech + metrics row */}
          <div className="flex flex-wrap gap-2 mt-6">
            {cs.stack.map((t) => (
              <span key={t} className="text-xs px-2.5 py-1 rounded bg-surface-alt text-ink-muted font-medium">
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Sections */}
        <div className="space-y-12">
          <Section title="Problem" delay={0.1}>
            <p className="text-sm text-ink-muted leading-relaxed">{cs.problem}</p>
          </Section>

          <Section title="Why it mattered" delay={0.15}>
            <p className="text-sm text-ink-muted leading-relaxed">{cs.whyItMattered}</p>
          </Section>

          <Section title="What I built" delay={0.2}>
            <ul className="space-y-3">
              {cs.whatIBuilt.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-ink-muted leading-relaxed">
                  <span className="text-ink-ghost mt-0.5 flex-shrink-0">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Technical challenges" delay={0.25}>
            <ul className="space-y-3">
              {cs.technicalChallenges.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-ink-muted leading-relaxed">
                  <span className="text-ink-ghost mt-0.5 flex-shrink-0">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Trade-offs" delay={0.3}>
            <ul className="space-y-3">
              {cs.tradeoffs.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-ink-muted leading-relaxed">
                  <span className="text-ink-ghost mt-0.5 flex-shrink-0">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </Section>
        </div>

        {/* Metrics bar */}
        {project.metrics && (
          <motion.div
            className="mt-16 pt-8 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {project.metrics.map((m) => (
              <div key={m} className="text-center">
                <div className="text-sm font-semibold text-ink">{m}</div>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

function Section({ title, children, delay = 0 }: { title: string; children: React.ReactNode; delay?: number }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
    >
      <h2 className="text-xs font-semibold text-ink-faint uppercase tracking-widest mb-4">
        {title}
      </h2>
      {children}
    </motion.section>
  );
}
