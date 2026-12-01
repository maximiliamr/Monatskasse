// Sprachen, Adressen und Bilder der Seite. Eine neue Sprache braucht einen Eintrag in
// languages.json und ein Wörterbuch in dictionaries/ – der Rest ergibt sich von hier aus.
import { existsSync } from "node:fs";
import { join } from "node:path";
import registry from "./languages.json";
import de from "./dictionaries/de";
import en from "./dictionaries/en";
import type { Dictionary } from "./types";

const dictionaries: Record<string, Dictionary> = { de, en };

export interface Language {
  code: string;
  hreflang: string;
  ogLocale: string;
  /** Name der Sprache in ihr selbst: „Deutsch“, „English“. */
  name: string;
  appName: string;
  /** Storefront des App Store für Besucher dieser Sprache, etwa „de“ oder „us“. */
  appStore: string;
  /** In welcher Sprache die Datenschutzerklärung für diese Sprache vorliegt. */
  privacyPolicy: string;
  shareImage: { headline: string; pills: string[] };
}

export const site = {
  url: registry.site,
  developer: registry.developer,
  email: registry.email,
  minimumOS: registry.minimumOS,
  /** Apple-ID der App aus App Store Connect. */
  appStoreId: registry.appStoreId as string | null,
  /**
   * Bewertung im App Store je Storefront („de“, „us“ …), von Hand gepflegt. Erst damit
   * beschreiben die strukturierten Daten die App als MobileApplication – Google verlangt
   * dafür eine Bewertung. Jeder Store zählt seine eigenen Bewertungen.
   */
  appStoreRating: registry.appStoreRating as Record<string, { ratingValue: number; ratingCount: number }> | null,
};

/** Die Bewertung im Store der Sprache – oder keine, solange dort niemand bewertet hat. */
export function appStoreRating(lang: Language): { ratingValue: number; ratingCount: number } | null {
  return site.appStoreRating?.[lang.appStore] ?? null;
}

/** Die Seite der App im App Store, in der Storefront der Sprache. */
export function appStoreUrl(lang: Language): string | null {
  return site.appStoreId ? `https://apps.apple.com/${lang.appStore}/app/id${site.appStoreId}` : null;
}

export const languages: Language[] = registry.languages;
export const defaultLanguage = language(registry.defaultLanguage);
export const fallbackLanguage = language(registry.fallbackLanguage);
export const xDefaultLanguage = language(registry.xDefault);

for (const l of languages) {
  if (!dictionaries[l.code]) throw new Error(`Für „${l.code}“ fehlt i18n/dictionaries/${l.code}.ts`);
}

export function language(code: string): Language {
  const found = registry.languages.find((l) => l.code === code);
  if (!found) throw new Error(`Unbekannte Sprache „${code}“`);
  return found;
}

export function dictionary(lang: Language): Dictionary {
  return dictionaries[lang.code]!;
}

/** Die Sprachen mit eigenem Präfix (/en, später /fr …). */
export function prefixedLanguages(): Language[] {
  return languages.filter((l) => l.code !== defaultLanguage.code);
}

/** Sprachen mit eigener Datenschutzerklärung; die übrigen verweisen auf deren Fassung. */
export function languagesWithPolicy(): Language[] {
  return languages.filter((l) => l.privacyPolicy === l.code);
}

export const paths = {
  home(lang: Language): string {
    return lang.code === defaultLanguage.code ? "/" : `/${lang.code}`;
  },
  privacy(lang: Language): string {
    const policy = language(lang.privacyPolicy);
    return policy.code === defaultLanguage.code ? "/datenschutz" : `/${policy.code}/privacy`;
  },
  applePay(lang: Language): string {
    return lang.code === defaultLanguage.code ? "/apple-pay" : `/${lang.code}/apple-pay`;
  },
  reports(lang: Language): string {
    return lang.code === defaultLanguage.code ? "/spesen" : `/${lang.code}/expense-reports`;
  },
  free(lang: Language): string {
    return lang.code === defaultLanguage.code ? "/ohne-kontoanbindung" : `/${lang.code}/no-bank-linking`;
  },
  markdown(lang: Language): string {
    return lang.code === defaultLanguage.code ? "/index.md" : `/${lang.code}/index.md`;
  },
};

export type PageKind = "home" | "privacy" | "applePay" | "reports" | "free";

export function pathFor(kind: PageKind, lang: Language): string {
  return paths[kind](lang);
}

export function absolute(path: string): string {
  return new URL(path, site.url).toString();
}

/**
 * Ein Bild der Sprache aus public/bilder/<code>/. Fehlt es dort (neue Sprache ohne
 * eigene Aufnahmen), nimmt die Seite das der Rückfallsprache.
 */
export function image(lang: Language, file: string): string {
  const own = join(process.cwd(), "public", "bilder", lang.code, file);
  return existsSync(own) ? `/bilder/${lang.code}/${file}` : `/bilder/${fallbackLanguage.code}/${file}`;
}

/**
 * Ein Bild mit kleineren AVIF-Fassungen für <picture>: `datei-<breite>.avif` im selben
 * Ordner, erzeugt von AppStore/Screenshots/webseite-bilder.sh. Fehlt eine davon, bleibt
 * es beim Original.
 */
export function responsive(lang: Language, file: string, widths: number[]): { src: string; avif: string | null } {
  const src = image(lang, file);
  const base = src.replace(/\.(jpg|png)$/, "");
  const variants = widths.map((w) => `${base}-${w}.avif`);
  const complete = variants.every((v) => existsSync(join(process.cwd(), "public", v)));
  return { src, avif: complete ? variants.map((v, i) => `${v} ${widths[i]}w`).join(", ") : null };
}

/** Name einer Sprache in einer anderen, etwa „Englisch“ auf einer deutschen Seite. */
export function languageName(of: Language, inLanguage: Language): string {
  const name = new Intl.DisplayNames([inLanguage.code], { type: "language" }).of(of.code) ?? of.name;
  return name.charAt(0).toLocaleUpperCase(inLanguage.code) + name.slice(1);
}
