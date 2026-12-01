import { dictionary, paths, type Language } from "@/i18n/config";
import { JsonLd, reportsData } from "@/lib/structured-data";
import Footer from "./Footer";
import { Step } from "./home/ApplePay";
import Contact from "./home/Contact";
import IconSprite, { Icon, type IconName } from "./IconSprite";
import Nav from "./Nav";
import PageHero from "./PageHero";

const icons: IconName[] = ["ring", "globe", "tag", "list", "cloud", "person"];

/**
 * „Spesen“ (/spesen, /en/expense-reports): wie aus Belegen eine Abrechnung wird – in den
 * Schritten der App –, dazu was man wissen sollte und wofür das Modul nicht gedacht ist.
 */
export default function ReportsPage({ lang }: { lang: Language }) {
  const t = dictionary(lang);
  const r = t.reports;
  return (
    <>
      <IconSprite />
      <Nav lang={lang} t={t} page="reports" />
      <main id="inhalt">
        <PageHero
          lang={lang}
          t={t}
          kicker={r.kicker}
          heading={r.heading}
          lead={r.lead}
          pills={r.pills}
          shot={{ file: "reports.jpg", alt: r.phoneAlt }}
          action={
            <a className="btn btn-glass" href="#ablauf">
              {r.cta}
              <Icon name="chevron" />
            </a>
          }
        />
        <section id="ablauf">
          <div className="wrap">
            <div className="section-head">
              <h2>{r.stepsTitle}</h2>
              <p dangerouslySetInnerHTML={{ __html: r.stepsIntro }} />
            </div>
            <ol className="guide">
              {r.steps.map((step, i) => (
                <Step key={step.title} step={step} number={i + 1} />
              ))}
            </ol>
          </div>
        </section>
        <section className="alt">
          <div className="wrap">
            <div className="section-head">
              <h2>{r.factsTitle}</h2>
              <p dangerouslySetInnerHTML={{ __html: r.factsIntro }} />
            </div>
            <div className="grid">
              {r.tiles.map((tile, i) => (
                <div className="tile" key={icons[i]}>
                  <div className="ico">
                    <Icon name={icons[i]!} />
                  </div>
                  <h3>{tile.title}</h3>
                  <p dangerouslySetInnerHTML={{ __html: tile.text }} />
                </div>
              ))}
            </div>
            <p className="more-link">
              <a href={paths.free(lang)}>
                {t.free.heading} <Icon name="arrow" />
              </a>
            </p>
          </div>
        </section>
        <Contact lang={lang} t={t} />
      </main>
      <Footer lang={lang} t={t} home={false} />
      <JsonLd data={reportsData(lang)} />
    </>
  );
}
