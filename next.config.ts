import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
    resolveAlias: {
      // Optional: alias specific paths if needed
    },
  },

  output: 'export',
  distDir: 'out',

  images: {
    unoptimized: true,
  },

  basePath: "",
  assetPrefix: "./",
  
  // FIXED: Added comma here
  trailingSlash: true, 

  typescript: {
    ignoreBuildErrors: true, 
  }
};

export default nextConfig;