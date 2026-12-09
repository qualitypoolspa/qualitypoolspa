// What we do, and the local service pages (/[lang]/services/<slug>) for search: one page per
// service and region, e.g. "custom sauna Marbella". The service overview shows in every
// language; the local pages are written in English, Spanish and German for now (see
// contentLocales) and exist only in those languages.
//
// TODO(client): add real project references and photos per region, and confirm the towns
// listed in `areas`. Pages with local projects and photos rank much better.
import type { CategorySlug } from "@/data/categories";
import type { Locale, Localized } from "@/i18n/config";

/** Languages the local service pages and the Q&A guides are written in. Next: Swedish. */
export const contentLocales = ["en", "es", "de"] as const satisfies readonly Locale[];
export type ContentLocale = (typeof contentLocales)[number];
export const hasContent = (lang: Locale): lang is ContentLocale => (contentLocales as readonly string[]).includes(lang);

export type Region = "costa-del-sol" | "mallorca";
export type ServiceKey = "sauna" | "hammam" | "hot-tubs" | "pools" | "renovation";

export const regions: Record<Region, { name: string; office: string; areas: string[] }> = {
  "costa-del-sol": {
    name: "Costa del Sol",
    office: "Estepona",
    areas: ["Marbella", "Puerto Banús", "Nueva Andalucía", "Benahavís", "Estepona", "Casares", "Sotogrande", "Mijas", "Fuengirola", "Benalmádena", "Málaga"],
  },
  mallorca: {
    name: "Mallorca",
    office: "Palma",
    areas: ["Palma", "Calvià", "Santa Ponsa", "Bendinat", "Port d'Andratx", "Puerto Portals", "Sóller", "Deià", "Pollença", "Alcúdia", "Santanyí", "Llucmajor"],
  },
};

/** The five things we do, in order. Shown on the services page and as links on the home page. */
export const services: { key: ServiceKey; name: Localized; text: Localized; category?: CategorySlug; image?: string }[] = [
  {
    key: "sauna",
    name: { en: "Custom saunas", es: "Saunas a medida", sv: "Måttbeställda bastur", de: "Saunen nach Maß", fr: "Saunas sur mesure", ru: "Сауны на заказ" },
    text: {
      en: "Made-to-measure Finnish saunas for a room in your villa, a basement spa or the garden, designed around the space, with the wood, glass and heater you choose.",
      es: "Saunas finlandesas a medida para una estancia de tu villa, un spa en el sótano o el jardín, diseñadas según el espacio, con la madera, el cristal y la estufa que elijas.",
      sv: "Måttbeställda finska bastur för ett rum i villan, ett spa i källaren eller trädgården, ritade efter utrymmet med det trä, glas och aggregat du väljer.",
      de: "Finnische Saunen nach Maß für einen Raum in Ihrer Villa, einen Wellnesskeller oder den Garten, geplant für den Platz, mit Holz, Glas und Ofen nach Ihrer Wahl.",
      fr: "Des saunas finlandais sur mesure pour une pièce de votre villa, un spa au sous-sol ou le jardin, conçus selon l’espace, avec le bois, le verre et le poêle de votre choix.",
      ru: "Финские сауны по индивидуальным размерам для комнаты на вилле, спа-зоны в подвале или сада: под ваше пространство, с выбранными вами деревом, стеклом и печью.",
    },
    category: "saunas-hammam",
    image: "/site/outdoor-sauna.webp",
  },
  {
    key: "hammam",
    name: { en: "Bespoke hammams", es: "Hammams a medida", sv: "Hammam efter önskemål", de: "Hamams nach Maß", fr: "Hammams sur mesure", ru: "Хаммамы на заказ" },
    text: {
      en: "Private steam rooms built into your home: waterproofing, steam generator, heated benches, lighting and the tile or stone finish you want.",
      es: "Baños de vapor privados integrados en tu casa: impermeabilización, generador de vapor, bancos calefactados, iluminación y el acabado en azulejo o piedra que prefieras.",
      sv: "Privata ångbad inbyggda i ditt hem: tätskikt, ånggenerator, uppvärmda bänkar, belysning och den kakel- eller stenfinish du vill ha.",
      de: "Private Dampfbäder, eingebaut in Ihr Zuhause: Abdichtung, Dampfgenerator, beheizte Bänke, Licht und die Fliesen- oder Steinoberfläche Ihrer Wahl.",
      fr: "Des hammams privés intégrés à votre maison : étanchéité, générateur de vapeur, banquettes chauffantes, éclairage et la finition en carrelage ou en pierre que vous souhaitez.",
      ru: "Частные паровые бани в вашем доме: гидроизоляция, парогенератор, подогреваемые скамьи, освещение и отделка плиткой или камнем на ваш выбор.",
    },
    category: "saunas-hammam",
  },
  {
    key: "hot-tubs",
    name: { en: "Luxury hot tubs", es: "Hot tubs de lujo", sv: "Lyxiga badtunnor och spabad", de: "Luxus-Hot-Tubs", fr: "Hot tubs de luxe", ru: "Роскошные хот-тубы" },
    text: {
      en: "Spas and hot tubs for terraces, gardens and roof terraces, with delivery, placement and installation handled for you.",
      es: "Spas y hot tubs para terrazas, jardines y áticos, con la entrega, la colocación y la instalación a nuestro cargo.",
      sv: "Spabad och badtunnor för terrasser, trädgårdar och takterrasser, med leverans, placering och installation ordnat åt dig.",
      de: "Whirlpools und Hot Tubs für Terrassen, Gärten und Dachterrassen, Lieferung, Aufstellung und Installation inklusive Planung.",
      fr: "Des spas et hot tubs pour terrasses, jardins et toits-terrasses, livraison, mise en place et installation comprises.",
      ru: "Спа и хот-тубы для террас, садов и крыш: доставка, размещение и установка — наша забота.",
    },
    category: "spas",
    image: "/products/aquavia/spa-cube/4.webp",
  },
  {
    key: "pools",
    name: { en: "Swimming pools", es: "Piscinas", sv: "Pooler", de: "Swimmingpools", fr: "Piscines", ru: "Бассейны" },
    text: {
      en: "New concrete, EP and fibreglass pools, and renovation of existing pools with new liners, covers, heating and equipment.",
      es: "Piscinas nuevas de hormigón, EP y fibra de vidrio, y renovación de piscinas existentes con nuevos revestimientos, cubiertas, climatización y equipos.",
      sv: "Nya betong-, EP- och glasfiberpooler, och renovering av befintliga pooler med ny liner, täckning, värme och teknik.",
      de: "Neue Beton-, EP- und GFK-Pools sowie die Sanierung bestehender Pools mit neuer Folie, Abdeckung, Heizung und Technik.",
      fr: "Des piscines neuves en béton, EP et fibre de verre, et la rénovation de piscines existantes : liner, couverture, chauffage et équipements.",
      ru: "Новые бетонные, EP- и стекловолоконные бассейны, а также реновация существующих: новая облицовка, покрытия, подогрев и оборудование.",
    },
    category: "concrete-pools",
    image: "/gallery/overflow-pool-garden.webp",
  },
  {
    key: "renovation",
    name: { en: "Villa renovations", es: "Reformas de villas", sv: "Villarenoveringar", de: "Villenrenovierungen", fr: "Rénovations de villas", ru: "Реновация вилл" },
    text: {
      en: "Renovation of pool areas, terraces, bathrooms and wellness rooms, planned and coordinated as one project with one team.",
      es: "Reforma de zonas de piscina, terrazas, baños y espacios wellness, planificada y coordinada como un solo proyecto con un solo equipo.",
      sv: "Renovering av poolområden, terrasser, badrum och spa-rum, planerad och samordnad som ett projekt med ett team.",
      de: "Renovierung von Poolbereichen, Terrassen, Bädern und Wellnessräumen, geplant und koordiniert als ein Projekt mit einem Team.",
      fr: "Rénovation des abords de piscine, terrasses, salles de bains et espaces bien-être, planifiée et coordonnée comme un seul projet, avec une seule équipe.",
      ru: "Реновация зон у бассейна, террас, ванных комнат и спа-помещений как единый проект с одной командой.",
    },
    image: "/gallery/garden-pool-deck.webp",
  },
];

type Section = { h: string; p: string };
type Faq = { q: string; a: string };
type PageText = { title: string; intro: string; sections: Section[]; faq: Faq[] };

export type ServicePage = {
  slug: string;
  service: ServiceKey;
  region: Region;
  image?: string;
  /** Q&A guides (src/data/articles.ts) to link to at the end of the page. */
  guides: string[];
  text: Record<ContentLocale, PageText>;
};

/** Labels on the local service pages. */
export const serviceLabels: Record<ContentLocale, { eyebrow: string; areas: string; faq: string; more: string; guides: string; consult: string; ctaTitle: string; ctaText: string; offices: string; whatWeDo: string; localPages: string }> = {
  en: {
    eyebrow: "Quality Pool & Spa · {region}",
    areas: "Where we work in {region}",
    faq: "Questions we are often asked",
    more: "More of what we do in {region}",
    guides: "Read more",
    consult: "Request a private consultation",
    ctaTitle: "Tell us about your project",
    ctaText: "A first conversation is free and without obligation. We usually reply within one working day.",
    offices: "Showrooms in Estepona and Palma de Mallorca",
    whatWeDo: "What we do",
    localPages: "In your area",
  },
  es: {
    eyebrow: "Quality Pool & Spa · {region}",
    areas: "Dónde trabajamos en {region}",
    faq: "Preguntas frecuentes",
    more: "Más servicios en {region}",
    guides: "Para saber más",
    consult: "Solicita una consulta privada",
    ctaTitle: "Cuéntanos tu proyecto",
    ctaText: "La primera conversación es gratuita y sin compromiso. Normalmente respondemos en un día laborable.",
    offices: "Exposiciones en Estepona y Palma de Mallorca",
    whatWeDo: "Lo que hacemos",
    localPages: "En tu zona",
  },
  de: {
    eyebrow: "Quality Pool & Spa · {region}",
    areas: "Wo wir auf {region} arbeiten",
    faq: "Häufige Fragen",
    more: "Weitere Leistungen auf {region}",
    guides: "Weiterlesen",
    consult: "Private Beratung anfragen",
    ctaTitle: "Erzählen Sie uns von Ihrem Projekt",
    ctaText: "Das erste Gespräch ist kostenlos und unverbindlich. Wir antworten in der Regel innerhalb eines Werktags.",
    offices: "Showrooms in Estepona und Palma de Mallorca",
    whatWeDo: "Was wir machen",
    localPages: "In Ihrer Region",
  },
};

