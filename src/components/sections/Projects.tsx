import { projects } from "@/data/portfolio";
import Section from "@/components/ui/Section";
import ProjectCard from "@/components/ui/ProjectCard";

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Proyek"
      subtitle="Proyek yang menunjukkan kemampuan teknis dan pemecahan masalah."
      wide
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
