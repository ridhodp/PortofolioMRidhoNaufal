import type { Lang } from "@/lib/i18n";
import { ui } from "@/data/ui";
import * as id from "@/data/portfolio";
import * as en from "@/data/portfolio.en";

/** Everything the page shows, in the given language. */
export function getContent(lang: Lang) {
  return { t: ui[lang], ...(lang === "en" ? en : id) };
}
