import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Two root layouts (English and Korean) need a global 404.
    globalNotFound: true,
  },
  async redirects() {
    return [
      { source: "/", destination: "/frontend", permanent: false },
      { source: "/ko", destination: "/ko/frontend", permanent: false },
      { source: "/en/:role(frontend|pm)", destination: "/:role", permanent: true },
    ];
  },
};

export default nextConfig;
