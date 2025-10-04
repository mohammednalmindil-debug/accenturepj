/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // Don't type-check fincoach files during Next.js build
    ignoreBuildErrors: true,
  },
  output: 'standalone',
  // Ensure no basePath conflicts
  basePath: '',
  assetPrefix: '',
  async rewrites() {
    return [
      // Serve fincoach _expo static assets
      {
        source: '/_expo/static/:path*',
        destination: '/fincoach-Accenture-master/_expo/static/:path*',
      },
      // Serve fincoach app routes directly
      {
        source: '/home',
        destination: '/fincoach-Accenture-master/home.html',
      },
      {
        source: '/advisor',
        destination: '/fincoach-Accenture-master/advisor.html',
      },
      {
        source: '/analysis',
        destination: '/fincoach-Accenture-master/analysis.html',
      },
      {
        source: '/goals',
        destination: '/fincoach-Accenture-master/goals.html',
      },
      {
        source: '/settings',
        destination: '/fincoach-Accenture-master/settings.html',
      },
      {
        source: '/community',
        destination: '/fincoach-Accenture-master/community.html',
      },
      // Serve fincoach app - all other routes go to index
      {
        source: '/fincoach-Accenture-master',
        destination: '/fincoach-Accenture-master/index.html',
      },
      {
        source: '/fincoach-Accenture-master/:path*',
        destination: '/fincoach-Accenture-master/index.html',
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/home',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
      {
        source: '/advisor',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
      {
        source: '/analysis',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
      {
        source: '/goals',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
      {
        source: '/settings',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
      {
        source: '/community',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
      {
        source: '/fincoach-Accenture-master/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
      {
        source: '/_expo/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/assets/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
        ],
      },
      // Font-specific headers
      {
        source: '/assets/:path*.ttf',
        headers: [
          {
            key: 'Content-Type',
            value: 'font/ttf',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
        ],
      },
      {
        source: '/assets/:path*.woff',
        headers: [
          {
            key: 'Content-Type',
            value: 'font/woff',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
        ],
      },
      {
        source: '/assets/:path*.woff2',
        headers: [
          {
            key: 'Content-Type',
            value: 'font/woff2',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
        ],
      },
      // Global CSS headers
      {
        source: '/fonts.css',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/css',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;