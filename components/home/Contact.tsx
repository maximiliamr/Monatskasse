import { site, type Language } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { Icon } from "../IconSprite";

export default function Contact({ lang, t }: { lang: Language; t: Dictionary }) {
  return (
    <section className="kontakt" id={t.ids.contact}>
      <div className="wrap">
        <div className="kontakt-card">
          <div className="kontakt-main">
            <div>
              <h2>{t.contact.title}</h2>
              <p dangerouslySetInnerHTML={{ __html: t.contact.text }} />
            </div>
            <a className="btn btn-light" href={`mailto:${site.email}?subject=${encodeURIComponent(lang.appName)}`}>
              <Icon name="mail" />
              {t.contact.button}
            </a>
          </div>
          <p className="small">
            <Icon name="share" />
            <span dangerouslySetInnerHTML={{ __html: t.contact.small }} />
          </p>
        </div>
      </div>
    </section>
  );
}
