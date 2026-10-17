import type { NextConfig } from "next";

// Old Weebly URLs → new routes, so existing links and search results keep working
const LEGACY = ["venue-booking", "retreats", "special-packages", "food", "sightseeing-tours", "reservation"];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    qualities: [75, 85, 90],
    // Fewer breakpoints = fewer variants generated per photo (each one counts as a Vercel transformation)
    deviceSizes: [640, 828, 1200, 1920, 2560],
    // Photos never change in place, so keep optimised copies for 31 days instead of 4 hours
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      ...LEGACY.map((page) => ({ source: `/${page}.html`, destination: `/${page}`, permanent: true })),
    ];
  },
};

export default nextConfig;
