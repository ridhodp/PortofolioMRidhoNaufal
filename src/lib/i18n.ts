export type Lang = "id" | "en";

/** Indonesian lives at the root, English at /en, so each language has its own shareable URL. */
export const LANG_PATH: Record<Lang, string> = { id: "/", en: "/en" };
