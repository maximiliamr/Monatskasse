import { dictionary, paths, type Language } from "@/i18n/config";
import { freeData, JsonLd } from "@/lib/structured-data";
import Footer from "./Footer";
import Contact from "./home/Contact";
import IconSprite, { Icon, type IconName } from "./IconSprite";
import Nav from "./Nav";
import PageHero from "./PageHero";

const icons: IconName[] = ["eyeoff", "bolt", "tag", "person", "cloud", "list"];

/**
 * „Haushaltsbuch-App ohne Kontoanbindung“ (/ohne-kontoanbindung, /en/no-bank-linking): was
 * die App kostet, was sie nicht braucht, wo die Daten liegen – und was sie nicht kann.
 * Danach suchen Leute ausdrücklich; die Startseite sagt es nur in Stichworten.
 */
export default function FreePage({ lang }: { lang: Language }) {
  const t = dictionary(lang);
  const f = t.free;
  return (
    <>
      <IconSprite />
      <Nav lang={lang} t={t} page="free" />
      <main id="inhalt">
        <PageHero
          lang={lang}
          t={t}
          kicker={f.kicker}
          heading={f.heading}
          lead={f.lead}
          pills={f.pills}
          shot={{ file: "overview.jpg", alt: t.hero.phoneAlt }}
          action={
            <a className="btn btn-glass" href={`${paths.home(lang)}#${t.ids.features}`}>
              {t.hero.ctaFeatures}
              <Icon name="chevron" />
            </a>
          }
        />
        <section>
          <div className="wrap">
            <div className="section-head">
              <h2>{f.sectionTitle}</h2>
              <p dangerouslySetInnerHTML={{ __html: f.sectionIntro }} />
            </div>
            <div className="grid">
              {f.tiles.map((tile, i) => (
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
              <a href={paths.privacy(lang)}>
                {t.privacy.link} <Icon name="arrow" />
              </a>
            </p>
          </div>
        </section>
        <Contact lang={lang} t={t} />
      </main>
      <Footer lang={lang} t={t} home={false} />
      <JsonLd data={freeData(lang)} />
    </>
  );
}
