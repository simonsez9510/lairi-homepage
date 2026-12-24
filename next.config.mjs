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
    return [
      { source: "/p/af669a327e5d2049.html", destination: "/archive", permanent: false },
      { source: "/fcia-apex/:path*", destination: "/services#consulting", permanent: false },
      { source: "/education/fcia-apex", destination: "/services#consulting", permanent: false },
      { source: "/education/ai-literacy", destination: "/education/data-agent", permanent: false },
      { source: "/education/solo-media", destination: "/education/ai-writing", permanent: false },
      { source: "/admin", destination: "https://mook.jachiai.kr/admin/inquiries", permanent: false },
    ];
  },
};

export default nextConfig;
