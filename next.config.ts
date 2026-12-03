import type { NextConfig } from "next";

// Photos uploaded in the admin panel are served from the Supabase project's storage.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

const nextConfig: NextConfig = {
  images: {
    // Serve images as they are, without Vercel's Image Optimization: the photos in /public are
    // already resized WebP files, and the optimizer's free monthly allowance ran out (402 errors).
    unoptimized: true,
    remotePatterns: supabaseUrl ? [new URL(`${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/products/**`)] : [],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
