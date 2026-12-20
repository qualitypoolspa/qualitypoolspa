// Pool and spa maintenance plans (the client's price sheets, December 2026).
// Shown on their own page (/maintenance, in the main menu), on the services page, the spa page and the pool pages.
// Prices in euros; update here and every page follows.
import type { Localized } from "@/i18n/config";

export type PlanItem = { text: Localized; included: boolean };
export type Plan = {
  id: string;
  name: Localized;
  price: number;
  /** Small line under the price, e.g. "per year". */
  priceNote?: Localized;
  /** Price per visit for packages. */
  perVisit?: number;
  items: PlanItem[];
  featured?: boolean;
};

export const maintenanceText = {
  eyebrow: { en: "Maintenance and service", es: "Mantenimiento y servicio", sv: "Underhåll och service", de: "Wartung und Service", fr: "Entretien et service", ru: "Обслуживание и сервис" },
  title: { en: "Pool & spa maintenance", es: "Mantenimiento de piscinas y spas", sv: "Underhåll av pool och spa", de: "Pool- und Spa-Wartung", fr: "Entretien de piscines et spas", ru: "Обслуживание бассейнов и спа" },
  intro: {
    en: "We keep your pool and spa clean, safe and ready to enjoy, with regular visits or a single service when you need it.",
    es: "Mantenemos tu piscina y tu spa limpios, seguros y listos para disfrutar, con visitas periódicas o una visita puntual cuando la necesites.",
    sv: "Vi håller din pool och ditt spabad rena, säkra och redo att njuta av, med regelbundna besök eller ett enstaka servicebesök när du behöver det.",
    de: "Wir halten Ihren Pool und Ihren Whirlpool sauber, sicher und jederzeit bereit, mit regelmäßigen Besuchen oder einem einzelnen Service, wenn Sie ihn brauchen.",
    fr: "Nous gardons votre piscine et votre spa propres, sûrs et prêts à profiter, avec des visites régulières ou une intervention ponctuelle quand vous en avez besoin.",
    ru: "Мы поддерживаем ваш бассейн и спа чистыми, безопасными и готовыми к использованию: регулярные визиты или разовое обслуживание, когда нужно.",
  },
  spaTitle: { en: "Spa & hot tub service", es: "Servicio de spa y hot tub", sv: "Service av spabad och badtunna", de: "Whirlpool- und Hot-Tub-Service", fr: "Service spa et hot tub", ru: "Обслуживание спа и хот-тубов" },
  spaIntro: {
    en: "Keep your spa clean, safe and ready to enjoy.",
    es: "Mantén tu spa limpio, seguro y siempre listo para disfrutar.",
    sv: "Håll ditt spabad rent, säkert och redo att njuta av.",
    de: "Halten Sie Ihren Whirlpool sauber, sicher und bereit zum Genießen.",
    fr: "Gardez votre spa propre, sûr et prêt à profiter.",
    ru: "Ваш спа всегда чистый, безопасный и готовый к отдыху.",
  },
  poolTitle: { en: "Pool service", es: "Servicio de piscina", sv: "Poolservice", de: "Pool-Service", fr: "Service piscine", ru: "Обслуживание бассейна" },
  poolIntro: {
    en: "Keep your pool clean, safe and crystal clear all year.",
    es: "Mantén tu piscina limpia, segura y cristalina todo el año.",
    sv: "Håll din pool ren, säker och kristallklar hela året.",
    de: "Halten Sie Ihren Pool das ganze Jahr sauber, sicher und kristallklar.",
    fr: "Gardez votre piscine propre, sûre et limpide toute l’année.",
    ru: "Ваш бассейн чистый, безопасный и кристально прозрачный круглый год.",
  },
  perVisit: { en: "Only {price} per visit", es: "Solo {price} por visita", sv: "Endast {price} per besök", de: "Nur {price} pro Besuch", fr: "Seulement {price} par visite", ru: "Всего {price} за визит" },
  /** Menu label for the maintenance page. */
  nav: { en: "Maintenance", es: "Mantenimiento", sv: "Underhåll", de: "Wartung", fr: "Entretien", ru: "Обслуживание" },
  /** Link near the top of the spa and pool pages. */
  spaLink: { en: "Spa service & water changes", es: "Servicio de spa y cambio de agua", sv: "Service och vattenbyte för spabad", de: "Whirlpool-Service und Wasserwechsel", fr: "Service spa et changement d’eau", ru: "Обслуживание спа и замена воды" },
  poolLink: { en: "Pool cleaning & service", es: "Limpieza y mantenimiento de piscinas", sv: "Poolrengöring och service", de: "Poolreinigung und Service", fr: "Nettoyage et entretien de piscine", ru: "Чистка и обслуживание бассейна" },
  seeAll: { en: "All maintenance plans", es: "Todos los planes de mantenimiento", sv: "Alla serviceavtal", de: "Alle Wartungspläne", fr: "Toutes les formules d’entretien", ru: "Все планы обслуживания" },
} satisfies Record<string, Localized>;

