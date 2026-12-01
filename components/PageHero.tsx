import type { ReactNode } from "react";
import { appStoreUrl, image, type Language } from "@/i18n/config";
import type { Dictionary, Html } from "@/i18n/types";
import AppIcon from "./AppIcon";
import { Icon } from "./IconSprite";
import Phone from "./Phone";

/**
 * Der Kopfbereich einer Unterseite – derselbe wie auf der Startseite, etwas ruhiger:
 * Stichwort, Überschrift, ein kurzer Einstieg, drei Merkmale, das App-Store-Badge und
 * rechts eine Aufnahme der App. `compact` lässt die Aufnahme auf schmalen Bildschirmen
 * weg, wenn darunter gleich der eigentliche Inhalt folgen soll.
 */
export default function PageHero({
  lang,
  t,
  kicker,
  heading,
  lead,
  pills,
  shot,
  action,
  compact = false,
}: {
  lang: Language;
  t: Dictionary;
  kicker: string;
  heading: string;
  lead: Html;
  pills: string[];
  shot: { file: string; alt: string };
  /** Zweiter Knopf neben dem Badge. */
  action: ReactNode;
  compact?: boolean;
}) {
  const store = appStoreUrl(lang);
  return (
    <div className={compact ? "hero page-hero compact" : "hero page-hero"}>
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">
            <AppIcon size={56} className="app-icon" /> {kicker}
          </p>
          <h1>
            <span className="hero-title">{heading}</span>
          </h1>
          <p className="lead" dangerouslySetInnerHTML={{ __html: lead }} />
          <ul className="pills">
            {pills.map((pill) => (
              <li key={pill}>
                <Icon name="check" />
                {pill}
              </li>
            ))}
          </ul>
          <div className="cta">
            {store && (
              <a className="store-badge" href={store}>
                <img src={image(lang, "app-store.svg")} width="150" height="50" alt={t.hero.store} />
              </a>
            )}
            {action}
          </div>
        </div>
        <div className="hero-visual">
          <Phone lang={lang} file={shot.file} className="hero-phone" alt={shot.alt} sizes="310px" priority />
        </div>
      </div>
    </div>
  );
}
