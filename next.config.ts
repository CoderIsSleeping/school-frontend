import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain static files: works on any host and keeps the old /gallery.html style links alive.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
