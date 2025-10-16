// next.config.mjs

/** @type {import('next').NextConfig} */
const nextConfig = {
  // THIS IS THE CRITICAL BLOCK THAT MUST BE CORRECT
  images: {
    remotePatterns: [
      {
        // This hostname must exactly match the domain in your image URLs
        hostname: 'picsum.photos', 
        // For robustness, you can also add protocol and port, but hostname is usually enough
        protocol: 'https', 
      },
    ],
  },
  // If you were using appDir in earlier versions, you might have this (optional)
  // experimental: {
  //   appDir: true,
  // }
};

export default nextConfig;