/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    minimumCacheTTL: 60,
    domains: [
      'terra-cms.irepo.in',
      'actualized-dev-api.irepo.in',
      'actualized-uat-api.irepo.in',
      'actualized-uat-cms.irepo.in',
      'actualized-dev.irepo.in',
      'actualized-dev-api.irepo.in',
      'localhost',
    ],
    unoptimized: false,
  },
}

module.exports = nextConfig
//code for preventing storing cache

// module.exports = {
//   ...nextConfig,
//   async headers() {
//     return [
//       {
//         source: '/(.*)',
//         headers: [
//           {
//             key: 'Cache-Control',
//             value: 'public, max-age=3600, must-revalidate',
//           },
//         ],
//       },
//     ];
//   },
// };
