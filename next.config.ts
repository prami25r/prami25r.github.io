import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/prami",
  assetPrefix: "/prami/",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
