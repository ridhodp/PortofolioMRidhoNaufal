import type { Lang } from "@/lib/i18n";
import { getContent } from "@/data/content";
import Section from "@/components/ui/Section";
import InfoList from "@/components/ui/InfoList";

/** Renders **text** as bold. */
function renderBold(text: string) {
  return text.split("**").map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-medium text-text-primary">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

export default function About({ lang }: { lang: Lang }) {
  const { t, personalInfo } = getContent(lang);
  const infoItems = [
    { label: t.about.education, value: t.about.educationValue },
    { label: t.about.interests, value: t.about.interestsValue },
    { label: t.about.location, value: personalInfo.location },
  ];

  return (
    <Section id="about" title={t.about.title} subtitle={t.about.subtitle}>
      <div className="space-y-5 text-base leading-relaxed text-text-secondary sm:text-lg">
        {t.about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{renderBold(paragraph)}</p>
        ))}
      </div>

      <div className="mt-10">
        <InfoList items={infoItems} />
      </div>
    </Section>
  );
}
