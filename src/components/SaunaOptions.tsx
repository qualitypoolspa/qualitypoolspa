import Image from "next/image";
import { ContactButtons } from "@/components/ContactButtons";
import type { Dictionary } from "@/i18n/dictionaries";

const indoorPhoto = "/products/harvia/urban-black-medium/2.webp";
const outdoorPhoto = "/site/outdoor-sauna.webp";
// The client's own saunas (more in the gallery).
const customPhoto = "/gallery/custom-sauna-arch.webp";
const customMore = ["/gallery/custom-sauna-wave-bench.webp", "/gallery/custom-sauna-dark-benches.webp"];
const outdoorMore = ["/gallery/outdoor-sauna-glass.webp", "/gallery/outdoor-sauna-garden.webp"];
// The client's own hammams (more in the gallery).
const hammamPhoto: string | undefined = "/gallery/hammam-pearl-interior.webp";
const hammamSectionPhoto = "/gallery/hammam-pearl-bench.webp";
const hammamMore = ["/gallery/hammam-mosaic-lit.webp", "/gallery/hammam-mosaic-benches.webp"];

type Option = { id: string; title: string; text: string; cta: string; image?: string };

/** A photo, or a warm stone-toned panel with the title when there is no photo yet. */
function OptionImage({ image, title, alt = "", sizes }: { image?: string; title: string; alt?: string; sizes: string }) {
  return image ? (
    <Image src={image} alt={alt} fill sizes={sizes} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
  ) : (
    <div className="absolute inset-0 flex items-end bg-gradient-to-br from-[#5b4a3f] via-[#8a7262] to-[#c9b39c] p-8">
      <span className="font-serif text-5xl text-white/85 md:text-6xl">{title}</span>
    </div>
  );
}

/**
 * The ways in to the sauna page: indoor cabins (the list below), and outdoor saunas,
 * custom-made saunas and hammams (on request, in sections after the list).
 */
export function SaunaOptions({ t, count }: { t: Dictionary["saunaOptions"]; count: number }) {
  const options: Option[] = [
    { id: "indoor", title: t.indoor, text: t.indoorText, cta: t.indoorCta.replace("{n}", String(count)), image: indoorPhoto },
    { id: "outdoor", title: t.outdoor, text: t.outdoorText, cta: t.outdoorCta, image: outdoorPhoto },
    { id: "custom", title: t.custom, text: t.customText, cta: t.customCta, image: customPhoto },
    { id: "hammam", title: t.hammam, text: t.hammamText, cta: t.hammamCta, image: hammamPhoto },
  ];
  return (
    <div className="mb-20 md:mb-28">
      <h2 data-reveal="up" className="font-serif text-4xl leading-[1.05] text-navy md:text-6xl">
        {t.title}
      </h2>
      <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 md:gap-x-8">
        {options.map((o) => (
          <a key={o.id} href={`#${o.id}`} data-reveal="up" className="group block">
            <div className="relative aspect-[4/3] overflow-hidden bg-sand">
              <OptionImage image={o.image} title={o.title} sizes="(min-width: 768px) 45vw, 100vw" />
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

/** One option offered on request: photo, text and contact buttons. */
function OnRequest({
  id, eyebrow, title, body, image, alt, more, contact, flip, dark,
}: { id: string; eyebrow: string; title: string; body: string; image?: string; alt: string; more?: string[]; contact: Dictionary["contact"]; flip?: boolean; dark?: boolean }) {
  return (
    <section id={id} className={`scroll-mt-24 ${dark ? "bg-ink text-white" : "bg-sand text-navy"}`}>
      <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-20 md:grid-cols-2 md:gap-16 md:px-8 md:py-28">
        <div data-reveal="up" className={`relative aspect-[4/3] overflow-hidden ${flip ? "md:order-2" : ""}`}>
          <OptionImage image={image} title={eyebrow} alt={alt} sizes="(min-width: 768px) 45vw, 100vw" />
        </div>
        <div>
          <p data-reveal="up" className="eyebrow !text-[#c2a477]">{eyebrow}</p>
          <h2 data-reveal="up" className="mt-4 font-serif text-4xl leading-[1.05] md:text-6xl">
            {title}
          </h2>
          <p data-reveal="up" className={`mt-7 max-w-xl leading-relaxed ${dark ? "text-white/75" : "text-navy/75"}`}>
            {body}
          </p>
          <ContactButtons dict={contact} product={eyebrow} dark={dark} className="mt-10" />
          {more && (
            <div data-reveal="up" className="mt-10 grid grid-cols-2 gap-4">
              {more.map((src) => (
                <div key={src} className="relative aspect-[4/3] overflow-hidden">
                  <Image src={src} alt="" fill sizes="(min-width: 768px) 22vw, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Outdoor saunas, custom-made saunas and hammams: offered on request, after the indoor cabins. */
export function SaunasOnRequest({ t, contact }: { t: Dictionary["saunaOptions"]; contact: Dictionary["contact"] }) {
  return (
    <>
      <OnRequest id="outdoor" eyebrow={t.outdoor} title={t.outdoorTitle} body={t.outdoorBody} image={outdoorPhoto} alt={t.outdoorPhoto} more={outdoorMore} contact={contact} dark />
      <OnRequest id="custom" eyebrow={t.custom} title={t.customTitle} body={t.customBody} image={customPhoto} alt={t.customPhoto} more={customMore} contact={contact} flip />
      <OnRequest id="hammam" eyebrow={t.hammam} title={t.hammamTitle} body={t.hammamBody} image={hammamSectionPhoto} alt={t.hammamPhoto} more={hammamMore} contact={contact} dark />
    </>
  );
}
