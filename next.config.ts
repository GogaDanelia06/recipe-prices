import type { NextConfig } from "next";

const config: NextConfig = {
  redirects: async () => [{ source: "/", destination: "/ka", permanent: false }],
  // Phase 1 shows invented prices, so it must stay out of search results.
  headers: async () => [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }],
};

export default config;
