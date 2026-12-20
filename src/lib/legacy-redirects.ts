// Addresses that aren't (or are no longer) pages on this site, e.g. old links in Google Ads,
// search results or bookmarks from the previous website. Instead of an error page, the visitor
// lands on the closest page we have, guessed from words in the address (English, Spanish,
// Swedish, German, French). The query string, Google's ad click id included, is kept.
import { categories } from "@/data/categories";
import { allLocales } from "@/i18n/config";

/** First path segments (after the language) that are real sections of this site. */
const sections = new Set(["products", "gallery", "services", "maintenance", "about", "contact", "campaigns", "terms", "guides", "locations"]);
const categorySlugs = new Set<string>(categories.map((c) => c.slug));

/** Category addresses used by earlier versions of this site. */
const renamed: Record<string, string> = {
  "epp-pools": "/products/ep-pools",
  thermopool: "/products/concrete-pools",
};

/** Keyword -> page, first match wins (so "spa cover" is a cover, "swim spa" a spa). */
const rules: [RegExp, string][] = [
  [/sauna|hammam|bastu|vapor|steam|infra/, "/products/saunas-hammam"],
  [/cubierta|cobertor|cover|lamas|persiana|manta|lona|skydd|abdeck|volet|bache|couverture|enrollador/, "/products/pool-covers"],
  [/mantenimiento|maintenance|underhall|wartung|entretien|limpieza|cleaning/, "/maintenance"],
  [/(^|[^a-z])(swim-?)?spas?([^a-z]|$)|jacuzzi|hidromasaje|hydromassage|hot-?tub|whirlpool|bubbelpool|badtunna|minipiscina/, "/products/spas"],
  [/thermo|hormigon|betong|beton|concrete|de-obra/, "/products/concrete-pools"],
  [/(^|[^a-z])(eps?|epp|terrace-?pool|terraza|atico|rooftop|takterrass)([^a-z]|$)/, "/products/ep-pools"],
  [/fibra|fibre|fiber|glasfib|poliester|polyester|prefabricad|monobloc/, "/products/fibreglass-pools"],
  [/bomba|heat-?pump|calor|varmepump|warmepumpe|chauffage|calentador/, "/products/heat-pumps"],
  [/robot|limpiafondo|limpiador|cleaner/, "/products/pool-robots"],
  [/ilumin|luces|(^|[^a-z])(luz|led|light|lighting|lampa?)([^a-z]|$)|foco|eclairage/, "/products/lighting"],
  [/liner|reforma|renovac|renovation|rehabilit|lamina/, "/products/pool-renovation-liners"],
  [/escalera|ladder|stege|ducha|shower|dusch|accesori|accessor|tillbehor|zubehor/, "/products/pool-accessories"],
  [/piscina|(^|[^a-z])pools?([^a-z]|$)|pileta|schwimmbad|bassin|piscine/, "/products"],
  [/contact|kontakt|presupuesto|quote|offert|devis|angebot/, "/contact"],
  [/galer|gallery|proyecto|project|referen|realisation/, "/gallery"],
  [/servicio|service|instala|montaje|tjanst/, "/services"],
  [/sobre|about|nosotros|quienes|empresa|om-oss|uber-uns|qui-sommes/, "/about"],
  [/oferta|promo|campa|offer|kampanj|angebote|soldes/, "/campaigns"],
  [/condicion|terms|villkor|agb|cgv/, "/terms"],
];

/** Query parameters added by ad and analytics tools: carried over, but not read for keywords. */
const tracking = /^(gclid|gbraid|wbraid|gad_|fbclid|msclkid|dclid|_ga|_gl|utm_|mc_)/;

const decode = (s: string) => {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
};

const plain = (s: string) =>
  decode(s)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

/**
 * Where to send an address this site has no page for, as a path without the language
 * (e.g. "/products/spas"), or null when it is (or may be) a real page.
 * `segments` is the path after the language, `search` the query string.
 */
export function legacyTarget(segments: string[], search: URLSearchParams): string | null {
  const [first = "", second] = segments.map((s) => plain(s).replace(/\.(html?|php|aspx?|jsp)$/, ""));
  if (!first) {
    // The home page; old sites often put the page in the query string (?page_id=, ?product_cat=).
    const words = [...search].filter(([k]) => !tracking.test(k)).map(([k, v]) => `${k} ${v}`).join(" ");
    return words ? (match(plain(words)) ?? null) : null;
  }
  if (renamed[first]) return renamed[first];
  if (first === "products") {
    if (!second || categorySlugs.has(second)) return null;
    if (renamed[second]) return renamed[second];
    return match(plain(segments.slice(1).join(" "))) ?? "/products";
  }
  if (sections.has(first)) return null;
  const words = [segments.join(" "), ...[...search].filter(([k]) => !tracking.test(k)).map(([k, v]) => `${k} ${v}`)].join(" ");
  return match(plain(words)) ?? "/";
}

function match(text: string) {
  return rules.find(([re]) => re.test(text))?.[1];
}

/** Splits "/es/jacuzzis.html" into a language (if the address starts with one) and the rest. */
export function splitLocale(pathname: string): { locale?: string; segments: string[] } {
  const segments = pathname.split("/").filter(Boolean);
  const head = segments[0]?.toLowerCase();
  return (allLocales as readonly string[]).includes(head ?? "")
    ? { locale: head, segments: segments.slice(1) }
    : { segments };
}
