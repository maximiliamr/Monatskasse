import { dictionary, type Language } from "@/i18n/config";
import { applePayData, JsonLd } from "@/lib/structured-data";
import Footer from "./Footer";
import ApplePay from "./home/ApplePay";
import Contact from "./home/Contact";
import { Icon } from "./IconSprite";
import IconSprite from "./IconSprite";
import Nav from "./Nav";
import PageHero from "./PageHero";

/**
 * Die Anleitung „Apple Pay einrichten“ als eigene Seite (/apple-pay, /en/apple-pay) – so
 * findet eine Suchmaschine sie unter ihrem eigenen Thema statt als Teil der Startseite.
 * Darunter die Fragen zur Automation aus der Hilfe.
 */
export default function ApplePayPage({ lang }: { lang: Language }) {
  const t = dictionary(lang);
  const page = t.applePay.page;
  const questions = t.help.faq.filter((item) => item.guide);
  return (
    <>
      <IconSprite />
      <Nav lang={lang} t={t} page="applePay" />
      <main id="inhalt">
        <PageHero
          lang={lang}
          t={t}
          kicker={page.kicker}
          heading={page.heading}
          lead={page.lead}
          pills={page.pills}
          shot={{ file: "apple-pay.jpg", alt: t.features.rows[1].alt }}
          action={
            <a className="btn btn-glass" href={`#${t.ids.applePay}`}>
              {page.cta}
              <Icon name="chevron" />
            </a>
          }
          compact
        />
        <ApplePay t={t} />
        <section className="alt" id="faq">
          <div className="wrap">
            <div className="section-head">
              <h2>{page.faqTitle}</h2>
            </div>
            <div className="faq">
              {questions.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <div dangerouslySetInnerHTML={{ __html: item.a }} />
                </details>
              ))}
            </div>
          </div>
        </section>
        <Contact lang={lang} t={t} />
      </main>
      <Footer lang={lang} t={t} home={false} />
      <JsonLd data={applePayData(lang)} />
    </>
  );
}
