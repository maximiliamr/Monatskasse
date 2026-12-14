import { appStoreUrl, image, type Language } from "@/i18n/config";
import type { Dictionary, Html } from "@/i18n/types";
import AppIcon from "./AppIcon";
import Phone from "./Phone";
import StoreRating from "./StoreRating";

/**
 * Der Kopfbereich einer Unterseite – wie auf der Startseite und ebenso ruhig: Stichwort,
 * Überschrift, ein kurzer Einstieg, das App-Store-Badge mit der Bewertung und rechts eine
 * Aufnahme der App. `compact` lässt die Aufnahme auf schmalen Bildschirmen weg, wenn
 * darunter gleich der eigentliche Inhalt folgen soll.
 */
export default function PageHero({
  lang,
  t,
  kicker,
  heading,
  lead,
  shot,
  compact = false,
}: {
  lang: Language;
  t: Dictionary;
  kicker: string;
  heading: string;
  lead: Html;
  shot: { file: string; alt: string };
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
          <div className="cta">
            {store && (
              <a className="store-badge" href={store}>
                <img src={image(lang, "app-store.svg")} width="150" height="50" alt={t.hero.store} />
              </a>
            )}
            <StoreRating lang={lang} t={t} />
          </div>
        </div>
        <div className="hero-visual">
          <Phone lang={lang} file={shot.file} className="hero-phone" alt={shot.alt} sizes="310px" priority />
        </div>
      </div>
    </div>
  );
}
