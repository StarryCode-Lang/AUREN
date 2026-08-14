import type { Lang } from "@/lib/i18n";

export type LocalizedText = Readonly<{
  en: string;
  zh: string;
}>;

export function localize(value: LocalizedText, lang: Lang) {
  return value[lang];
}
