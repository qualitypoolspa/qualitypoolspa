import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ContactButtons } from "@/components/ContactButtons";
import { MaintenancePlans } from "@/components/MaintenancePlans";
import { maintenanceText as t } from "@/data/maintenance";
import { hasLocale, pick } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/maintenance">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata({ lang, path: "/maintenance", title: pick(t.title, lang), description: pick(t.intro, lang) });
}

/** Pool and spa maintenance plans on a page of their own, in the main menu, so they are easy to find. */
export default async function MaintenancePage({ params }: PageProps<"/[lang]/maintenance">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <PageHero eyebrow={pick(t.eyebrow, lang)} title={pick(t.title, lang)} intro={pick(t.intro, lang)} image="/products/aquavia/hot-tub-kora/4.webp">
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[11px] font-semibold uppercase tracking-[0.18em]">
          <Link href="#spa" className="link-line">{pick(t.spaTitle, lang)} ↓</Link>
          <Link href="#pool" className="link-line">{pick(t.poolTitle, lang)} ↓</Link>
        </div>
      </PageHero>
      <MaintenancePlans lang={lang} dict={dict} heading={false} />

      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-24 md:grid-cols-12 md:px-8 md:py-28">
          <h2 data-reveal="up" className="font-serif text-5xl leading-[1] md:col-span-7 md:text-6xl">{dict.services.ctaTitle}</h2>
          <div data-reveal="up" className="md:col-span-4 md:col-start-9">
            <p className="leading-relaxed text-white/70">{dict.services.ctaText}</p>
            <ContactButtons dict={dict.contact} mode="consultation" className="mt-8" dark />
          </div>
        </div>
      </section>
    </>
  );
}
