import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { ContactButtons } from "@/components/ContactButtons";
import { getArticle } from "@/data/articles";
import { contentLocales, getServicePage, hasContent, regionLabel, regions, serviceLabels, servicePages, services } from "@/data/services";
import { hasLocale, href, pick } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { faqJsonLd, jsonLdHtml, pageMetadata, serviceJsonLd } from "@/lib/seo";

// Local service pages, e.g. /en/services/custom-sauna-marbella. Content: src/data/services.ts.
export const generateStaticParams = () =>
  contentLocales.flatMap((lang) => servicePages.map((p) => ({ lang, slug: p.slug })));

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const page = getServicePage(slug);
  if (!hasLocale(lang) || !hasContent(lang) || !page) return {};
  const t = page.text[lang];
  return pageMetadata({
    lang,
    path: `/services/${slug}`,
    title: t.title,
    description: t.intro,
    available: contentLocales,
    ...(page.image ? { image: { url: page.image } } : {}),
  });
}

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang, slug } = await params;
  const page = getServicePage(slug);
  if (!hasLocale(lang) || !hasContent(lang) || !page) notFound();
  const dict = await getDictionary(lang);
  const t = page.text[lang];
  const L = serviceLabels[lang];
  const region = regions[page.region];
  const label = (s: string) => regionLabel(lang, page.region, s);
  const others = servicePages.filter((p) => p.region === page.region && p.slug !== page.slug);
  const guides = page.guides.map(getArticle).filter((a) => !!a);
  const path = `/services/${slug}`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(serviceJsonLd({ lang, path, name: t.title, description: t.intro, areas: region.areas })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(t.faq)) }} />

      <PageHero eyebrow={label(L.eyebrow)} title={t.title} intro={t.intro} image={page.image}>
        <Link href={href(lang, "/contact")} className={`btn mt-10 ${page.image ? "btn-light" : "btn-primary"}`}>
          {L.consult} <span className="arrow">→</span>
        </Link>
      </PageHero>

      <article className="mx-auto max-w-[90rem] px-5 py-20 md:px-8 md:py-28">
        <div className="border-t border-line">
          {t.sections.map((s) => (
            <section key={s.h} data-reveal="up" className="grid gap-4 border-b border-line py-10 md:grid-cols-12 md:gap-10">
              <h2 className="font-serif text-3xl text-navy md:col-span-4">{s.h}</h2>
              <p className="max-w-2xl leading-relaxed text-navy/75 md:col-span-7 md:col-start-6">{s.p}</p>
            </section>
          ))}
        </div>

        <section data-reveal="up" className="mt-20 grid gap-6 md:grid-cols-12 md:gap-10">
          <h2 className="font-serif text-3xl text-navy md:col-span-4">{label(L.areas)}</h2>
          <div className="md:col-span-7 md:col-start-6">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-navy/75">
              {region.areas.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-navy/55">{L.offices}</p>
          </div>
        </section>

        <section data-reveal="up" className="mt-20">
          <h2 className="font-serif text-4xl text-navy md:text-5xl">{L.faq}</h2>
          <dl className="mt-10 border-t border-line">
            {t.faq.map((f) => (
              <div key={f.q} className="grid gap-3 border-b border-line py-8 md:grid-cols-12 md:gap-10">
                <dt className="font-serif text-2xl text-navy md:col-span-5">{f.q}</dt>
                <dd className="max-w-2xl leading-relaxed text-navy/75 md:col-span-6 md:col-start-7">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-20 grid gap-12 md:grid-cols-2">
          {guides.length > 0 && (
            <section data-reveal="up">
              <p className="eyebrow">{L.guides}</p>
              <ul className="mt-5 space-y-3">
                {guides.map((g) => (
                  <li key={g.slug}>
                    <Link href={href(lang, `/guides/${g.slug}`)} className="link-line font-serif text-xl text-navy">
                      {g.text[lang].title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section data-reveal="up">
            <p className="eyebrow">{label(L.more)}</p>
            <ul className="mt-5 space-y-3">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link href={href(lang, `/services/${p.slug}`)} className="link-line font-serif text-xl text-navy">
                    {pick(services.find((s) => s.key === p.service)!.name, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-24 md:grid-cols-12 md:px-8 md:py-28">
          <h2 data-reveal="up" className="font-serif text-5xl leading-[1] md:col-span-7 md:text-6xl">{L.ctaTitle}</h2>
          <div data-reveal="up" className="md:col-span-4 md:col-start-9">
            <p className="leading-relaxed text-white/70">{L.ctaText}</p>
            <ContactButtons dict={dict.contact} mode="consultation" className="mt-8" dark />
          </div>
        </div>
      </section>
    </>
  );
}
