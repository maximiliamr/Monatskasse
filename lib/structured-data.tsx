// Strukturierte Daten (schema.org, JSON-LD) – für Suchmaschinen und KI-Antworten.
import { absolute, appStoreRating, appStoreUrl, dictionary, image, languages, paths, site, type Language } from "@/i18n/config";
import { plain } from "./text";

const ids = {
  website: absolute("/#website"),
  developer: absolute("/#developer"),
  app: absolute("/#app"),
};

function developer() {
  return { "@type": "Person", "@id": ids.developer, name: site.developer, email: `mailto:${site.email}`, url: absolute("/") };
}

function website() {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: absolute("/"),
    name: languages[0]!.appName,
    alternateName: languages.slice(1).map((l) => l.appName),
    inLanguage: languages.map((l) => l.hreflang),
    publisher: { "@id": ids.developer },
  };
}

/**
 * Die App als MobileApplication – nur mit Bewertung aus dem App Store. Ohne sie wertet
 * Google die Angabe als unvollständig und meldet sie in der Search Console als Fehler.
 */
function app(lang: Language) {
  const t = dictionary(lang);
  const rating = appStoreRating(lang);
  const store = appStoreUrl(lang);
  if (!rating || !store) return null;
  return {
    "@type": "MobileApplication",
    "@id": ids.app,
    name: lang.appName,
    alternateName: languages.filter((l) => l.appName !== lang.appName).map((l) => l.appName),
    description: t.meta.description,
    url: absolute(paths.home(lang)),
    image: absolute("/bilder/icon.png"),
    screenshot: ["overview.jpg", "add.jpg", "apple-pay.jpg", "insights.jpg", "expenses.jpg", "ipad.jpg"].map((f) => absolute(image(lang, f))),
    applicationCategory: "FinanceApplication",
    operatingSystem: `iOS ${site.minimumOS}, iPadOS ${site.minimumOS}`,
    availableOnDevice: ["iPhone", "iPad"],
    inLanguage: languages.map((l) => l.hreflang),
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    featureList: [...t.features.rows.map((r) => r.title), ...t.details.tiles.map((tile) => tile.title)],
    author: { "@id": ids.developer },
    publisher: { "@id": ids.developer },
    installUrl: store,
    downloadUrl: store,
    aggregateRating: { "@type": "AggregateRating", ratingValue: rating.ratingValue, ratingCount: rating.ratingCount, bestRating: 5, worstRating: 1 },
  };
}

export function homeData(lang: Language) {
  const t = dictionary(lang);
  const url = absolute(paths.home(lang));
  const application = app(lang);
  const store = appStoreUrl(lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      website(),
      developer(),
      ...(application ? [application] : []),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: lang.hreflang,
        isPartOf: { "@id": ids.website },
        ...(application ? { about: { "@id": ids.app } } : {}),
        ...(store ? { relatedLink: store } : {}),
        primaryImageOfPage: absolute(image(lang, "og.jpg")),
      },
      faqPage(lang, url, t.ids.help, t.help.faq.filter((item) => !item.guide)),
    ],
  };
}

function faqPage(lang: Language, url: string, id: string, items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#${id}`,
    url: `${url}#${id}`,
    inLanguage: lang.hreflang,
    isPartOf: { "@id": `${url}#webpage` },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: plain(item.a) },
    })),
  };
}

export function privacyData(lang: Language) {
  const t = dictionary(lang);
  return subpage(lang, absolute(paths.privacy(lang)), t.privacyPage.title, t.privacyPage.description, t.footer.privacy);
}

/** Die Anleitung „Apple Pay einrichten“ auf ihrer eigenen Seite, mit den Fragen zur Automation. */
export function applePayData(lang: Language) {
  const t = dictionary(lang);
  const url = absolute(paths.applePay(lang));
  const data = subpage(lang, url, t.applePay.page.title, t.applePay.page.description, t.applePay.title);
  data["@graph"].push(faqPage(lang, url, "faq", t.help.faq.filter((item) => item.guide)));
  return data;
}

/** Die Seite „Spesen“. */
export function reportsData(lang: Language) {
  const t = dictionary(lang);
  return subpage(lang, absolute(paths.reports(lang)), t.reports.title, t.reports.description, t.reports.crumb);
}

/** Die Seite „Ohne Kontoanbindung“. */
export function freeData(lang: Language) {
  const t = dictionary(lang);
  return subpage(lang, absolute(paths.free(lang)), t.free.title, t.free.description, t.free.crumb);
}

function subpage(lang: Language, url: string, name: string, description: string, crumb: string) {
  const t = dictionary(lang);
  const graph: object[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: lang.hreflang,
      isPartOf: { "@id": ids.website },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.privacyPage.home, item: absolute(paths.home(lang)) },
        { "@type": "ListItem", position: 2, name: crumb, item: url },
      ],
    },
  ];
  return { "@context": "https://schema.org", "@graph": graph };
}

export function JsonLd({ data }: { data: object }) {
  // „<“ maskieren, damit kein Text das Skript vorzeitig beendet.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
