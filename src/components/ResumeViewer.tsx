import { Download, ExternalLink } from "lucide-react";
import AnimatedButton from "./AnimatedButton";

const RESUME_PATH = "/resume.pdf";

export default function ResumeViewer() {
  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-4">
        <AnimatedButton href={RESUME_PATH} target="_blank" variant="primary">
          <ExternalLink size={16} /> Open in New Tab
        </AnimatedButton>
        <a href={RESUME_PATH} download>
          <AnimatedButton variant="secondary">
            <Download size={16} /> Download Resume
          </AnimatedButton>
        </a>
      </div>

      <div className="glass overflow-hidden rounded-2xl">
        <iframe
          src={RESUME_PATH}
          title="Resume preview"
          className="h-[75vh] w-full"
        />
      </div>
    </div>
  );
}
