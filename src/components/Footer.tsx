import { ArrowUp } from "lucide-react";
import { personal } from "../data/resume";
import Container from "./Container";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-10">
      <Container className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-heading font-semibold text-text">{personal.name}</p>
          <p className="text-sm text-muted">
            &copy; {year} {personal.name}. All rights reserved.
          </p>
        </div>

        <SocialLinks />

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="flex h-10 w-10 items-center justify-center rounded-full glass text-muted hover:text-secondary transition-colors"
        >
          <ArrowUp size={18} />
        </button>
      </Container>
    </footer>
  );
}
