import type { NextConfig } from "next";

// Hasil build berupa file statis di folder out/, jadi bisa di-hosting di GitHub Pages.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
