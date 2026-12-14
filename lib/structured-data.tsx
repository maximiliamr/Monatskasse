// Strukturierte Daten (schema.org, JSON-LD) – für Suchmaschinen und KI-Antworten.
// Bewusst ohne Bewertung: Google lässt als AggregateRating nur Bewertungen zu, die auf der
// Seite selbst entstanden sind, keine aus dem App Store übernommenen. Ohne Bewertung gibt
// es auch keine MobileApplication-Angabe, denn dafür verlangt Google eine. Die Bewertung
// steht stattdessen sichtbar im Kopfbereich (components/StoreRating.tsx).
import { absolute, appStoreUrl, dictionary, image, languages, paths, site, type Language } from "@/i18n/config";
import { plain } from "./text";

const ids = {
  website: absolute("/#website"),
  developer: absolute("/#developer"),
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

export function homeData(lang: Language) {
  const t = dictionary(lang);
  const url = absolute(paths.home(lang));
  const store = appStoreUrl(lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      website(),
      developer(),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: lang.hreflang,
        isPartOf: { "@id": ids.website },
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
