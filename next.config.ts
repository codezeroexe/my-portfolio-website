import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // pages of the site before this one
  redirects: async () => [
    { source: "/work/:slug", destination: "/work", permanent: false },
    { source: "/skills", destination: "/about", permanent: false },
    { source: "/studio", destination: "/", permanent: false },
  ],
  // the show reel is large and never changes under the same name
  headers: async () => [{ source: "/reel/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }],
};

export default nextConfig;
