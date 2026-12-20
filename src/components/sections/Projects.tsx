import type { Lang } from "@/lib/i18n";
import { getContent } from "@/data/content";
import Section from "@/components/ui/Section";
import ProjectCard from "@/components/ui/ProjectCard";

export default function Projects({ lang }: { lang: Lang }) {
  const { t, projects } = getContent(lang);

  return (
    <Section
      id="projects"
      title={t.projects.title}
      subtitle={t.projects.subtitle}
      wide
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} t={t.projects} />
        ))}
      </div>
    </Section>
  );
}
