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
};

export type StepDef = {
  id: string;
  title: Localized;
  /** choice = pick one, swatch = pick one colour, multi = pick any. */
  kind: "choice" | "swatch" | "multi";
  options: Option[];
  hint?: Localized;
  /** Pre-selected option id (choice/swatch). Defaults to the first option. */
  initial?: string;
};

export type BuilderConfig = {
  /** Product name used in the summary heading and the request, e.g. "Concrete pool". */
  product: Localized;
  /** Step whose chosen label follows the product name in the summary heading. */
  titleStep: string;
  steps: StepDef[];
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

// EP (expanded polystyrene) pools: lightweight, insulated, made to measure for terraces and roofs.
const ep: BuilderConfig = {
  product: { en: "EP pool", es: "Piscina EP", sv: "EP-pool", de: "EP-Pool", fr: "Piscine EP", ru: "Бассейн EP" },
  titleStep: "size",
  steps: [
    {
      id: "placement",
      title: { en: "Where will it go?", es: "¿Dónde irá?", sv: "Var ska den stå?", de: "Wo soll er hin?", fr: "Où sera-t-elle installée ?", ru: "Где он будет стоять?" },
      kind: "choice",
      options: [
        { id: "roof", label: { en: "Roof terrace", es: "Terraza de ático", sv: "Takterrass", de: "Dachterrasse", fr: "Toit-terrasse", ru: "Терраса на крыше" }, note: { en: "Penthouse or flat roof", es: "Ático o cubierta plana", sv: "Takvåning eller platt tak", de: "Penthouse oder Flachdach", fr: "Penthouse ou toit plat", ru: "Пентхаус или плоская крыша" } },
        { id: "terrace", label: { en: "Terrace or balcony", es: "Terraza o balcón", sv: "Terrass eller balkong", de: "Terrasse oder Balkon", fr: "Terrasse ou balcon", ru: "Терраса или балкон" } },
        { id: "garden", label: { en: "Garden", es: "Jardín", sv: "Trädgård", de: "Garten", fr: "Jardin", ru: "Сад" }, note: { en: "Raised or sunken", es: "Elevada o enterrada", sv: "Upphöjd eller nedgrävd", de: "Erhöht oder eingelassen", fr: "Surélevée ou enterrée", ru: "Приподнятый или заглублённый" } },
        { id: "indoor", label: { en: "Indoors", es: "Interior", sv: "Inomhus", de: "Innen", fr: "Intérieur", ru: "В помещении" }, note: { en: "Basement, spa room", es: "Sótano, zona de spa", sv: "Källare, spa-rum", de: "Keller, Wellnessraum", fr: "Sous-sol, espace bien-être", ru: "Подвал, спа-зона" } },
      ],
    },
    {
      id: "size",
      title: { en: "Approximate size", es: "Tamaño aproximado", sv: "Ungefärlig storlek", de: "Ungefähre Größe", fr: "Taille approximative", ru: "Примерный размер" },
      kind: "choice",
      initial: "2.5x4",
      options: [
        { id: "2x3", length: 3, width: 2, label: { en: "2 × 3 m", es: "2 × 3 m", sv: "2 × 3 m", de: "2 × 3 m", fr: "2 × 3 m", ru: "2 × 3 м" }, note: { en: "Plunge pool", es: "Minipiscina", sv: "Plaskpool", de: "Tauchbecken", fr: "Bassin de plongée", ru: "Мини-бассейн" } },
        { id: "2.5x4", length: 4, width: 2.5, label: { en: "2.5 × 4 m", es: "2,5 × 4 m", sv: "2,5 × 4 m", de: "2,5 × 4 m", fr: "2,5 × 4 m", ru: "2,5 × 4 м" }, note: { en: "Most popular", es: "La más popular", sv: "Populärast", de: "Am beliebtesten", fr: "La plus demandée", ru: "Самый популярный" } },
        { id: "3x5", length: 5, width: 3, label: { en: "3 × 5 m", es: "3 × 5 m", sv: "3 × 5 m", de: "3 × 5 m", fr: "3 × 5 m", ru: "3 × 5 м" }, note: { en: "Room to swim a few strokes", es: "Espacio para dar unas brazadas", sv: "Plats för några simtag", de: "Platz für ein paar Züge", fr: "De quoi faire quelques brasses", ru: "Можно сделать пару гребков" } },
        { id: "custom", label: { en: "Custom size", es: "Tamaño a medida", sv: "Egen storlek", de: "Individuelle Größe", fr: "Sur mesure", ru: "Индивидуальный размер" }, note: { en: "Add your measurements below", es: "Indica tus medidas más abajo", sv: "Ange dina mått nedan", de: "Maße bitte unten angeben", fr: "Indiquez vos mesures ci-dessous", ru: "Укажите размеры ниже" } },
      ],
    },
    {
      id: "depth",
      title: depthTitle,
      kind: "choice",
      initial: "1.2",
      options: [
        { id: "1.0", label: { en: "1.0 m", es: "1,0 m", sv: "1,0 m", de: "1,0 m", fr: "1,0 m", ru: "1,0 м" }, note: { en: "Lightest option", es: "La opción más ligera", sv: "Lättaste alternativet", de: "Leichteste Variante", fr: "Option la plus légère", ru: "Самый лёгкий вариант" } },
        { id: "1.2", label: { en: "1.2 m", es: "1,2 m", sv: "1,2 m", de: "1,2 m", fr: "1,2 m", ru: "1,2 м" }, note: { en: "Relax and cool off", es: "Para relajarse y refrescarse", sv: "Koppla av och svalka dig", de: "Entspannen und abkühlen", fr: "Se détendre et se rafraîchir", ru: "Отдых и прохлада" } },
        { id: "1.4", label: { en: "1.4 m", es: "1,4 m", sv: "1,4 m", de: "1,4 m", fr: "1,4 m", ru: "1,4 м" }, note: { en: "Standing depth", es: "Se hace pie", sv: "Bottenkänning", de: "Stehtiefe", fr: "On a pied", ru: "Можно стоять" } },
        { id: "unsure", label: { en: "Not sure yet", es: "Aún no lo sé", sv: "Vet inte än", de: "Noch unsicher", fr: "Pas encore décidé", ru: "Пока не знаю" }, note: { en: "We advise after the site check", es: "Te asesoramos tras la visita", sv: "Vi ger råd efter platsbesöket", de: "Wir beraten nach der Besichtigung", fr: "Nous vous conseillons après la visite", ru: "Посоветуем после осмотра" } },
      ],
    },
    {
      id: "finish",
      title: { en: "Finish", es: "Acabado", sv: "Ytskikt", de: "Oberfläche", fr: "Finition", ru: "Отделка" },
      kind: "swatch",
      options: [
        { id: "tiles", hex: "#4f8f99", label: { en: "Ceramic tiles", es: "Azulejo cerámico", sv: "Keramiskt kakel", de: "Keramikfliesen", fr: "Carrelage céramique", ru: "Керамическая плитка" } },
        { id: "mosaic", hex: "#8fd0cf", label: { en: "Glass mosaic", es: "Gresite", sv: "Glasmosaik", de: "Glasmosaik", fr: "Mosaïque de verre", ru: "Стеклянная мозаика" } },
        { id: "stone", hex: "#7f9a8c", label: { en: "Natural stone", es: "Piedra natural", sv: "Natursten", de: "Naturstein", fr: "Pierre naturelle", ru: "Натуральный камень" } },
        { id: "microcement", hex: "#e7e4de", label: { en: "Microcement", es: "Microcemento", sv: "Mikrocement", de: "Mikrozement", fr: "Microciment", ru: "Микроцемент" } },
        { id: "liner", hex: "#9fd6ec", label: { en: "Reinforced liner", es: "Lámina armada", sv: "Armerad liner", de: "Verstärkte Folie", fr: "Membrane armée", ru: "Армированный лайнер" } },
      ],
    },
    {
      id: "access",
      title: { en: "Access to the site", es: "Acceso a la obra", sv: "Åtkomst till platsen", de: "Zugang zur Baustelle", fr: "Accès au chantier", ru: "Доступ к месту установки" },
      kind: "choice",
      options: [
        { id: "ground", label: { en: "Ground level", es: "A pie de calle", sv: "Markplan", de: "Ebenerdig", fr: "De plain-pied", ru: "На уровне земли" } },
        { id: "lift", label: { en: "Lift or stairs", es: "Ascensor o escaleras", sv: "Hiss eller trappor", de: "Aufzug oder Treppe", fr: "Ascenseur ou escaliers", ru: "Лифт или лестница" } },
        { id: "crane", label: { en: "Crane needed", es: "Hace falta grúa", sv: "Kran behövs", de: "Kran nötig", fr: "Grue nécessaire", ru: "Нужен кран" }, note: { en: "Upper floors, narrow access", es: "Plantas altas, acceso estrecho", sv: "Övre våningar, smal åtkomst", de: "Obere Etagen, enger Zugang", fr: "Étages élevés, accès étroit", ru: "Верхние этажи, узкий проход" } },
        { id: "unsure", label: { en: "Not sure", es: "No lo sé", sv: "Vet inte", de: "Unsicher", fr: "Je ne sais pas", ru: "Не знаю" } },
      ],
    },
    {
      id: "extras",
      title: extrasTitle,
      kind: "multi",
      hint: extrasHint,
      options: [
        { id: "heat-pump", label: { en: "Heat pump", es: "Bomba de calor", sv: "Värmepump", de: "Wärmepumpe", fr: "Pompe à chaleur", ru: "Тепловой насос" } },
        { id: "jets", label: { en: "Massage jets", es: "Chorros de masaje", sv: "Massagemunstycken", de: "Massagedüsen", fr: "Jets de massage", ru: "Массажные форсунки" } },
        { id: "lighting", label: { en: "LED lighting", es: "Iluminación LED", sv: "LED-belysning", de: "LED-Beleuchtung", fr: "Éclairage LED", ru: "Светодиодное освещение" } },
        { id: "bench", label: { en: "Built-in bench or steps", es: "Banco o escalones integrados", sv: "Inbyggd bänk eller trappsteg", de: "Eingebaute Bank oder Stufen", fr: "Banquette ou marches intégrées", ru: "Встроенная скамья или ступени" } },
        { id: "overflow", label: { en: "Overflow edge", es: "Borde desbordante", sv: "Överfallskant", de: "Überlaufkante", fr: "Bord à débordement", ru: "Переливной край" } },
        { id: "counter-current", label: { en: "Counter-current swim unit", es: "Equipo de contracorriente", sv: "Motströmsaggregat", de: "Gegenstromanlage", fr: "Nage à contre-courant", ru: "Установка противотока" } },
        { id: "cover", label: { en: "Cover", es: "Cubierta", sv: "Poolskydd", de: "Abdeckung", fr: "Couverture", ru: "Покрытие" } },
        { id: "cladding", label: { en: "Outside cladding", es: "Revestimiento exterior", sv: "Utvändig beklädnad", de: "Außenverkleidung", fr: "Habillage extérieur", ru: "Внешняя облицовка" }, note: { en: "Stone, tiles or wood", es: "Piedra, cerámica o madera", sv: "Sten, kakel eller trä", de: "Stein, Fliesen oder Holz", fr: "Pierre, carrelage ou bois", ru: "Камень, плитка или дерево" } },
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
