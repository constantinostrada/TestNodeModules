import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /**
   * Strict mode helps surface React issues early.
   * Disable only if a third-party library is incompatible.
   */
  reactStrictMode: true,

  /**
   * Path aliases are defined in tsconfig.json.
   * Next.js picks them up automatically via the `bundler` moduleResolution.
   */

  /**
   * Custom headers to tighten security posture in production.
   */
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
