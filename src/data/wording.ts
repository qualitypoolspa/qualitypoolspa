// House wording for supplier texts. The client's word is "spa", never "hot tub" or "jacuzzi":
// "a hot tub" -> "a spa", "Jacuzzis" -> "Spas". Applied to the English only, after the
// translations are looked up (they are keyed on the supplier's English). The Spanish
// translations in src/i18n/product-text/es.json use "spa" already.
export const spaWording = (s: string) =>
  s.replace(/\b(h)ot[ -]tub(s?)\b|\b(j)acuzzi(s?)\b/gi, (_, h?: string, hs?: string, j?: string, js?: string) => {
    const first = h ?? j ?? "";
    return `${first === first.toUpperCase() ? "S" : "s"}pa${hs ?? js ?? ""}`;
  });
