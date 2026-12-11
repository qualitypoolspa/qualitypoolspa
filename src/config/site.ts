// Central place for business details. Override with env vars (see .env.example).
/** Spanish numbers given as bare digits get the usual "+34 638 95 91 11" spacing. */
function formatPhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  if (/^\s*\+?\d+\s*$/.test(raw) && /^34\d{9}$/.test(digits)) {
    return `+34 ${digits.slice(2, 5)} ${digits.slice(5, 7)} ${digits.slice(7, 9)} ${digits.slice(9)}`;
  }
  return raw.trim();
}

export type WhatsAppLine = "estepona" | "mallorca";

export const site = {
  name: "Quality Pool & Spa",
  /** The legal entity behind the site: shown in the footer and the terms (required by LSSI art. 10). */
  company: {
    name: "Scandinavian Quality Wood & Construction S.L.",
    nif: "B21956750",
    address: "Av. Puerta del Mar, 59, 29680 Estepona, Málaga",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://qualitypoolspa.es",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "info@qualitypoolspa.es",
  /**
   * WhatsApp, one line per office (the visitor picks one): digits only, international format, no "+".
   * Estepona = Ana, Mallorca = Maria (see src/config/team.ts). Names come from dict.contact.places.
   */
  whatsapp: [
    { id: "estepona" as WhatsAppLine, number: process.env.NEXT_PUBLIC_WHATSAPP_ESTEPONA ?? "34638959111" },
    { id: "mallorca" as WhatsAppLine, number: process.env.NEXT_PUBLIC_WHATSAPP_MALLORCA ?? "34648448875" },
  ].map((l) => ({ ...l, display: formatPhone(l.number), tel: `+${l.number}` })),
  /**
   * There is no switchboard: each office line above is called directly and is the same
   * number on WhatsApp. The main number (search engines, terms) is the Estepona line.
   */
  get phoneDisplay() {
    return this.whatsapp[0].display;
  },
  locations: ["Marbella", "Costa del Sol", "Mallorca"],
  /** Offices, shown on the contact page and in the footer. Names and addresses aren't translated. */
  offices: [
    {
      name: "Costa del Sol / Estepona",
      line: "estepona" as WhatsAppLine,
      address: ["Av. Puerta del Mar, 59", "29680 Estepona, Málaga"],
      // The same address in parts, for search engines (src/lib/seo.ts).
      street: "Av. Puerta del Mar, 59",
      postalCode: "29680",
      locality: "Estepona",
      region: "Málaga",
    },
    {
      name: "Palma de Mallorca",
      line: "mallorca" as WhatsAppLine,
      address: ["Carrer d'Anselm Turmeda, 9, Nord", "07010 Palma, Illes Balears"],
      street: "Carrer d'Anselm Turmeda, 9, Nord",
      postalCode: "07010",
      locality: "Palma",
      region: "Illes Balears",
    },
  ],
} as const;

/** Google Maps directions to an office. */
export const mapsUrl = (address: readonly string[]) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(", "))}`;

/** The WhatsApp line for an office. */
export const whatsappLine = (id: WhatsAppLine) => site.whatsapp.find((l) => l.id === id)!;
