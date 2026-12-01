import { appStoreUrl, languages, paths, type Language } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import AppIcon from "./AppIcon";

/** `home`: auf der Startseite ist die Hilfe eine Sprungmarke, sonst ein Link dorthin. Den Kontakt hat jede Seite mit Fusszeile. */
export default function Footer({ lang, t, home = true }: { lang: Language; t: Dictionary; home?: boolean }) {
  const store = appStoreUrl(lang);
  const start = home ? "" : paths.home(lang);
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <a className="brand" href={home ? "#top" : paths.home(lang)}>
            <AppIcon size={26} /> {lang.appName}
          </a>
          <div className="foot-links">
            {store && <a href={store}>{t.footer.appStore}</a>}
            <a href={paths.privacy(lang)}>{t.footer.privacy}</a>
            <a href={paths.free(lang)}>{t.free.crumb}</a>
            <a href={paths.applePay(lang)}>{t.applePay.title}</a>
            <a href={paths.reports(lang)}>{t.nav.reports}</a>
            <a href={`${start}#${t.ids.help}`}>{t.footer.help}</a>
            <a href={`#${t.ids.contact}`}>{t.footer.contact}</a>
            {languages
              .filter((l) => l.code !== lang.code)
              .map((l) => (
                <a key={l.code} href={paths.home(l)} hrefLang={l.hreflang} lang={l.code}>
                  {l.name}
                </a>
              ))}
            <span>{t.footer.copyright}</span>
          </div>
        </div>
        <p className="fine" dangerouslySetInnerHTML={{ __html: t.footer.fine }} />
      </div>
    </footer>
  );
}
