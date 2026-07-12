import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { projects, skillCategories, certifications, hackathons } from "../data/resume";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import SkillCard from "../components/SkillCard";
import CertificationCard from "../components/CertificationCard";
import GlassCard from "../components/GlassCard";
import {personal} from "../data/resume";


export default function Projects() {
  return (
    <div className="pt-32 pb-20">
      {/* Featured Projects */}
      <section id="projects">
        <Container>
          <SectionHeading
            eyebrow="Portfolio"
            title="Featured Projects"
            description="A selection of full-stack and machine learning projects, each built end-to-end."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>

          <div className="mt-16 flex justify-center">
  <a
    href={personal.github}
    target="_blank"
    rel="noopener noreferrer"
    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl border border-violet-500/40 bg-white/5 px-8 py-4 text-lg font-semibold text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.35)]"
  >
    {/* Animated Glow */}
    <span className="absolute inset-0 -z-10 bg-gradient-to-r from-violet-500/20 via-cyan-400/20 to-violet-500/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

    {/* GitHub Icon */}
    <svg
      className="h-6 w-6 transition-transform duration-300 group-hover:rotate-12"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 008 10.94c.59.11.8-.25.8-.57v-2.2c-3.26.71-3.95-1.39-3.95-1.39-.54-1.36-1.31-1.72-1.31-1.72-1.08-.73.08-.72.08-.72 1.19.08 1.82 1.23 1.82 1.23 1.06 1.82 2.77 1.29 3.45.98.11-.77.41-1.29.75-1.58-2.6-.3-5.34-1.3-5.34-5.78 0-1.28.46-2.33 1.22-3.15-.12-.3-.53-1.54.12-3.2 0 0 1-.32 3.3 1.2a11.3 11.3 0 016 0c2.3-1.52 3.3-1.2 3.3-1.2.65 1.66.24 2.9.12 3.2.76.82 1.22 1.87 1.22 3.15 0 4.49-2.75 5.47-5.37 5.77.42.36.8 1.07.8 2.17v3.22c0 .32.21.69.81.57A11.5 11.5 0 0023.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>

    <span>See More Projects on GitHub</span>

    <svg
      className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 12h14M13 5l7 7-7 7"
      />
    </svg>
  </a>
</div>

        </Container>
      </section>



      {/* Hackathons */}
      <section className="mt-20 md:mt-28">
        <Container>
          <SectionHeading eyebrow="Competitions" title="Hackathons" />
          {hackathons.map((h, i) => (
            <GlassCard key={h.name} index={i}>
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-warning/15 text-warning">
                  <Trophy size={20} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-text">
                    {h.name} <span className="text-muted font-normal">&mdash; {h.org}, {h.year}</span>
                  </h3>
                  <p className="mt-1 text-sm font-medium text-secondary">{h.result}</p>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{h.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {h.stack.map((s) => (
                      <span key={s} className="rounded-full bg-primary/10 px-3 py-1 text-xs text-text">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </Container>
      </section>



      {/* Skills */}
      <section id="skills" className="mt-20 md:mt-28">
        <Container>
          <SectionHeading eyebrow="Toolbox" title="Skills" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((cat, ci) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: ci * 0.05 }}
                className="glass rounded-2xl p-6"
              >
                <h3 className="mb-4 font-heading font-semibold text-text">{cat.category}</h3>
                {cat.skills.map((s, si) => (
                  <SkillCard key={s.name} name={s.name} level={s.level} index={si} />
                ))}
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Certifications */}
      <section id="certifications" className="mt-20 md:mt-28">
        <Container>
          <SectionHeading eyebrow="Credentials" title="Certifications" />
          <div className="grid md:grid-cols-2 gap-5">
            {certifications.map((c, i) => (
              <CertificationCard
                key={c.name}
                name={c.name}
                org={c.org}
                date={c.date}
                credentialUrl={c.credentialUrl}
                index={i}
              />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
