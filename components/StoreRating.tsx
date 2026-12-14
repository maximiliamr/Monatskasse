import { appStoreRating, appStoreUrl, type Language } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { Icon } from "./IconSprite";

/**
 * Die Bewertung aus dem App Store als sichtbare Zeile unter dem Badge, mit Link dorthin.
 * Erscheint nur, wo der Store der Sprache eine Bewertung hat.
 */
export default function StoreRating({ lang, t }: { lang: Language; t: Dictionary }) {
  const rating = appStoreRating(lang);
  const store = appStoreUrl(lang);
  if (rating === null || !store) return null;
  const value = new Intl.NumberFormat(lang.code, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(rating);
  return (
    <p className="store-rating">
      <a href={store}>
        <span className="stars" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((n) => (
            <Icon key={n} name="star" className={n <= Math.round(rating) ? "i" : "i dim"} />
          ))}
        </span>
        <span>
          <strong>{value}</strong> {t.hero.rating}
        </span>
      </a>
    </p>
  );
}