/** German says "an der Costa del Sol" but "auf Mallorca": the labels use {region} with the right preposition. */
export const regionLabel = (lang: ContentLocale, region: Region, label: string) => {
  const name = regions[region].name;
  if (lang === "de") return label.replace("auf {region}", region === "mallorca" ? "auf Mallorca" : "an der Costa del Sol");
  return label.replace("{region}", name);
};

export const servicePages: ServicePage[] = [
  // ---------------------------------------------------------------- Costa del Sol
  {
    slug: "custom-sauna-marbella",
    service: "sauna",
    region: "costa-del-sol",
    image: "/site/outdoor-sauna.webp",
    guides: ["custom-sauna-cost-mallorca", "build-sauna-villa-spain", "indoor-vs-outdoor-sauna-spain"],
    text: {
      en: {
        title: "Custom saunas in Marbella",
        intro: "Made-to-measure Finnish saunas for villas and apartments in Marbella and along the Costa del Sol, designed, built and installed by one team from our showroom in Estepona.",
        sections: [
          { h: "A sauna built for your space", p: "A custom sauna is planned around the room or garden it goes into: under the stairs, in a basement spa, next to the pool or as a garden cabin with a glass front facing the sea. We measure on site, draw the layout of benches, door and glass, and choose the heater size to match the volume." },
          { h: "Wood, glass and heater", p: "Interiors in aspen, alder or thermo-treated wood, exteriors in pine or a finish that matches your house, full-height glass walls, and electric heaters from Harvia with app or wall control. We explain the differences honestly, including what is worth paying for in a warm climate." },
          { h: "Built for the Costa del Sol", p: "Heat and humidity outside mean ventilation and insulation matter more, not less. An outdoor sauna needs a solid base, a roof that handles autumn rain and wood that copes with sun and salt air. An indoor one needs fresh-air supply, an exhaust and a correctly sized electrical supply." },
          { h: "From idea to first session", p: "Consultation and site visit, a drawing and a fixed offer, then production, delivery and installation with the electrician's certificate. Many customers combine a sauna with a cold plunge, a hammam or an outdoor shower; we plan the whole wellness area together." },
        ],
        faq: [
          { q: "How long does a custom sauna take?", a: "Usually a few weeks from the signed offer, depending on materials and building work. We give you a time plan with the offer." },
          { q: "Do I need a permit for a sauna in Marbella?", a: "An indoor sauna cabin is normally an interior fit-out, while a new garden structure may need a minor-works licence or a declaración responsable at the town hall. We help you check what applies to your property." },
          { q: "Can you also install a ready-made sauna?", a: "Yes. Alongside custom builds we supply Harvia sauna cabins in standard sizes, which are quicker and more affordable." },
        ],
      },
      es: {
        title: "Saunas a medida en Marbella",
        intro: "Saunas finlandesas a medida para villas y apartamentos en Marbella y en toda la Costa del Sol, diseñadas, construidas e instaladas por un solo equipo desde nuestra exposición en Estepona.",
        sections: [
          { h: "Una sauna hecha para tu espacio", p: "Una sauna a medida se planifica según la estancia o el jardín donde va: bajo la escalera, en un spa en el sótano, junto a la piscina o como cabina en el jardín con frente de cristal hacia el mar. Medimos en obra, dibujamos la distribución de bancos, puerta y cristal, y elegimos la potencia de la estufa según el volumen." },
          { h: "Madera, cristal y estufa", p: "Interiores en álamo, aliso o madera termotratada, exteriores en pino o en un acabado a juego con la casa, paredes de cristal de suelo a techo y estufas eléctricas Harvia con control por app o panel. Te explicamos las diferencias con honestidad, también qué merece la pena en un clima cálido." },
          { h: "Pensada para la Costa del Sol", p: "El calor y la humedad exteriores hacen que la ventilación y el aislamiento importen más, no menos. Una sauna exterior necesita una base sólida, un tejado que aguante las lluvias de otoño y madera que resista el sol y el salitre. Una interior necesita entrada de aire, extracción y una instalación eléctrica bien dimensionada." },
          { h: "De la idea a la primera sesión", p: "Consulta y visita, un plano y una oferta cerrada, y después fabricación, entrega e instalación con el boletín del electricista. Muchos clientes combinan la sauna con una cubeta de agua fría, un hammam o una ducha exterior; planificamos toda la zona wellness a la vez." },
        ],
        faq: [
          { q: "¿Cuánto tarda una sauna a medida?", a: "Normalmente unas semanas desde la firma de la oferta, según los materiales y la obra. Con la oferta te damos un calendario." },
          { q: "¿Necesito licencia para una sauna en Marbella?", a: "Una cabina interior suele ser una obra de acondicionamiento interior, mientras que una nueva construcción en el jardín puede necesitar licencia de obra menor o declaración responsable en el ayuntamiento. Te ayudamos a comprobar qué aplica a tu vivienda." },
          { q: "¿También instaláis saunas prefabricadas?", a: "Sí. Además de las saunas a medida, suministramos cabinas Harvia en medidas estándar, más rápidas y económicas." },
        ],
      },
      de: {
        title: "Saunen nach Maß in Marbella",
        intro: "Finnische Saunen nach Maß für Villen und Apartments in Marbella und entlang der Costa del Sol, geplant, gebaut und installiert von einem Team aus unserem Showroom in Estepona.",
        sections: [
          { h: "Eine Sauna für Ihren Raum", p: "Eine Maßsauna wird für den Raum oder Garten geplant, in den sie kommt: unter der Treppe, im Wellnesskeller, neben dem Pool oder als Gartensauna mit Glasfront zum Meer. Wir messen vor Ort, zeichnen Bänke, Tür und Glas und wählen die Ofenleistung passend zum Volumen." },
          { h: "Holz, Glas und Ofen", p: "Innenräume aus Espe, Erle oder Thermoholz, außen Kiefer oder eine Oberfläche passend zum Haus, raumhohe Glaswände und elektrische Öfen von Harvia mit App- oder Wandsteuerung. Wir erklären die Unterschiede ehrlich, auch was sich in einem warmen Klima lohnt." },
          { h: "Gebaut für die Costa del Sol", p: "Hitze und Feuchtigkeit draußen machen Lüftung und Dämmung wichtiger, nicht unwichtiger. Eine Außensauna braucht ein festes Fundament, ein Dach für den Herbstregen und Holz, das Sonne und salzige Luft verträgt. Eine Innensauna braucht Zuluft, Abluft und einen passend ausgelegten Stromanschluss." },
          { h: "Von der Idee zum ersten Saunagang", p: "Beratung und Besichtigung, eine Zeichnung und ein Festpreisangebot, danach Fertigung, Lieferung und Installation mit dem Prüfprotokoll des Elektrikers. Viele Kunden kombinieren die Sauna mit einem Tauchbecken, einem Hamam oder einer Außendusche; wir planen den ganzen Wellnessbereich zusammen." },
        ],
        faq: [
          { q: "Wie lange dauert eine Maßsauna?", a: "In der Regel einige Wochen ab dem unterschriebenen Angebot, je nach Material und Bauarbeiten. Mit dem Angebot erhalten Sie einen Zeitplan." },
          { q: "Brauche ich in Marbella eine Genehmigung für eine Sauna?", a: "Eine Innensauna ist meist ein Innenausbau, ein neuer Baukörper im Garten kann dagegen eine kleine Baugenehmigung (licencia de obra menor) oder eine declaración responsable beim Rathaus erfordern. Wir prüfen mit Ihnen, was für Ihr Grundstück gilt." },
          { q: "Installieren Sie auch fertige Saunen?", a: "Ja. Neben Maßanfertigungen liefern wir Harvia-Saunakabinen in Standardgrößen, die schneller und günstiger sind." },
        ],
      },
    },
  },
  {
    slug: "custom-hammam-marbella",
    service: "hammam",
    region: "costa-del-sol",
    guides: ["private-hammam-marbella", "luxury-wellness-area-villa", "build-sauna-villa-spain"],
    text: {
      en: {
        title: "Bespoke hammams in Marbella",
        intro: "Private hammams and steam rooms designed and built into villas in Marbella, Benahavís, Estepona and across the Costa del Sol.",
        sections: [
          { h: "What a private hammam is", p: "A hammam is a steam room: around 40 to 50 °C with close to 100 % humidity, gentler on the body than a sauna and a natural fit for a Mediterranean home. It can be a compact steam shower next to the bathroom or a dedicated room with benches for several people." },
          { h: "How it is built", p: "The room is fully waterproofed and vapour-sealed, the ceiling is sloped so condensation runs to the walls instead of dripping, and the floor falls to a drain. A steam generator is placed in a technical space nearby, and benches can be heated. The finish is up to you: mosaic, porcelain, marble or natural stone." },
          { h: "Design details that matter", p: "Lighting, scent dosing, a cold-water shower or basin, glass doors and an anteroom for resting all shape how the hammam feels. We help you choose what fits the space and how you will use it, and coordinate the tiler, plumber and electrician." },
          { h: "One project, one team", p: "From the first sketch to the handover we manage the work as one project. If you are planning a sauna, a pool or a wider renovation at the same time, we plan them together so the trades and the timing fit." },
        ],
        faq: [
          { q: "How much space does a hammam need?", a: "A steam shower for one or two can fit in about 1.5 × 1.5 m. A room with benches for four people needs roughly 2 × 2.5 m, plus a small technical space for the generator." },
          { q: "Can an existing bathroom be turned into a hammam?", a: "Often, yes, if the room can be fully sealed and a drain and power supply can be brought in. We check this on a site visit." },
          { q: "Is a hammam expensive to run?", a: "A steam generator only heats a small amount of water, so running costs are modest. Good insulation and a well-sealed door make the biggest difference." },
        ],
      },
      es: {
        title: "Hammams a medida en Marbella",
        intro: "Hammams y baños de vapor privados diseñados y construidos en villas de Marbella, Benahavís, Estepona y toda la Costa del Sol.",
        sections: [
          { h: "Qué es un hammam privado", p: "Un hammam es un baño de vapor: unos 40 a 50 °C con una humedad cercana al 100 %, más suave para el cuerpo que una sauna y perfecto para una casa mediterránea. Puede ser una ducha de vapor compacta junto al baño o una estancia propia con bancos para varias personas." },
          { h: "Cómo se construye", p: "La estancia se impermeabiliza por completo con barrera de vapor, el techo se inclina para que la condensación baje por las paredes en lugar de gotear, y el suelo tiene pendiente hacia un desagüe. El generador de vapor va en un espacio técnico cercano y los bancos pueden ser calefactados. El acabado lo eliges tú: gresite, porcelánico, mármol o piedra natural." },
          { h: "Detalles de diseño que importan", p: "La iluminación, la dosificación de aromas, una ducha o pila de agua fría, las puertas de cristal y una antesala para descansar definen la experiencia. Te ayudamos a elegir lo que encaja con el espacio y con tu uso, y coordinamos al alicatador, el fontanero y el electricista." },
          { h: "Un proyecto, un equipo", p: "Desde el primer boceto hasta la entrega gestionamos la obra como un solo proyecto. Si planeas también una sauna, una piscina o una reforma más amplia, lo planificamos todo junto para que los gremios y los plazos encajen." },
        ],
        faq: [
          { q: "¿Cuánto espacio necesita un hammam?", a: "Una ducha de vapor para una o dos personas cabe en unos 1,5 × 1,5 m. Una estancia con bancos para cuatro necesita unos 2 × 2,5 m, más un pequeño espacio técnico para el generador." },
          { q: "¿Se puede convertir un baño existente en hammam?", a: "A menudo sí, si la estancia se puede sellar por completo y se puede llevar un desagüe y la alimentación eléctrica. Lo comprobamos en una visita." },
          { q: "¿Es caro el consumo de un hammam?", a: "El generador solo calienta una pequeña cantidad de agua, así que el consumo es moderado. Un buen aislamiento y una puerta bien sellada marcan la mayor diferencia." },
        ],
      },
      de: {
        title: "Hamams nach Maß in Marbella",
        intro: "Private Hamams und Dampfbäder, geplant und eingebaut in Villen in Marbella, Benahavís, Estepona und an der ganzen Costa del Sol.",
        sections: [
          { h: "Was ein privater Hamam ist", p: "Ein Hamam ist ein Dampfbad: etwa 40 bis 50 °C bei fast 100 % Luftfeuchtigkeit, sanfter für den Körper als eine Sauna und wie gemacht für ein mediterranes Zuhause. Er kann eine kompakte Dampfdusche neben dem Bad sein oder ein eigener Raum mit Bänken für mehrere Personen." },
          { h: "Wie er gebaut wird", p: "Der Raum wird vollständig abgedichtet und dampfdicht ausgeführt, die Decke ist geneigt, damit Kondenswasser an den Wänden abläuft statt zu tropfen, und der Boden hat Gefälle zu einem Ablauf. Der Dampfgenerator steht in einem Technikraum in der Nähe, die Bänke können beheizt werden. Die Oberfläche wählen Sie: Mosaik, Feinsteinzeug, Marmor oder Naturstein." },
          { h: "Details, die zählen", p: "Licht, Duftdosierung, eine Kaltwasserdusche oder ein Becken, Glastüren und ein Ruheraum bestimmen, wie sich der Hamam anfühlt. Wir helfen Ihnen bei der Auswahl und koordinieren Fliesenleger, Installateur und Elektriker." },
          { h: "Ein Projekt, ein Team", p: "Von der ersten Skizze bis zur Übergabe führen wir die Arbeiten als ein Projekt. Planen Sie gleichzeitig eine Sauna, einen Pool oder eine größere Renovierung, planen wir alles zusammen, damit Gewerke und Zeitplan passen." },
        ],
        faq: [
          { q: "Wie viel Platz braucht ein Hamam?", a: "Eine Dampfdusche für ein bis zwei Personen passt auf etwa 1,5 × 1,5 m. Ein Raum mit Bänken für vier Personen braucht rund 2 × 2,5 m, dazu einen kleinen Technikraum für den Generator." },
          { q: "Kann ein bestehendes Bad zum Hamam werden?", a: "Oft ja, wenn sich der Raum vollständig abdichten lässt und Ablauf und Strom verlegt werden können. Das prüfen wir bei einer Besichtigung." },
          { q: "Sind die Betriebskosten hoch?", a: "Der Dampfgenerator erhitzt nur wenig Wasser, die Kosten sind daher moderat. Gute Dämmung und eine dicht schließende Tür machen den größten Unterschied." },
        ],
      },
    },
  },
  {
    slug: "luxury-hot-tubs-marbella",
    service: "hot-tubs",
    region: "costa-del-sol",
    image: "/products/aquavia/spa-cube/4.webp",
    guides: ["best-hot-tubs-mediterranean", "luxury-wellness-area-villa"],
    text: {
      en: {
        title: "Luxury hot tubs in Marbella",
        intro: "Hot tubs, spas and swim spas for villas, gardens and roof terraces in Marbella and along the Costa del Sol, delivered and installed from our showroom in Estepona.",
        sections: [
          { h: "A spa for how you live", p: "Some customers want a quiet two-seat spa on the terrace, others a family spa by the pool or a swim spa for training. We start with how many people will use it, whether you prefer to sit or lie, and where it will stand, and then show you the models that fit." },
          { h: "Brands we trust", p: "We supply Aquavia Spa hot tubs, from compact models to the Exclusive and Signature lines, along with steps, covers, pergolas and water care. You can see and try models in our showroom in Estepona." },
          { h: "Delivery to villas and roof terraces", p: "Access is often the hardest part on the coast: narrow streets, steep drives and roof terraces. We survey the route before delivery, plan the base and electrical supply, and arrange placement, filling and handover." },
          { h: "Built in or free-standing", p: "A spa can stand on a terrace, be partly sunk into a deck or be fully built in with tiles or stone. We plan the groundwork and the access to the technical parts, so service stays easy." },
        ],
        faq: [
          { q: "What do I need before a hot tub is delivered?", a: "A level, solid base that can carry the filled weight, and a dedicated electrical supply from your electrician. We give you the exact figures for the model you choose." },
          { q: "Can a hot tub go on a roof terrace?", a: "Often, yes, but the structure must be able to carry the load. We recommend a check by an architect or engineer for roof terraces." },
          { q: "Do you service hot tubs after installation?", a: "We explain the water care routine at handover and can help with service and spare parts afterwards." },
        ],
      },
      es: {
        title: "Hot tubs de lujo en Marbella",
        intro: "Hot tubs, spas y swim spas para villas, jardines y áticos en Marbella y en toda la Costa del Sol, entregados e instalados desde nuestra exposición en Estepona.",
        sections: [
          { h: "Un spa para tu forma de vivir", p: "Algunos clientes quieren un spa tranquilo para dos en la terraza, otros un spa familiar junto a la piscina o un swim spa para entrenar. Empezamos por cuántas personas lo usarán, si prefieres asientos o tumbonas y dónde irá, y te mostramos los modelos que encajan." },
          { h: "Marcas de confianza", p: "Suministramos hot tubs de Aquavia Spa, desde modelos compactos hasta las líneas Exclusive y Signature, junto con escaleras, cubiertas, pérgolas y tratamiento del agua. Puedes ver y probar modelos en nuestra exposición de Estepona." },
          { h: "Entrega en villas y áticos", p: "En la costa, el acceso suele ser lo más difícil: calles estrechas, rampas empinadas y áticos. Revisamos el recorrido antes de la entrega, planificamos la base y la instalación eléctrica, y nos ocupamos de la colocación, el llenado y la entrega." },
          { h: "Empotrado o exento", p: "Un spa puede ir sobre la terraza, semienterrado en una tarima o totalmente empotrado con azulejo o piedra. Planificamos la obra y el acceso a la parte técnica para que el mantenimiento siga siendo sencillo." },
        ],
        faq: [
          { q: "¿Qué necesito antes de la entrega de un hot tub?", a: "Una base nivelada y firme que soporte el peso lleno, y una línea eléctrica dedicada hecha por tu electricista. Te damos las cifras exactas del modelo que elijas." },
          { q: "¿Se puede poner un hot tub en un ático?", a: "A menudo sí, pero la estructura debe soportar la carga. En áticos recomendamos una comprobación por parte de un arquitecto o ingeniero." },
          { q: "¿Hacéis mantenimiento después de la instalación?", a: "En la entrega te explicamos el tratamiento del agua y después podemos ayudarte con el servicio y los recambios." },
        ],
      },
      de: {
        title: "Luxus-Hot-Tubs in Marbella",
        intro: "Hot Tubs, Whirlpools und Swim Spas für Villen, Gärten und Dachterrassen in Marbella und an der Costa del Sol, geliefert und installiert aus unserem Showroom in Estepona.",
        sections: [
          { h: "Ein Spa, das zu Ihnen passt", p: "Manche Kunden möchten einen ruhigen Zweisitzer auf der Terrasse, andere einen Familien-Whirlpool am Pool oder ein Swim Spa zum Trainieren. Wir fragen, wie viele Personen ihn nutzen, ob Sie lieber sitzen oder liegen und wo er stehen soll, und zeigen Ihnen dann passende Modelle." },
          { h: "Marken, denen wir vertrauen", p: "Wir liefern Hot Tubs von Aquavia Spa, von kompakten Modellen bis zu den Linien Exclusive und Signature, dazu Treppen, Abdeckungen, Pergolen und Wasserpflege. In unserem Showroom in Estepona können Sie Modelle ansehen und ausprobieren." },
          { h: "Lieferung zu Villen und Dachterrassen", p: "An der Küste ist der Zugang oft das Schwierigste: enge Straßen, steile Einfahrten und Dachterrassen. Wir prüfen den Weg vor der Lieferung, planen Fundament und Stromanschluss und übernehmen Aufstellung, Befüllung und Übergabe." },
          { h: "Eingebaut oder freistehend", p: "Ein Whirlpool kann auf der Terrasse stehen, teilweise in ein Deck eingelassen oder ganz mit Fliesen oder Stein eingebaut werden. Wir planen den Unterbau und den Zugang zur Technik, damit der Service einfach bleibt." },
        ],
        faq: [
          { q: "Was brauche ich vor der Lieferung?", a: "Einen ebenen, tragfähigen Untergrund für das Gewicht im gefüllten Zustand und einen eigenen Stromanschluss von Ihrem Elektriker. Wir nennen Ihnen die genauen Werte für Ihr Modell." },
          { q: "Kann ein Hot Tub auf eine Dachterrasse?", a: "Oft ja, aber die Konstruktion muss die Last tragen. Bei Dachterrassen empfehlen wir eine Prüfung durch Architekt oder Statiker." },
          { q: "Betreuen Sie den Whirlpool nach der Installation?", a: "Bei der Übergabe erklären wir die Wasserpflege, danach helfen wir bei Service und Ersatzteilen." },
        ],
      },
    },
  },
  {
    slug: "swimming-pool-construction-marbella",
    service: "pools",
    region: "costa-del-sol",
    image: "/gallery/overflow-pool-garden.webp",
    guides: ["pool-renovation-cost-costa-del-sol", "luxury-wellness-area-villa"],
    text: {
      en: {
        title: "Swimming pool construction in Marbella",
        intro: "New pools and pool renovations for villas in Marbella, Benahavís, Estepona and along the Costa del Sol: concrete, EP and fibreglass, with covers, heating and equipment.",
        sections: [
          { h: "Three ways to build a pool", p: "A concrete pool can take any shape, from overflow pools to plunge pools on a terrace. EP pools are built from insulated panels to your exact size, with a long warranty. Fibreglass pools arrive as one piece and are the fastest to install. We help you choose by site, budget and timing." },
          { h: "Design your own", p: "With our pool designer you choose the size, depth, stairs, colour and extras, and send us your design. We come back with advice and a personal offer, and visit the site to check access, levels and the plant room." },
          { h: "Permits and planning", p: "A new pool in Andalusia normally needs a building licence with a project from an architect or engineer. We work with local professionals and help you prepare what the town hall asks for, so the timeline is realistic from the start." },
          { h: "Equipment and finish", p: "Filtration, heat pumps, LED lighting, automatic covers and robot cleaners from AstralPool and Zodiac, and finishes in tile, mosaic or reinforced liner. We specify the equipment for low running costs and easy care." },
        ],
        faq: [
          { q: "How long does it take to build a pool?", a: "A fibreglass pool can be installed in a few weeks once permits are in place; a concrete pool usually takes a few months. The licence often takes longer than the build, so start early." },
          { q: "Do you renovate old pools?", a: "Yes. We renovate existing pools with new reinforced liners, new equipment, lighting and covers, often without demolishing the old shell." },
          { q: "Can you build a pool on a roof terrace?", a: "Yes, if the structure allows it. Rooftop pools need a structural check; EP pools are a good option because they are light and built to measure." },
        ],
      },
      es: {
        title: "Construcción de piscinas en Marbella",
        intro: "Piscinas nuevas y reformas de piscinas para villas en Marbella, Benahavís, Estepona y toda la Costa del Sol: hormigón, EP y fibra de vidrio, con cubiertas, climatización y equipos.",
        sections: [
          { h: "Tres formas de construir una piscina", p: "Una piscina de hormigón admite cualquier forma, desde piscinas desbordantes hasta minipiscinas en una terraza. Las piscinas EP se construyen con paneles aislados a la medida exacta y con una garantía larga. Las de fibra de vidrio llegan en una sola pieza y son las más rápidas de instalar. Te ayudamos a elegir según la parcela, el presupuesto y los plazos." },
          { h: "Diseña la tuya", p: "Con nuestro diseñador de piscinas eliges tamaño, profundidad, escaleras, color y extras, y nos envías tu diseño. Te respondemos con asesoramiento y una oferta personal, y visitamos la parcela para revisar el acceso, los niveles y el cuarto técnico." },
          { h: "Licencias y planificación", p: "Una piscina nueva en Andalucía suele necesitar licencia de obra con proyecto de arquitecto o ingeniero. Trabajamos con profesionales locales y te ayudamos a preparar lo que pide el ayuntamiento, para que el calendario sea realista desde el principio." },
          { h: "Equipos y acabados", p: "Filtración, bombas de calor, iluminación LED, cubiertas automáticas y robots limpiafondos de AstralPool y Zodiac, y acabados en azulejo, gresite o lámina armada. Elegimos los equipos para un consumo bajo y un mantenimiento sencillo." },
        ],
        faq: [
          { q: "¿Cuánto se tarda en construir una piscina?", a: "Una piscina de fibra se instala en pocas semanas una vez concedida la licencia; una de hormigón suele llevar unos meses. La licencia suele tardar más que la obra, así que conviene empezar pronto." },
          { q: "¿Reformáis piscinas antiguas?", a: "Sí. Renovamos piscinas existentes con lámina armada nueva, equipos nuevos, iluminación y cubiertas, a menudo sin demoler el vaso." },
          { q: "¿Podéis construir una piscina en un ático?", a: "Sí, si la estructura lo permite. Las piscinas en cubierta requieren un estudio estructural; las piscinas EP son una buena opción por ser ligeras y a medida." },
        ],
      },
      de: {
        title: "Poolbau in Marbella",
        intro: "Neue Pools und Poolsanierungen für Villen in Marbella, Benahavís, Estepona und an der Costa del Sol: Beton, EP und GFK, mit Abdeckungen, Heizung und Technik.",
        sections: [
          { h: "Drei Wege zum Pool", p: "Ein Betonpool kann jede Form haben, vom Überlaufpool bis zum Tauchbecken auf der Terrasse. EP-Pools werden aus gedämmten Paneelen exakt nach Maß gebaut, mit langer Garantie. GFK-Pools kommen in einem Stück und sind am schnellsten eingebaut. Wir helfen bei der Wahl nach Grundstück, Budget und Zeitplan." },
          { h: "Entwerfen Sie Ihren Pool", p: "Mit unserem Pool-Designer wählen Sie Größe, Tiefe, Treppe, Farbe und Extras und senden uns Ihren Entwurf. Wir melden uns mit Beratung und einem persönlichen Angebot und prüfen vor Ort Zufahrt, Höhen und Technikraum." },
          { h: "Genehmigung und Planung", p: "Ein neuer Pool in Andalusien braucht in der Regel eine Baugenehmigung mit Projekt eines Architekten oder Ingenieurs. Wir arbeiten mit lokalen Fachleuten und helfen Ihnen, die Unterlagen für das Rathaus vorzubereiten, damit der Zeitplan von Anfang an realistisch ist." },
          { h: "Technik und Oberfläche", p: "Filteranlagen, Wärmepumpen, LED-Licht, automatische Abdeckungen und Poolroboter von AstralPool und Zodiac, Oberflächen aus Fliesen, Mosaik oder verstärkter Folie. Wir wählen die Technik für niedrige Betriebskosten und einfache Pflege." },
        ],
        faq: [
          { q: "Wie lange dauert der Bau eines Pools?", a: "Ein GFK-Pool ist nach der Genehmigung in wenigen Wochen eingebaut, ein Betonpool dauert meist einige Monate. Die Genehmigung dauert oft länger als der Bau, beginnen Sie also früh." },
          { q: "Sanieren Sie auch alte Pools?", a: "Ja. Wir sanieren bestehende Pools mit neuer verstärkter Folie, neuer Technik, Beleuchtung und Abdeckungen, oft ohne das alte Becken abzureißen." },
          { q: "Bauen Sie Pools auf Dachterrassen?", a: "Ja, wenn die Statik es zulässt. Dachpools brauchen eine statische Prüfung; EP-Pools eignen sich gut, weil sie leicht und maßgefertigt sind." },
        ],
      },
    },
  },
  {
    slug: "villa-renovation-costa-del-sol",
    service: "renovation",
    region: "costa-del-sol",
    image: "/gallery/garden-pool-deck.webp",
    guides: ["luxury-wellness-area-villa", "pool-renovation-cost-costa-del-sol"],
    text: {
      en: {
        title: "Villa renovation on the Costa del Sol",
        intro: "Renovation of pool areas, terraces, bathrooms and wellness spaces in villas from Málaga to Sotogrande, planned and coordinated by one team with Scandinavian standards.",
        sections: [
          { h: "What we renovate", p: "Pool surrounds and decks, terraces and outdoor kitchens, bathrooms, and rooms turned into a home spa with sauna, hammam and relaxation area. We focus on the parts of the house where water, heat and outdoor living meet." },
          { h: "One point of contact", p: "Renovations on the coast often stall between trades. We plan the work, draw up a clear offer, coordinate the builders, plumbers, electricians and tilers, and keep you updated, which matters when you are not living in the house during the works." },
          { h: "Materials that last", p: "Salt air, strong sun and heavy autumn rain are hard on materials. We choose wood, composite, stone and fittings that cope with the climate, and build with the waterproofing and ventilation that wet rooms need." },
          { h: "Permits and timing", p: "Many renovations need a minor-works licence or a declaración responsable at the town hall, while structural changes need a project. We help you check what applies and plan the works around the seasons you use the house." },
        ],
        faq: [
          { q: "Do you take on complete house renovations?", a: "We concentrate on pool areas, terraces, bathrooms and wellness spaces, and coordinate related work around them. Tell us about your project and we will say honestly whether we are the right team." },
          { q: "Can you manage the work while I am abroad?", a: "Yes. Many of our customers live part of the year elsewhere. We share progress with photos and keep to an agreed schedule." },
          { q: "Can a renovation include a sauna or hammam?", a: "Yes, that is one of the things we do best: a bathroom or spare room turned into a home spa." },
        ],
      },
      es: {
        title: "Reformas de villas en la Costa del Sol",
        intro: "Reforma de zonas de piscina, terrazas, baños y espacios wellness en villas desde Málaga hasta Sotogrande, planificada y coordinada por un solo equipo con estándares escandinavos.",
        sections: [
          { h: "Qué reformamos", p: "Entornos y tarimas de piscina, terrazas y cocinas exteriores, baños y estancias convertidas en un spa en casa con sauna, hammam y zona de descanso. Nos centramos en las partes de la casa donde se unen el agua, el calor y la vida al aire libre." },
          { h: "Un solo interlocutor", p: "En la costa, las reformas se atascan a menudo entre gremios. Planificamos la obra, hacemos una oferta clara, coordinamos a albañiles, fontaneros, electricistas y alicatadores y te mantenemos informado, algo importante cuando no vives en la casa durante la obra." },
          { h: "Materiales que duran", p: "El salitre, el sol intenso y las lluvias de otoño castigan los materiales. Elegimos madera, composite, piedra y herrajes que aguantan el clima, y construimos con la impermeabilización y la ventilación que necesitan las zonas húmedas." },
          { h: "Licencias y plazos", p: "Muchas reformas necesitan licencia de obra menor o declaración responsable en el ayuntamiento, y los cambios estructurales requieren proyecto. Te ayudamos a comprobar qué aplica y planificamos la obra según las temporadas en que usas la casa." },
        ],
        faq: [
          { q: "¿Hacéis reformas integrales?", a: "Nos centramos en zonas de piscina, terrazas, baños y espacios wellness, y coordinamos los trabajos relacionados. Cuéntanos tu proyecto y te diremos con sinceridad si somos el equipo adecuado." },
          { q: "¿Podéis gestionar la obra mientras estoy fuera?", a: "Sí. Muchos de nuestros clientes pasan parte del año en otro país. Compartimos el avance con fotos y cumplimos un calendario acordado." },
          { q: "¿Una reforma puede incluir sauna o hammam?", a: "Sí, es una de las cosas que mejor hacemos: convertir un baño o una habitación libre en un spa en casa." },
        ],
      },
      de: {
        title: "Villenrenovierung an der Costa del Sol",
        intro: "Renovierung von Poolbereichen, Terrassen, Bädern und Wellnessräumen in Villen von Málaga bis Sotogrande, geplant und koordiniert von einem Team mit skandinavischem Anspruch.",
        sections: [
          { h: "Was wir renovieren", p: "Poolumrandungen und Decks, Terrassen und Außenküchen, Bäder und Räume, die zum Home-Spa mit Sauna, Hamam und Ruhebereich werden. Wir konzentrieren uns auf die Teile des Hauses, in denen Wasser, Wärme und Leben im Freien zusammenkommen." },
          { h: "Ein Ansprechpartner", p: "Renovierungen an der Küste stocken oft zwischen den Gewerken. Wir planen die Arbeiten, erstellen ein klares Angebot, koordinieren Maurer, Installateure, Elektriker und Fliesenleger und halten Sie auf dem Laufenden, was wichtig ist, wenn Sie während der Arbeiten nicht im Haus wohnen." },
          { h: "Materialien, die halten", p: "Salzige Luft, starke Sonne und heftiger Herbstregen setzen Materialien zu. Wir wählen Holz, Verbundwerkstoffe, Stein und Beschläge, die das Klima vertragen, und bauen Nassräume mit der nötigen Abdichtung und Lüftung." },
          { h: "Genehmigungen und Zeitplan", p: "Viele Renovierungen brauchen eine kleine Baugenehmigung oder eine declaración responsable beim Rathaus, bauliche Änderungen ein Projekt. Wir prüfen mit Ihnen, was gilt, und planen die Arbeiten um die Zeiten herum, in denen Sie das Haus nutzen." },
        ],
        faq: [
          { q: "Übernehmen Sie Komplettsanierungen?", a: "Wir konzentrieren uns auf Poolbereiche, Terrassen, Bäder und Wellnessräume und koordinieren die Arbeiten darum herum. Erzählen Sie uns von Ihrem Projekt, und wir sagen Ihnen ehrlich, ob wir das richtige Team sind." },
          { q: "Können Sie die Arbeiten betreuen, während ich im Ausland bin?", a: "Ja. Viele unserer Kunden leben einen Teil des Jahres anderswo. Wir dokumentieren den Fortschritt mit Fotos und halten einen vereinbarten Zeitplan ein." },
          { q: "Kann eine Renovierung eine Sauna oder einen Hamam einschließen?", a: "Ja, das gehört zu dem, was wir am besten können: ein Bad oder ein freies Zimmer wird zum Home-Spa." },
        ],
      },
    },
  },
  // ---------------------------------------------------------------- Mallorca
  {
    slug: "custom-sauna-mallorca",
    service: "sauna",
    region: "mallorca",
    image: "/products/harvia/utu-vision-medium/2.webp",
    guides: ["custom-sauna-cost-mallorca", "indoor-vs-outdoor-sauna-spain", "build-sauna-villa-spain"],
    text: {
      en: {
        title: "Custom saunas in Mallorca",
        intro: "Made-to-measure Finnish saunas for fincas, villas and apartments across Mallorca, designed and installed by our team in Palma.",
        sections: [
          { h: "Designed around your home", p: "In a finca, a sauna can sit in an old outbuilding with stone walls; in a modern villa it may be a glass-fronted room next to the pool or a cabin on the roof terrace. We visit the property, measure the space and draw a sauna that fits it, with benches, door, glass and heater sized for the room." },
          { h: "Island conditions", p: "Mallorca's coastal humidity and winter dampness make insulation, vapour barriers and ventilation essential. For outdoor saunas we choose wood and roofing that handle sun and rain, and raise the cabin on a proper base." },
          { h: "Materials and heaters", p: "Aspen, alder and thermo-treated wood inside, pine or cladding to match your house outside, and Harvia electric heaters with app or panel control. We explain what each choice means for comfort, care and price." },
          { h: "Delivery and installation", p: "We arrange transport to the island, installation and the electrician's certificate, and can combine the sauna with a cold plunge, a hammam or an outdoor shower as one wellness area." },
        ],
        faq: [
          { q: "How much does a custom sauna cost in Mallorca?", a: "It depends on size, materials, glass and the building work around it. As a reference, our Harvia Finnish sauna (interior 1.20 × 1.20 m) is €15,800 at list price, with installation and shipping included, and €11,060 in our current campaign. A made-to-measure sauna usually costs more. We give you a fixed offer after a site visit." },
          { q: "Do I need a permit for a sauna in Mallorca?", a: "An indoor cabin is usually an interior fit-out. A new outdoor structure may need a licence from the town hall, and rural land (suelo rústico) has stricter rules. We help you check before you commit." },
          { q: "Can the sauna be built in an existing room?", a: "Yes. Many saunas are built into a spare room, a basement or a pool house. We check ventilation, power and moisture protection on site." },
        ],
      },
      es: {
        title: "Saunas a medida en Mallorca",
        intro: "Saunas finlandesas a medida para fincas, villas y apartamentos en toda Mallorca, diseñadas e instaladas por nuestro equipo de Palma.",
        sections: [
          { h: "Diseñada según tu casa", p: "En una finca, la sauna puede ir en un antiguo anexo con muros de piedra; en una villa moderna, en una estancia acristalada junto a la piscina o en una cabina en la terraza. Visitamos la propiedad, medimos el espacio y dibujamos una sauna que encaje, con bancos, puerta, cristal y estufa dimensionados para la estancia." },
          { h: "Condiciones de la isla", p: "La humedad de la costa y del invierno mallorquín hacen imprescindibles el aislamiento, la barrera de vapor y la ventilación. Para saunas exteriores elegimos madera y cubiertas que aguantan el sol y la lluvia, y elevamos la cabina sobre una base adecuada." },
          { h: "Materiales y estufas", p: "Álamo, aliso y madera termotratada en el interior, pino o un revestimiento a juego con tu casa en el exterior, y estufas eléctricas Harvia con control por app o panel. Te explicamos qué supone cada opción en confort, mantenimiento y precio." },
          { h: "Entrega e instalación", p: "Organizamos el transporte a la isla, la instalación y el boletín del electricista, y podemos combinar la sauna con una cubeta de agua fría, un hammam o una ducha exterior en una sola zona wellness." },
        ],
        faq: [
          { q: "¿Cuánto cuesta una sauna a medida en Mallorca?", a: "Depende del tamaño, los materiales, el cristal y la obra alrededor. Como referencia, nuestra sauna finlandesa Harvia (interior de 1,20 × 1,20 m) cuesta 15.800 € de precio de tarifa, con instalación y envío incluidos, y 11.060 € en nuestra campaña actual. Una sauna a medida suele costar más. Te damos una oferta cerrada tras una visita." },
          { q: "¿Necesito licencia para una sauna en Mallorca?", a: "Una cabina interior suele ser una obra de acondicionamiento interior. Una nueva construcción exterior puede necesitar licencia municipal, y el suelo rústico tiene normas más estrictas. Te ayudamos a comprobarlo antes de decidir." },
          { q: "¿Se puede construir en una estancia existente?", a: "Sí. Muchas saunas se construyen en una habitación libre, un sótano o una caseta de piscina. Comprobamos en obra la ventilación, la electricidad y la protección contra la humedad." },
        ],
      },
      de: {
        title: "Saunen nach Maß auf Mallorca",
        intro: "Finnische Saunen nach Maß für Fincas, Villen und Apartments auf ganz Mallorca, geplant und installiert von unserem Team in Palma.",
        sections: [
          { h: "Für Ihr Haus geplant", p: "In einer Finca kann die Sauna in einem alten Nebengebäude mit Steinmauern stehen, in einer modernen Villa als verglaster Raum neben dem Pool oder als Kabine auf der Dachterrasse. Wir besichtigen das Haus, messen den Raum aus und zeichnen eine passende Sauna mit Bänken, Tür, Glas und Ofen für das Raumvolumen." },
          { h: "Bedingungen auf der Insel", p: "Die Feuchtigkeit an der Küste und im Mallorca-Winter machen Dämmung, Dampfsperre und Lüftung unverzichtbar. Für Außensaunen wählen wir Holz und Dächer, die Sonne und Regen standhalten, und stellen die Kabine auf ein ordentliches Fundament." },
          { h: "Materialien und Öfen", p: "Innen Espe, Erle oder Thermoholz, außen Kiefer oder eine Verkleidung passend zum Haus, dazu elektrische Harvia-Öfen mit App- oder Panelsteuerung. Wir erklären, was jede Wahl für Komfort, Pflege und Preis bedeutet." },
          { h: "Lieferung und Installation", p: "Wir organisieren den Transport auf die Insel, die Installation und das Prüfprotokoll des Elektrikers und können die Sauna mit Tauchbecken, Hamam oder Außendusche zu einem Wellnessbereich verbinden." },
        ],
        faq: [
          { q: "Was kostet eine Maßsauna auf Mallorca?", a: "Das hängt von Größe, Material, Glas und den Bauarbeiten ab. Als Richtwert: Unsere finnische Harvia-Sauna (Innenmaß 1,20 × 1,20 m) kostet regulär 15.800 € inklusive Installation und Versand, in unserer aktuellen Aktion 11.060 €. Eine Maßanfertigung kostet in der Regel mehr. Nach einer Besichtigung erhalten Sie ein Festpreisangebot." },
          { q: "Brauche ich auf Mallorca eine Genehmigung?", a: "Eine Innensauna ist meist ein Innenausbau. Ein neuer Baukörper im Freien kann eine Genehmigung des Rathauses brauchen, und auf rustikalem Land (suelo rústico) gelten strengere Regeln. Wir prüfen das mit Ihnen vorab." },
          { q: "Kann die Sauna in einen bestehenden Raum?", a: "Ja. Viele Saunen entstehen in einem freien Zimmer, im Keller oder im Poolhaus. Lüftung, Strom und Feuchteschutz prüfen wir vor Ort." },
        ],
      },
    },
  },
  {
    slug: "custom-hammam-mallorca",
    service: "hammam",
    region: "mallorca",
    guides: ["luxury-wellness-area-villa", "private-hammam-marbella"],
    text: {
      en: {
        title: "Bespoke hammams in Mallorca",
        intro: "Private hammams and steam rooms for villas and fincas in Palma, Calvià, Andratx and across Mallorca, designed and built by our team in Palma.",
        sections: [
          { h: "A steam room in your home", p: "A private hammam gives you warm, humid steam at around 40 to 50 °C, a gentle way to relax that suits the island's way of life. It can be a steam shower in the main bathroom or a room of its own, next to a sauna or the pool." },
          { h: "Built to stay dry where it should", p: "Steam rooms only last when they are built correctly: full waterproofing and vapour barrier, a sloped ceiling against dripping, a floor that drains and a steam generator sized for the room. In older Mallorcan houses with thick stone walls we pay extra attention to moisture in the surrounding structure." },
          { h: "Your finish, your style", p: "Traditional mosaic, large-format porcelain, marble or local stone, heated benches, soft lighting and scent. We bring samples, help you choose and coordinate every trade on site." },
          { h: "Part of a wider project", p: "A hammam is often part of a bathroom renovation or a new wellness area with sauna and cold plunge. We plan it all together and give you one offer and one time plan." },
        ],
        faq: [
          { q: "How long does it take to build a hammam?", a: "Typically a few weeks of work on site, depending on the size and finish. Tiling and curing times set the pace." },
          { q: "Can a hammam go in an older finca?", a: "Yes, with care. We check the walls and ventilation first, because old stone buildings handle moisture differently from new construction." },
          { q: "What maintenance does a hammam need?", a: "Regular descaling of the steam generator, which matters with Mallorca's hard water, and cleaning of the joints and drain. We explain the routine at handover." },
        ],
      },
      es: {
        title: "Hammams a medida en Mallorca",
        intro: "Hammams y baños de vapor privados para villas y fincas en Palma, Calvià, Andratx y toda Mallorca, diseñados y construidos por nuestro equipo de Palma.",
        sections: [
          { h: "Un baño de vapor en tu casa", p: "Un hammam privado te ofrece un vapor cálido y húmedo de unos 40 a 50 °C, una forma suave de relajarse que encaja con el ritmo de la isla. Puede ser una ducha de vapor en el baño principal o una estancia propia, junto a una sauna o a la piscina." },
          { h: "Construido para que nada se moje donde no debe", p: "Un baño de vapor solo dura si se construye bien: impermeabilización completa y barrera de vapor, techo inclinado para evitar el goteo, suelo con desagüe y un generador de vapor dimensionado para la estancia. En casas mallorquinas antiguas con muros gruesos de piedra prestamos especial atención a la humedad de la estructura." },
          { h: "Tu acabado, tu estilo", p: "Gresite tradicional, porcelánico de gran formato, mármol o piedra local, bancos calefactados, luz suave y aromas. Traemos muestras, te ayudamos a elegir y coordinamos a todos los gremios." },
          { h: "Parte de un proyecto mayor", p: "Un hammam suele formar parte de la reforma de un baño o de una nueva zona wellness con sauna y agua fría. Lo planificamos todo junto, con una sola oferta y un solo calendario." },
        ],
        faq: [
          { q: "¿Cuánto se tarda en construir un hammam?", a: "Normalmente unas semanas de obra, según el tamaño y el acabado. El alicatado y los tiempos de secado marcan el ritmo." },
          { q: "¿Se puede hacer un hammam en una finca antigua?", a: "Sí, con cuidado. Primero revisamos los muros y la ventilación, porque los edificios de piedra se comportan con la humedad de forma distinta a la obra nueva." },
          { q: "¿Qué mantenimiento necesita?", a: "Descalcificar el generador de vapor con regularidad, algo importante con el agua dura de Mallorca, y limpiar juntas y desagüe. Te explicamos la rutina en la entrega." },
        ],
      },
      de: {
        title: "Hamams nach Maß auf Mallorca",
        intro: "Private Hamams und Dampfbäder für Villen und Fincas in Palma, Calvià, Andratx und auf ganz Mallorca, geplant und gebaut von unserem Team in Palma.",
        sections: [
          { h: "Ein Dampfbad im eigenen Haus", p: "Ein privater Hamam bietet warmen, feuchten Dampf bei etwa 40 bis 50 °C, eine sanfte Art der Entspannung, die zum Leben auf der Insel passt. Er kann eine Dampfdusche im Hauptbad sein oder ein eigener Raum neben Sauna oder Pool." },
          { h: "Trocken, wo es trocken sein muss", p: "Dampfbäder halten nur, wenn sie richtig gebaut sind: vollständige Abdichtung und Dampfsperre, geneigte Decke gegen Tropfen, ein Boden mit Ablauf und ein passend dimensionierter Dampfgenerator. In älteren mallorquinischen Häusern mit dicken Steinmauern achten wir besonders auf Feuchtigkeit im umgebenden Mauerwerk." },
          { h: "Ihre Oberfläche, Ihr Stil", p: "Klassisches Mosaik, großformatiges Feinsteinzeug, Marmor oder lokaler Stein, beheizte Bänke, sanftes Licht und Duft. Wir bringen Muster mit, helfen bei der Auswahl und koordinieren alle Gewerke vor Ort." },
          { h: "Teil eines größeren Projekts", p: "Ein Hamam ist oft Teil einer Badrenovierung oder eines neuen Wellnessbereichs mit Sauna und Tauchbecken. Wir planen alles zusammen, mit einem Angebot und einem Zeitplan." },
        ],
        faq: [
          { q: "Wie lange dauert der Bau eines Hamams?", a: "In der Regel einige Wochen auf der Baustelle, je nach Größe und Oberfläche. Fliesenarbeiten und Trocknungszeiten bestimmen das Tempo." },
          { q: "Geht ein Hamam in einer alten Finca?", a: "Ja, mit Sorgfalt. Wir prüfen zuerst Mauern und Lüftung, denn alte Steinhäuser verhalten sich bei Feuchtigkeit anders als Neubauten." },
          { q: "Welche Pflege braucht ein Hamam?", a: "Regelmäßiges Entkalken des Dampfgenerators, wichtig bei Mallorcas hartem Wasser, und die Reinigung von Fugen und Ablauf. Wir erklären die Routine bei der Übergabe." },
        ],
      },
    },
  },
  {
    slug: "luxury-hot-tubs-mallorca",
    service: "hot-tubs",
    region: "mallorca",
    image: "/products/aquavia/spa-home/3.webp",
    guides: ["best-hot-tubs-mediterranean", "luxury-wellness-area-villa"],
    text: {
      en: {
        title: "Luxury hot tubs in Mallorca",
        intro: "Hot tubs, spas and swim spas for villas, fincas and roof terraces across Mallorca, with transport to the island, placement and installation by our team in Palma.",
        sections: [
          { h: "Choosing the right spa", p: "We start with how you will use it: a quiet spa for two on the terrace, a family spa next to the pool or a swim spa for exercise. Then we look at the space, the view and the access, and recommend models that fit." },
          { h: "Aquavia Spa and accessories", p: "We supply Aquavia Spa hot tubs from compact to Exclusive and Signature lines, with steps, covers, pergolas and water care. A good insulated cover keeps running costs low through the cooler months." },
          { h: "Getting it to your house", p: "Many Mallorcan properties have narrow lanes, steep drives or terraces on several levels. We organise the transport to the island, survey the route to the final position and plan the base and electrical supply in advance." },
          { h: "Year-round use", p: "Mallorca's winters are mild but damp, and a hot tub is often used more from October to April than in high summer. We help you place it with shelter from the wind and easy access from the house." },
        ],
        faq: [
          { q: "Do you deliver hot tubs all over the island?", a: "Yes, from Palma and Calvià to the north and east of the island. Access is checked before delivery." },
          { q: "How much does it cost to run a hot tub in Mallorca?", a: "It depends on the model, the cover and how often you use it. Modern, well-insulated spas with a good cover are economical; we give you guidance for the model you choose." },
          { q: "Can a hot tub be built into a terrace?", a: "Yes. A spa can be partly or fully built in with stone or tiles, as long as the technical parts stay accessible for service." },
        ],
      },
      es: {
        title: "Hot tubs de lujo en Mallorca",
        intro: "Hot tubs, spas y swim spas para villas, fincas y áticos en toda Mallorca, con transporte a la isla, colocación e instalación por nuestro equipo de Palma.",
        sections: [
          { h: "Elegir el spa adecuado", p: "Empezamos por cómo lo vas a usar: un spa tranquilo para dos en la terraza, uno familiar junto a la piscina o un swim spa para hacer ejercicio. Después miramos el espacio, las vistas y el acceso, y te recomendamos los modelos que encajan." },
          { h: "Aquavia Spa y accesorios", p: "Suministramos hot tubs de Aquavia Spa, desde modelos compactos hasta las líneas Exclusive y Signature, con escaleras, cubiertas, pérgolas y tratamiento del agua. Una buena cubierta aislante mantiene bajo el consumo en los meses frescos." },
          { h: "Hasta la puerta de tu casa", p: "Muchas propiedades mallorquinas tienen caminos estrechos, accesos empinados o terrazas a varios niveles. Organizamos el transporte a la isla, revisamos el recorrido hasta la ubicación final y planificamos la base y la instalación eléctrica con antelación." },
          { h: "Uso todo el año", p: "Los inviernos de Mallorca son suaves pero húmedos, y un hot tub se usa a menudo más de octubre a abril que en pleno verano. Te ayudamos a ubicarlo protegido del viento y con buen acceso desde la casa." },
        ],
        faq: [
          { q: "¿Entregáis hot tubs en toda la isla?", a: "Sí, desde Palma y Calvià hasta el norte y el este de la isla. El acceso se comprueba antes de la entrega." },
          { q: "¿Cuánto cuesta mantener un hot tub en Mallorca?", a: "Depende del modelo, la cubierta y la frecuencia de uso. Los spas modernos, bien aislados y con buena cubierta son económicos; te orientamos para el modelo que elijas." },
          { q: "¿Se puede empotrar un hot tub en una terraza?", a: "Sí. Un spa puede empotrarse parcial o totalmente con piedra o azulejo, siempre que la parte técnica siga siendo accesible para el mantenimiento." },
        ],
      },
      de: {
        title: "Luxus-Hot-Tubs auf Mallorca",
        intro: "Hot Tubs, Whirlpools und Swim Spas für Villen, Fincas und Dachterrassen auf ganz Mallorca, mit Transport auf die Insel, Aufstellung und Installation durch unser Team in Palma.",
        sections: [
          { h: "Den richtigen Whirlpool wählen", p: "Wir beginnen damit, wie Sie ihn nutzen möchten: ein ruhiger Zweisitzer auf der Terrasse, ein Familien-Whirlpool am Pool oder ein Swim Spa zum Trainieren. Dann sehen wir uns Platz, Aussicht und Zugang an und empfehlen passende Modelle." },
          { h: "Aquavia Spa und Zubehör", p: "Wir liefern Hot Tubs von Aquavia Spa, von kompakten Modellen bis zu den Linien Exclusive und Signature, mit Treppen, Abdeckungen, Pergolen und Wasserpflege. Eine gut gedämmte Abdeckung hält die Kosten in den kühleren Monaten niedrig." },
          { h: "Bis zu Ihrem Haus", p: "Viele Grundstücke auf Mallorca haben enge Wege, steile Einfahrten oder Terrassen auf mehreren Ebenen. Wir organisieren den Transport auf die Insel, prüfen den Weg bis zum Standort und planen Fundament und Stromanschluss im Voraus." },
          { h: "Ganzjährig nutzen", p: "Mallorcas Winter sind mild, aber feucht, und ein Hot Tub wird von Oktober bis April oft mehr genutzt als im Hochsommer. Wir helfen Ihnen, ihn windgeschützt und gut erreichbar vom Haus zu platzieren." },
        ],
        faq: [
          { q: "Liefern Sie auf die ganze Insel?", a: "Ja, von Palma und Calvià bis in den Norden und Osten der Insel. Der Zugang wird vor der Lieferung geprüft." },
          { q: "Was kostet der Betrieb eines Hot Tubs auf Mallorca?", a: "Das hängt von Modell, Abdeckung und Nutzung ab. Moderne, gut gedämmte Whirlpools mit guter Abdeckung sind sparsam; wir beraten Sie für Ihr Modell." },
          { q: "Kann ein Hot Tub in die Terrasse eingebaut werden?", a: "Ja. Ein Whirlpool kann teilweise oder ganz mit Stein oder Fliesen eingebaut werden, solange die Technik für den Service zugänglich bleibt." },
        ],
      },
    },
  },
  {
    slug: "swimming-pool-construction-mallorca",
    service: "pools",
    region: "mallorca",
    image: "/gallery/rooftop-pool-steps.webp",
    guides: ["luxury-villa-renovation-mallorca", "pool-renovation-cost-costa-del-sol"],
    text: {
      en: {
        title: "Swimming pool construction in Mallorca",
        intro: "New pools and pool renovations for villas and fincas across Mallorca: concrete, EP and fibreglass pools with covers, heating and equipment, planned from our office in Palma.",
        sections: [
          { h: "The right pool for the plot", p: "Concrete pools for free shapes and overflow edges, EP pools built from insulated panels to your exact size, and one-piece fibreglass pools for a quick installation. On sloping plots and terraces we help you choose the solution that needs the least excavation and retaining work." },
          { h: "Licences on the island", p: "A new pool in Mallorca needs a municipal building licence, and rules differ between town halls and between urban and rural land. Some municipalities also restrict noisy building work in tourist areas during the summer season. We plan the project and timing with this in mind." },
          { h: "Water and energy", p: "Water is precious on the island. Automatic covers cut evaporation, efficient heat pumps extend the season, and good filtration keeps chemical use down. We specify AstralPool and Zodiac equipment for low running costs." },
          { h: "Renovating an existing pool", p: "Many Mallorcan pools are decades old. A reinforced liner, new equipment, LED lighting and a cover can make an old pool feel new, often without breaking out the shell." },
        ],
        faq: [
          { q: "When is the best time to build a pool in Mallorca?", a: "Plan the licence well ahead and aim to build in autumn, winter or early spring, so the pool is ready for summer and you avoid seasonal restrictions on building work." },
          { q: "Can I build a pool on rural land?", a: "Sometimes, but the rules on suelo rústico are stricter and vary by municipality. An architect needs to check your plot; we work with local professionals who know the rules." },
          { q: "Do you also renovate pools?", a: "Yes, from new liners and equipment to covers and heating." },
        ],
      },
      es: {
        title: "Construcción de piscinas en Mallorca",
        intro: "Piscinas nuevas y reformas de piscinas para villas y fincas en toda Mallorca: piscinas de hormigón, EP y fibra de vidrio con cubiertas, climatización y equipos, planificadas desde nuestra oficina de Palma.",
        sections: [
          { h: "La piscina adecuada para la parcela", p: "Piscinas de hormigón para formas libres y bordes desbordantes, piscinas EP de paneles aislados a la medida exacta y piscinas de fibra de una sola pieza para una instalación rápida. En parcelas en pendiente y en bancales te ayudamos a elegir la solución que requiere menos excavación y muros de contención." },
          { h: "Licencias en la isla", p: "Una piscina nueva en Mallorca necesita licencia de obra municipal, y las normas cambian entre ayuntamientos y entre suelo urbano y rústico. Algunos municipios también limitan las obras ruidosas en zonas turísticas durante la temporada de verano. Planificamos el proyecto y los plazos teniéndolo en cuenta." },
          { h: "Agua y energía", p: "En la isla el agua es un bien escaso. Las cubiertas automáticas reducen la evaporación, las bombas de calor eficientes alargan la temporada y una buena filtración reduce el uso de químicos. Elegimos equipos de AstralPool y Zodiac para un consumo bajo." },
          { h: "Reformar una piscina existente", p: "Muchas piscinas mallorquinas tienen décadas. Una lámina armada, equipos nuevos, iluminación LED y una cubierta pueden dejar una piscina antigua como nueva, a menudo sin romper el vaso." },
        ],
        faq: [
          { q: "¿Cuál es el mejor momento para construir una piscina en Mallorca?", a: "Tramita la licencia con antelación y construye en otoño, invierno o principios de primavera, para tener la piscina lista en verano y evitar las limitaciones de obra en temporada." },
          { q: "¿Puedo construir una piscina en suelo rústico?", a: "A veces, pero las normas del suelo rústico son más estrictas y varían según el municipio. Un arquitecto debe revisar tu parcela; trabajamos con profesionales locales que conocen la normativa." },
          { q: "¿También reformáis piscinas?", a: "Sí, desde láminas y equipos nuevos hasta cubiertas y climatización." },
        ],
      },
      de: {
        title: "Poolbau auf Mallorca",
        intro: "Neue Pools und Poolsanierungen für Villen und Fincas auf ganz Mallorca: Beton-, EP- und GFK-Pools mit Abdeckungen, Heizung und Technik, geplant von unserem Büro in Palma.",
        sections: [
          { h: "Der richtige Pool für das Grundstück", p: "Betonpools für freie Formen und Überlaufkanten, EP-Pools aus gedämmten Paneelen exakt nach Maß und GFK-Pools aus einem Stück für einen schnellen Einbau. Bei Hanggrundstücken und Terrassen helfen wir, die Lösung mit dem geringsten Aushub und den wenigsten Stützmauern zu finden." },
          { h: "Genehmigungen auf der Insel", p: "Ein neuer Pool auf Mallorca braucht eine kommunale Baugenehmigung, und die Regeln unterscheiden sich zwischen Gemeinden sowie zwischen städtischem und rustikalem Land. Manche Gemeinden schränken laute Bauarbeiten in Urlaubsgebieten während der Sommersaison ein. Wir planen Projekt und Zeitplan entsprechend." },
          { h: "Wasser und Energie", p: "Wasser ist auf der Insel kostbar. Automatische Abdeckungen verringern die Verdunstung, effiziente Wärmepumpen verlängern die Saison, und eine gute Filterung senkt den Chemikalienverbrauch. Wir wählen Technik von AstralPool und Zodiac für niedrige Betriebskosten." },
          { h: "Bestehende Pools sanieren", p: "Viele Pools auf Mallorca sind Jahrzehnte alt. Eine verstärkte Folie, neue Technik, LED-Licht und eine Abdeckung lassen einen alten Pool wie neu wirken, oft ohne das Becken aufzubrechen." },
        ],
        faq: [
          { q: "Wann baut man auf Mallorca am besten einen Pool?", a: "Beantragen Sie die Genehmigung frühzeitig und bauen Sie im Herbst, Winter oder Frühjahr, damit der Pool zum Sommer fertig ist und Sie saisonale Baubeschränkungen vermeiden." },
          { q: "Kann ich auf rustikalem Land einen Pool bauen?", a: "Manchmal, aber auf suelo rústico gelten strengere Regeln, die je nach Gemeinde variieren. Ein Architekt muss Ihr Grundstück prüfen; wir arbeiten mit lokalen Fachleuten, die die Regeln kennen." },
          { q: "Sanieren Sie auch Pools?", a: "Ja, von neuer Folie und Technik bis zu Abdeckungen und Heizung." },
        ],
      },
    },
  },
  {
    slug: "villa-renovation-mallorca",
    service: "renovation",
    region: "mallorca",
    image: "/gallery/plunge-pool-terrace.webp",
    guides: ["luxury-villa-renovation-mallorca", "luxury-wellness-area-villa"],
    text: {
      en: {
        title: "Villa renovation in Mallorca",
        intro: "Renovation of pool areas, terraces, bathrooms and wellness spaces in villas and fincas across Mallorca, coordinated by one team from our office in Palma.",
        sections: [
          { h: "Where water, heat and outdoor living meet", p: "We renovate pool surrounds and terraces, bathrooms and spare rooms turned into a home spa, and the outdoor spaces around them. It is the part of a Mallorcan house you use most, and the part that suffers most from sun, salt and damp." },
          { h: "Fincas and modern villas", p: "A stone finca and a new-build villa need different approaches. In older houses we respect the original walls and materials and deal with moisture carefully; in modern villas we work with clean lines, large glass and low-maintenance finishes." },
          { h: "Managed for owners abroad", p: "Many owners are not on the island during the works. We give you one contact, a clear offer and schedule, regular photo updates, and we coordinate builders, plumbers, electricians and tilers on site." },
          { h: "Licences and the building season", p: "Most renovations need a licence or a declaración responsable from the town hall, and some municipalities limit noisy works in tourist areas in summer. We plan the timing so the house is ready when you want to use it." },
        ],
        faq: [
          { q: "Do you renovate whole villas?", a: "We concentrate on pool areas, terraces, bathrooms and wellness spaces, and coordinate the related work. Tell us about your project and we will say honestly whether we are the right team." },
          { q: "How early should I plan a renovation?", a: "Ideally six months or more before you want to use the house, to allow for design, licence and works." },
          { q: "Can you add a sauna or hammam during a renovation?", a: "Yes. A renovation is the best moment to add a sauna, a hammam or a cold plunge, because waterproofing, drainage and power can be planned in from the start." },
        ],
      },
      es: {
        title: "Reformas de villas en Mallorca",
        intro: "Reforma de zonas de piscina, terrazas, baños y espacios wellness en villas y fincas de toda Mallorca, coordinada por un solo equipo desde nuestra oficina de Palma.",
        sections: [
          { h: "Donde se unen el agua, el calor y la vida al aire libre", p: "Reformamos entornos de piscina y terrazas, baños y habitaciones convertidas en un spa en casa, y los espacios exteriores que los rodean. Es la parte de una casa mallorquina que más se usa y la que más sufre el sol, el salitre y la humedad." },
          { h: "Fincas y villas modernas", p: "Una finca de piedra y una villa de obra nueva necesitan enfoques distintos. En casas antiguas respetamos los muros y materiales originales y tratamos la humedad con cuidado; en villas modernas trabajamos con líneas limpias, grandes cristaleras y acabados de bajo mantenimiento." },
          { h: "Gestionada para propietarios en el extranjero", p: "Muchos propietarios no están en la isla durante la obra. Te damos un solo interlocutor, una oferta y un calendario claros, actualizaciones periódicas con fotos, y coordinamos a albañiles, fontaneros, electricistas y alicatadores." },
          { h: "Licencias y temporada de obras", p: "La mayoría de las reformas necesitan licencia o declaración responsable en el ayuntamiento, y algunos municipios limitan las obras ruidosas en zonas turísticas en verano. Planificamos los plazos para que la casa esté lista cuando quieras usarla." },
        ],
        faq: [
          { q: "¿Reformáis villas completas?", a: "Nos centramos en zonas de piscina, terrazas, baños y espacios wellness, y coordinamos los trabajos relacionados. Cuéntanos tu proyecto y te diremos con sinceridad si somos el equipo adecuado." },
          { q: "¿Con cuánta antelación debo planificar una reforma?", a: "Idealmente seis meses o más antes de querer usar la casa, para el diseño, la licencia y la obra." },
          { q: "¿Podéis añadir una sauna o un hammam durante la reforma?", a: "Sí. Una reforma es el mejor momento para añadir sauna, hammam o agua fría, porque la impermeabilización, el desagüe y la electricidad se planifican desde el principio." },
        ],
      },
      de: {
        title: "Villenrenovierung auf Mallorca",
        intro: "Renovierung von Poolbereichen, Terrassen, Bädern und Wellnessräumen in Villen und Fincas auf ganz Mallorca, koordiniert von einem Team aus unserem Büro in Palma.",
        sections: [
          { h: "Wo Wasser, Wärme und Leben im Freien zusammenkommen", p: "Wir renovieren Poolumrandungen und Terrassen, Bäder und Zimmer, die zum Home-Spa werden, und die Außenbereiche darum herum. Es ist der Teil eines mallorquinischen Hauses, den Sie am meisten nutzen, und der am stärksten unter Sonne, Salz und Feuchtigkeit leidet." },
          { h: "Fincas und moderne Villen", p: "Eine Steinfinca und eine neue Villa brauchen unterschiedliche Ansätze. In alten Häusern respektieren wir die ursprünglichen Mauern und Materialien und gehen sorgfältig mit Feuchtigkeit um; in modernen Villen arbeiten wir mit klaren Linien, großen Glasflächen und pflegeleichten Oberflächen." },
          { h: "Betreut für Eigentümer im Ausland", p: "Viele Eigentümer sind während der Arbeiten nicht auf der Insel. Sie haben einen Ansprechpartner, ein klares Angebot und einen Zeitplan, regelmäßige Fotoberichte, und wir koordinieren Maurer, Installateure, Elektriker und Fliesenleger vor Ort." },
          { h: "Genehmigungen und Bausaison", p: "Die meisten Renovierungen brauchen eine Genehmigung oder eine declaración responsable beim Rathaus, und manche Gemeinden begrenzen laute Arbeiten in Urlaubsgebieten im Sommer. Wir planen so, dass das Haus fertig ist, wenn Sie es nutzen möchten." },
        ],
        faq: [
          { q: "Renovieren Sie ganze Villen?", a: "Wir konzentrieren uns auf Poolbereiche, Terrassen, Bäder und Wellnessräume und koordinieren die zugehörigen Arbeiten. Erzählen Sie uns von Ihrem Projekt, und wir sagen Ihnen ehrlich, ob wir das richtige Team sind." },
          { q: "Wie früh sollte ich planen?", a: "Idealerweise sechs Monate oder mehr, bevor Sie das Haus nutzen möchten, für Planung, Genehmigung und Bauarbeiten." },
          { q: "Kann bei der Renovierung eine Sauna oder ein Hamam dazukommen?", a: "Ja. Eine Renovierung ist der beste Moment dafür, weil Abdichtung, Ablauf und Strom von Anfang an eingeplant werden können." },
        ],
      },
    },
  },
];

export const getServicePage = (slug: string) => servicePages.find((p) => p.slug === slug);
/** The local page for a service in a region. */
export const servicePageFor = (service: ServiceKey, region: Region) =>
  servicePages.find((p) => p.service === service && p.region === region);
