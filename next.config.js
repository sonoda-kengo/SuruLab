/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  swcMinify: true,
  i18n: {
    locales: ['en', 'ja'],
    defaultLocale: 'en',
  },
  async rewrites() {
    return [
      {
        source: '/rss',
        destination: 'https://note.com/magn_kengo/rss',
      },
    ];
  },
  images: {
    domains: ['assets.st-note.com'],
  },
};
