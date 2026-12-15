import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { ContactButtons } from "@/components/ContactButtons";
import { MaintenancePlans } from "@/components/MaintenancePlans";
import Image from "next/image";
import Link from "next/link";
import { hasContent, regions, servicePageFor, services, type Region } from "@/data/services";
import { hasLocale, href, pick, type Localized } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { services } = await getDictionary(lang);
  return pageMetadata({ lang, path: "/services", title: services.title, description: services.intro });
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const s = dict.services;
  const whatWeDo: Localized = { en: "What we do", es: "Lo que hacemos", sv: "Det här gör vi", de: "Was wir machen", fr: "Ce que nous faisons", ru: "Что мы делаем" };
  const howWeWork: Localized = { en: "How we work", es: "Cómo trabajamos", sv: "Så arbetar vi", de: "So arbeiten wir", fr: "Notre méthode", ru: "Как мы работаем" };

  return (
    <>
      <PageHero eyebrow={dict.nav.services} title={s.title} intro={s.intro} image="/products/aquavia/hot-tub-kora/4.webp" />
      {/* ---------- The five services, each with its local pages (src/data/services.ts) ---------- */}
      <section className="mx-auto max-w-[90rem] px-5 pt-20 md:px-8 md:pt-28">
        <p data-reveal="up" className="eyebrow">{pick(whatWeDo, lang)}</p>
        <div className="mt-8 border-t border-line">
          {services.map((sv) => (
            <section key={sv.key} id={sv.key} data-reveal="up" className="grid scroll-mt-28 gap-6 border-b border-line py-12 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-5">
                <h2 className="font-serif text-4xl text-navy md:text-5xl">{pick(sv.name, lang)}</h2>
                <p className="mt-5 max-w-md leading-relaxed text-navy/70">{pick(sv.text, lang)}</p>
                <ul className="mt-6 flex flex-wrap gap-3">
                  {hasContent(lang) &&
                    (Object.keys(regions) as Region[]).map((r) => {
                      const page = servicePageFor(sv.key, r);
                      return page ? (
                        <li key={r}>
                          <Link href={href(lang, `/services/${page.slug}`)} className="btn btn-outline">
                            {regions[r].name} <span className="arrow">→</span>
                          </Link>
                        </li>
                      ) : null;
                    })}
                  {sv.category && (
                    <li>
                      <Link href={href(lang, `/products/${sv.category}`)} className="link-line inline-block py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-navy">
                        {dict.guides.seeProducts} →
                      </Link>
                    </li>
                  )}
                </ul>
              </div>
              {sv.image && (
                <div className="relative h-64 overflow-hidden md:col-span-6 md:col-start-7 md:h-80">
                  <Image src={sv.image} alt={pick(sv.name, lang)} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
                </div>
              )}
            </section>
          ))}
        </div>
      </section>

      {/* ---------- Pool & spa maintenance plans (src/data/maintenance.ts) ---------- */}
      <MaintenancePlans lang={lang} dict={dict} />

      <section className="mx-auto max-w-[90rem] px-5 py-20 md:px-8 md:py-28">
        <p data-reveal="up" className="eyebrow mb-8">{pick(howWeWork, lang)}</p>
        <ol className="border-t border-line">
          {s.steps.map((step, i) => (
            <li key={step.title} data-reveal="up" style={{ "--d": `${i * 70}ms` } as React.CSSProperties} className="grid gap-4 border-b border-line py-10 md:grid-cols-12 md:gap-10">
              <span className="font-serif text-4xl italic text-brass md:col-span-2">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="font-serif text-3xl text-navy md:col-span-4 md:text-4xl">{step.title}</h2>
              <p className="leading-relaxed text-navy/70 md:col-span-5 md:col-start-8">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-24 md:grid-cols-12 md:px-8 md:py-28">
          <h2 data-reveal="up" className="font-serif text-5xl leading-[1] md:col-span-7 md:text-6xl">{s.ctaTitle}</h2>
          <div data-reveal="up" className="md:col-span-4 md:col-start-9">
            <p className="leading-relaxed text-white/70">{s.ctaText}</p>
            <ContactButtons dict={dict.contact} mode="consultation" className="mt-8" dark />
          </div>
        </div>
      </section>
    </>
  );
}
