// Options for the pool request builders (/products/concrete-pools and /products/ep-pools).
// Each builder is a list of steps; the customer picks options and sends a request (no prices).
// TODO(client): confirm the sizes and which options apply to each pool type.
import type { CategorySlug } from "./categories";
import type { Localized } from "@/i18n/config";

export type Option = {
  id: string;
  label: Localized;
  note?: Localized;
  /** Swatch colour for finish steps. */
  hex?: string;
  /** Length × width in metres, used for the top-view drawing. */
  length?: number;
  width?: number;
  /** Price in euros excl. VAT (priced builders only). 0 or missing = no extra cost. */
  price?: number;
  /** The price is a starting price ("from €4,500"). */
  priceFrom?: boolean;
  /** Model cards: a drawing of the model, and a second one shown in the summary. */
  image?: string;
  plan?: string;
};

export type StepDef = {
  id: string;
  title: Localized;
  /** choice = pick one, swatch = pick one colour, multi = pick any, model = pick one, shown as cards with a drawing. */
  kind: "choice" | "swatch" | "multi" | "model";
  options: Option[];
  hint?: Localized;
  /** Pre-selected option id (choice/swatch/model). Defaults to the first option. */
  initial?: string;
};

export type BuilderConfig = {
  /** Product name used in the summary heading and the request, e.g. "Concrete pool". */
  product: Localized;
  /** Step whose chosen label follows the product name in the summary heading. */
  titleStep: string;
  steps: StepDef[];
  /** Show prices on the options and a running estimated total (excl. VAT). */
  priced?: boolean;
};

const extrasHint: Localized = { en: "Choose as many as you like.", es: "Elige tantos como quieras.", sv: "Välj så många du vill.", de: "Wählen Sie so viele, wie Sie möchten.", fr: "Choisissez-en autant que vous voulez.", ru: "Можно выбрать несколько." };
const extrasTitle: Localized = { en: "Extras", es: "Extras", sv: "Tillval", de: "Extras", fr: "Options", ru: "Дополнительно" };
const depthTitle: Localized = { en: "Depth", es: "Profundidad", sv: "Djup", de: "Tiefe", fr: "Profondeur", ru: "Глубина" };

// Concrete pools: four sizes (length × width in metres, used for the drawing too).
const sizes: Option[] = [
  { id: "3x6", length: 6, width: 3, label: { en: "3 × 6 m", de: "3 × 6 m", fr: "3 × 6 m", ru: "3 × 6 м" }, note: { en: "Compact", es: "Compacta", sv: "Kompakt", de: "Kompakt", fr: "Compacte", ru: "Компактный" } },
  { id: "3.5x7", length: 7, width: 3.5, label: { en: "3.5 × 7 m", es: "3,5 × 7 m", sv: "3,5 × 7 m", de: "3,5 × 7 m", fr: "3,5 × 7 m", ru: "3,5 × 7 м" }, note: { en: "Family", es: "Familiar", sv: "Familj", de: "Familie", fr: "Familiale", ru: "Семейный" } },
  { id: "4x8", length: 8, width: 4, label: { en: "4 × 8 m", de: "4 × 8 m", fr: "4 × 8 m", ru: "4 × 8 м" }, note: { en: "Classic", es: "Clásica", sv: "Klassisk", de: "Klassisch", fr: "Classique", ru: "Классический" } },
  { id: "5x10", length: 10, width: 5, label: { en: "5 × 10 m", de: "5 × 10 m", fr: "5 × 10 m", ru: "5 × 10 м" }, note: { en: "Large", es: "Grande", sv: "Stor", de: "Groß", fr: "Grande", ru: "Большой" } },
];

