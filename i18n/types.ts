// Der Aufbau der Wörterbücher. Jede Sprache liefert genau diese Felder – fehlt eines,
// bricht `npm run build` mit einem Typfehler ab.

/** Text mit einfachem Markup: <em>, <strong>, <a>, <p>, <ul>/<li>. */
export type Html = string;

type Four<T> = [T, T, T, T];
type Six<T> = [T, T, T, T, T, T];

export interface FeatureRow {
  kicker: string;
  title: string;
  text: Html;
  checks: Html[];
  alt: string;
}

export interface Card {
  kicker: string;
  title: string;
  text: Html;
  alt: string;
}

export interface Tile {
  title: string;
  text: Html;
}

/** Ein Schritt der Apple-Pay-Anleitung. `mock` ist die nachgebaute Kurzbefehle-Ansicht. */
export interface GuideStep {
  title: string;
  text: Html;
  warn: Html | null;
  mock: Html;
  /** Echtes Bildschirmfoto mit markierten Tipp-Stellen statt der nachgebauten
   *  Ansicht – Pfad ohne Endung, es gibt .avif und .jpg. */
  shot?: { src: string; width: number; height: number };
  /** Der Schlussschritt „Karten zuordnen“ mit Häkchen statt Nummer. */
  cards: boolean;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    ogImageAlt: string;
  };
  /** `applePay` und `free` führen zu den Unterseiten; `menu` beschriftet den Menüknopf auf schmalen Bildschirmen. */
  nav: { label: string; skip: string; features: string; privacy: string; help: string; applePay: string; reports: string; free: string; menu: string };
  /** Sprungmarken der Abschnitte, in der Sprache der Seite. */
  ids: { features: string; devices: string; privacy: string; applePay: string; help: string; contact: string };
  language: {
    /** Überschrift im Sprachmenü. */
    menu: string;
    /** Bezeichnung des Knopfs für Screenreader. */
    button: string;
    /** Der Hinweis für Besucher, deren Browser diese Sprache bevorzugt – in dieser Sprache. */
    hint: { text: string; action: string; close: string };
  };
  hero: {
    eyebrow: string;
    title: string;
    lead: Html;
    pills: [string, string, string];
    ctaFeatures: string;
    ctaHelp: string;
    /** Beschriftung des App-Store-Badges für Screenreader, wie auf dem Badge. */
    store: string;
    phoneAlt: string;
    widgetAlt: string;
  };
  features: { title: string; intro: Html; rows: Four<FeatureRow> };
  devices: { title: string; intro: Html; widgets: Card; ipad: Card };
  details: { title: string; intro: Html; tiles: Six<Tile> };
  privacy: { title: string; intro: Html; tiles: Four<Tile>; link: string };
  applePay: {
    /** Die eigene Seite der Anleitung: Titel und Beschreibung für Suchmaschinen, Überschrift, Einstieg. */
    page: {
      title: string;
      description: string;
      kicker: string;
      heading: string;
      lead: Html;
      pills: [string, string, string];
      /** Knopf im Kopfbereich, der zu den Schritten springt. */
      cta: string;
      stepsTitle: string;
      /** Überschrift über den Fragen zur Automation (help.faq mit `guide`). */
      faqTitle: string;
    };
    title: string;
    intro: Html;
    /** Beschriftung der beiden Knöpfe: iOS 27, iOS 26. */
    versions: [string, string];
    osHint: Html;
    /** Der fertige Kurzbefehl zum Laden – nur, wo es ihn in dieser Sprache gibt. */
    quick: { title: string; text: Html; button: string; url: string } | null;
    ios27: GuideStep[];
    ios26: GuideStep[];
  };
  /** `guide`: Die Frage gehört zur Apple-Pay-Anleitung und steht auf deren Seite statt auf der Startseite. */
  help: { title: string; intro: Html; faq: { q: string; a: Html; guide?: boolean }[] };
  /** Die Seite „Spesen“: wie eine Abrechnung entsteht, Schritt für Schritt. */
  reports: {
    /** Kurzname für Brotkrumen. */
    crumb: string;
    title: string;
    description: string;
    kicker: string;
    heading: string;
    lead: Html;
    pills: [string, string, string];
    phoneAlt: string;
    /** Knopf im Kopfbereich, der zu den Schritten springt. */
    cta: string;
    stepsTitle: string;
    stepsIntro: Html;
    steps: GuideStep[];
    factsTitle: string;
    factsIntro: Html;
    tiles: Six<Tile>;
  };
  /** Die Seite „Ohne Kontoanbindung“: kostenlos, ohne Bankzugang, ohne Registrierung. */
  free: {
    /** Kurzname für Fusszeile und Brotkrumen. */
    crumb: string;
    title: string;
    description: string;
    kicker: string;
    heading: string;
    lead: Html;
    pills: [string, string, string];
    sectionTitle: string;
    sectionIntro: Html;
    tiles: Six<Tile>;
  };
  contact: { title: string; text: Html; button: string; small: Html };
  footer: { appStore: string; privacy: string; help: string; contact: string; copyright: string; fine: Html };
  privacyPage: { title: string; description: string; home: string };
  notFound: { title: string; text: string; back: string };
  /** Kurzfakten für Suchmaschinen und KI (llms.txt, Markdown-Fassung). */
  facts: { title: string; items: string[]; languages: string };
}
