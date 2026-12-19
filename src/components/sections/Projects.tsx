import { projects } from "@/data/portfolio";
import Section from "@/components/ui/Section";
import { ExternalLinkIcon } from "@/components/ui/icons";

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Proyek"
      subtitle="Proyek yang menunjukkan kemampuan teknis dan pemecahan masalah."
    >
      <ol className="divide-y">
        {projects.map((project) => (
          <li key={project.id} className="py-8 first:pt-0 last:pb-0">
            <p className="font-mono text-xs text-text-muted">
              {project.category}
            </p>
            <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-text-primary sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-accent">{project.organization}</p>

            <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
              {project.description}
            </p>

            <ul className="mt-5 grid list-disc gap-x-8 gap-y-1.5 pl-5 text-sm text-text-secondary marker:text-text-muted sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            {project.screenshots && (
              <div className="mt-6">
                <p className="eyebrow">Tampilan setelah login</p>
                <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {project.screenshots.map((shot) => (
                    <figure key={shot.src}>
                      <a
                        href={shot.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block overflow-hidden rounded-lg border bg-background transition-colors hover:border-accent/40"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={shot.src}
                          alt={`${project.title}: ${shot.caption}`}
                          width={1440}
                          height={900}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[16/10] w-full object-cover object-top"
                        />
                      </a>
                      <figcaption className="mt-2 text-xs text-text-muted sm:text-sm">
                        {shot.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {project.liveDemoUrl && project.liveDemoUrl !== "#" && (
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <ExternalLinkIcon className="h-4 w-4" />
                  Live Preview
                  <span className="sr-only"> {project.title} (membuka tab baru)</span>
                </a>
                {project.liveDemoNote && (
                  <p className="text-xs text-text-muted">{project.liveDemoNote}</p>
                )}
              </div>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
