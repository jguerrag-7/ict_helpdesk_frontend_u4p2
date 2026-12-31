import type { NextConfig } from "next";

const apiBaseUrl = (process.env.API_BASE_URL ?? "http://localhost:8000").replace(/\/+$/, "");

// Dirección pública que GitHub Codespaces da al cliente.
const codespacesHost = "*.app.github.dev";

const nextConfig: NextConfig = {
  allowedDevOrigins: [codespacesHost],
  experimental: {
    serverActions: { allowedOrigins: [codespacesHost, "localhost:3000"] },
  },
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"] },
    },
  },
  async rewrites() {
    return [
      { source: "/static/brand/:path*", destination: `${apiBaseUrl}/static/brand/:path*` },
      { source: "/favicon.ico", destination: `${apiBaseUrl}/static/brand/favicon.ico` },
      { source: "/site.webmanifest", destination: `${apiBaseUrl}/static/brand/site.webmanifest` },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "same-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