export const spaPlans: Plan[] = [
  {
    id: "spa-10",
    name: { en: "10-visit service package", es: "Paquete de 10 visitas", sv: "Servicepaket 10 besök", de: "Servicepaket mit 10 Besuchen", fr: "Forfait 10 visites", ru: "Пакет из 10 визитов" },
    price: 2950,
    perVisit: 295,
    featured: true,
    items: [
      { included: true, text: { en: "Inspection & cleaning", es: "Revisión y limpieza", sv: "Tillsyn och rengöring", de: "Inspektion und Reinigung", fr: "Contrôle et nettoyage", ru: "Осмотр и чистка" } },
      { included: true, text: { en: "Water treatment chemicals included", es: "Productos químicos para el agua incluidos", sv: "Vattenkemikalier ingår", de: "Wasserpflegemittel inklusive", fr: "Produits de traitement de l’eau inclus", ru: "Химия для воды включена" } },
      { included: true, text: { en: "1 filter change included", es: "1 cambio de filtro incluido", sv: "1 filterbyte ingår", de: "1 Filterwechsel inklusive", fr: "1 changement de filtre inclus", ru: "1 замена фильтра включена" } },
    ],
  },
  {
    id: "spa-5",
    name: { en: "5-visit service package", es: "Paquete de 5 visitas", sv: "Servicepaket 5 besök", de: "Servicepaket mit 5 Besuchen", fr: "Forfait 5 visites", ru: "Пакет из 5 визитов" },
    price: 1550,
    perVisit: 310,
    items: [
      { included: true, text: { en: "Inspection", es: "Revisión", sv: "Tillsyn", de: "Inspektion", fr: "Contrôle", ru: "Осмотр" } },
      { included: true, text: { en: "Water change", es: "Cambio de agua", sv: "Vattenbyte", de: "Wasserwechsel", fr: "Changement de l’eau", ru: "Замена воды" } },
    ],
  },
  {
    id: "spa-1",
    name: { en: "One-time visit", es: "Visita única", sv: "Engångsbesök", de: "Einzelbesuch", fr: "Visite ponctuelle", ru: "Разовый визит" },
    price: 349,
    items: [
      { included: true, text: { en: "Full cleaning", es: "Limpieza completa", sv: "Fullständig rengöring", de: "Komplette Reinigung", fr: "Nettoyage complet", ru: "Полная чистка" } },
      { included: true, text: { en: "Water treatment chemicals included", es: "Productos químicos para el agua incluidos", sv: "Vattenkemikalier ingår", de: "Wasserpflegemittel inklusive", fr: "Produits de traitement de l’eau inclus", ru: "Химия для воды включена" } },
      { included: false, text: { en: "Filter not included", es: "Filtro no incluido", sv: "Filter ingår inte", de: "Filter nicht inklusive", fr: "Filtre non inclus", ru: "Фильтр не включён" } },
    ],
  },
];

export const poolPlans: Plan[] = [
  {
    id: "pool-year",
    name: { en: "Service plan", es: "Plan de servicio", sv: "Serviceavtal", de: "Serviceplan", fr: "Formule d’entretien", ru: "План обслуживания" },
    price: 1250,
    priceNote: { en: "Annual cost", es: "Coste anual", sv: "Årskostnad", de: "Jahrespreis", fr: "Coût annuel", ru: "Стоимость в год" },
    featured: true,
    items: [
      { included: true, text: { en: "1 visit every 2 weeks", es: "1 visita cada 2 semanas", sv: "1 besök varannan vecka", de: "1 Besuch alle 2 Wochen", fr: "1 visite toutes les 2 semaines", ru: "1 визит каждые 2 недели" } },
      { included: false, text: { en: "Chemicals billed separately", es: "La química se factura por separado", sv: "Kemikalier faktureras separat", de: "Chemikalien werden separat berechnet", fr: "Produits chimiques facturés à part", ru: "Химия оплачивается отдельно" } },
    ],
  },
];
