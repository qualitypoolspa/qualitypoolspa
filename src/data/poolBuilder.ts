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

const extrasHint: Localized = { en: "Choose as many as you like." };

const concrete: BuilderConfig = {
  product: { en: "Concrete pool" },
  titleStep: "size",
  steps: [
    {
      id: "size",
      title: { en: "Size" },
      kind: "choice",
      initial: "4x8",
      options: [
        { id: "3x6", length: 6, width: 3, label: { en: "3 × 6 m" }, note: { en: "Compact" } },
        { id: "3.5x7", length: 7, width: 3.5, label: { en: "3.5 × 7 m" }, note: { en: "Family" } },
        { id: "4x8", length: 8, width: 4, label: { en: "4 × 8 m" }, note: { en: "Classic" } },
        { id: "5x10", length: 10, width: 5, label: { en: "5 × 10 m" }, note: { en: "Large" } },
      ],
    },
    {
      id: "depth",
      title: { en: "Depth" },
      kind: "choice",
      initial: "1.4",
      options: [
        { id: "1.2", label: { en: "1.2 m" }, note: { en: "Relaxing and playing" } },
        { id: "1.4", label: { en: "1.4 m" }, note: { en: "Most popular" } },
        { id: "1.5", label: { en: "1.5 m" }, note: { en: "For swimming" } },
        { id: "slope", label: { en: "Sloping floor" }, note: { en: "Shallow to deep end" } },
      ],
    },
    {
      id: "stairs",
      title: { en: "Stairs" },
      kind: "choice",
      initial: "corner",
      options: [
        { id: "none", label: { en: "No stairs" }, note: { en: "Ladder entry" } },
        { id: "corner", label: { en: "Corner stairs" } },
        { id: "full-width", label: { en: "Full-width stairs" } },
        { id: "roman", label: { en: "Roman stairs" }, note: { en: "Rounded, centred" } },
      ],
    },
    {
      // Liner colours (Alkorplan 2010 plain and 3010 mosaic).
      id: "finish",
      title: { en: "Liner colour" },
      kind: "swatch",
      options: [
        { id: "white", label: { en: "White" }, hex: "#eef3f4" },
        { id: "sand", label: { en: "Beige / sand" }, hex: "#e5d8bd" },
        { id: "light-blue", label: { en: "Light blue" }, hex: "#9fd6ec" },
        { id: "blue", label: { en: "Blue" }, hex: "#3e8fd6" },
        { id: "turquoise", label: { en: "Turquoise" }, hex: "#22aeb8" },
        { id: "grey", label: { en: "Grey" }, hex: "#a8b0b4" },
        { id: "dark-grey", label: { en: "Dark grey" }, hex: "#4c555b" },
        { id: "mosaic", label: { en: "Mosaic (blue, grey or sand)" }, hex: "#5aa7c4" },
      ],
    },
    {
      id: "extras",
      title: { en: "Extras" },
      kind: "multi",
      hint: extrasHint,
      options: [
        { id: "slatted-cover", label: { en: "Automatic slatted cover" } },
        { id: "bubble-cover", label: { en: "Solar bubble cover" } },
        { id: "heat-pump", label: { en: "Heat pump" } },
        { id: "lighting", label: { en: "LED lighting" } },
        { id: "robot", label: { en: "Robotic cleaner" } },
        { id: "ladder", label: { en: "Ladder and handrails" } },
        { id: "shower", label: { en: "Solar shower" } },
        { id: "salt", label: { en: "Salt chlorination" } },
      ],
    },
  ],
};

// EP (expanded polystyrene) pools: lightweight, insulated, made to measure for terraces and roofs.
const ep: BuilderConfig = {
  product: { en: "EP pool" },
  titleStep: "size",
  steps: [
    {
      id: "placement",
      title: { en: "Where will it go?" },
      kind: "choice",
      options: [
        { id: "roof", label: { en: "Roof terrace" }, note: { en: "Penthouse or flat roof" } },
        { id: "terrace", label: { en: "Terrace or balcony" } },
        { id: "garden", label: { en: "Garden" }, note: { en: "Raised or sunken" } },
        { id: "indoor", label: { en: "Indoors" }, note: { en: "Basement, spa room" } },
      ],
    },
    {
      id: "size",
      title: { en: "Approximate size" },
      kind: "choice",
      initial: "2.5x4",
      options: [
        { id: "2x3", length: 3, width: 2, label: { en: "2 × 3 m" }, note: { en: "Plunge pool" } },
        { id: "2.5x4", length: 4, width: 2.5, label: { en: "2.5 × 4 m" }, note: { en: "Most popular" } },
        { id: "3x5", length: 5, width: 3, label: { en: "3 × 5 m" }, note: { en: "Room to swim a few strokes" } },
        { id: "custom", label: { en: "Custom size" }, note: { en: "Add your measurements below" } },
      ],
    },
    {
      id: "depth",
      title: { en: "Depth" },
      kind: "choice",
      initial: "1.2",
      options: [
        { id: "1.0", label: { en: "1.0 m" }, note: { en: "Lightest option" } },
        { id: "1.2", label: { en: "1.2 m" }, note: { en: "Relax and cool off" } },
        { id: "1.4", label: { en: "1.4 m" }, note: { en: "Standing depth" } },
        { id: "unsure", label: { en: "Not sure yet" }, note: { en: "We advise after the site check" } },
      ],
    },
    {
      id: "finish",
      title: { en: "Finish" },
      kind: "swatch",
      options: [
        { id: "tiles", label: { en: "Ceramic tiles" }, hex: "#4f8f99" },
        { id: "mosaic", label: { en: "Glass mosaic" }, hex: "#8fd0cf" },
        { id: "stone", label: { en: "Natural stone" }, hex: "#7f9a8c" },
        { id: "microcement", label: { en: "Microcement" }, hex: "#e7e4de" },
        { id: "liner", label: { en: "Reinforced liner" }, hex: "#9fd6ec" },
      ],
    },
    {
      id: "access",
      title: { en: "Access to the site" },
      kind: "choice",
      options: [
        { id: "ground", label: { en: "Ground level" } },
        { id: "lift", label: { en: "Lift or stairs" } },
        { id: "crane", label: { en: "Crane needed" }, note: { en: "Upper floors, narrow access" } },
        { id: "unsure", label: { en: "Not sure" } },
      ],
    },
    {
      id: "extras",
      title: { en: "Extras" },
      kind: "multi",
      hint: extrasHint,
      options: [
        { id: "heat-pump", label: { en: "Heat pump" } },
        { id: "jets", label: { en: "Massage jets" } },
        { id: "lighting", label: { en: "LED lighting" } },
        { id: "bench", label: { en: "Built-in bench or steps" } },
        { id: "overflow", label: { en: "Overflow edge" } },
        { id: "counter-current", label: { en: "Counter-current swim unit" } },
        { id: "cover", label: { en: "Cover" } },
        { id: "cladding", label: { en: "Outside cladding" }, note: { en: "Stone, tiles or wood" } },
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
  { id: "marbella", label: { en: "Marbella" } },
  { id: "costa-del-sol", label: { en: "Elsewhere on the Costa del Sol" } },
  { id: "mallorca", label: { en: "Mallorca" } },
  { id: "other", label: { en: "Other" } },
];

export const timeframes: Option[] = [
  { id: "asap", label: { en: "As soon as possible" } },
  { id: "3-months", label: { en: "Within 3 months" } },
  { id: "6-months", label: { en: "Within 6 months" } },
  { id: "exploring", label: { en: "Just exploring" } },
];
