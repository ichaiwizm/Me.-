import { motion } from "framer-motion";
import { PERSONAL_INFO } from "@/data/personal-info";
import { EXPERIENCES, EDUCATION } from "@/data/experience";

export function AboutPage() {
  const info = PERSONAL_INFO;

  return (
    <div className="min-h-screen pt-28 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-medium text-ink-faint uppercase tracking-widest mb-3">
            About
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-ink mb-6">
            Background
          </h1>
          <p className="text-base text-ink-muted leading-relaxed max-w-2xl whitespace-pre-line">
            {info.bio.long}
          </p>
        </motion.div>

        {/* Experience */}
        <motion.section
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-xs font-semibold text-ink-faint uppercase tracking-widest mb-8">
            Experience
          </h2>

          <div className="space-y-10">
            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={exp.id}
                className="border-l-2 border-border pl-6"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-baseline justify-between gap-4 mb-1">
                  <h3 className="text-lg font-semibold text-ink">{exp.position}</h3>
                  <span className="text-sm text-ink-faint whitespace-nowrap">
                    {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                <p className="text-sm text-ink-muted mb-3">
                  {exp.company} — {exp.location}
                </p>
                <ul className="space-y-1.5">
                  {exp.responsibilities.map((r, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-ink-muted">
                      <span className="text-ink-ghost mt-0.5">—</span>
                      {r}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="text-xs px-2 py-0.5 rounded bg-surface-alt text-ink-muted">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Education */}
        <motion.section
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-xs font-semibold text-ink-faint uppercase tracking-widest mb-8">
            Education
          </h2>

          {EDUCATION.map((edu) => (
            <div key={edu.id} className="border-l-2 border-border pl-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-base font-semibold text-ink">{edu.degree}</h3>
                <span className="text-sm text-ink-faint">{edu.year}</span>
              </div>
              <p className="text-sm text-ink-muted">{edu.institution} — {edu.location}</p>
            </div>
          ))}
        </motion.section>

        {/* Languages */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-xs font-semibold text-ink-faint uppercase tracking-widest mb-6">
            Languages
          </h2>
          <div className="flex gap-8">
            {info.languages.map((lang) => (
              <div key={lang.name}>
                <span className="text-sm font-medium text-ink-light">{lang.name}</span>
                <span className="text-sm text-ink-faint ml-2">{lang.level}</span>
              </div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
