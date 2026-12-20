import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { categories } from "@/data/categories";
import { articles } from "@/data/articles";
import { guideSlugs, locationSlugs } from "@/data/content";
import { contentLocales, servicePages } from "@/data/services";
import { locales } from "@/i18n/config";
import { getCatalog } from "@/lib/catalog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products } = await getCatalog();
  const paths = [
    "",
    "/products",
    "/gallery",
    "/services",
    "/maintenance",
    "/campaigns",
    "/terms",
    ...guideSlugs.map((g) => `/guides/${g}`),
    ...locationSlugs.map((l) => `/locations/${l}`),
    "/about",
    "/contact",
    ...categories.map((c) => `/products/${c.slug}`),
    ...products.map((p) => `/products/${p.category}/${p.slug}`),
  ];
  // Local service pages and Q&A guides, only in the languages they are written in.
  const contentPaths = [...servicePages.map((p) => `/services/${p.slug}`), ...articles.map((a) => `/guides/${a.slug}`)];
  // Each page lists its other language versions, so search engines show the right one.
  const entries = (langs: readonly string[], list: string[]) => {
    const languages = (p: string) => Object.fromEntries(langs.map((l) => [l, `${site.url}/${l}${p}`]));
    return langs.flatMap((l) => list.map((p) => ({ url: `${site.url}/${l}${p}`, alternates: { languages: languages(p) } })));
  };
  return [...entries(locales, paths), ...entries(contentLocales, contentPaths)];
}
