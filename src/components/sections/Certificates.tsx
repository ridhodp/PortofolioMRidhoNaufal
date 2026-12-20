import type { Lang } from "@/lib/i18n";
import { getContent } from "@/data/content";
import Section from "@/components/ui/Section";

export default function Certificates({ lang }: { lang: Lang }) {
  const { t, certificates } = getContent(lang);
  const certifications = certificates.filter((c) => c.type === "certification");

  return (
    <Section
      id="certificates"
      title={t.certificates.title}
      subtitle={t.certificates.subtitle}
      wide
    >
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert) => (
          <li key={cert.id}>
            {cert.url && (
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex aspect-[4/3] items-center justify-center rounded-lg border bg-background-secondary p-3 shadow-card transition-colors hover:border-accent/40"
              >
                {/* Preview is page 1 of the PDF, pre-rendered to a .jpg beside it. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cert.url.replace(/\.pdf$/, ".jpg")}
                  alt={`${t.certificates.alt} ${cert.title}`}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full object-contain"
                />
              </a>
            )}
            <p className="mt-3 text-sm font-medium text-text-primary sm:text-base">
              {cert.title}
            </p>
            <p className="mt-0.5 text-sm text-text-secondary">
              {cert.issuer}
            </p>
            <p className="mt-1 font-mono text-xs text-text-muted">
              {cert.year}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
