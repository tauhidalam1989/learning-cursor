/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'corematrixs.com',
        pathname: '/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'www.corematrixs.com',
        pathname: '/uploads/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5000',
        pathname: '/uploads/**',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        port: '5000',
        pathname: '/uploads/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5001',
        pathname: '/uploads/**',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        port: '5001',
        pathname: '/uploads/**',
      },
    ],
  },
  async rewrites() {
    const rawBackendUrl =
      process.env.BACKEND_URL ||
      process.env.API_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      'http://127.0.0.1:5000';
    const backendUrl = rawBackendUrl.replace(/\/$/, '');

    return [
      { source: '/admin/:path*', destination: '/api/payload/admin/:path*' },
      { source: '/admin', destination: '/api/payload/admin' },
      // Static upload files from Express backend
      { source: '/uploads/:path*', destination: `${backendUrl}/uploads/:path*` },
      // Express backend endpoints
      { source: '/api/services', destination: `${backendUrl}/api/services` },
      { source: '/api/services/:path*', destination: `${backendUrl}/api/services/:path*` },
      { source: '/api/service-categories', destination: `${backendUrl}/api/service-categories` },
      { source: '/api/service-categories/:path*', destination: `${backendUrl}/api/service-categories/:path*` },
      { source: '/api/service-parent-categories', destination: `${backendUrl}/api/service-parent-categories` },
      { source: '/api/service-parent-categories/:path*', destination: `${backendUrl}/api/service-parent-categories/:path*` },
      { source: '/api/blog-categories', destination: `${backendUrl}/api/blog-categories` },
      { source: '/api/blog-categories/:path*', destination: `${backendUrl}/api/blog-categories/:path*` },
      { source: '/api/auth/:path*', destination: `${backendUrl}/api/auth/:path*` },
      { source: '/api/applications', destination: `${backendUrl}/api/applications` },
      { source: '/api/applications/:path*', destination: `${backendUrl}/api/applications/:path*` },
      { source: '/api/newsletters', destination: `${backendUrl}/api/newsletters` },
      { source: '/api/newsletters/:path*', destination: `${backendUrl}/api/newsletters/:path*` },
      { source: '/api/careers', destination: `${backendUrl}/api/careers` },
      { source: '/api/careers/:path*', destination: `${backendUrl}/api/careers/:path*` },
      { source: '/api/blogs', destination: `${backendUrl}/api/blogs` },
      { source: '/api/blogs/:path*', destination: `${backendUrl}/api/blogs/:path*` },
      { source: '/api/contacts', destination: `${backendUrl}/api/contacts` },
      { source: '/api/contacts/:path*', destination: `${backendUrl}/api/contacts/:path*` },
      { source: '/api/portfolio', destination: `${backendUrl}/api/portfolio` },
      { source: '/api/portfolio/:path*', destination: `${backendUrl}/api/portfolio/:path*` },
    ];
  },
};

module.exports = nextConfig;
