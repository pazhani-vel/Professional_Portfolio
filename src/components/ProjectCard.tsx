import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, Code2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { Project } from "../data/resume";
import GlassCard from "./GlassCard";
import AnimatedButton from "./AnimatedButton";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <GlassCard index={index} className="flex flex-col">
        <div className="mb-4 flex h-36 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20">
          <Code2 size={40} className="text-secondary" />
        </div>

        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-lg font-semibold text-text">{project.name}</h3>
          <span className="shrink-0 text-xs text-muted">{project.year}</span>
        </div>

        <p className="mt-2 text-sm text-muted leading-relaxed">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <span
              key={t}
              className="rounded-full border border-secondary/30 bg-secondary/5 px-2.5 py-1 text-xs text-secondary"
            >
              {t}
            </span>
          ))}
        </div>

        <ul className="mt-4 space-y-1.5 text-sm text-muted">
          {project.features.slice(0, 2).map((f) => (
            <li key={f} className="flex gap-2">
              <span className="text-primary">&bull;</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.github && (
            <AnimatedButton href={project.github} target="_blank" variant="secondary" className="!px-4 !py-2 text-xs">
              <FaGithub size={14} /> GitHub
            </AnimatedButton>
          )}
          {project.live && (
            <AnimatedButton href={project.live} target="_blank" variant="primary" className="!px-4 !py-2 text-xs">
              <ExternalLink size={14} /> Live Demo
            </AnimatedButton>
          )}
          <button
            onClick={() => setOpen(true)}
            className="ml-auto text-xs font-medium text-secondary hover:underline"
          >
            View Details
          </button>
        </div>
      </GlassCard>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-8"
            >
              <div className="flex items-start justify-between">
                <h3 className="font-heading text-2xl font-bold text-text">{project.name}</h3>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="text-muted hover:text-text"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="mt-6 space-y-5 text-sm leading-relaxed">
                <div>
                  <h4 className="mb-1 font-semibold text-secondary">Overview</h4>
                  <p className="text-muted">{project.overview}</p>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-secondary">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((t) => (
                      <span key={t} className="rounded-full bg-primary/10 px-3 py-1 text-xs text-text">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-secondary">Challenges</h4>
                  <p className="text-muted">{project.challenges}</p>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-secondary">Solution</h4>
                  <p className="text-muted">{project.solution}</p>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-secondary">Outcome</h4>
                  <p className="text-muted">{project.outcome}</p>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-secondary">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((s) => (
                      <span key={s} className="rounded-full bg-secondary/10 px-3 py-1 text-xs text-secondary">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
