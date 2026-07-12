import { Mail } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { personal } from "../data/resume";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import ContactForm from "../components/ContactForm";

const cards = [
  { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
  { icon: FaLinkedin, label: "LinkedIn", value: "linkedin/pazhanivel", href: personal.linkedin },
  { icon: FaGithub, label: "GitHub", value: "github/pazhanivel", href: personal.github },
];

export default function Contact() {
  return (
    <div className="pt-32 pb-20">
      <Container>
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Connect"
          description="I'm actively looking for software development internships and full-time roles — if there's a fit, I'd love to hear from you."
        />

        <div className="grid md:grid-cols-3 gap-5 mb-12">
          {cards.map((c, i) => (
            <GlassCard key={c.label} index={i} className="text-center">
              <a
                href={c.href}
                target={c.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="block"
              >
                <c.icon size={22} className="mx-auto mb-3 text-primary" />
                <p className="text-sm font-medium text-text">{c.label}</p>
                <p className="mt-1 text-xs text-muted break-words">{c.value}</p>
              </a>
            </GlassCard>
          ))}
        </div>

        <GlassCard hover={false} className="max-w-3xl">
          <ContactForm />
        </GlassCard>
      </Container>
    </div>
  );
}
