import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import ResumeViewer from "../components/ResumeViewer";

export default function Resume() {
  return (
    <div className="pt-32 pb-20">
      <Container>
        <SectionHeading
          eyebrow="Resume"
          title="My Resume"
          description="A full breakdown of my education, projects, skills, and certifications. Feel free to download a copy or open it in a new tab."
        />
        <ResumeViewer />
      </Container>
    </div>
  );
}
