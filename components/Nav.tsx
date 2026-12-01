import { appStoreUrl, image, languages, pathFor, paths, type Language, type PageKind } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import AppIcon from "./AppIcon";
import { Icon } from "./IconSprite";
import LanguageHint from "./LanguageHint";
import LanguageSwitcher from "./LanguageSwitcher";

// Ein Tipp auf einen Eintrag schliesst das Menü – sonst bliebe es bei Sprungmarken auf
// derselben Seite offen stehen.
const closeOnLink = `document.getElementById("menue").addEventListener("click", function (e) {
  if (e.target.closest("a")) this.hidePopover();
});`;

/**
 * Die Leiste oben, auf jeder Seite dieselbe: Marke, die Wege zu Funktionen, Unterseiten
 * und Hilfe, die Sprachwahl. Auf schmalen Bildschirmen steht stattdessen ein Menüknopf;
 * das Menü (HTML-Popover, öffnet ohne JavaScript) zeigt dieselben Wege, dazu Kontakt,
 * Datenschutz, die Sprachen und das App-Store-Badge.
 */
export default function Nav({ lang, t, page }: { lang: Language; t: Dictionary; page: PageKind | "notFound" }) {
  const home = page === "home";
  // Von einer 404-Seite führt die Sprachwahl zur Startseite der anderen Sprache.
  const target: PageKind = page === "notFound" ? "home" : page;
  // Auf der Startseite sind es Sprungmarken, sonst Links dorthin.
  const start = home ? "" : paths.home(lang);
  const links = [
    { href: `${start}#${t.ids.features}`, label: t.nav.features, current: false },
    { href: paths.applePay(lang), label: t.nav.applePay, current: page === "applePay" },
    { href: paths.reports(lang), label: t.nav.reports, current: page === "reports" },
    { href: paths.free(lang), label: t.nav.free, current: page === "free" },
    { href: `${start}#${t.ids.help}`, label: t.nav.help, current: false },
  ];
  const more = [
    { href: `${start}#${t.ids.contact}`, label: t.footer.contact, current: false },
    { href: paths.privacy(lang), label: t.footer.privacy, current: page === "privacy" },
  ];
  const store = appStoreUrl(lang);
  return (
    <>
      <a className="skip-link" href="#inhalt">
        {t.nav.skip}
      </a>
      <nav className="nav" aria-label={t.nav.label}>
        <div className="wrap">
          <a className="brand" href={home ? "#top" : paths.home(lang)}>
            <AppIcon size={30} /> {lang.appName}
          </a>
          <div className="nav-links">
            {links.map((link) => (
              <a key={link.href} className="optional" href={link.href} aria-current={link.current ? "page" : undefined}>
                {link.label}
              </a>
            ))}
            <LanguageSwitcher lang={lang} t={t} page={target} />
            <button type="button" className="menu-btn" popoverTarget="menue" aria-label={t.nav.menu}>
              <Icon name="menu" className="i menu-open" />
              <Icon name="x" className="i menu-close" />
            </button>
            <div id="menue" popover="auto" className="site-menu">
              <ul className="menu-links">
                {links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} aria-current={link.current ? "page" : undefined}>
                      {link.label}
                      <Icon name="chevron" />
                    </a>
                  </li>
                ))}
                {more.map((link) => (
                  <li key={link.href} className="minor">
                    <a href={link.href} aria-current={link.current ? "page" : undefined}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="lang-title">{t.language.menu}</p>
              <ul className="menu-langs">
                {languages.map((l) => (
                  <li key={l.code}>
                    <a href={pathFor(target, l)} hrefLang={l.hreflang} lang={l.code} aria-current={l.code === lang.code ? "page" : undefined}>
                      {l.name}
                    </a>
                  </li>
                ))}
              </ul>
              {store && (
                <a className="store-badge" href={store}>
                  <img src={image(lang, "app-store.svg")} width="150" height="50" alt={t.hero.store} />
                </a>
              )}
            </div>
            <script dangerouslySetInnerHTML={{ __html: closeOnLink }} />
          </div>
        </div>
      </nav>
      {page !== "notFound" && <LanguageHint lang={lang} page={target} />}
    </>
  );
}