const depths: Option[] = [
  { id: "1.2", label: { en: "1.2 m", es: "1,2 m", sv: "1,2 m", de: "1,2 m", fr: "1,2 m", ru: "1,2 м" }, note: { en: "Relaxing and playing", es: "Para relajarse y jugar", sv: "För avkoppling och lek", de: "Zum Entspannen und Spielen", fr: "Pour se détendre et jouer", ru: "Для отдыха и игр" } },
  { id: "1.4", label: { en: "1.4 m", es: "1,4 m", sv: "1,4 m", de: "1,4 m", fr: "1,4 m", ru: "1,4 м" }, note: { en: "Most popular", es: "La más popular", sv: "Populärast", de: "Am beliebtesten", fr: "La plus demandée", ru: "Самый популярный" } },
  { id: "1.5", label: { en: "1.5 m", es: "1,5 m", sv: "1,5 m", de: "1,5 m", fr: "1,5 m", ru: "1,5 м" }, note: { en: "For swimming", es: "Para nadar", sv: "För simning", de: "Zum Schwimmen", fr: "Pour nager", ru: "Для плавания" } },
  { id: "slope", label: { en: "Sloping floor", es: "Fondo inclinado", sv: "Sluttande botten", de: "Schräger Boden", fr: "Fond en pente", ru: "Наклонное дно" }, note: { en: "Shallow to deep end", es: "De poco a más profundo", sv: "Från grunt till djupt", de: "Von flach bis tief", fr: "Du petit au grand bain", ru: "От мелкой части к глубокой" } },
];

const stairs: Option[] = [
  { id: "none", label: { en: "No stairs", es: "Sin escalera", sv: "Ingen trappa", de: "Keine Treppe", fr: "Sans escalier", ru: "Без лестницы" }, note: { en: "Ladder entry", es: "Acceso por escalerilla", sv: "Nedstigning med stege", de: "Einstieg über Leiter", fr: "Accès par échelle", ru: "Вход по лестнице-трапу" } },
  { id: "corner", label: { en: "Corner stairs", es: "Escalera en esquina", sv: "Hörntrappa", de: "Ecktreppe", fr: "Escalier d’angle", ru: "Угловая лестница" } },
  { id: "full-width", label: { en: "Full-width stairs", es: "Escalera de ancho completo", sv: "Trappa i full bredd", de: "Treppe über die ganze Breite", fr: "Escalier sur toute la largeur", ru: "Лестница на всю ширину" } },
  { id: "roman", label: { en: "Roman stairs", es: "Escalera romana", sv: "Romersk trappa", de: "Römische Treppe", fr: "Escalier roman", ru: "Римская лестница" }, note: { en: "Rounded, centred", es: "Redondeada, centrada", sv: "Rundad, centrerad", de: "Abgerundet, mittig", fr: "Arrondi, centré", ru: "Скруглённая, по центру" } },
];

/** Liner colours (Alkorplan 2010 plain and 3010 mosaic). `hex` is for the colour swatch. */
const finishes: Option[] = [
  { id: "white", label: { en: "White", es: "Blanco", sv: "Vit", de: "Weiß", fr: "Blanc", ru: "Белый" }, hex: "#eef3f4" },
  { id: "sand", label: { en: "Beige / sand", es: "Beige / arena", sv: "Beige / sand", de: "Beige / Sand", fr: "Beige / sable", ru: "Бежевый / песочный" }, hex: "#e5d8bd" },
  { id: "light-blue", label: { en: "Light blue", es: "Azul claro", sv: "Ljusblå", de: "Hellblau", fr: "Bleu clair", ru: "Голубой" }, hex: "#9fd6ec" },
  { id: "blue", label: { en: "Blue", es: "Azul", sv: "Blå", de: "Blau", fr: "Bleu", ru: "Синий" }, hex: "#3e8fd6" },
  { id: "turquoise", label: { en: "Turquoise", es: "Turquesa", sv: "Turkos", de: "Türkis", fr: "Turquoise", ru: "Бирюзовый" }, hex: "#22aeb8" },
  { id: "grey", label: { en: "Grey", es: "Gris", sv: "Grå", de: "Grau", fr: "Gris", ru: "Серый" }, hex: "#a8b0b4" },
  { id: "dark-grey", label: { en: "Dark grey", es: "Gris oscuro", sv: "Mörkgrå", de: "Dunkelgrau", fr: "Gris foncé", ru: "Тёмно-серый" }, hex: "#4c555b" },
  { id: "mosaic", label: { en: "Mosaic (blue, grey or sand)", es: "Mosaico (azul, gris o arena)", sv: "Mosaik (blå, grå eller sand)", de: "Mosaik (Blau, Grau oder Sand)", fr: "Mosaïque (bleu, gris ou sable)", ru: "Мозаика (синяя, серая или песочная)" }, hex: "#5aa7c4" },
];

