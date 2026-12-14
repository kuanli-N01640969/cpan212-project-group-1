/** @type {import('next').NextConfig} */

// Base URL of the Express API. Defaults to the local dev server; the deployed site sets API_URL
// (project environment variable) to the Render URL. Any trailing slash is removed.
const API_URL = (process.env.API_URL || "http://localhost:4000").replace(/\/+$/, "");

const nextConfig = {
  /* config options here */
  reactStrictMode: true,
  // The browser calls same-origin /api/... and Next.js forwards those requests to the Express API.
  // The session cookie therefore stays first-party and no cross-site CORS request is needed.
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${API_URL}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
