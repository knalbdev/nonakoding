import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  async redirects() {
    return [{ source: "/launch-lab", destination: "/fullstack-vibe-coding-intensive", permanent: true }];
  },
};

export default nextConfig;
