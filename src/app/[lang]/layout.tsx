import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { site } from "@/config/site";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import "./globals.css";

// Display: an elegant, high-contrast serif. Body: a clean, modern sans. Both cover Cyrillic for Russian.
const display = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
});
const body = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-body" });

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

// Rebuild public pages once a day. Saves in /admin refresh them at once, so this
// only covers expired campaigns and a page built while the database couldn't be
// read (it then shows the bundled catalogue). Kept to daily, not hourly: with
// ~1,600 pages crawled by bots, hourly rebuilds used up Vercel's free CPU allowance.
export const revalidate = 86400;

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: dict.meta.title, template: `%s | ${dict.meta.title}` },
    description: dict.meta.description,
    // Fallback for pages without their own (see src/lib/seo.ts, which every page uses).
    openGraph: { title: dict.meta.title, description: dict.meta.description, type: "website", images: [DEFAULT_OG_IMAGE] },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} className={`${display.variable} ${body.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Enables the scroll animations only when JavaScript runs. */}
        {/* `js` hides text until it scrolls into view. If RevealObserver has not started within 3 s
            (scripts blocked or very slow), the class is taken off again so everything shows. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(c){c.add('js');setTimeout(function(){if(!window.__revealReady)c.remove('js')},3000)})(document.documentElement.classList)",
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <RevealObserver />
        <Header lang={lang} dict={dict} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} dict={dict} />
        <WhatsAppFab dict={dict.contact} />
      </body>
    </html>
  );
}
