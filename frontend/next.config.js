/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      { source: '/api/leave/:path*', destination: 'http://localhost:4000/leave/:path*' }
    ];
  },
}

module.exports = nextConfig;
