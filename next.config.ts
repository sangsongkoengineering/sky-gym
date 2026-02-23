import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/sky-gym",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
