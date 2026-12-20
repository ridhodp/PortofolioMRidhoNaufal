import type { Lang } from "@/lib/i18n";
import { getContent } from "@/data/content";
import Section from "@/components/ui/Section";

export default function Skills({ lang }: { lang: Lang }) {
  const { t, skillCategories } = getContent(lang);

  return (
    <Section
      id="skills"
      title={t.skills.title}
      subtitle={t.skills.subtitle}
    >
      <dl className="divide-y border-y">
        {skillCategories.map((category) => (
          <div
            key={category.id}
            className="grid gap-3 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6"
          >
            <dt className="text-sm font-medium text-text-primary sm:pt-1">
              {category.title}
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li key={skill} className="tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
