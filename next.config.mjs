/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: import.meta.dirname,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'thrico.com' },
      { protocol: 'https', hostname: 'd1mluk3as397pq.cloudfront.net' },
      { protocol: 'https', hostname: 'api.producthunt.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/home', destination: '/', permanent: true },
      { source: '/about', destination: '/about-us', permanent: true },
      { source: '/career', destination: '/careers', permanent: true },
      { source: '/events', destination: '/event', permanent: true },
      { source: '/events/:slug', destination: '/event/:slug', permanent: true },
      { source: '/book-a-demo', destination: '/contact-us', permanent: false },
      {
        source: '/blog-single',
        destination: '/blog/customer-engagement-platform',
        permanent: true,
      },
      { source: '/startup', destination: '/built-for/d2c-brands', permanent: true },
      { source: '/d2c-brands', destination: '/built-for/d2c-brands', permanent: true },
      { source: '/d2c', destination: '/built-for/d2c-brands', permanent: true },
      { source: '/enterprise', destination: '/built-for/enterprise', permanent: true },
      { source: '/enterprise-suite', destination: '/built-for/enterprise', permanent: true },
      { source: '/associations', destination: '/built-for/associations', permanent: true },
      { source: '/academia', destination: '/built-for/academia', permanent: true },
      { source: '/creators', destination: '/built-for/creators', permanent: true },
      {
        source: '/community-builders',
        destination: '/built-for/community-builders',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

