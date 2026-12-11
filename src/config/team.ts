// Team shown on the About page. Photos live in public/team/ and share one
// backdrop and framing (eyes on the same line, same face size), so new photos
// should be prepared the same way. Leave `photo` out to show a monogram instead.
export type TeamRole = "generalManager" | "storeManager" | "sales" | "technician";

export type TeamMember = {
  name: string;
  role: TeamRole;
  location?: string;
  photo?: string;
  /** International format, e.g. "+34 648 448 875". */
  phone?: string;
  /** Languages spoken, as language codes (e.g. "es", "en"). Names are shown in the page's language. */
  languages?: string[];
};

export const team: TeamMember[] = [
  { name: "Maria", role: "storeManager", location: "Mallorca", photo: "/team/maria.webp", phone: "+34 648 448 875", languages: ["es", "en", "fr", "de", "ru"] },
  { name: "Ana", role: "generalManager", location: "Estepona", photo: "/team/ana.webp", phone: "+34 638 95 91 11", languages: ["es", "en"] },
  { name: "Christian", role: "sales", photo: "/team/christian.webp", phone: "+34 648 12 63 77", languages: ["es", "en", "de"] },
  { name: "Oleg", role: "technician", photo: "/team/oleg.webp" },
];
