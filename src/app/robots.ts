import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// Every crawler may read the whole public site. The AI search crawlers (ChatGPT search,
// Perplexity, Claude) are named so it is explicit that they are welcome too.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/admin" },
      { userAgent: ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Claude-SearchBot"], allow: "/", disallow: "/admin" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
