import { GalleryGrid, type GalleryTile } from "@/components/GalleryGrid";
import type { Dictionary } from "@/i18n/dictionaries";

/** The client's own EP pool projects (gallery photos in the ep-pools category), shown on the EP pools page. */
export function EpPoolsProjects({ t, labels, tiles }: { t: Dictionary["epPools"]["projects"]; labels: Dictionary["gallery"]; tiles: GalleryTile[] }) {
  if (!tiles.length) return null;
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-[90rem] px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p data-reveal="up" className="eyebrow">{t.eyebrow}</p>
            <h2 data-reveal="up" className="mt-4 font-serif text-4xl leading-[1.05] text-navy md:text-5xl">{t.title}</h2>
          </div>
          <p data-reveal="up" className="leading-relaxed text-navy/70 md:col-span-4 md:col-start-9">{t.text}</p>
        </div>
        <div className="mt-10">
          <GalleryGrid
            items={tiles}
            filters={[]}
            columns={tiles.length === 4 ? 4 : 3}
            labels={{ all: labels.all, close: labels.close, prev: labels.prev, next: labels.next, sample: labels.sample }}
          />
        </div>
      </div>
    </section>
  );
}