const extras: Option[] = [
  { id: "slatted-cover", label: { en: "Automatic slatted cover", es: "Cubierta automática de lamas", sv: "Automatiskt lamellskydd", de: "Automatische Lamellenabdeckung", fr: "Volet automatique à lames", ru: "Автоматическое ламельное покрытие" } },
  { id: "bubble-cover", label: { en: "Solar bubble cover", es: "Manta solar de burbujas", sv: "Solskydd med bubblor", de: "Solar-Luftpolsterfolie", fr: "Bâche solaire à bulles", ru: "Солнечный пузырьковый тент" } },
  { id: "heat-pump", label: { en: "Heat pump", es: "Bomba de calor", sv: "Värmepump", de: "Wärmepumpe", fr: "Pompe à chaleur", ru: "Тепловой насос" } },
  { id: "lighting", label: { en: "LED lighting", es: "Iluminación LED", sv: "LED-belysning", de: "LED-Beleuchtung", fr: "Éclairage LED", ru: "Светодиодное освещение" } },
  { id: "robot", label: { en: "Robotic cleaner", es: "Robot limpiafondos", sv: "Poolrobot", de: "Poolroboter", fr: "Robot nettoyeur", ru: "Робот-пылесос" } },
  { id: "ladder", label: { en: "Ladder and handrails", es: "Escalera y pasamanos", sv: "Stege och ledstänger", de: "Leiter und Handläufe", fr: "Échelle et mains courantes", ru: "Лестница и поручни" } },
  { id: "shower", label: { en: "Solar shower", es: "Ducha solar", sv: "Soldusch", de: "Solardusche", fr: "Douche solaire", ru: "Солнечный душ" } },
  { id: "salt", label: { en: "Salt chlorination", es: "Cloración salina", sv: "Saltklorering", de: "Salzchlorierung", fr: "Électrolyse au sel", ru: "Солевое хлорирование" } },
];

const concrete: BuilderConfig = {
  product: { en: "Concrete pool", es: "Piscina de hormigón", sv: "Betongpool", de: "Betonpool", fr: "Piscine béton", ru: "Бетонный бассейн" },
  titleStep: "size",
  steps: [
    { id: "size", title: { en: "Size", es: "Tamaño", sv: "Storlek", de: "Größe", fr: "Taille", ru: "Размер" }, kind: "choice", initial: "4x8", options: sizes },
    { id: "depth", title: depthTitle, kind: "choice", initial: "1.4", options: depths },
    { id: "stairs", title: { en: "Stairs", es: "Escalera", sv: "Trappa", de: "Treppe", fr: "Escalier", ru: "Лестница" }, kind: "choice", initial: "corner", options: stairs },
    { id: "finish", title: { en: "Liner colour", es: "Color del liner", sv: "Linerfärg", de: "Folienfarbe", fr: "Couleur du liner", ru: "Цвет лайнера" }, kind: "swatch", options: finishes },
    { id: "extras", title: extrasTitle, kind: "multi", hint: extrasHint, options: extras },
  ],
};

