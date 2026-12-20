import type { CategorySlug } from "@/data/categories";
import type { Localized } from "@/i18n/config";

export type Campaign = {
  slug: string;
  /** Product category the campaign is for. Its poster replaces that category's tile on the home page. */
  category?: CategorySlug;
  title: Localized;
  /** One or two sentences shown on the card. */
  text: Localized;
  /** What's included, e.g. for package deals. */
  includes?: Localized[];
  /** Campaign poster or photo under /public, e.g. "/campaigns/hot-tubs.webp". Shown whole, never cropped. */
  image?: string;
  /** ISO date; the campaign is hidden after this day. */
  validUntil?: string;
  /** Demo content: shows a "Sample" badge. Remove when real campaigns are added. */
  sample?: boolean;
};

export const campaigns: Campaign[] = [
  {
    slug: "heat-pumps-winter",
    category: "heat-pumps",
    title: { en: "Heat pumps: enjoy your pool in winter too", es: "Bombas de calor: disfruta de tu piscina también en invierno", sv: "Värmepumpar: njut av poolen även på vintern", de: "Wärmepumpen: Genießen Sie Ihren Pool auch im Winter", fr: "Pompes à chaleur : profitez de votre piscine même en hiver", ru: "Тепловые насосы: бассейн и зимой" },
    text: { en: "Warm water all year round with Zodiac Eco Elyo heat pumps, from €1,650 + VAT with standard installation included. We also do a free heat study for your pool.", es: "Agua caliente todo el año con las bombas de calor Zodiac Eco Elyo, desde 1.650 € + IVA con instalación estándar incluida. Además, hacemos el estudio de calor de tu piscina gratis.", sv: "Varmt vatten året runt med Zodiac Eco Elyo värmepumpar, från 1 650 € + moms med standardinstallation. Vi gör också en kostnadsfri värmestudie för din pool.", de: "Warmes Wasser das ganze Jahr mit Zodiac-Eco-Elyo-Wärmepumpen, ab 1.650 € zzgl. MwSt. inklusive Standardinstallation. Dazu erstellen wir kostenlos eine Wärmestudie für Ihren Pool.", fr: "De l’eau chaude toute l’année avec les pompes à chaleur Zodiac Eco Elyo, à partir de 1 650 € HT, installation standard comprise. Nous réalisons aussi gratuitement l’étude thermique de votre piscine.", ru: "Тёплая вода круглый год с тепловыми насосами Zodiac Eco Elyo: от 1 650 € + НДС, стандартная установка включена. Также бесплатно рассчитаем теплопотери вашего бассейна." },
    includes: [
      { en: "Eco Elyo 7 kW: €1,650 + VAT", es: "Eco Elyo 7 kW: 1.650 € + IVA", sv: "Eco Elyo 7 kW: 1 650 € + moms", de: "Eco Elyo 7 kW: 1.650 € zzgl. MwSt.", fr: "Eco Elyo 7 kW : 1 650 € HT", ru: "Eco Elyo 7 кВт: 1 650 € + НДС" },
      { en: "Eco Elyo 20 kW: €2,990 + VAT", es: "Eco Elyo 20 kW: 2.990 € + IVA", sv: "Eco Elyo 20 kW: 2 990 € + moms", de: "Eco Elyo 20 kW: 2.990 € zzgl. MwSt.", fr: "Eco Elyo 20 kW : 2 990 € HT", ru: "Eco Elyo 20 кВт: 2 990 € + НДС" },
      { en: "Eco Elyo 24 kW: €3,990 + VAT", es: "Eco Elyo 24 kW: 3.990 € + IVA", sv: "Eco Elyo 24 kW: 3 990 € + moms", de: "Eco Elyo 24 kW: 3.990 € zzgl. MwSt.", fr: "Eco Elyo 24 kW : 3 990 € HT", ru: "Eco Elyo 24 кВт: 3 990 € + НДС" },
      { en: "Standard installation included, no construction work, up to 10 m from the technical room", es: "Instalación estándar incluida, sin obras, hasta 10 m desde la sala técnica", sv: "Standardinstallation ingår, utan byggarbeten, upp till 10 m från teknikrummet", de: "Standardinstallation inklusive, ohne Bauarbeiten, bis 10 m vom Technikraum", fr: "Installation standard comprise, sans travaux, jusqu’à 10 m du local technique", ru: "Стандартная установка включена, без строительных работ, до 10 м от техпомещения" },
      { en: "Free heat study for your pool", es: "Estudio de calor de tu piscina gratis", sv: "Kostnadsfri värmestudie för din pool", de: "Kostenlose Wärmestudie für Ihren Pool", fr: "Étude thermique de votre piscine offerte", ru: "Бесплатный тепловой расчёт для бассейна" },
    ],
    image: "/campaigns/heat-pumps.webp",
    validUntil: "2026-12-31",
  },
  {
    slug: "hot-tubs",
    category: "spas",
    title: { en: "Luxury hot tubs, 10% off", es: "Hot tubs de lujo, 10 % de descuento", sv: "Lyxiga badtunnor, 10 % rabatt", de: "Luxus-Hot-Tubs, 10 % Rabatt", fr: "Hot tubs de luxe, -10 %", ru: "Роскошные хот-тубы, скидка 10 %" },
    text: { en: "10% off our hot tubs, with free shipping. No crane is needed for delivery.", es: "10 % de descuento en nuestros hot tubs, con envío gratuito. No se necesita grúa para la entrega.", sv: "10 % rabatt på våra badtunnor, med fri frakt. Ingen kran behövs vid leveransen.", de: "10 % Rabatt auf unsere Hot Tubs, mit kostenlosem Versand. Für die Lieferung ist kein Kran nötig.", fr: "-10 % sur nos hot tubs, avec livraison gratuite. Aucune grue n’est nécessaire pour la livraison.", ru: "Скидка 10 % на наши хот-тубы и бесплатная доставка. Кран для доставки не нужен." },
    includes: [
      { en: "10% off", es: "10 % de descuento", sv: "10 % rabatt", de: "10 % Rabatt", fr: "-10 %", ru: "Скидка 10 %" },
      { en: "Free shipping", es: "Envío gratuito", sv: "Fri frakt", de: "Kostenloser Versand", fr: "Livraison gratuite", ru: "Бесплатная доставка" },
      { en: "No crane required", es: "Sin necesidad de grúa", sv: "Ingen kran behövs", de: "Kein Kran erforderlich", fr: "Pas besoin de grue", ru: "Кран не требуется" },
    ],
    image: "/campaigns/hot-tubs.webp",
  },
  {
    slug: "slatted-pool-covers",
    category: "pool-covers",
    title: { en: "Slatted pool covers, 10% off", es: "Cubiertas de lamas, 10 % de descuento", sv: "Lamelltäckningar, 10 % rabatt", de: "Lamellenabdeckungen, 10 % Rabatt", fr: "Volets à lames, -10 %", ru: "Ламельные покрытия, скидка 10 %" },
    text: { en: "10% off AstralPool automatic slatted covers: safe, energy-efficient protection for your pool.", es: "10 % de descuento en las cubiertas automáticas de lamas de AstralPool: protección segura y eficiente para tu piscina.", sv: "10 % rabatt på AstralPools automatiska lamelltäckningar: säkert och energieffektivt skydd för din pool.", de: "10 % Rabatt auf die automatischen Lamellenabdeckungen von AstralPool: sicherer, energieeffizienter Schutz für Ihren Pool.", fr: "-10 % sur les volets automatiques à lames AstralPool : une protection sûre et économe en énergie pour votre piscine.", ru: "Скидка 10 % на автоматические ламельные покрытия AstralPool: безопасная и энергоэффективная защита бассейна." },
    includes: [
      { en: "Sveltéa: motorized, for pools up to 5 × 10 m", es: "Sveltéa: motorizada, para piscinas de hasta 5 × 10 m", sv: "Sveltéa: motoriserad, för pooler upp till 5 × 10 m", de: "Sveltéa: motorisiert, für Pools bis 5 × 10 m", fr: "Sveltéa : motorisé, pour piscines jusqu’à 5 × 10 m", ru: "Sveltéa: с мотором, для бассейнов до 5 × 10 м" },
      { en: "Octéo: motorized, for larger pools up to 7.5 × 17 m", es: "Octéo: motorizada, para piscinas grandes de hasta 7,5 × 17 m", sv: "Octéo: motoriserad, för större pooler upp till 7,5 × 17 m", de: "Octéo: motorisiert, für größere Pools bis 7,5 × 17 m", fr: "Octéo : motorisé, pour grandes piscines jusqu’à 7,5 × 17 m", ru: "Octéo: с мотором, для больших бассейнов до 7,5 × 17 м" },
      { en: "Bellasun: solar-powered, for pools up to 6 × 12 m", es: "Bellasun: solar, para piscinas de hasta 6 × 12 m", sv: "Bellasun: soldriven, för pooler upp till 6 × 12 m", de: "Bellasun: solarbetrieben, für Pools bis 6 × 12 m", fr: "Bellasun : solaire, pour piscines jusqu’à 6 × 12 m", ru: "Bellasun: на солнечной энергии, для бассейнов до 6 × 12 м" },
      { en: "Roussillon: integrated, with a submerged winding mechanism", es: "Roussillon: integrada, con enrollador sumergido", sv: "Roussillon: integrerad, med nedsänkt upprullningsmekanism", de: "Roussillon: integriert, mit Unterwasser-Wickelmechanismus", fr: "Roussillon : intégré, avec enrouleur immergé", ru: "Roussillon: встроенное, с подводным механизмом намотки" },
    ],
    image: "/campaigns/pool-covers.webp",
  },
  {
    slug: "harvia-finnish-sauna",
    category: "saunas-hammam",
    title: { en: "Harvia Finnish sauna, 30% off", es: "Sauna finlandesa Harvia, 30 % de descuento", sv: "Harvia finsk bastu, 30 % rabatt", de: "Finnische Harvia-Sauna, 30 % Rabatt", fr: "Sauna finlandais Harvia, -30 %", ru: "Финская сауна Harvia, скидка 30 %" },
    text: { en: "Now €11,060 instead of €15,800, with installation and shipping included. Interior 1.20 × 1.20 m, 2.20 m high.", es: "Ahora 11.060 € en lugar de 15.800 €, con instalación y envío incluidos. Interior de 1,20 × 1,20 m y 2,20 m de altura.", sv: "Nu 11 060 € i stället för 15 800 €, med installation och frakt. Invändigt 1,20 × 1,20 m, 2,20 m i takhöjd.", de: "Jetzt 11.060 € statt 15.800 €, inklusive Installation und Versand. Innenmaß 1,20 × 1,20 m, 2,20 m hoch.", fr: "Désormais 11 060 € au lieu de 15 800 €, installation et livraison comprises. Intérieur de 1,20 × 1,20 m, 2,20 m de hauteur.", ru: "Теперь 11 060 € вместо 15 800 €, установка и доставка включены. Внутри 1,20 × 1,20 м, высота 2,20 м." },
    includes: [
      { en: "Natural aspen interior", es: "Interior de álamo natural", sv: "Interiör i naturlig asp", de: "Innenraum aus naturbelassener Espe", fr: "Intérieur en tremble naturel", ru: "Отделка внутри из натуральной осины" },
      { en: "Natural pine panel exterior", es: "Exterior de panel de pino natural", sv: "Exteriör i naturlig furupanel", de: "Außenverkleidung aus naturbelassener Kiefer", fr: "Extérieur en lambris de pin naturel", ru: "Наружная обшивка из натуральной сосны" },
      { en: "45 mm insulation", es: "Aislamiento de 45 mm", sv: "45 mm isolering", de: "45 mm Dämmung", fr: "Isolation de 45 mm", ru: "Утепление 45 мм" },
      { en: "Installation and shipping included", es: "Instalación y envío incluidos", sv: "Installation och frakt ingår", de: "Installation und Versand inklusive", fr: "Installation et livraison comprises", ru: "Установка и доставка включены" },
    ],
    image: "/campaigns/harvia-sauna.webp",
  },
];

/** Campaigns that haven't expired. */
export const activeCampaigns = (today = new Date().toISOString().slice(0, 10)) =>
  campaigns.filter((c) => !c.validUntil || c.validUntil >= today);

/** The active campaign for a category, if any. */
export const campaignFor = (category: CategorySlug) => activeCampaigns().find((c) => c.category === category && c.image);
