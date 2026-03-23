import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'media.api-sports.io',
      },
      {
        protocol: 'https',
        hostname: 'media.api-sports.io', /* actually for teams/leagues if needed */
        pathname: '/**',
      }
    ],
  },
};

export default nextConfig;
