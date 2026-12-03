import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Thermopool was renamed to Concrete pools; keep old links working.
  redirects: async () => [
    { source: "/:lang/products/thermopool", destination: "/:lang/products/concrete-pools", permanent: true },
  ],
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
