import { motion } from "framer-motion";
import { PROJECTS, type Project } from "@/data/projects";
import { useState } from "react";
import { ChevronDown, ChevronUp, ArrowRight } from "lucide-react";

function ProjectCard({
  project,
  index,
  onCaseStudy,
}: {
  project: Project;
  index: number;
  onCaseStudy?: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      className="border-b border-border pb-8 mb-8 last:border-0"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="text-xl font-semibold text-ink">{project.title}</h3>
        {project.category === "primary" && (
          <span className="text-xs font-medium text-ink-faint uppercase tracking-wider whitespace-nowrap mt-1">
            Core
          </span>
        )}
      </div>

      {/* One-liner */}
      <p className="text-sm text-ink-muted leading-relaxed mb-4 max-w-3xl">
        {project.oneLiner}
      </p>

      {/* Metrics */}
      {project.metrics && (
        <div className="flex flex-wrap gap-3 mb-4">
          {project.metrics.map((m) => (
            <span
              key={m}
              className="text-xs px-2.5 py-1 rounded border border-border text-ink-muted font-medium"
            >
              {m}
            </span>
          ))}
        </div>
      )}

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="text-xs px-2.5 py-1 rounded bg-surface-alt text-ink-muted font-medium"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Highlights */}
      <ul className="space-y-1.5 mb-4">
        {project.highlights.map((h, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-ink-muted">
            <span className="text-ink-ghost mt-0.5">—</span>
            {h}
          </li>
        ))}
      </ul>

      {/* Actions row */}
      <div className="flex items-center gap-4">
        {/* Architecture toggle */}
        {project.architecture && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 text-xs font-medium text-ink-faint hover:text-ink-muted transition-colors"
          >
            {expanded ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
            Architecture
          </button>
        )}

        {/* Case study link */}
        {project.caseStudy && onCaseStudy && (
          <button
            onClick={() => onCaseStudy(project.id)}
            className="flex items-center gap-1.5 text-xs font-medium text-ink-faint hover:text-ink-muted transition-colors"
          >
            Read case study
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Expanded architecture */}
      {expanded && project.architecture && (
        <motion.p
          className="mt-3 text-sm text-ink-muted leading-relaxed pl-5 border-l-2 border-border"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.2 }}
        >
          {project.architecture}
        </motion.p>
      )}
    </motion.div>
  );
}

export function ProjectsPage({ onCaseStudy }: { onCaseStudy?: (id: string) => void }) {
  const primary = PROJECTS.filter((p) => p.category === "primary");
  const secondary = PROJECTS.filter((p) => p.category === "secondary");

  return (
    <div className="min-h-screen pt-28 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-medium text-ink-faint uppercase tracking-widest mb-3">
            Selected Work
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-ink mb-4">
            Projects
          </h1>
          <p className="text-base text-ink-muted max-w-2xl">
            One system I have been building for months, and the ones that came before it.
          </p>
        </motion.div>

        {/* Primary projects */}
        <div className="mb-16">
          {primary.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} onCaseStudy={onCaseStudy} />
          ))}
        </div>

        {/* Secondary projects */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-8">
            <p className="text-xs font-medium text-ink-faint uppercase tracking-widest">
              More Projects
            </p>
            <div className="flex-1 h-px bg-border" />
          </div>
          {secondary.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index + primary.length} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
