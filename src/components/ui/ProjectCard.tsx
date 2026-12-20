"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/types/portfolio";
import type { UiText } from "@/data/ui";
import { ExternalLinkIcon, GithubIcon, XIcon } from "@/components/ui/icons";

const VISIBLE_TAGS = 4;

const hasLink = (url?: string) => !!url && url !== "#";

function EyeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function ArrowUpRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export default function ProjectCard({ project, t }: { project: Project; t: UiText["projects"] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const extraTags = project.tech.length - VISIBLE_TAGS;
  const showRepo = hasLink(project.repositoryUrl);
  const showLive = hasLink(project.liveDemoUrl);
  const titleId = `${project.id}-title`;

  const openDetail = () => dialogRef.current?.showModal();
  const closeDetail = () => dialogRef.current?.close();

  // Lock page scroll while the detail dialog is open.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const unlock = () => (document.body.style.overflow = "");
    dialog.addEventListener("close", unlock);
    return () => {
      dialog.removeEventListener("close", unlock);
      unlock();
    };
  }, []);

  const handleOpen = () => {
    document.body.style.overflow = "hidden";
    openDetail();
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border bg-background-secondary shadow-card transition-colors hover:border-accent/50">
      {/* Cover */}
      <div className="relative aspect-[16/10] overflow-hidden border-b">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.imageUrl}
          alt=""
          width={1440}
          height={900}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top opacity-60 blur-[2px] transition duration-300 group-hover:scale-[1.03] group-hover:opacity-80 group-hover:blur-0"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-transparent via-background-secondary/20 to-background-secondary" />
        <button
          type="button"
          onClick={handleOpen}
          className="absolute left-1/2 top-[42%] inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-xl border bg-background/90 px-4 py-2.5 text-sm font-semibold text-text-primary shadow-card backdrop-blur transition-colors hover:border-accent hover:text-accent"
        >
          <EyeIcon className="h-4 w-4 text-accent" />
          {t.viewDetail}
          <span className="sr-only"> {project.title}</span>
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
          {project.category}
        </p>
        <h3 className="mt-2 line-clamp-1 text-lg font-semibold tracking-tight text-text-primary sm:text-xl" title={project.title}>
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-text-secondary">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.tech}>
          {project.tech.slice(0, VISIBLE_TAGS).map((t) => (
            <li key={t} className="rounded-md border bg-background px-2.5 py-1 font-mono text-xs text-text-secondary">
              {t}
            </li>
          ))}
          {extraTags > 0 && (
            <li className="rounded-md bg-background px-2.5 py-1 font-mono text-xs text-text-muted" aria-label={`${extraTags} ${t.moreTech}`}>
              +{extraTags}
            </li>
          )}
        </ul>
      </div>

      {/* Footer */}
      <div className="flex min-h-[4.25rem] items-center justify-between gap-3 border-t px-5 py-3 sm:px-6">
        <button
          type="button"
          onClick={handleOpen}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline hover:underline-offset-4"
        >
          {t.more}
          <ArrowUpRightIcon className="h-4 w-4" />
          <span className="sr-only"> {t.moreAbout} {project.title}</span>
        </button>
        <div className="flex items-center gap-2">
          {showRepo && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.repository} ${project.title}`}
              title={t.repository}
              className="rounded-lg border bg-background p-2.5 text-text-secondary transition-colors hover:border-accent hover:text-accent"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
          )}
          {showLive && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live preview ${project.title} ${t.newTab}`}
              title="Live Preview"
              className="rounded-lg border border-accent/50 bg-accent/10 p-2.5 text-accent transition-colors hover:bg-accent hover:text-accent-contrast"
            >
              <ExternalLinkIcon className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>

      {/* Detail dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(e) => {
          // Clicking the backdrop (the dialog element itself) closes it.
          if (e.target === e.currentTarget) closeDetail();
        }}
        className="m-auto max-h-[90svh] w-[min(56rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border bg-background-secondary p-0 text-text-primary shadow-card backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                {project.category}
              </p>
              <h3 id={titleId} className="mt-2 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-text-muted">{project.organization}</p>
            </div>
            <button
              type="button"
              onClick={closeDetail}
              aria-label={t.closeDetail}
              className="shrink-0 rounded-lg border p-2 text-text-secondary transition-colors hover:border-accent hover:text-accent"
            >
              <XIcon className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-text-secondary sm:text-base">
            {project.description}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.tech}>
            {project.tech.map((t) => (
              <li key={t} className="rounded-md border bg-background px-2.5 py-1 font-mono text-xs text-text-secondary">
                {t}
              </li>
            ))}
          </ul>

          <h4 className="eyebrow mt-7">{t.features}</h4>
          <ul className="mt-3 grid list-disc gap-x-8 gap-y-1.5 pl-5 text-sm text-text-secondary marker:text-text-muted sm:grid-cols-2">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>

          {project.screenshots && (
            <>
              <h4 className="eyebrow mt-7">{t.screenshots}</h4>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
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
                    <figcaption className="mt-2 text-xs text-text-muted sm:text-sm">{shot.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}

          {(showLive || showRepo) && (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {showLive && (
                <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <ExternalLinkIcon className="h-4 w-4" />
                  Live Preview
                </a>
              )}
              {showRepo && (
                <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  <GithubIcon className="h-4 w-4" />
                  Repository
                </a>
              )}
              {showLive && project.liveDemoNote && (
                <p className="text-xs text-text-muted">{project.liveDemoNote}</p>
              )}
            </div>
          )}
        </div>
      </dialog>
    </article>
  );
}
