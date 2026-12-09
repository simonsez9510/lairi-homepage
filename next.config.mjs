/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: process.cwd(),
  },
  async rewrites() {
    return [{ source: "/archive", destination: "/archive/index.html" }];
  },
  async redirects() {
    return [{ source: "/p/af669a327e5d2049.html", destination: "/archive", permanent: false }];
  },
};

export default nextConfig;
