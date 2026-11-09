import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const nextConfig: NextConfig = {
  /* config options here */
  ...(process.env.SCREENSHOT === '1' ? { devIndicators: false } : {}),
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      {
        source: "/news/award-recognition/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      {
        source: "/news/:path*",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/gallery",
        destination: "/about-us",
        permanent: true,
      },
      {
        source: "/events",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/digital-marketing",
        destination: "/services/sap-emarsys",
        permanent: true,
      },
      {
        source: "/docusign-with-sap",
        destination: "/services/sap-btp-service",
        permanent: true,
      },
      {
        source: "/services/sap-hr-imprint",
        destination: "/services/premium-packaged-solutions",
        permanent: true,
      },
      {
        source: "/services/intelligent-automation/:path*",
        destination: "/services/intelligent-automation",
        permanent: true,
      },
      {
        source: "/services/peoplesoft/:path*",
        destination: "/services/peoplesoft",
        permanent: true,
      },
      {
        source: "/services/premium-packaged-solutions/:path*",
        destination: "/services/premium-packaged-solutions",
        permanent: true,
      },
      {
        source: "/category/:path*",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/tag/:path*",
        destination: "/blog",
        permanent: true,
      },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withBundleAnalyzer(nextConfig);
