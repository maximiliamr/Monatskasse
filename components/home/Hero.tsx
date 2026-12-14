import { appStoreUrl, image, type Language } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import AppIcon from "../AppIcon";
import { Icon } from "../IconSprite";
import Phone from "../Phone";
import Picture from "../Picture";
import StoreRating from "../StoreRating";

export default function Hero({ lang, t }: { lang: Language; t: Dictionary }) {
  const store = appStoreUrl(lang);
  return (
    <div className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          {/* Eine Überschrift aus beiden Zeilen: Suchmaschinen lesen so auch „Haushaltsbuch“
              darin, das Aussehen bleibt, wie es war. */}
          <h1>
            <span>
              <span className="eyebrow">
                <AppIcon size={56} className="app-icon" /> {t.hero.eyebrow}
              </span>
            </span>{" "}
            <span className="hero-title">{t.hero.title}</span>
          </h1>
          <p className="lead" dangerouslySetInnerHTML={{ __html: t.hero.lead }} />
          {/* Bewusst wenig: ein Weg in den App Store, daneben die Bewertung. Was die App
              nicht verlangt (Konto, Werbung, Tracking), sagt der Satz darüber. */}
          <div className="cta">
            {store && (
              <a className="store-badge" href={store}>
                <img src={image(lang, "app-store.svg")} width="150" height="50" alt={t.hero.store} />
              </a>
            )}
            <StoreRating lang={lang} t={t} />
            {!store && (
              <>
                <a className="btn btn-light" href={`#${t.ids.features}`}>
                  {t.hero.ctaFeatures}
                  <Icon name="chevron" />
                </a>
                <a className="btn btn-glass" href={`#${t.ids.help}`}>
                  {t.hero.ctaHelp}
                </a>
              </>
            )}
          </div>
        </div>
        <div className="hero-visual">
          <Phone lang={lang} file="overview.jpg" className="hero-phone" alt={t.hero.phoneAlt} sizes="310px" priority />
          <Picture language={lang} file="widget-small.png" widths={[176, 353]} sizes="160px" className="hero-widget" width="353" height="353" alt={t.hero.widgetAlt} />
        </div>
      </div>
    </div>
  );
}
