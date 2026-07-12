import { GraduationCap, Target, Code2, Users, BookOpen, Sparkles } from "lucide-react";
import { personal, education, highlights } from "../data/resume";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import GlassCard from "./GlassCard";

const highlightIcons = [Code2, Sparkles, Users, BookOpen];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow="About Me" title="Who I am" />

        <div className="grid md:grid-cols-2 gap-8">
          <GlassCard index={0}>
            <p className="leading-relaxed text-muted">{personal.summary}</p>

            <div className="mt-6 flex items-start gap-3">
              <Target size={20} className="mt-1 text-secondary shrink-0" />
              <div>
                <h3 className="font-heading font-semibold text-text">Career Goal</h3>
                <p className="mt-1 text-sm text-muted leading-relaxed">{personal.goal}</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard index={1}>
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap size={20} className="text-secondary" />
              <h3 className="font-heading font-semibold text-text">Education</h3>
            </div>
            <ul className="space-y-5">
              {education.map((ed) => (
                <li key={ed.institution} className="border-l-2 border-primary/40 pl-4">
                  <p className="font-medium text-text">{ed.institution}</p>
                  <p className="text-sm text-muted">{ed.degree}</p>
                  <p className="text-xs text-muted mt-1">
                    {ed.duration} &middot; {ed.detail}
                  </p>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-5">
          {highlights.map((h, i) => {
            const Icon = highlightIcons[i % highlightIcons.length];
            return (
              <GlassCard key={h} index={i} className="text-center py-8">
                <Icon size={22} className="mx-auto mb-3 text-primary" />
                <p className="text-sm font-medium text-text">{h}</p>
              </GlassCard>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
