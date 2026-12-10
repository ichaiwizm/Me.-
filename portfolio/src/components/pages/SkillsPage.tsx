import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/skills";

export function SkillsPage() {
  const categories = Object.entries(SKILL_CATEGORIES);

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
            Technical Profile
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-ink mb-4">
            Skills
          </h1>
          <p className="text-base text-ink-muted max-w-2xl">
            Technologies and domains I work with daily, from frontend to AI infrastructure.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
          {categories.map(([key, category], i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <h3 className="text-xs font-semibold text-ink-faint uppercase tracking-widest mb-3">
                {category.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm px-3 py-1.5 rounded bg-surface-alt text-ink-light font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