// EP (expanded polystyrene) pools: six lightweight, insulated standard models with list prices.
// Prices are list prices in euros excl. VAT, from the supplier catalogue (Terracepool).
// TODO(client): confirm the prices, the model names and which options to offer.
const ep: BuilderConfig = {
  product: { en: "EP pool", es: "Piscina EP", sv: "EP-pool", de: "EP-Pool", fr: "Piscine EP", ru: "Бассейн EP" },
  titleStep: "model",
  priced: true,
  steps: [
    {
      id: "model",
      title: { en: "Model", es: "Modelo", sv: "Modell", de: "Modell", fr: "Modèle", ru: "Модель" },
      kind: "model",
      initial: "ibiza",
      options: [
        { id: "sotogrande", label: { en: "Sotogrande" }, note: { en: "3.6 × 2.3 m outside · 0.9 m deep", es: "3,6 × 2,3 m exterior · 0,9 m de profundidad", sv: "3,6 × 2,3 m utvändigt · 0,9 m djup", de: "3,6 × 2,3 m außen · 0,9 m tief", fr: "3,6 × 2,3 m hors tout · 0,9 m de profondeur", ru: "3,6 × 2,3 м снаружи · глубина 0,9 м" }, price: 9900, length: 3.6, width: 2.3, image: "/ep-pools/sotogrande-3d.webp", plan: "/ep-pools/sotogrande-plan.webp" },
        { id: "alicante", label: { en: "Alicante" }, note: { en: "3.6 × 3.5 m outside · 0.9 m deep", es: "3,6 × 3,5 m exterior · 0,9 m de profundidad", sv: "3,6 × 3,5 m utvändigt · 0,9 m djup", de: "3,6 × 3,5 m außen · 0,9 m tief", fr: "3,6 × 3,5 m hors tout · 0,9 m de profondeur", ru: "3,6 × 3,5 м снаружи · глубина 0,9 м" }, price: 10900, length: 3.6, width: 3.5, image: "/ep-pools/alicante-3d.webp", plan: "/ep-pools/alicante-plan.webp" },
        { id: "mallorca", label: { en: "Mallorca" }, note: { en: "4.8 × 2.3 m outside · 0.9 m deep", es: "4,8 × 2,3 m exterior · 0,9 m de profundidad", sv: "4,8 × 2,3 m utvändigt · 0,9 m djup", de: "4,8 × 2,3 m außen · 0,9 m tief", fr: "4,8 × 2,3 m hors tout · 0,9 m de profondeur", ru: "4,8 × 2,3 м снаружи · глубина 0,9 м" }, price: 11900, length: 4.8, width: 2.3, image: "/ep-pools/mallorca-3d.webp", plan: "/ep-pools/mallorca-plan.webp" },
        { id: "ibiza", label: { en: "Ibiza" }, note: { en: "4.8 × 3.0 m outside · 1.2 m deep", es: "4,8 × 3,0 m exterior · 1,2 m de profundidad", sv: "4,8 × 3,0 m utvändigt · 1,2 m djup", de: "4,8 × 3,0 m außen · 1,2 m tief", fr: "4,8 × 3,0 m hors tout · 1,2 m de profondeur", ru: "4,8 × 3,0 м снаружи · глубина 1,2 м" }, price: 13500, length: 4.8, width: 3.0, image: "/ep-pools/ibiza-3d.webp", plan: "/ep-pools/ibiza-plan.webp" },
        { id: "formentera", label: { en: "Formentera" }, note: { en: "6.0 × 3.0 m outside · 1.2 m deep", es: "6,0 × 3,0 m exterior · 1,2 m de profundidad", sv: "6,0 × 3,0 m utvändigt · 1,2 m djup", de: "6,0 × 3,0 m außen · 1,2 m tief", fr: "6,0 × 3,0 m hors tout · 1,2 m de profondeur", ru: "6,0 × 3,0 м снаружи · глубина 1,2 м" }, price: 16000, length: 6.0, width: 3.0, image: "/ep-pools/formentera-3d.webp", plan: "/ep-pools/formentera-plan.webp" },
        { id: "menorca", label: { en: "Menorca Glass" }, note: { en: "5.6 × 3.0 m outside · 1.2 m deep · glass window", es: "5,6 × 3,0 m exterior · 1,2 m de profundidad · ventana de vidrio", sv: "5,6 × 3,0 m utvändigt · 1,2 m djup · glasfönster", de: "5,6 × 3,0 m außen · 1,2 m tief · Glasfenster", fr: "5,6 × 3,0 m hors tout · 1,2 m de profondeur · hublot vitré", ru: "5,6 × 3,0 м снаружи · глубина 1,2 м · стеклянное окно" }, price: 21500, length: 5.6, width: 3.0, image: "/ep-pools/menorca-3d.webp", plan: "/ep-pools/menorca-plan.webp" },
        // No price: a custom size is quoted on request.
        { id: "custom", label: { en: "Custom size", es: "Tamaño a medida", sv: "Egen storlek", de: "Individuelle Größe", fr: "Sur mesure", ru: "Индивидуальный размер" }, note: { en: "Your own measurements, quoted on request", es: "Tus propias medidas, precio a consultar", sv: "Dina egna mått, pris på förfrågan", de: "Ihre eigenen Maße, Preis auf Anfrage", fr: "Vos propres dimensions, prix sur demande", ru: "Ваши размеры, цена по запросу" } },
      ],
    },
    {
      id: "stairs",
      title: { en: "Stairs", es: "Escalera", sv: "Trappa", de: "Treppe", fr: "Escalier", ru: "Лестница" },
      kind: "choice",
      options: [
        { id: "none", label: { en: "No stairs", es: "Sin escalera", sv: "Ingen trappa", de: "Keine Treppe", fr: "Sans escalier", ru: "Без лестницы" } },
        { id: "small", label: { en: "Small step", es: "Escalón pequeño", sv: "Litet trappsteg", de: "Kleine Stufe", fr: "Petite marche", ru: "Малая ступень" }, price: 800 },
        { id: "big", label: { en: "Big step", es: "Escalón grande", sv: "Stort trappsteg", de: "Große Stufe", fr: "Grande marche", ru: "Большая ступень" }, price: 1000 },
        { id: "special", label: { en: "Special step", es: "Escalón especial", sv: "Specialtrappa", de: "Spezialstufe", fr: "Marche spéciale", ru: "Особая ступень" }, price: 990 },
        { id: "technical", label: { en: "Technical room step", es: "Escalón con cuarto técnico", sv: "Trappa med teknikutrymme", de: "Stufe mit Technikraum", fr: "Marche avec local technique", ru: "Ступень с техническим отсеком" }, note: { en: "Plant room built in underneath", es: "Con el cuarto técnico debajo", sv: "Teknikutrymme inbyggt under", de: "Technik darunter eingebaut", fr: "Local technique intégré dessous", ru: "Техника встроена снизу" }, price: 1200 },
      ],
    },
    {
      id: "benches",
      title: { en: "Benches and jets", es: "Bancos y chorros", sv: "Bänkar och munstycken", de: "Bänke und Düsen", fr: "Banquettes et jets", ru: "Скамьи и форсунки" },
      kind: "multi",
      hint: extrasHint,
      options: [
        { id: "bench-short", label: { en: "Short bench (1.8 m)", es: "Banco corto (1,8 m)", sv: "Kort bänk (1,8 m)", de: "Kurze Bank (1,8 m)", fr: "Banquette courte (1,8 m)", ru: "Короткая скамья (1,8 м)" }, price: 1000 },
        { id: "bench-long", label: { en: "Long bench (3 m)", es: "Banco largo (3 m)", sv: "Lång bänk (3 m)", de: "Lange Bank (3 m)", fr: "Banquette longue (3 m)", ru: "Длинная скамья (3 м)" }, price: 1250 },
        { id: "air-bench", label: { en: "Air bench", es: "Banco de burbujas", sv: "Luftbänk", de: "Luftsprudelbank", fr: "Banquette à bulles", ru: "Аэромассажная скамья" }, note: { en: "12 air jets and blower", es: "12 chorros de aire y soplante", sv: "12 luftmunstycken och fläkt", de: "12 Luftdüsen und Gebläse", fr: "12 buses d’air et surpresseur", ru: "12 воздушных форсунок и компрессор" }, price: 2200 },
      ],
    },
    {
      id: "equipment",
      title: { en: "Pool equipment", es: "Equipamiento", sv: "Poolutrustning", de: "Poolausstattung", fr: "Équipement", ru: "Оборудование" },
      kind: "multi",
      hint: extrasHint,
      options: [
        { id: "pipes", label: { en: "Pipes, sand filter and pump", es: "Tuberías, filtro de arena y bomba", sv: "Rör, sandfilter och pump", de: "Verrohrung, Sandfilter und Pumpe", fr: "Tuyauterie, filtre à sable et pompe", ru: "Трубы, песочный фильтр и насос" }, price: 790 },
        { id: "heater", label: { en: "Electric heater (3 kW)", es: "Calentador eléctrico (3 kW)", sv: "Elvärmare (3 kW)", de: "Elektroheizung (3 kW)", fr: "Réchauffeur électrique (3 kW)", ru: "Электронагреватель (3 кВт)" }, price: 490 },
        { id: "heat-pump", label: { en: "Heat pump (13 kW inverter)", es: "Bomba de calor (inverter 13 kW)", sv: "Värmepump (13 kW inverter)", de: "Wärmepumpe (13 kW Inverter)", fr: "Pompe à chaleur (inverter 13 kW)", ru: "Тепловой насос (инвертор 13 кВт)" }, note: { en: "Including bypass", es: "Incluye bypass", sv: "Inklusive bypass", de: "Inklusive Bypass", fr: "Bypass inclus", ru: "Включая байпас" }, price: 1850 },
        { id: "salt", label: { en: "Salt chlorinator", es: "Clorador salino", sv: "Saltklorinator", de: "Salzelektrolyse", fr: "Électrolyseur au sel", ru: "Солевой хлоринатор" }, note: { en: "With pH and Redox control", es: "Con control de pH y Redox", sv: "Med pH- och redoxstyrning", de: "Mit pH- und Redox-Regelung", fr: "Avec régulation pH et Redox", ru: "С контролем pH и Redox" }, price: 1995 },
      ],
    },
    {
      id: "finish",
      title: { en: "Ceramic finish", es: "Acabado cerámico", sv: "Keramiskt ytskikt", de: "Keramik-Oberfläche", fr: "Finition céramique", ru: "Керамическая отделка" },
      kind: "choice",
      options: [
        { id: "none", label: { en: "No ceramic", es: "Sin cerámica", sv: "Utan keramik", de: "Ohne Keramik", fr: "Sans céramique", ru: "Без керамики" } },
        { id: "interior", label: { en: "Ceramic inside", es: "Cerámica interior", sv: "Keramik invändigt", de: "Keramik innen", fr: "Céramique intérieure", ru: "Керамика внутри" }, price: 3100 },
        { id: "exterior", label: { en: "Ceramic top and outside", es: "Cerámica en coronación y exterior", sv: "Keramik på kant och utsida", de: "Keramik auf Rand und außen", fr: "Céramique sur margelle et extérieur", ru: "Керамика по борту и снаружи" }, price: 3900 },
        { id: "both", label: { en: "Ceramic inside and outside", es: "Cerámica interior y exterior", sv: "Keramik in- och utvändigt", de: "Keramik innen und außen", fr: "Céramique intérieur et extérieur", ru: "Керамика внутри и снаружи" }, price: 6650 },
      ],
    },
    {
      id: "cover",
      title: { en: "Cover", es: "Cubierta", sv: "Poolskydd", de: "Abdeckung", fr: "Couverture", ru: "Покрытие" },
      kind: "choice",
      options: [
        { id: "none", label: { en: "No cover", es: "Sin cubierta", sv: "Inget skydd", de: "Keine Abdeckung", fr: "Sans couverture", ru: "Без покрытия" } },
        { id: "bubble", label: { en: "Bubble cover", es: "Manta de burbujas", sv: "Bubbelskydd", de: "Luftpolsterplane", fr: "Bâche à bulles", ru: "Пузырьковое покрытие" }, price: 850 },
        { id: "spa-small", label: { en: "Spa cover", es: "Cubierta tipo spa", sv: "Spalock", de: "Spa-Abdeckung", fr: "Couvercle spa", ru: "Крышка как у спа" }, note: { en: "Up to 2.5 × 3 m", es: "Hasta 2,5 × 3 m", sv: "Upp till 2,5 × 3 m", de: "Bis 2,5 × 3 m", fr: "Jusqu’à 2,5 × 3 m", ru: "До 2,5 × 3 м" }, price: 1250 },
        { id: "spa-large", label: { en: "Spa cover, large", es: "Cubierta tipo spa, grande", sv: "Spalock, stort", de: "Spa-Abdeckung, groß", fr: "Couvercle spa, grand", ru: "Крышка как у спа, большая" }, note: { en: "Up to 3 × 6 m", es: "Hasta 3 × 6 m", sv: "Upp till 3 × 6 m", de: "Bis 3 × 6 m", fr: "Jusqu’à 3 × 6 m", ru: "До 3 × 6 м" }, price: 2250 },
        { id: "slatted", label: { en: "Slatted cover", es: "Cubierta de lamas", sv: "Lamellskydd", de: "Lamellenabdeckung", fr: "Volet à lames", ru: "Ламельное покрытие" }, note: { en: "Above ground", es: "Sobre el suelo", sv: "Ovan mark", de: "Aufgesetzt", fr: "Hors-sol", ru: "Надземное" }, price: 4500, priceFrom: true },
      ],
    },
    {
      id: "transport",
      title: { en: "Transport", es: "Transporte", sv: "Transport", de: "Transport", fr: "Transport", ru: "Доставка" },
      kind: "choice",
      hint: { en: "We take care of all the logistics, including a crane if needed.", es: "Nos encargamos de toda la logística, incluida la grúa si hace falta.", sv: "Vi sköter all logistik, även kran om det behövs.", de: "Wir kümmern uns um die gesamte Logistik, bei Bedarf auch um den Kran.", fr: "Nous nous occupons de toute la logistique, grue comprise si nécessaire.", ru: "Мы берём на себя всю логистику, включая кран при необходимости." },
      options: [
        { id: "mainland", label: { en: "Mainland Spain", es: "España peninsular", sv: "Spanska fastlandet", de: "Spanisches Festland", fr: "Espagne continentale", ru: "Материковая Испания" }, price: 1650 },
        { id: "balearic", label: { en: "Balearic Islands", es: "Islas Baleares", sv: "Balearerna", de: "Balearen", fr: "Îles Baléares", ru: "Балеарские острова" }, price: 2650 },
      ],
    },
  ],
};

