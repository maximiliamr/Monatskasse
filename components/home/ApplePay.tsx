import type { Dictionary, GuideStep } from "@/i18n/types";
import { Icon } from "../IconSprite";

// Safari nennt in „Version/…“ die iOS-Version. Wer noch iOS 26 oder älter hat, sieht
// gleich seinen Weg; ohne Angabe bleibt es bei iOS 27. Muss zwischen den Knöpfen und
// der Anleitung stehen, damit nichts umspringt.
const pickVersion = `(function () {
  var m = /(iPhone|iPad|iPod).+Version\\/(\\d+)/.exec(navigator.userAgent);
  if (m && +m[2] < 27) document.getElementById("ios26").checked = true;
})();`;

// Ein Schritt: links die Nummer an der durchgehenden Linie, daneben der Text, rechts der
// Ausschnitt aus der Kurzbefehle-App. Der Schlussschritt trägt ein Häkchen statt der Nummer.
export function Step({ step, number }: { step: GuideStep; number: number }) {
  return (
    <li className={step.cards ? "gstep cards" : "gstep"}>
      <span className="gnum">{step.cards ? <Icon name="check" /> : number}</span>
      <div className="gcopy">
        <h3>{step.title}</h3>
        <p dangerouslySetInnerHTML={{ __html: step.text }} />
        {step.warn && (
          <p className="warn">
            <span dangerouslySetInnerHTML={{ __html: step.warn }} />
          </p>
        )}
      </div>
      <div className="gvisual">
        {step.shot ? (
          <picture className="gshot">
            <source srcSet={`${step.shot.src}.avif`} type="image/avif" />
            <img src={`${step.shot.src}.jpg`} width={step.shot.width} height={step.shot.height} alt="" loading="lazy" decoding="async" />
          </picture>
        ) : (
          <div className="mk" aria-hidden="true" dangerouslySetInnerHTML={{ __html: step.mock }} />
        )}
      </div>
    </li>
  );
}

/** Die Anleitung – der Hauptinhalt ihrer eigenen Seite (components/ApplePayPage.tsx). */
export default function ApplePay({ t }: { t: Dictionary }) {
  const a = t.applePay;
  return (
    <section className="guide-page" id={t.ids.applePay}>
      <div className="wrap">
        <div className="section-head">
          <h2>{a.page.stepsTitle}</h2>
          <p dangerouslySetInnerHTML={{ __html: a.intro }} />
        </div>

        <input className="os-radio" type="radio" name="ios" id="ios27" defaultChecked />
        <input className="os-radio" type="radio" name="ios" id="ios26" />
        <script dangerouslySetInnerHTML={{ __html: pickVersion }} />
        <div className="os-switch">
          <label htmlFor="ios27">{a.versions[0]}</label>
          <label htmlFor="ios26">{a.versions[1]}</label>
        </div>
        <p className="os-hint" dangerouslySetInnerHTML={{ __html: a.osHint }} />

        {a.quick && (
          <div className="gquick">
            <span className="gquick-ico">
              <Icon name="bolt" />
            </span>
            <div>
              <h3>{a.quick.title}</h3>
              <p dangerouslySetInnerHTML={{ __html: a.quick.text }} />
            </div>
            <a className="btn btn-light" href={a.quick.url}>
              {a.quick.button}
            </a>
          </div>
        )}

        <ol className="guide ios27">
          {a.ios27.map((step, i) => (
            <Step key={step.title + step.text} step={step} number={i + 1} />
          ))}
        </ol>
        <ol className="guide ios26">
          {a.ios26.map((step, i) => (
            <Step key={step.title + step.text} step={step} number={i + 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}
