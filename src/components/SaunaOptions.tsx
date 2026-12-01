import Image from "next/image";
import { ContactButtons } from "@/components/ContactButtons";
import type { Dictionary } from "@/i18n/dictionaries";

const indoorPhoto = "/products/harvia/urban-black-medium/2.webp";
const outdoorPhoto = "/site/outdoor-sauna.webp";

/** The two ways in to the sauna page: indoor cabins (the list below) and outdoor saunas (on request). */
export function SaunaOptions({ t, count }: { t: Dictionary["saunaOptions"]; count: number }) {
  const options = [
    { id: "indoor", title: t.indoor, text: t.indoorText, cta: t.indoorCta.replace("{n}", String(count)), image: indoorPhoto },
    { id: "outdoor", title: t.outdoor, text: t.outdoorText, cta: t.outdoorCta, image: outdoorPhoto },
  ];
  return (
    <div className="mb-20 md:mb-28">
      <h2 data-reveal="up" className="font-serif text-4xl leading-[1.05] text-navy md:text-6xl">
        {t.title}
      </h2>
      <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
        {options.map((o) => (
          <a key={o.id} href={`#${o.id}`} data-reveal="up" className="group block">
            <div className="relative aspect-[4/3] overflow-hidden bg-sand">
              <Image
                src={o.image}
                alt=""
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <h3 className="mt-6 font-serif text-3xl text-navy md:text-4xl">{o.title}</h3>
            <p className="mt-3 max-w-lg leading-relaxed text-navy/70">{o.text}</p>
            <span className="link-line mt-5 inline-block text-[11px] uppercase tracking-[0.2em] text-navy">
              {o.cta} <span className="arrow">↓</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

/** Outdoor saunas: offered on request until the models are in the catalogue. */
export function OutdoorSaunas({ t, contact }: { t: Dictionary["saunaOptions"]; contact: Dictionary["contact"] }) {
  return (
    <section id="outdoor" className="scroll-mt-24 bg-ink text-white">
      <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-20 md:grid-cols-2 md:gap-16 md:px-8 md:py-28">
        <div data-reveal="up" className="relative aspect-[4/3] overflow-hidden">
          <Image src={outdoorPhoto} alt={t.outdoorPhoto} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
        </div>
        <div>
          <p data-reveal="up" className="eyebrow !text-[#c2a477]">{t.outdoor}</p>
          <h2 data-reveal="up" className="mt-4 font-serif text-4xl leading-[1.05] md:text-6xl">
            {t.outdoorTitle}
          </h2>
          <p data-reveal="up" className="mt-7 max-w-xl leading-relaxed text-white/75">
            {t.outdoorBody}
          </p>
          <ContactButtons dict={contact} product={t.outdoor} dark className="mt-10" />
        </div>
      </div>
    </section>
  );
}