/** Categories that show a request builder instead of a product list. */
export const builders: Partial<Record<CategorySlug, BuilderConfig>> = {
  "concrete-pools": concrete,
  "ep-pools": ep,
};

export const locations: Option[] = [
  { id: "marbella", label: { en: "Marbella", de: "Marbella", fr: "Marbella", ru: "Марбелья" } },
  { id: "costa-del-sol", label: { en: "Elsewhere on the Costa del Sol", es: "Otro lugar de la Costa del Sol", sv: "Annan plats på Costa del Sol", de: "Anderswo an der Costa del Sol", fr: "Ailleurs sur la Costa del Sol", ru: "Другое место на Коста-дель-Соль" } },
  { id: "mallorca", label: { en: "Mallorca", de: "Mallorca", fr: "Majorque", ru: "Майорка" } },
  { id: "other", label: { en: "Other", es: "Otro", sv: "Annat", de: "Andere", fr: "Autre", ru: "Другое" } },
];

export const timeframes: Option[] = [
  { id: "asap", label: { en: "As soon as possible", es: "Lo antes posible", sv: "Så snart som möjligt", de: "So bald wie möglich", fr: "Dès que possible", ru: "Как можно скорее" } },
  { id: "3-months", label: { en: "Within 3 months", es: "En los próximos 3 meses", sv: "Inom 3 månader", de: "Innerhalb von 3 Monaten", fr: "D’ici 3 mois", ru: "В течение 3 месяцев" } },
  { id: "6-months", label: { en: "Within 6 months", es: "En los próximos 6 meses", sv: "Inom 6 månader", de: "Innerhalb von 6 Monaten", fr: "D’ici 6 mois", ru: "В течение 6 месяцев" } },
  { id: "exploring", label: { en: "Just exploring", es: "Solo estoy mirando", sv: "Jag undersöker bara", de: "Ich informiere mich nur", fr: "Je me renseigne simplement", ru: "Пока просто изучаю" } },
];
