import { dictionary, paths, type Language } from "@/i18n/config";
import { homeData, JsonLd } from "@/lib/structured-data";
import Footer from "./Footer";
import Contact from "./home/Contact";
import Details from "./home/Details";
import Devices from "./home/Devices";
import Features from "./home/Features";
import Help from "./home/Help";
import Hero from "./home/Hero";
import Privacy from "./home/Privacy";
import IconSprite from "./IconSprite";
import Nav from "./Nav";

export default function HomePage({ lang }: { lang: Language }) {
  const t = dictionary(lang);
  // Die Anleitung stand früher hier unter #apple-pay. Wer noch so einen Link hat, landet
  // auf ihrer eigenen Seite.
  const oldGuideLink = `if (location.hash === ${JSON.stringify(`#${t.ids.applePay}`)}) location.replace(${JSON.stringify(paths.applePay(lang))});`;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: oldGuideLink }} />
      <IconSprite />
      <Nav lang={lang} t={t} page="home" />
      <main id="inhalt">
        <Hero lang={lang} t={t} />
        <Features lang={lang} t={t} />
        <Devices lang={lang} t={t} />
        <Details t={t} />
        <Privacy lang={lang} t={t} />
        <Help t={t} />
        <Contact lang={lang} t={t} />
      </main>
      <Footer lang={lang} t={t} />
      <JsonLd data={homeData(lang)} />
    </>
  );
}
