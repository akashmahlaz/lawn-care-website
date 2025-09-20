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
      config.externals.push('puppeteer-core');
      
      // Handle binary files properly
      config.resolve.alias = {
        ...config.resolve.alias,
        canvas: false,
        'utf-8-validate': false,
        bufferutil: false
      };
    }
    return config;
  },
}

export default nextConfig