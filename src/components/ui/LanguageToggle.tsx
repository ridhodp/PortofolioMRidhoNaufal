import Link from "next/link";
import { LANG_PATH, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const OPTIONS: { lang: Lang; label: string; name: string }[] = [
  { lang: "id", label: "ID", name: "Bahasa Indonesia" },
  { lang: "en", label: "EN", name: "English" },
];

interface LanguageToggleProps {
  lang: Lang;
  label: string;
  /** Section being read, so switching language lands on the same one. */
  activeSection: string;
}

export default function LanguageToggle({ lang, label, activeSection }: LanguageToggleProps) {
  const hash = activeSection === "home" ? "" : `#${activeSection}`;

  return (
    <div role="group" aria-label={label} className="flex items-center rounded-md border p-0.5 font-mono text-xs font-semibold">
      {OPTIONS.map((option) => (
        <Link
          key={option.lang}
          href={`${LANG_PATH[option.lang]}${hash}`}
          hrefLang={option.lang}
          lang={option.lang}
          aria-label={option.name}
          aria-current={option.lang === lang ? "true" : undefined}
          title={option.name}
          className={cn(
            "rounded px-2 py-1 transition-colors",
            option.lang === lang
              ? "bg-accent text-accent-contrast"
              : "text-text-secondary hover:text-text-primary"
          )}
        >
          {option.label}
        </Link>
      ))}
    </div>
  );
}
