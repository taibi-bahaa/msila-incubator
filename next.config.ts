import type { NextConfig } from "next";
import withPWAInit, { runtimeCaching } from "@ducanh2912/next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  register: true,
  reloadOnOnline: true,
  disable: process.env.NODE_ENV === "development",
  fallbacks: {
    document: "/~offline",
  },
  workboxOptions: {
    clientsClaim: true,
    skipWaiting: true,
    cleanupOutdatedCaches: true,
    runtimeCaching: [
      {
        urlPattern: /^https:\/\/.*\/wp-json\/.*$/i,
        handler: "NetworkFirst",
        options: {
          cacheName: "wordpress-rest-api",
          expiration: {
            maxEntries: 80,
            maxAgeSeconds: 60 * 60,
          },
          networkTimeoutSeconds: 4,
        },
      },
      {
        urlPattern: /^https:\/\/.*\/graphql.*$/i,
        handler: "NetworkFirst",
        options: {
          cacheName: "wordpress-graphql-api",
          expiration: {
            maxEntries: 80,
            maxAgeSeconds: 60 * 60,
          },
          networkTimeoutSeconds: 4,
        },
      },
      ...runtimeCaching,
    ],
  },
});

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["127.0.0.1:3001", "localhost:3001"],
  turbopack: {},
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default withPWA(nextConfig);
