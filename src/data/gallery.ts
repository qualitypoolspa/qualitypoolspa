import type { Localized } from "@/i18n/config";
import type { CategorySlug } from "./categories";

export type GalleryItem = {
  id: string;
  category: CategorySlug;
  title: Localized;
  location?: string;
  /** Path under /public, e.g. "/gallery/marbella-spa.jpg". Missing = placeholder tile. */
  image?: string;
  /** [width, height] of the image, used for sizing. Defaults to 4:3. */
  size?: [number, number];
  sample?: boolean;
};

// To add a project: drop the photo in /public/gallery and add an entry here.
// TODO(client): add the town for each project (shown under the title).
export const gallery: GalleryItem[] = [
  { id: "garden-pool-overview", category: "concrete-pools", title: { en: "Raised garden pool with porcelain cladding" }, image: "/gallery/garden-pool-overview.webp", size: [1600, 1200] },
  { id: "garden-pool-water", category: "concrete-pools", title: { en: "Raised garden pool: crystal-clear water" }, image: "/gallery/garden-pool-water.webp", size: [1200, 1600] },
  { id: "garden-pool-bench", category: "concrete-pools", title: { en: "Raised garden pool with built-in bench" }, image: "/gallery/garden-pool-bench.webp", size: [1200, 1600] },
  { id: "garden-pool-jets", category: "concrete-pools", title: { en: "Raised garden pool with massage jets" }, image: "/gallery/garden-pool-jets.webp", size: [1200, 1600] },
  { id: "garden-pool-deck", category: "concrete-pools", title: { en: "Composite deck hiding the plant room" }, image: "/gallery/garden-pool-deck.webp", size: [1200, 1600] },
  { id: "overflow-pool-garden", category: "concrete-pools", title: { en: "Tiled overflow pool in a palm garden" }, image: "/gallery/overflow-pool-garden.webp", size: [1200, 1600] },
  { id: "overflow-pool-steps", category: "concrete-pools", title: { en: "Overflow pool with tiled steps" }, image: "/gallery/overflow-pool-steps.webp", size: [1200, 1600] },
  { id: "overflow-pool-channel", category: "concrete-pools", title: { en: "Overflow edge and balancing channel" }, image: "/gallery/overflow-pool-channel.webp", size: [1200, 1600] },
  { id: "overflow-pool-edge", category: "concrete-pools", title: { en: "Overflow pool: glazed tile finish" }, image: "/gallery/overflow-pool-edge.webp", size: [1200, 1600] },
  { id: "rooftop-pool-bench", category: "concrete-pools", title: { en: "Rooftop pool with sun bench and steps" }, image: "/gallery/rooftop-pool-bench.webp", size: [1600, 1200] },
  { id: "rooftop-pool-steps", category: "concrete-pools", title: { en: "Rooftop pool with sea views" }, image: "/gallery/rooftop-pool-steps.webp", size: [1200, 1600] },
  { id: "rooftop-pool-interior", category: "concrete-pools", title: { en: "Rooftop pool: stone tiles and seating" }, image: "/gallery/rooftop-pool-interior.webp", size: [1200, 1600] },
  { id: "rooftop-pool-above", category: "concrete-pools", title: { en: "Rooftop pool seen from above" }, image: "/gallery/rooftop-pool-above.webp", size: [1200, 1600] },
  { id: "plunge-pool-terrace", category: "concrete-pools", title: { en: "Plunge pool on a covered terrace" }, image: "/gallery/plunge-pool-terrace.webp", size: [1200, 1600] },
  { id: "plunge-pool-view", category: "concrete-pools", title: { en: "Plunge pool with mosaic finish" }, image: "/gallery/plunge-pool-view.webp", size: [1200, 1600] },
  { id: "rooftop-spa", category: "spas", title: { en: "Hot tub installed on a roof terrace" }, image: "/gallery/rooftop-spa.webp", size: [1200, 1600] },
];
