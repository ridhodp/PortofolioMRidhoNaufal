import { MailIcon, PhoneIcon } from "@/components/ui/icons";
import type { Lang } from "@/lib/i18n";
import { getContent } from "@/data/content";
import Section from "@/components/ui/Section";
import InfoList from "@/components/ui/InfoList";

export default function Contact({ lang }: { lang: Lang }) {
  const { t, personalInfo } = getContent(lang);

  const contactItems = [
    { label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    {
      label: t.contact.address,
      value: (
        <>
          {personalInfo.address}
          <span className="mt-0.5 block text-sm text-text-muted">
            {personalInfo.location}
          </span>
        </>
      ),
    },
  ];

  return (
    <Section
      id="contact"
      title={t.contact.title}
      subtitle={t.contact.subtitle}
    >
      <p className="mx-auto max-w-2xl text-balance text-center text-xl font-medium leading-snug tracking-tight text-text-primary sm:text-2xl">
        {t.contact.intro}
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        {personalInfo.phoneUrl && (
          <a
            href={personalInfo.phoneUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <PhoneIcon className="h-4 w-4" />
            {t.contact.whatsapp}
          </a>
        )}
        <a href={`mailto:${personalInfo.email}`} className="btn-secondary">
          <MailIcon className="h-4 w-4" />
          {t.contact.sendEmail}
        </a>
      </div>

      <div className="mt-10">
        <InfoList items={contactItems} />
      </div>
    </Section>
  );
}
