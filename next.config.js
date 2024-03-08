/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    minimumCacheTTL: 60,
    domains: [
      'terra-cms.irepo.in',
      'contour-dev-api.irepo.in',
      'actualized-uat-api.irepo.in',
    ],
    unoptimized: false,
  },
}

module.exports = nextConfig
