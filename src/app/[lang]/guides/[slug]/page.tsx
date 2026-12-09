import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { ContactButtons } from "@/components/ContactButtons";
import { articles, getArticle } from "@/data/articles";
import { guideSlugs, type GuideSlug } from "@/data/content";
import { contentLocales, getServicePage, hasContent, serviceLabels } from "@/data/services";
import { hasLocale, href, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { articleJsonLd, jsonLdHtml, pageMetadata } from "@/lib/seo";

const isGuide = (s: string): s is GuideSlug => (guideSlugs as readonly string[]).includes(s);

// Two kinds of guide: the buying guides (text in the dictionaries, every language) and the
// Q&A articles (src/data/articles.ts, only in contentLocales).
const articleFor = (lang: Locale, slug: string) => (hasContent(lang) ? getArticle(slug) : undefined);

export const generateStaticParams = () => [
  ...locales.flatMap((lang) => guideSlugs.map((slug) => ({ lang, slug }))),
  ...contentLocales.flatMap((lang) => articles.map((a) => ({ lang, slug: a.slug }))),
];

export async function generateMetadata({ params }: PageProps<"/[lang]/guides/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const article = articleFor(lang, slug);
  if (article && hasContent(lang)) {
    const t = article.text[lang];
    return pageMetadata({ lang, path: `/guides/${slug}`, title: t.title, description: t.intro, available: contentLocales });
  }
  if (!isGuide(slug)) return {};
  const g = (await getDictionary(lang)).guides.items[slug];
  return pageMetadata({ lang, path: `/guides/${slug}`, title: g.title, description: g.intro });
}

export default async function GuidePage({ params }: PageProps<"/[lang]/guides/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const article = articleFor(lang, slug);
  if (article && hasContent(lang)) return <ArticlePage lang={lang} slug={slug} />;
  if (!isGuide(slug)) notFound();
  const dict = await getDictionary(lang);
  const g = dict.guides.items[slug];

  return (
    <>
      <PageHero eyebrow={dict.guides.title} title={g.title} intro={g.intro} />
      <article className="mx-auto max-w-[90rem] px-5 pb-28 md:px-8">
        <div className="border-t border-line">
          {g.sections.map((s) => (
            <section key={s.h} data-reveal="up" className="grid gap-4 border-b border-line py-10 md:grid-cols-12 md:gap-10">
              <h2 className="font-serif text-3xl text-navy md:col-span-4">{s.h}</h2>
              <p className="max-w-2xl leading-relaxed text-navy/75 md:col-span-7 md:col-start-6">{s.p}</p>
            </section>
          ))}
        </div>
        <Link href={href(lang, `/products/${slug}`)} className="btn btn-primary mt-14">
          {dict.guides.seeProducts} <span className="arrow">→</span>
        </Link>
      </article>

      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-24 md:grid-cols-12 md:px-8 md:py-28">
          <h2 data-reveal="up" className="font-serif text-5xl leading-[1] md:col-span-7 md:text-6xl">{dict.guides.ctaTitle}</h2>
          <div data-reveal="up" className="md:col-span-4 md:col-start-9">
            <p className="leading-relaxed text-white/70">{dict.guides.ctaText}</p>
            <ContactButtons dict={dict.contact} mode="consultation" className="mt-8" dark />
          </div>
        </div>
      </section>
    </>
  );
}

async function ArticlePage({ lang, slug }: { lang: (typeof contentLocales)[number]; slug: string }) {
  const dict = await getDictionary(lang);
  const article = getArticle(slug)!;
  const t = article.text[lang];
  const L = serviceLabels[lang];
  const local = article.services.map(getServicePage).filter((p) => !!p);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(articleJsonLd({ lang, path: `/guides/${slug}`, title: t.title, description: t.intro })) }}
      />
      <PageHero eyebrow={dict.guides.title} title={t.title} />
      <article className="mx-auto max-w-[90rem] px-5 pb-28 md:px-8">
        {/* The short answer first: what readers, search engines and AI answers look for. */}
        <p data-reveal="up" className="max-w-4xl pb-14 font-serif text-2xl leading-snug text-navy md:text-3xl">{t.intro}</p>
        <div className="border-t border-line">
          {t.sections.map((s) => (
            <section key={s.h} data-reveal="up" className="grid gap-4 border-b border-line py-10 md:grid-cols-12 md:gap-10">
              <h2 className="font-serif text-3xl text-navy md:col-span-4">{s.h}</h2>
              <p className="max-w-2xl leading-relaxed text-navy/75 md:col-span-7 md:col-start-6">{s.p}</p>
            </section>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4">
          {local.map((p) => (
            <Link key={p.slug} href={href(lang, `/services/${p.slug}`)} className="link-line font-serif text-xl text-navy">
              {p.text[lang].title} →
            </Link>
          ))}
          {article.category && (
            <Link href={href(lang, `/products/${article.category}`)} className="btn btn-outline">
              {dict.guides.seeProducts} <span className="arrow">→</span>
            </Link>
          )}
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
