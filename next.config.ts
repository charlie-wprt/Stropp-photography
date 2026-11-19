import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old URLs from earlier versions of the site.
  async redirects() {
    return [
      { source: "/book", destination: "/work", permanent: false },
      { source: "/archive", destination: "/work", permanent: false },
      { source: "/about", destination: "/info", permanent: true },
      { source: "/contact", destination: "/info", permanent: true },
    ];
  },
};

export default nextConfig;
