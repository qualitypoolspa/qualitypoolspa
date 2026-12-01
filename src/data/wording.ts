// House wording for supplier texts. The client's word is "spa", never "hot tub":
// "a hot tub" -> "a spa", "Hot tubs" -> "Spas". Applied to the English only, after
// the translations are looked up (they are keyed on the supplier's English).
export const spaWording = (s: string) =>
  s.replace(/\b(h)ot[ -]tub(s?)\b/gi, (_, h: string, plural: string) => `${h === "H" ? "S" : "s"}pa${plural}`);
