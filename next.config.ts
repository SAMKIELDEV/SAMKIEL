import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Let Vercel handle domain redirects in the dashboard
  trailingSlash: false,
  poweredByHeader: false,
  // Tailwind output is ~7 KB gzipped, so inlining it removes the render-blocking stylesheet request.
  experimental: { inlineCss: true },
  async redirects() {
    return [
      { source: '/agency', destination: '/work-with-us', permanent: true },
      { source: '/work', destination: '/work-with-us', permanent: true },
      { source: '/studio/kiv', destination: '/kiv', permanent: true },
      { source: '/studio/zox', destination: '/zox', permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
        ],
      },
    ]
  },
}

export default nextConfig
