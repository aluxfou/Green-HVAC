/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // AVIF first for smallest payloads; Next serves WebP fallback automatically
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 828, 1200, 1920],
  },
  compress: true,
  poweredByHeader: false,
};

export default nextConfig;
