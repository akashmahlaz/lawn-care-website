/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // Removed unoptimized property to enable Next.js image optimization
  },
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Exclude chromium and puppeteer from webpack bundling
      config.externals.push('@sparticuz/chromium');
      config.externals.push('puppeteer');
    }
    return config;
  },
}

export default nextConfig