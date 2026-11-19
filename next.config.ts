import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old URLs from the previous version of the site.
  async redirects() {
    return [
      { source: "/work", destination: "/", permanent: true },
      { source: "/about", destination: "/info", permanent: true },
      { source: "/contact", destination: "/info", permanent: true },
    ];
  },
};

export default nextConfig;
