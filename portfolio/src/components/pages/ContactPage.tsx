import { motion } from "framer-motion";
import { PERSONAL_INFO } from "@/data/personal-info";
import { Mail, MapPin, Github, Linkedin, FileText } from "lucide-react";

export function ContactPage() {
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
            Get in Touch
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-ink mb-4">
            Contact
          </h1>
          <p className="text-base text-ink-muted max-w-xl">
            Available for engineering roles. Let's talk.
          </p>
        </motion.div>

        {/* Contact grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <motion.a
            href={`mailto:${info.contact.email}`}
            className="flex items-center gap-4 p-5 rounded-lg border border-border hover:border-border-strong transition-colors group"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Mail className="w-5 h-5 text-ink-faint group-hover:text-ink-muted transition-colors" />
            <div>
              <div className="text-xs text-ink-faint mb-0.5">Email</div>
              <div className="text-sm font-medium text-ink-light">{info.contact.email}</div>
            </div>
          </motion.a>

          <motion.div
            className="flex items-center gap-4 p-5 rounded-lg border border-border"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <MapPin className="w-5 h-5 text-ink-faint" />
            <div>
              <div className="text-xs text-ink-faint mb-0.5">Location</div>
              <div className="text-sm font-medium text-ink-light">{info.contact.location}</div>
            </div>
          </motion.div>

          <motion.a
            href={info.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-5 rounded-lg border border-border hover:border-border-strong transition-colors group"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Github className="w-5 h-5 text-ink-faint group-hover:text-ink-muted transition-colors" />
            <div>
              <div className="text-xs text-ink-faint mb-0.5">GitHub</div>
              <div className="text-sm font-medium text-ink-light">github.com/ichaiwizm</div>
            </div>
          </motion.a>

          <motion.a
            href={info.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-5 rounded-lg border border-border hover:border-border-strong transition-colors group"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <Linkedin className="w-5 h-5 text-ink-faint group-hover:text-ink-muted transition-colors" />
            <div>
              <div className="text-xs text-ink-faint mb-0.5">LinkedIn</div>
              <div className="text-sm font-medium text-ink-light">LinkedIn Profile</div>
            </div>
          </motion.a>
        </div>

        {/* CV download */}
        <motion.div
          className="pt-8 border-t border-border"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <a
            href="/Ichai_Wizman_AI_Engineer.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border-strong text-sm font-medium text-ink-light hover:bg-surface-alt transition-colors"
          >
            <FileText className="w-4 h-4" />
            Download CV (PDF)
          </a>
        </motion.div>
      </div>
    </div>
  );
}
