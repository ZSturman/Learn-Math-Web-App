import type { NextConfig } from "next";

// NEXT_BASE_PATH is set only for the GitHub Pages build (served under /Learn-Math-Web-App).
const basePath = process.env.NEXT_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
