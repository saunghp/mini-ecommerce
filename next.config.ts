import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // images: {
  //   remotePatterns: [
  //     {
  //       protocol: 'https',
  //       hostname: "images.pexels.com",
  //       port: '',
  //       pathname: '/photos/**',
  //     },
  //   ],
  // },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: "cdn.dummyjson.com",
        port: '',
        pathname: '/product-images/**',
      },
    ],
  }
};

export default nextConfig;
