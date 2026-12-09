// Q&A guides that answer the questions customers ask Google and ChatGPT, shown with the
// buying guides under /[lang]/guides/<slug>. Each opens with a short, direct answer.
// Written in the languages in contentLocales (src/data/services.ts); the pages exist only there.
//
// TODO(client): add real price examples, material choices and reference projects from your
// own work. Articles with first-hand experience are what search engines and AI answers favour.
import type { CategorySlug } from "@/data/categories";
import type { ContentLocale } from "@/data/services";

type ArticleText = { title: string; intro: string; sections: { h: string; p: string }[] };

export type Article = {
  slug: string;
  /** Products to link to at the end. */
  category?: CategorySlug;
  /** Local service pages (src/data/services.ts) to link to at the end. */
  services: string[];
  text: Record<ContentLocale, ArticleText>;
};

export const articles: Article[] = [
  {
    slug: "custom-sauna-cost-mallorca",
    category: "saunas-hammam",
    services: ["custom-sauna-mallorca", "custom-sauna-marbella"],
    text: {
      en: {
        title: "How much does a custom-made sauna cost in Mallorca?",
        intro: "A sauna's price depends on its size, the wood and glass, the heater and the building work around it. As a reference point, our Harvia Finnish sauna with a 1.20 × 1.20 m interior costs €15,800 at list price, installation and shipping included (€11,060 in our current campaign). A made-to-measure sauna usually costs more, and we give a fixed price after a site visit.",
        sections: [
          { h: "What sets the price", p: "Size is the first factor: a sauna for two needs far less material and a smaller heater than one for six. Then come the wood (aspen and alder inside, pine or thermo-wood outside), the amount of glass, the heater and its control, lighting, and whether the sauna stands indoors or outdoors." },
          { h: "Standard cabin or made to measure", p: "A standard cabin is the most affordable way to a real Finnish sauna and is installed quickly. A made-to-measure sauna is built for a specific room or garden spot, with full-height glass, custom benches and finishes that match the house. It costs more, but uses the space better and can become a feature of the home." },
          { h: "Costs around the sauna", p: "Budget for the electrical supply and the electrician's certificate, ventilation, and, outdoors, a level base and possibly a roof or shelter. On Mallorca, transport to the island and access to the property also play a part. A good offer lists all of this, so there are no surprises." },
          { h: "Running costs", p: "An electric sauna only uses power while it heats and while you use it. Good insulation, a well-fitting door and the right heater size keep the cost low." },
          { h: "How to get an accurate price", p: "Send us a few photos and the measurements of the space, or book a visit. We draw the sauna, list the options and give you a fixed offer with a time plan." },
        ],
      },
      es: {
        title: "¿Cuánto cuesta una sauna a medida en Mallorca?",
        intro: "El precio de una sauna depende del tamaño, la madera y el cristal, la estufa y la obra alrededor. Como referencia, nuestra sauna finlandesa Harvia con un interior de 1,20 × 1,20 m cuesta 15.800 € de precio de tarifa, con instalación y envío incluidos (11.060 € en nuestra campaña actual). Una sauna a medida suele costar más, y damos un precio cerrado tras una visita.",
        sections: [
          { h: "Qué determina el precio", p: "El tamaño es el primer factor: una sauna para dos necesita mucho menos material y una estufa más pequeña que una para seis. Después vienen la madera (álamo y aliso en el interior, pino o termomadera en el exterior), la cantidad de cristal, la estufa y su control, la iluminación, y si la sauna va dentro o fuera de casa." },
          { h: "Cabina estándar o a medida", p: "Una cabina estándar es la forma más económica de tener una auténtica sauna finlandesa y se instala rápido. Una sauna a medida se construye para una estancia o un rincón del jardín concreto, con cristal de suelo a techo, bancos a medida y acabados a juego con la casa. Cuesta más, pero aprovecha mejor el espacio y puede convertirse en protagonista de la vivienda." },
          { h: "Costes alrededor de la sauna", p: "Hay que prever la línea eléctrica y el boletín del electricista, la ventilación y, en exterior, una base nivelada y quizá un tejado o cobertizo. En Mallorca también influyen el transporte a la isla y el acceso a la propiedad. Una buena oferta lo detalla todo, sin sorpresas." },
          { h: "Consumo", p: "Una sauna eléctrica solo consume mientras se calienta y mientras la usas. Un buen aislamiento, una puerta bien ajustada y la estufa adecuada mantienen el coste bajo." },
          { h: "Cómo obtener un precio exacto", p: "Envíanos unas fotos y las medidas del espacio, o reserva una visita. Dibujamos la sauna, enumeramos las opciones y te damos una oferta cerrada con calendario." },
        ],
      },
      de: {
        title: "Was kostet eine Sauna nach Maß auf Mallorca?",
        intro: "Der Preis einer Sauna hängt von Größe, Holz und Glas, dem Ofen und den Bauarbeiten ab. Als Richtwert: Unsere finnische Harvia-Sauna mit einem Innenmaß von 1,20 × 1,20 m kostet regulär 15.800 €, Installation und Versand inklusive (11.060 € in unserer aktuellen Aktion). Eine Maßsauna kostet in der Regel mehr; nach einer Besichtigung nennen wir einen Festpreis.",
        sections: [
          { h: "Was den Preis bestimmt", p: "Die Größe ist der erste Faktor: Eine Sauna für zwei braucht viel weniger Material und einen kleineren Ofen als eine für sechs. Dann folgen das Holz (Espe und Erle innen, Kiefer oder Thermoholz außen), der Glasanteil, Ofen und Steuerung, Beleuchtung und ob die Sauna drinnen oder draußen steht." },
          { h: "Standardkabine oder Maßanfertigung", p: "Eine Standardkabine ist der günstigste Weg zu einer echten finnischen Sauna und schnell installiert. Eine Maßsauna wird für einen bestimmten Raum oder Gartenplatz gebaut, mit raumhohem Glas, eigenen Bänken und Oberflächen passend zum Haus. Sie kostet mehr, nutzt den Platz aber besser und wird zum Blickfang." },
          { h: "Kosten rund um die Sauna", p: "Planen Sie Stromanschluss und Prüfprotokoll des Elektrikers, Lüftung und im Freien ein ebenes Fundament und eventuell ein Dach ein. Auf Mallorca spielen auch der Transport auf die Insel und der Zugang zum Grundstück eine Rolle. Ein gutes Angebot führt all das auf." },
          { h: "Betriebskosten", p: "Eine elektrische Sauna verbraucht nur Strom, während sie aufheizt und genutzt wird. Gute Dämmung, eine dichte Tür und die richtige Ofengröße halten die Kosten niedrig." },
          { h: "So bekommen Sie einen genauen Preis", p: "Schicken Sie uns Fotos und die Maße des Raums oder vereinbaren Sie eine Besichtigung. Wir zeichnen die Sauna, listen die Optionen auf und machen Ihnen ein Festpreisangebot mit Zeitplan." },
        ],
      },
      sv: {
        title: "Vad kostar en måttbeställd bastu på Mallorca?",
        intro: "Priset på en bastu beror på storlek, trä och glas, aggregat och byggarbetena runt omkring. Som riktmärke kostar vår finska Harvia-bastu med en invändig yta på 1,20 × 1,20 m 15 800 € i ordinarie pris, med installation och frakt (11 060 € i vår aktuella kampanj). En måttbeställd bastu kostar oftast mer, och vi ger ett fast pris efter ett hembesök.",
        sections: [
          { h: "Det här styr priset", p: "Storleken är den första faktorn: en bastu för två kräver mycket mindre material och ett mindre aggregat än en för sex. Sedan kommer träet (asp och al invändigt, furu eller värmebehandlat trä utvändigt), mängden glas, aggregatet och dess styrning, belysning och om bastun står inomhus eller utomhus." },
          { h: "Standardbastu eller måttbeställd", p: "En standardbastu är det billigaste sättet att få en riktig finsk bastu och installeras snabbt. En måttbeställd bastu byggs för ett visst rum eller en viss plats i trädgården, med glas från golv till tak, egna lavar och ytskikt som matchar huset. Den kostar mer, men utnyttjar utrymmet bättre och kan bli en del av husets karaktär." },
          { h: "Kostnader runt bastun", p: "Räkna med elanslutning och elektrikerns intyg, ventilation och, utomhus, en plan grund och kanske ett tak eller skydd. På Mallorca spelar även transporten till ön och framkomligheten till fastigheten in. En bra offert redovisar allt detta, så att det inte blir några överraskningar." },
          { h: "Driftskostnad", p: "En elbastu drar bara ström när den värms upp och när du använder den. God isolering, en tät dörr och rätt storlek på aggregatet håller kostnaden nere." },
          { h: "Så får du ett exakt pris", p: "Skicka några foton och måtten på utrymmet, eller boka ett besök. Vi ritar bastun, listar alternativen och ger dig en offert till fast pris med tidsplan." },
        ],
      },
    },
  },
  {
    slug: "private-hammam-marbella",
    category: "saunas-hammam",
    services: ["custom-hammam-marbella", "custom-hammam-mallorca"],
    text: {
      en: {
        title: "Who installs private hammams in Marbella?",
        intro: "Quality Pool & Spa designs and builds private hammams and steam rooms in Marbella and across the Costa del Sol from our showroom in Estepona, and in Mallorca from our office in Palma. We handle the whole project: design, waterproofing, steam generator, tiling, lighting and handover.",
        sections: [
          { h: "What to look for in an installer", p: "A hammam combines several trades: waterproofing, plumbing, electrics, tiling and the steam technology itself. Look for a company that takes responsibility for all of it, can show how it seals the room against vapour, and explains the maintenance before you sign." },
          { h: "How we work", p: "We visit the property, discuss how you want to use the hammam, and propose a layout with benches, steam outlet, drain, lighting and door. You get a drawing, a fixed offer and a time plan, and one contact throughout the works." },
          { h: "The technical essentials", p: "A complete vapour barrier behind the tiles, a sloped ceiling so condensation does not drip, a floor that falls to a drain, a steam generator sized for the room volume and placed where it can be serviced, and a door that seals well." },
          { h: "Combining hammam, sauna and pool", p: "Many of our customers plan a hammam together with a sauna, a cold plunge or a pool renovation. Doing it as one project saves time and makes sure the technical spaces, drains and electrics are planned once." },
        ],
      },
      es: {
        title: "¿Quién instala hammams privados en Marbella?",
        intro: "Quality Pool & Spa diseña y construye hammams y baños de vapor privados en Marbella y en toda la Costa del Sol desde nuestra exposición en Estepona, y en Mallorca desde nuestra oficina de Palma. Nos ocupamos de todo el proyecto: diseño, impermeabilización, generador de vapor, alicatado, iluminación y entrega.",
        sections: [
          { h: "Qué buscar en un instalador", p: "Un hammam combina varios gremios: impermeabilización, fontanería, electricidad, alicatado y la propia tecnología de vapor. Busca una empresa que se responsabilice de todo, que sepa explicar cómo sella la estancia frente al vapor y que te cuente el mantenimiento antes de firmar." },
          { h: "Cómo trabajamos", p: "Visitamos la propiedad, hablamos de cómo quieres usar el hammam y proponemos una distribución con bancos, salida de vapor, desagüe, iluminación y puerta. Recibes un plano, una oferta cerrada y un calendario, y un solo interlocutor durante la obra." },
          { h: "Lo técnico imprescindible", p: "Una barrera de vapor completa detrás del alicatado, techo inclinado para que la condensación no gotee, suelo con pendiente hacia el desagüe, un generador dimensionado para el volumen y colocado donde se pueda mantener, y una puerta que selle bien." },
          { h: "Hammam, sauna y piscina juntos", p: "Muchos clientes planifican el hammam junto con una sauna, una cubeta de agua fría o la reforma de la piscina. Hacerlo como un solo proyecto ahorra tiempo y asegura que los espacios técnicos, desagües y electricidad se planifican una sola vez." },
        ],
      },
      de: {
        title: "Wer baut private Hamams in Marbella?",
        intro: "Quality Pool & Spa plant und baut private Hamams und Dampfbäder in Marbella und an der ganzen Costa del Sol aus unserem Showroom in Estepona, auf Mallorca aus unserem Büro in Palma. Wir übernehmen das ganze Projekt: Planung, Abdichtung, Dampfgenerator, Fliesen, Licht und Übergabe.",
        sections: [
          { h: "Worauf Sie bei der Wahl achten sollten", p: "Ein Hamam verbindet mehrere Gewerke: Abdichtung, Sanitär, Elektrik, Fliesen und die Dampftechnik selbst. Wählen Sie ein Unternehmen, das für alles die Verantwortung übernimmt, erklären kann, wie der Raum dampfdicht wird, und die Pflege vor der Unterschrift bespricht." },
          { h: "So arbeiten wir", p: "Wir besichtigen das Haus, sprechen über Ihre Nutzung und schlagen einen Grundriss mit Bänken, Dampfaustritt, Ablauf, Licht und Tür vor. Sie erhalten eine Zeichnung, ein Festpreisangebot, einen Zeitplan und einen Ansprechpartner während der Arbeiten." },
          { h: "Das technisch Wesentliche", p: "Eine durchgehende Dampfsperre hinter den Fliesen, eine geneigte Decke gegen Tropfen, ein Boden mit Gefälle zum Ablauf, ein passend dimensionierter und wartungsfreundlich platzierter Dampfgenerator und eine gut schließende Tür." },
          { h: "Hamam, Sauna und Pool zusammen", p: "Viele Kunden planen den Hamam zusammen mit Sauna, Tauchbecken oder Poolsanierung. Als ein Projekt spart das Zeit, und Technikräume, Abläufe und Elektrik werden nur einmal geplant." },
        ],
      },
      sv: {
        title: "Vem installerar privata hammam i Marbella?",
        intro: "Quality Pool & Spa ritar och bygger privata hammam och ångbad i Marbella och längs hela Costa del Sol från vårt showroom i Estepona, och på Mallorca från vårt kontor i Palma. Vi tar hand om hela projektet: design, tätning, ånggenerator, plattsättning, belysning och överlämning.",
        sections: [
          { h: "Vad du ska titta efter hos en installatör", p: "En hammam kombinerar flera yrken: tätning, VVS, el, plattsättning och själva ångtekniken. Välj ett företag som tar ansvar för allt, kan visa hur rummet görs ångtätt och går igenom underhållet innan du skriver på." },
          { h: "Så arbetar vi", p: "Vi besöker fastigheten, pratar om hur du vill använda hammamen och föreslår en planlösning med bänkar, ångutsläpp, brunn, belysning och dörr. Du får en ritning, en offert till fast pris och en tidsplan, och en kontaktperson under hela arbetet." },
          { h: "Det tekniskt nödvändiga", p: "En hel ångspärr bakom plattorna, ett lutande tak så att kondens inte droppar, ett golv med fall mot brunn, en ånggenerator dimensionerad för rummets volym och placerad så att den går att serva, och en dörr som sluter tätt." },
          { h: "Hammam, bastu och pool tillsammans", p: "Många av våra kunder planerar en hammam tillsammans med en bastu, ett kallbad eller en poolrenovering. Att göra det som ett projekt sparar tid och gör att teknikutrymmen, avlopp och el bara planeras en gång." },
        ],
      },
    },
  },
  {
    slug: "build-sauna-villa-spain",
    category: "saunas-hammam",
    services: ["custom-sauna-marbella", "custom-sauna-mallorca"],
    text: {
      en: {
        title: "Can I build a sauna in my villa in Spain?",
        intro: "Yes. A sauna can go into most villas in Spain, indoors or in the garden. Indoors it is usually treated as an interior fit-out; a new outdoor structure may need a licence or a declaración responsable from the town hall. In both cases the electrical installation must be done and certified by an authorised electrician.",
        sections: [
          { h: "Indoors", p: "A spare room, a basement, a pool house or a corner of a large bathroom can all take a sauna. It needs a fresh-air inlet and an exhaust, a floor that tolerates water, and a dedicated electrical supply sized for the heater." },
          { h: "Outdoors", p: "A garden sauna needs a level, solid base, sensible distance from boundaries and a design that copes with sun and rain. Because it is a new structure, check with the town hall what is required; rules differ between municipalities and are stricter on rural land." },
          { h: "Electrics and certificates", p: "Sauna heaters draw a lot of power. The supply must follow Spain's low-voltage regulations and be certified by an authorised installer. We coordinate this as part of the installation." },
          { h: "In a rented-out or community property", p: "In an apartment, check the community rules and the floor's load before you plan. For a holiday rental, a sauna can be a strong selling point, but choose robust materials and simple controls." },
          { h: "Where to start", p: "Measure the space you have in mind and send us a few photos. We tell you what is possible, what it involves and what it costs." },
        ],
      },
      es: {
        title: "¿Puedo construir una sauna en mi villa en España?",
        intro: "Sí. Una sauna cabe en la mayoría de las villas en España, dentro de casa o en el jardín. En interior suele considerarse una obra de acondicionamiento; una nueva construcción exterior puede necesitar licencia o declaración responsable en el ayuntamiento. En ambos casos, la instalación eléctrica debe hacerla y certificarla un instalador autorizado.",
        sections: [
          { h: "En interior", p: "Una habitación libre, un sótano, una caseta de piscina o un rincón de un baño grande pueden albergar una sauna. Necesita entrada de aire fresco y extracción, un suelo que tolere el agua y una línea eléctrica dedicada para la estufa." },
          { h: "En exterior", p: "Una sauna de jardín necesita una base firme y nivelada, una distancia razonable a los linderos y un diseño que aguante el sol y la lluvia. Al ser una construcción nueva, consulta en el ayuntamiento qué se exige; las normas cambian según el municipio y son más estrictas en suelo rústico." },
          { h: "Electricidad y boletines", p: "Las estufas de sauna consumen mucha potencia. La instalación debe cumplir el Reglamento Electrotécnico de Baja Tensión y certificarla un instalador autorizado. Lo coordinamos como parte de la instalación." },
          { h: "En alquiler o en comunidad", p: "En un apartamento, revisa los estatutos de la comunidad y la carga que admite el forjado antes de planificar. En una vivienda de alquiler vacacional, una sauna puede ser un gran atractivo, pero elige materiales resistentes y controles sencillos." },
          { h: "Por dónde empezar", p: "Mide el espacio que tienes en mente y envíanos unas fotos. Te diremos qué es posible, qué implica y cuánto cuesta." },
        ],
      },
      de: {
        title: "Kann ich in meiner Villa in Spanien eine Sauna bauen?",
        intro: "Ja. In den meisten Villen in Spanien ist eine Sauna möglich, im Haus oder im Garten. Im Haus gilt sie meist als Innenausbau; ein neuer Baukörper im Freien kann eine Genehmigung oder eine declaración responsable beim Rathaus erfordern. In beiden Fällen muss ein zugelassener Elektriker die Elektroinstallation ausführen und bescheinigen.",
        sections: [
          { h: "Im Haus", p: "Ein freies Zimmer, der Keller, ein Poolhaus oder eine Ecke eines großen Bads können eine Sauna aufnehmen. Sie braucht Zuluft und Abluft, einen wasserfesten Boden und einen eigenen, passend ausgelegten Stromanschluss für den Ofen." },
          { h: "Im Garten", p: "Eine Gartensauna braucht ein ebenes, festes Fundament, ausreichend Abstand zur Grundstücksgrenze und eine Bauweise, die Sonne und Regen standhält. Da es ein neuer Baukörper ist, klären Sie mit dem Rathaus, was nötig ist; die Regeln unterscheiden sich je nach Gemeinde und sind auf rustikalem Land strenger." },
          { h: "Elektrik und Bescheinigungen", p: "Saunaöfen brauchen viel Leistung. Der Anschluss muss der spanischen Niederspannungsverordnung entsprechen und von einem zugelassenen Installateur bescheinigt werden. Das koordinieren wir im Rahmen der Installation." },
          { h: "Bei Vermietung oder in einer Eigentümergemeinschaft", p: "In einer Wohnung prüfen Sie vorher die Gemeinschaftsordnung und die Tragfähigkeit der Decke. Bei Ferienvermietung kann eine Sauna ein starkes Argument sein; wählen Sie robuste Materialien und eine einfache Steuerung." },
          { h: "Wo Sie anfangen", p: "Messen Sie den Raum aus, an den Sie denken, und schicken Sie uns ein paar Fotos. Wir sagen Ihnen, was möglich ist, was dazugehört und was es kostet." },
        ],
      },
      sv: {
        title: "Kan jag bygga en bastu i min villa i Spanien?",
        intro: "Ja. En bastu får plats i de flesta villor i Spanien, inomhus eller i trädgården. Inomhus räknas den oftast som en inredningsåtgärd; en ny byggnad utomhus kan kräva tillstånd eller en declaración responsable hos kommunen. I båda fallen ska elinstallationen utföras och intygas av en behörig elektriker.",
        sections: [
          { h: "Inomhus", p: "Ett ledigt rum, en källare, ett poolhus eller ett hörn av ett stort badrum kan alla rymma en bastu. Den behöver tilluft och frånluft, ett golv som tål vatten och en egen elanslutning dimensionerad för aggregatet." },
          { h: "Utomhus", p: "En trädgårdsbastu behöver en plan, stabil grund, rimligt avstånd till tomtgränsen och en utformning som klarar sol och regn. Eftersom det är en ny byggnad bör du kontrollera med kommunen vad som krävs; reglerna skiljer sig mellan kommuner och är strängare på landsbygdsmark." },
          { h: "El och intyg", p: "Bastuaggregat drar mycket effekt. Anslutningen ska följa de spanska lågspänningsföreskrifterna och intygas av en behörig installatör. Det samordnar vi som en del av installationen." },
          { h: "I en uthyrd fastighet eller en bostadsrättsförening", p: "I en lägenhet bör du kontrollera föreningens regler och bjälklagets bärighet innan du planerar. I ett semesterhus för uthyrning kan en bastu vara ett starkt försäljningsargument, men välj tåliga material och enkel styrning." },
          { h: "Var du börjar", p: "Mät upp utrymmet du tänker på och skicka några foton. Vi berättar vad som är möjligt, vad det innebär och vad det kostar." },
        ],
      },
    },
  },
  {
    slug: "pool-renovation-cost-costa-del-sol",
    category: "pool-renovation-liners",
    services: ["swimming-pool-construction-marbella", "swimming-pool-construction-mallorca"],
    text: {
      en: {
        title: "How much does a swimming pool renovation cost on the Costa del Sol?",
        intro: "It depends on what the pool needs. Refreshing the equipment or adding a cover is a modest project; a new reinforced liner, new lighting and a new filtration system cost more; changing the shape or depth means building work. We give a fixed price after inspecting the pool.",
        sections: [
          { h: "Start with the condition of the pool", p: "Leaks, cracked tiles, worn liners, old pumps and outdated lighting are the usual reasons to renovate. We inspect the shell, the pipework and the plant room first, so you know what really needs doing and what can wait." },
          { h: "New finish: reinforced liner or tiles", p: "A reinforced PVC liner such as Alkorplan is laid over the existing shell, seals the pool against leaks and is quicker than re-tiling. Tiles or mosaic suit pools where you want a traditional look. The pool's size and the number of steps, benches and corners set the price." },
          { h: "Equipment that pays back", p: "An efficient variable-speed pump, a heat pump, LED lighting and an automatic cover cut running costs and extend the swimming season. On the Costa del Sol a cover also reduces evaporation noticeably through the summer." },
          { h: "When it becomes a bigger project", p: "Changing the depth, adding an overflow edge or a new beach entry, or renovating the deck around the pool turns a renovation into building work, often with a licence. We help you see where that line is." },
          { h: "Get a real number", p: "Send us photos of the pool and the plant room, its size and age, and what bothers you about it. We visit, inspect and give you a fixed offer." },
        ],
      },
      es: {
        title: "¿Cuánto cuesta reformar una piscina en la Costa del Sol?",
        intro: "Depende de lo que necesite la piscina. Renovar los equipos o añadir una cubierta es un proyecto modesto; una lámina armada nueva, iluminación y filtración nuevas cuestan más; cambiar la forma o la profundidad supone obra. Damos un precio cerrado tras inspeccionar la piscina.",
        sections: [
          { h: "Empieza por el estado de la piscina", p: "Fugas, azulejos rotos, láminas desgastadas, bombas antiguas e iluminación anticuada son los motivos habituales para reformar. Primero inspeccionamos el vaso, las tuberías y el cuarto técnico, para que sepas qué hace falta de verdad y qué puede esperar." },
          { h: "Nuevo acabado: lámina armada o azulejo", p: "Una lámina armada de PVC, como Alkorplan, se coloca sobre el vaso existente, sella la piscina frente a fugas y es más rápida que volver a alicatar. El azulejo o el gresite encajan si buscas un aspecto tradicional. El tamaño y el número de escalones, bancos y esquinas marcan el precio." },
          { h: "Equipos que se amortizan", p: "Una bomba de velocidad variable eficiente, una bomba de calor, iluminación LED y una cubierta automática reducen el consumo y alargan la temporada de baño. En la Costa del Sol, una cubierta también reduce mucho la evaporación en verano." },
          { h: "Cuándo se convierte en un proyecto mayor", p: "Cambiar la profundidad, añadir un borde desbordante o una playa de entrada, o reformar la tarima alrededor convierte la reforma en obra, a menudo con licencia. Te ayudamos a ver dónde está ese límite." },
          { h: "Consigue un precio real", p: "Envíanos fotos de la piscina y del cuarto técnico, sus medidas y antigüedad, y lo que no te gusta de ella. Vamos, la inspeccionamos y te damos una oferta cerrada." },
        ],
      },
      de: {
        title: "Was kostet eine Poolsanierung an der Costa del Sol?",
        intro: "Das hängt davon ab, was der Pool braucht. Neue Technik oder eine Abdeckung ist ein überschaubares Projekt; eine neue verstärkte Folie, neue Beleuchtung und eine neue Filteranlage kosten mehr; Form oder Tiefe zu ändern bedeutet Bauarbeiten. Nach einer Besichtigung nennen wir einen Festpreis.",
        sections: [
          { h: "Zuerst der Zustand des Pools", p: "Undichtigkeiten, gesprungene Fliesen, abgenutzte Folien, alte Pumpen und veraltete Beleuchtung sind die üblichen Gründe für eine Sanierung. Wir prüfen zuerst Becken, Leitungen und Technikraum, damit Sie wissen, was wirklich nötig ist und was warten kann." },
          { h: "Neue Oberfläche: verstärkte Folie oder Fliesen", p: "Eine verstärkte PVC-Folie wie Alkorplan wird über das bestehende Becken gelegt, dichtet es ab und geht schneller als neues Fliesen. Fliesen oder Mosaik passen, wenn Sie einen klassischen Look möchten. Größe sowie Zahl der Stufen, Bänke und Ecken bestimmen den Preis." },
          { h: "Technik, die sich bezahlt macht", p: "Eine effiziente drehzahlgeregelte Pumpe, eine Wärmepumpe, LED-Licht und eine automatische Abdeckung senken die Betriebskosten und verlängern die Badesaison. An der Costa del Sol verringert eine Abdeckung im Sommer auch die Verdunstung deutlich." },
          { h: "Wann es ein größeres Projekt wird", p: "Tiefe ändern, eine Überlaufkante oder einen flachen Einstieg ergänzen oder das Deck rund um den Pool erneuern macht aus der Sanierung Bauarbeiten, oft mit Genehmigung. Wir zeigen Ihnen, wo diese Grenze liegt." },
          { h: "So bekommen Sie eine echte Zahl", p: "Schicken Sie uns Fotos von Pool und Technikraum, Größe und Alter und was Sie stört. Wir kommen vorbei, prüfen alles und machen Ihnen ein Festpreisangebot." },
        ],
      },
      sv: {
        title: "Vad kostar en poolrenovering på Costa del Sol?",
        intro: "Det beror på vad poolen behöver. Att byta teknik eller lägga till ett poolskydd är ett mindre projekt; en ny armerad liner, ny belysning och ny filtrering kostar mer; att ändra form eller djup innebär byggarbeten. Vi ger ett fast pris efter att ha inspekterat poolen.",
        sections: [
          { h: "Börja med poolens skick", p: "Läckor, spruckna plattor, slitna liners, gamla pumpar och omodern belysning är de vanliga skälen till att renovera. Vi inspekterar först bassängen, rören och teknikrummet, så att du vet vad som verkligen behöver göras och vad som kan vänta." },
          { h: "Nytt ytskikt: armerad liner eller kakel", p: "En armerad PVC-liner som Alkorplan läggs över den befintliga bassängen, tätar poolen mot läckor och går snabbare än att kakla om. Kakel eller mosaik passar om du vill ha ett traditionellt utseende. Poolens storlek och antalet trappsteg, bänkar och hörn styr priset." },
          { h: "Teknik som betalar sig", p: "En energieffektiv varvtalsstyrd pump, en värmepump, LED-belysning och ett automatiskt poolskydd sänker driftskostnaderna och förlänger badsäsongen. På Costa del Sol minskar ett poolskydd också avdunstningen märkbart under sommaren." },
          { h: "När det blir ett större projekt", p: "Att ändra djupet, lägga till en överfallskant eller en grund instegsdel, eller att renovera däcket runt poolen gör renoveringen till ett byggprojekt, ofta med bygglov. Vi hjälper dig att se var den gränsen går." },
          { h: "Få en riktig siffra", p: "Skicka foton på poolen och teknikrummet, dess mått och ålder, och vad du inte är nöjd med. Vi kommer ut, inspekterar och ger dig en offert till fast pris." },
        ],
      },
    },
  },
  {
    slug: "luxury-wellness-area-villa",
    services: ["custom-sauna-marbella", "custom-hammam-marbella", "custom-sauna-mallorca", "custom-hammam-mallorca"],
    text: {
      en: {
        title: "How to design a private luxury wellness area in your villa",
        intro: "A good home wellness area combines heat, water and rest: typically a sauna or hammam, a cold shower or plunge, and a quiet place to relax, placed close together and planned as one project so the waterproofing, drainage, ventilation and electrics are designed once.",
        sections: [
          { h: "Start with the ritual", p: "Think about the sequence you want: heat, cool down, rest, repeat. A Finnish sauna gives dry heat, a hammam soft steam, and a cold plunge or rain shower closes the cycle. The best wellness areas let you move between them in a few steps." },
          { h: "Choose the place", p: "A basement, a pool house, a wing of the villa or a garden pavilion can all work. Look for space for a technical room, easy access to the pool or garden, and privacy. Views help: a glass wall towards the sea or the garden changes the whole experience." },
          { h: "Plan the technical side early", p: "Wet rooms need full waterproofing and drains; saunas need fresh air and an exhaust; steam generators and heaters need dedicated power. Planning this before the walls are built is what keeps a wellness area dry, quiet and easy to maintain." },
          { h: "Materials and light", p: "Natural wood for the sauna, stone or mosaic for the hammam, warm indirect light and good acoustics. In the Mediterranean climate, choose materials that cope with humidity and sun, and keep surfaces easy to clean." },
          { h: "One team for the whole area", p: "We design and build saunas, hammams, hot tubs and pools, and coordinate the renovation around them, on the Costa del Sol and in Mallorca. Tell us about your space and we will sketch what is possible." },
        ],
      },
      es: {
        title: "Cómo diseñar una zona wellness privada de lujo en tu villa",
        intro: "Una buena zona wellness en casa combina calor, agua y descanso: normalmente una sauna o un hammam, una ducha o cubeta de agua fría y un espacio tranquilo para relajarse, cerca unos de otros y planificados como un solo proyecto, para diseñar una sola vez la impermeabilización, los desagües, la ventilación y la electricidad.",
        sections: [
          { h: "Empieza por el ritual", p: "Piensa en la secuencia que quieres: calor, enfriamiento, descanso y repetir. La sauna finlandesa da calor seco, el hammam un vapor suave y una cubeta de agua fría o una ducha de lluvia cierran el ciclo. Las mejores zonas wellness permiten pasar de uno a otro en pocos pasos." },
          { h: "Elige el lugar", p: "Un sótano, una caseta de piscina, un ala de la villa o un pabellón en el jardín pueden funcionar. Busca espacio para un cuarto técnico, acceso cómodo a la piscina o al jardín, e intimidad. Las vistas ayudan: una pared de cristal hacia el mar o el jardín cambia por completo la experiencia." },
          { h: "Planifica pronto lo técnico", p: "Las zonas húmedas necesitan impermeabilización completa y desagües; las saunas, aire fresco y extracción; los generadores de vapor y las estufas, líneas eléctricas propias. Planificarlo antes de levantar las paredes es lo que mantiene una zona wellness seca, silenciosa y fácil de mantener." },
          { h: "Materiales y luz", p: "Madera natural para la sauna, piedra o gresite para el hammam, luz cálida indirecta y buena acústica. En el clima mediterráneo, elige materiales que aguanten la humedad y el sol, y superficies fáciles de limpiar." },
          { h: "Un solo equipo para toda la zona", p: "Diseñamos y construimos saunas, hammams, hot tubs y piscinas, y coordinamos la reforma alrededor, en la Costa del Sol y en Mallorca. Cuéntanos cómo es tu espacio y te haremos un boceto de lo posible." },
        ],
      },
      de: {
        title: "So planen Sie einen privaten Luxus-Wellnessbereich in Ihrer Villa",
        intro: "Ein guter Wellnessbereich zu Hause verbindet Wärme, Wasser und Ruhe: meist eine Sauna oder ein Hamam, eine kalte Dusche oder ein Tauchbecken und ein ruhiger Ort zum Entspannen, nah beieinander und als ein Projekt geplant, damit Abdichtung, Abläufe, Lüftung und Elektrik nur einmal geplant werden.",
        sections: [
          { h: "Beginnen Sie mit dem Ritual", p: "Überlegen Sie, welche Abfolge Sie möchten: Wärme, Abkühlung, Ruhe, Wiederholung. Die finnische Sauna gibt trockene Hitze, der Hamam sanften Dampf, ein Tauchbecken oder eine Regendusche schließt den Kreis. Die besten Wellnessbereiche verbinden alles mit wenigen Schritten." },
          { h: "Den Ort wählen", p: "Ein Keller, ein Poolhaus, ein Flügel der Villa oder ein Gartenpavillon können funktionieren. Achten Sie auf Platz für einen Technikraum, kurze Wege zu Pool oder Garten und Privatsphäre. Aussicht hilft: Eine Glaswand zum Meer oder Garten verändert das ganze Erlebnis." },
          { h: "Die Technik früh planen", p: "Nassräume brauchen vollständige Abdichtung und Abläufe, Saunen Zu- und Abluft, Dampfgeneratoren und Öfen eigene Stromkreise. Wer das plant, bevor die Wände stehen, bekommt einen Wellnessbereich, der trocken, leise und pflegeleicht bleibt." },
          { h: "Materialien und Licht", p: "Naturholz für die Sauna, Stein oder Mosaik für den Hamam, warmes indirektes Licht und eine gute Akustik. Im Mittelmeerklima wählen Sie Materialien, die Feuchtigkeit und Sonne vertragen, und leicht zu reinigende Oberflächen." },
          { h: "Ein Team für den ganzen Bereich", p: "Wir planen und bauen Saunen, Hamams, Hot Tubs und Pools und koordinieren die Renovierung darum herum, an der Costa del Sol und auf Mallorca. Erzählen Sie uns von Ihrem Raum, und wir skizzieren, was möglich ist." },
        ],
      },
      sv: {
        title: "Så planerar du en privat wellnessavdelning i lyxklass i din villa",
        intro: "En bra wellnessdel hemma kombinerar värme, vatten och vila: oftast en bastu eller hammam, en kalldusch eller ett kallbad och en lugn plats att vila på, placerade nära varandra och planerade som ett projekt så att tätning, avlopp, ventilation och el bara behöver planeras en gång.",
        sections: [
          { h: "Börja med ritualen", p: "Tänk på i vilken ordning du vill göra det: värme, avsvalning, vila, och sedan igen. En finsk bastu ger torr värme, en hammam mjuk ånga, och ett kallbad eller en regndusch avslutar varvet. De bästa wellnessdelarna låter dig gå mellan dem på några steg." },
          { h: "Välj plats", p: "En källare, ett poolhus, en flygel av villan eller en paviljong i trädgården kan alla fungera. Leta efter plats för ett teknikrum, nära väg till poolen eller trädgården, och avskildhet. Utsikt hjälper: en glasvägg mot havet eller trädgården förändrar hela upplevelsen." },
          { h: "Planera tekniken tidigt", p: "Våtrum behöver fullständig tätning och golvbrunnar; bastur behöver tilluft och frånluft; ånggeneratorer och aggregat behöver egna elgrupper. Att planera detta innan väggarna byggs är det som gör att en wellnessdel förblir torr, tyst och lätt att sköta." },
          { h: "Material och ljus", p: "Naturligt trä i bastun, sten eller mosaik i hammamen, varmt indirekt ljus och bra akustik. I medelhavsklimatet bör du välja material som tål fukt och sol, och ytor som är lätta att hålla rena." },
          { h: "Ett team för hela delen", p: "Vi ritar och bygger bastur, hammam, spabad och pooler, och samordnar renoveringen runt omkring, på Costa del Sol och på Mallorca. Berätta om ditt utrymme så skissar vi på vad som är möjligt." },
        ],
      },
    },
  },
  {
    slug: "best-hot-tubs-mediterranean",
    category: "spas",
    services: ["luxury-hot-tubs-marbella", "luxury-hot-tubs-mallorca"],
    text: {
      en: {
        title: "Best hot tubs for Mediterranean outdoor living",
        intro: "For a Mediterranean terrace or garden, the best hot tub is one that suits how many people will use it, stands up to strong sun, has a well-insulated cover for cool winter evenings, and can be delivered to where you want it. Size, insulation, UV-resistant materials and access matter more than the number of jets.",
        sections: [
          { h: "Size and seating", p: "A two- or three-seat spa suits a terrace or roof; a five- to seven-seat spa suits families and guests. Decide whether you want a lounger seat, and remember that a spa that is too big for its space never feels relaxing." },
          { h: "Sun and salt", p: "Strong UV and salt air are hard on cabinets, covers and steps. Choose a cabinet in a durable composite, a cover made for outdoor use and, ideally, some shade from a pergola or awning, which also makes the spa usable at midday." },
          { h: "Insulation and running costs", p: "The Mediterranean is warm, but winter evenings are cool and many people use their hot tub most from October to April. Full-foam insulation and a tight-fitting cover keep the water warm for little energy." },
          { h: "Access and installation", p: "Narrow streets, steep drives and roof terraces are common on the coast and on the islands. Check the route, the base and the electrical supply before you choose a model; we survey this for you before delivery." },
          { h: "Our selection", p: "We supply Aquavia Spa hot tubs, from compact models for terraces to the Exclusive and Signature lines, with steps, covers and pergolas. Visit our showrooms in Estepona and Palma to see them." },
        ],
      },
      es: {
        title: "Los mejores hot tubs para la vida al aire libre en el Mediterráneo",
        intro: "Para una terraza o un jardín mediterráneo, el mejor hot tub es el que se adapta al número de personas que lo usarán, resiste el sol intenso, tiene una cubierta bien aislada para las noches frescas de invierno y se puede llevar hasta donde lo quieres. El tamaño, el aislamiento, los materiales resistentes a los UV y el acceso importan más que el número de chorros.",
        sections: [
          { h: "Tamaño y asientos", p: "Un spa de dos o tres plazas encaja en una terraza o un ático; uno de cinco a siete, para familias e invitados. Decide si quieres tumbona, y recuerda que un spa demasiado grande para su espacio nunca resulta relajante." },
          { h: "Sol y salitre", p: "Los rayos UV y el salitre castigan los muebles, las cubiertas y las escaleras. Elige un mueble de composite resistente, una cubierta pensada para exterior y, si puedes, algo de sombra con una pérgola o un toldo, que además permite usar el spa a mediodía." },
          { h: "Aislamiento y consumo", p: "El Mediterráneo es cálido, pero las noches de invierno son frescas y muchas personas usan más su hot tub de octubre a abril. Un aislamiento completo de espuma y una cubierta ajustada mantienen el agua caliente con poca energía." },
          { h: "Acceso e instalación", p: "En la costa y en las islas son habituales las calles estrechas, las rampas empinadas y los áticos. Revisa el recorrido, la base y la instalación eléctrica antes de elegir modelo; nosotros lo comprobamos antes de la entrega." },
          { h: "Nuestra selección", p: "Suministramos hot tubs de Aquavia Spa, desde modelos compactos para terrazas hasta las líneas Exclusive y Signature, con escaleras, cubiertas y pérgolas. Visita nuestras exposiciones en Estepona y Palma para verlos." },
        ],
      },
      de: {
        title: "Die besten Hot Tubs für das Leben im Freien am Mittelmeer",
        intro: "Für eine Terrasse oder einen Garten am Mittelmeer ist der beste Hot Tub einer, der zur Zahl der Nutzer passt, starker Sonne standhält, eine gut gedämmte Abdeckung für kühle Winterabende hat und sich bis an seinen Platz liefern lässt. Größe, Dämmung, UV-beständige Materialien und Zugang zählen mehr als die Zahl der Düsen.",
        sections: [
          { h: "Größe und Sitzplätze", p: "Ein Whirlpool für zwei oder drei passt auf Terrasse oder Dach, einer für fünf bis sieben für Familie und Gäste. Entscheiden Sie, ob Sie eine Liege möchten, und bedenken Sie: Ein zu großer Whirlpool für seinen Platz wirkt nie entspannend." },
          { h: "Sonne und Salz", p: "Starke UV-Strahlung und salzige Luft setzen Verkleidung, Abdeckung und Treppen zu. Wählen Sie eine Verkleidung aus robustem Verbundmaterial, eine Abdeckung für draußen und möglichst etwas Schatten durch Pergola oder Markise, so ist der Whirlpool auch mittags nutzbar." },
          { h: "Dämmung und Betriebskosten", p: "Das Mittelmeer ist warm, doch die Winterabende sind kühl, und viele nutzen ihren Hot Tub am meisten von Oktober bis April. Eine Vollschaumdämmung und eine dicht schließende Abdeckung halten das Wasser mit wenig Energie warm." },
          { h: "Zugang und Installation", p: "Enge Straßen, steile Einfahrten und Dachterrassen sind an der Küste und auf den Inseln häufig. Prüfen Sie Weg, Untergrund und Stromanschluss, bevor Sie ein Modell wählen; wir prüfen das vor der Lieferung für Sie." },
          { h: "Unsere Auswahl", p: "Wir liefern Hot Tubs von Aquavia Spa, von kompakten Modellen für Terrassen bis zu den Linien Exclusive und Signature, mit Treppen, Abdeckungen und Pergolen. Besuchen Sie unsere Showrooms in Estepona und Palma." },
        ],
      },
      sv: {
        title: "Bästa spabaden för utomhusliv vid Medelhavet",
        intro: "För en terrass eller trädgård vid Medelhavet är det bästa spabadet ett som passar antalet användare, tål stark sol, har ett välisolerat lock för svala vinterkvällar och kan levereras dit du vill ha det. Storlek, isolering, UV-tåliga material och framkomlighet betyder mer än antalet munstycken.",
        sections: [
          { h: "Storlek och platser", p: "Ett spabad för två eller tre passar på en terrass eller ett tak; ett för fem till sju passar familjer och gäster. Bestäm om du vill ha en liggplats, och kom ihåg att ett spabad som är för stort för sin plats aldrig känns avkopplande." },
          { h: "Sol och salt", p: "Stark UV-strålning och salt luft sliter på ytterhölje, lock och trappsteg. Välj ett ytterhölje i tålig komposit, ett lock gjort för utomhusbruk och helst lite skugga från en pergola eller markis, vilket också gör spabadet användbart mitt på dagen." },
          { h: "Isolering och driftskostnad", p: "Medelhavet är varmt, men vinterkvällarna är svala och många använder sitt spabad mest från oktober till april. Helgjuten skumisolering och ett tätt lock håller vattnet varmt med lite energi." },
          { h: "Framkomlighet och installation", p: "Smala gator, branta uppfarter och takterrasser är vanliga på kusten och på öarna. Kontrollera vägen, underlaget och elanslutningen innan du väljer modell; vi går igenom det åt dig före leveransen." },
          { h: "Vårt urval", p: "Vi levererar spabad från Aquavia Spa, från kompakta modeller för terrasser till serierna Exclusive och Signature, med trappsteg, lock och pergolor. Besök våra showroom i Estepona och Palma för att se dem." },
        ],
      },
    },
  },
  {
    slug: "indoor-vs-outdoor-sauna-spain",
    category: "saunas-hammam",
    services: ["custom-sauna-marbella", "custom-sauna-mallorca"],
    text: {
      en: {
        title: "Indoor vs outdoor sauna in Spain",
        intro: "An indoor sauna is protected from the weather, close at hand all year and simpler to connect; an outdoor sauna saves space in the house, can have a view and becomes a garden feature, but needs a proper base, a weatherproof design and sometimes a licence. In Spain, both work well; the choice depends on your space and how you want to use it.",
        sections: [
          { h: "The case for indoors", p: "An indoor sauna is a few steps from the shower and the bedroom, is easy to use on a winter evening and is protected from sun and rain, so the wood ages slowly. It needs a room with ventilation, a water-tolerant floor and a dedicated power supply." },
          { h: "The case for outdoors", p: "An outdoor sauna by the pool or in the garden makes the sauna a destination, with a glass front towards the sea or the mountains. It keeps heat and humidity out of the house and suits villas with more garden than spare rooms." },
          { h: "Climate considerations", p: "Strong sun dries and greys exterior wood, and autumn storms test roofs and seals. Outdoors, choose thermo-treated or protected wood, a good roof and a raised base. Indoors, the main risk is moisture, so plan the exhaust and a vapour barrier." },
          { h: "Permits", p: "Indoor saunas are usually interior fit-outs. A new outdoor structure may need a licence or a declaración responsable, depending on its size and the municipality, and rural land has stricter rules." },
          { h: "Our advice", p: "If you have a spare room near a bathroom, indoors is often the simplest choice. If the garden or pool is where you live in summer, an outdoor sauna is hard to beat. We are happy to look at both options with you." },
        ],
      },
      es: {
        title: "Sauna interior o exterior en España",
        intro: "Una sauna interior está protegida de la intemperie, a mano todo el año y es más sencilla de conectar; una exterior ahorra espacio en casa, puede tener vistas y se convierte en protagonista del jardín, pero necesita una base adecuada, un diseño resistente a la intemperie y a veces licencia. En España funcionan bien las dos; la elección depende de tu espacio y de cómo quieras usarla.",
        sections: [
          { h: "A favor del interior", p: "Una sauna interior está a pocos pasos de la ducha y del dormitorio, es fácil de usar una noche de invierno y está protegida del sol y la lluvia, así que la madera envejece despacio. Necesita una estancia con ventilación, un suelo que tolere el agua y una línea eléctrica propia." },
          { h: "A favor del exterior", p: "Una sauna exterior junto a la piscina o en el jardín convierte la sauna en un destino, con frente de cristal hacia el mar o la montaña. Mantiene el calor y la humedad fuera de casa y encaja en villas con más jardín que habitaciones libres." },
          { h: "El clima", p: "El sol intenso seca y agrisa la madera exterior, y las tormentas de otoño ponen a prueba tejados y sellados. En exterior, elige madera termotratada o protegida, un buen tejado y una base elevada. En interior, el principal riesgo es la humedad: planifica la extracción y una barrera de vapor." },
          { h: "Licencias", p: "Las saunas interiores suelen ser obras de acondicionamiento. Una nueva construcción exterior puede necesitar licencia o declaración responsable, según su tamaño y el municipio, y el suelo rústico tiene normas más estrictas." },
          { h: "Nuestro consejo", p: "Si tienes una habitación libre cerca de un baño, el interior suele ser lo más sencillo. Si en verano vives en el jardín o junto a la piscina, una sauna exterior es difícil de superar. Estaremos encantados de estudiar ambas opciones contigo." },
        ],
      },
      de: {
        title: "Innensauna oder Außensauna in Spanien?",
        intro: "Eine Innensauna ist wettergeschützt, das ganze Jahr nah und einfacher anzuschließen; eine Außensauna spart Platz im Haus, kann Aussicht haben und wird zum Blickfang im Garten, braucht aber ein ordentliches Fundament, eine wetterfeste Bauweise und manchmal eine Genehmigung. In Spanien funktioniert beides gut; die Wahl hängt von Ihrem Platz und Ihrer Nutzung ab.",
        sections: [
          { h: "Was für innen spricht", p: "Eine Innensauna liegt wenige Schritte von Dusche und Schlafzimmer entfernt, ist an Winterabenden bequem nutzbar und vor Sonne und Regen geschützt, das Holz altert langsam. Sie braucht einen Raum mit Lüftung, einen wasserfesten Boden und einen eigenen Stromanschluss." },
          { h: "Was für draußen spricht", p: "Eine Außensauna am Pool oder im Garten macht die Sauna zum Ziel, mit Glasfront zum Meer oder zu den Bergen. Sie hält Hitze und Feuchtigkeit aus dem Haus und passt zu Villen mit mehr Garten als freien Zimmern." },
          { h: "Das Klima", p: "Starke Sonne trocknet und vergraut Außenholz, Herbststürme prüfen Dächer und Dichtungen. Draußen wählen Sie Thermoholz oder geschütztes Holz, ein gutes Dach und ein erhöhtes Fundament. Drinnen ist Feuchtigkeit das Hauptrisiko: Planen Sie Abluft und Dampfsperre." },
          { h: "Genehmigungen", p: "Innensaunen sind meist Innenausbau. Ein neuer Baukörper im Freien kann je nach Größe und Gemeinde eine Genehmigung oder eine declaración responsable erfordern, auf rustikalem Land gelten strengere Regeln." },
          { h: "Unser Rat", p: "Haben Sie ein freies Zimmer nahe einem Bad, ist innen oft die einfachste Lösung. Leben Sie im Sommer im Garten oder am Pool, ist eine Außensauna kaum zu schlagen. Wir sehen uns gern beide Möglichkeiten mit Ihnen an." },
        ],
      },
      sv: {
        title: "Inomhus- eller utomhusbastu i Spanien?",
        intro: "En inomhusbastu är skyddad mot vädret, nära till hands året runt och enklare att ansluta; en utomhusbastu sparar plats i huset, kan få utsikt och blir ett blickfång i trädgården, men behöver en ordentlig grund, en väderbeständig konstruktion och ibland tillstånd. I Spanien fungerar båda bra; valet beror på ditt utrymme och hur du vill använda den.",
        sections: [
          { h: "Det som talar för inomhus", p: "En inomhusbastu ligger några steg från duschen och sovrummet, är lätt att använda en vinterkväll och skyddas mot sol och regn, så att träet åldras långsamt. Den behöver ett rum med ventilation, ett golv som tål vatten och en egen elanslutning." },
          { h: "Det som talar för utomhus", p: "En utomhusbastu vid poolen eller i trädgården gör bastun till ett mål i sig, med glasfront mot havet eller bergen. Den håller värme och fukt borta från huset och passar villor med mer trädgård än lediga rum." },
          { h: "Klimatet", p: "Stark sol torkar och grånar trä utomhus, och höststormar sätter tak och tätningar på prov. Utomhus väljer du värmebehandlat eller skyddat trä, ett bra tak och en upphöjd grund. Inomhus är fukten den största risken, så planera frånluft och ångspärr." },
          { h: "Tillstånd", p: "Inomhusbastur räknas oftast som inredningsåtgärder. En ny byggnad utomhus kan kräva tillstånd eller en declaración responsable, beroende på storlek och kommun, och på landsbygdsmark är reglerna strängare." },
          { h: "Vårt råd", p: "Har du ett ledigt rum nära ett badrum är inomhus ofta det enklaste valet. Är trädgården eller poolen där du lever på sommaren är en utomhusbastu svår att slå. Vi tittar gärna på båda alternativen tillsammans med dig." },
        ],
      },
    },
  },
  {
    slug: "luxury-villa-renovation-mallorca",
    services: ["villa-renovation-mallorca", "swimming-pool-construction-mallorca"],
    text: {
      en: {
        title: "Planning a luxury villa renovation in Mallorca",
        intro: "Start early, check the licence your project needs with the town hall, plan around the summer season, and give one team responsibility for the work. In Mallorca, licences, island logistics and seasonal limits on building work in tourist areas often decide the timeline more than the work itself.",
        sections: [
          { h: "Define what you want to change", p: "Make a list of what matters most: a new pool area, a home spa, bathrooms, terraces, outdoor kitchen. Decide what must be finished by a certain date and what can follow later. This makes it much easier to get comparable offers." },
          { h: "Licences and land", p: "Interior and minor works often need a declaración responsable or a minor-works licence; structural changes, extensions and new pools need a project and a building licence. Rules differ between municipalities and are stricter on rural land (suelo rústico) and in protected areas. An architect who knows the municipality is worth the fee." },
          { h: "Timing on the island", p: "Several Mallorcan municipalities restrict noisy building work in tourist areas during the summer months. Materials often come by ferry from the mainland. Plan the main works for autumn, winter and spring, and order long-lead items early." },
          { h: "Managing from abroad", p: "If you are not on the island, choose a team that gives you one contact, regular photo updates and a clear schedule, and that coordinates the trades on site. Agree in advance how changes are priced and approved." },
          { h: "Build in wellness from the start", p: "A renovation is the best moment to add a sauna, a hammam, a cold plunge or a renovated pool, because waterproofing, drainage and power can be planned in once. We design and build these as part of the project from our office in Palma." },
        ],
      },
      es: {
        title: "Cómo planificar la reforma de una villa de lujo en Mallorca",
        intro: "Empieza pronto, consulta en el ayuntamiento qué licencia necesita tu proyecto, planifica en torno a la temporada de verano y da a un solo equipo la responsabilidad de la obra. En Mallorca, las licencias, la logística de la isla y las limitaciones de obra en zonas turísticas en temporada suelen marcar el calendario más que la propia obra.",
        sections: [
          { h: "Define qué quieres cambiar", p: "Haz una lista de lo que más importa: nueva zona de piscina, un spa en casa, baños, terrazas, cocina exterior. Decide qué debe estar terminado en una fecha concreta y qué puede venir después. Así es mucho más fácil conseguir ofertas comparables." },
          { h: "Licencias y tipo de suelo", p: "Las obras interiores y menores suelen necesitar declaración responsable o licencia de obra menor; los cambios estructurales, ampliaciones y piscinas nuevas requieren proyecto y licencia de obra mayor. Las normas cambian entre municipios y son más estrictas en suelo rústico y zonas protegidas. Un arquitecto que conozca el municipio vale lo que cuesta." },
          { h: "Los plazos en la isla", p: "Varios municipios de Mallorca limitan las obras ruidosas en zonas turísticas durante los meses de verano. Los materiales suelen llegar en ferry desde la península. Planifica la obra principal para otoño, invierno y primavera, y encarga pronto lo que tenga plazos largos." },
          { h: "Gestionar desde el extranjero", p: "Si no estás en la isla, elige un equipo que te dé un solo interlocutor, actualizaciones periódicas con fotos y un calendario claro, y que coordine los gremios en obra. Acordad de antemano cómo se valoran y aprueban los cambios." },
          { h: "Integra el wellness desde el principio", p: "Una reforma es el mejor momento para añadir una sauna, un hammam, agua fría o renovar la piscina, porque la impermeabilización, los desagües y la electricidad se planifican una sola vez. Lo diseñamos y construimos como parte del proyecto desde nuestra oficina de Palma." },
        ],
      },
      de: {
        title: "Die Renovierung einer Luxusvilla auf Mallorca planen",
        intro: "Fangen Sie früh an, klären Sie mit dem Rathaus, welche Genehmigung Ihr Projekt braucht, planen Sie um die Sommersaison herum und geben Sie einem Team die Verantwortung. Auf Mallorca bestimmen Genehmigungen, Insellogistik und saisonale Baubeschränkungen in Urlaubsgebieten den Zeitplan oft stärker als die Arbeiten selbst.",
        sections: [
          { h: "Festlegen, was sich ändern soll", p: "Schreiben Sie auf, was am wichtigsten ist: neuer Poolbereich, Home-Spa, Bäder, Terrassen, Außenküche. Entscheiden Sie, was zu einem bestimmten Termin fertig sein muss und was später folgen kann. So lassen sich Angebote viel besser vergleichen." },
          { h: "Genehmigungen und Grundstück", p: "Innen- und kleinere Arbeiten brauchen oft eine declaración responsable oder eine kleine Baugenehmigung; bauliche Änderungen, Erweiterungen und neue Pools ein Projekt und eine Baugenehmigung. Die Regeln unterscheiden sich je nach Gemeinde und sind auf rustikalem Land (suelo rústico) und in Schutzgebieten strenger. Ein Architekt, der die Gemeinde kennt, ist sein Honorar wert." },
          { h: "Zeitplanung auf der Insel", p: "Mehrere Gemeinden auf Mallorca schränken laute Bauarbeiten in Urlaubsgebieten in den Sommermonaten ein. Material kommt oft per Fähre vom Festland. Planen Sie die Hauptarbeiten für Herbst, Winter und Frühjahr und bestellen Sie Teile mit langer Lieferzeit früh." },
          { h: "Aus dem Ausland steuern", p: "Wenn Sie nicht auf der Insel sind, wählen Sie ein Team mit einem Ansprechpartner, regelmäßigen Fotoberichten und klarem Zeitplan, das die Gewerke vor Ort koordiniert. Vereinbaren Sie vorab, wie Änderungen bepreist und freigegeben werden." },
          { h: "Wellness von Anfang an einplanen", p: "Eine Renovierung ist der beste Moment für Sauna, Hamam, Tauchbecken oder einen sanierten Pool, weil Abdichtung, Abläufe und Strom nur einmal geplant werden. Wir planen und bauen das als Teil des Projekts aus unserem Büro in Palma." },
        ],
      },
      sv: {
        title: "Planera renoveringen av en lyxvilla på Mallorca",
        intro: "Börja tidigt, ta reda på hos kommunen vilket tillstånd ditt projekt kräver, planera runt sommarsäsongen och ge ett team ansvaret för arbetet. På Mallorca är det ofta tillstånden, logistiken på ön och säsongsbegränsningarna för byggarbeten i turistområden som styr tidsplanen, mer än själva arbetet.",
        sections: [
          { h: "Bestäm vad du vill ändra", p: "Skriv ned det som är viktigast: ett nytt poolområde, ett hemmaspa, badrum, terrasser, ett utekök. Bestäm vad som måste vara klart till ett visst datum och vad som kan komma senare. Det gör det mycket lättare att få jämförbara offerter." },
          { h: "Tillstånd och markslag", p: "Invändiga och mindre arbeten kräver ofta en declaración responsable eller ett mindre bygglov; konstruktionsändringar, tillbyggnader och nya pooler kräver ett projekt och bygglov. Reglerna skiljer sig mellan kommuner och är strängare på landsbygdsmark (suelo rústico) och i skyddade områden. En arkitekt som känner kommunen är värd sitt arvode." },
          { h: "Tidsplanen på ön", p: "Flera kommuner på Mallorca begränsar bullriga byggarbeten i turistområden under sommarmånaderna. Material kommer ofta med färja från fastlandet. Planera huvuddelen av arbetet till hösten, vintern och våren, och beställ det som har lång leveranstid i god tid." },
          { h: "Styra projektet från utlandet", p: "Om du inte är på ön, välj ett team som ger dig en kontaktperson, regelbundna uppdateringar med foton och en tydlig tidsplan, och som samordnar hantverkarna på plats. Kom överens i förväg om hur ändringar prissätts och godkänns." },
          { h: "Planera in wellness från början", p: "En renovering är det bästa tillfället att lägga till en bastu, en hammam, ett kallbad eller att renovera poolen, eftersom tätning, avlopp och el bara behöver planeras en gång. Vi ritar och bygger detta som en del av projektet från vårt kontor i Palma." },
        ],
      },
    },
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
