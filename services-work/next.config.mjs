import { legacyRedirects } from './legacy-redirects.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Canonical format: NO trailing slash (/about, /drain-cleaning; only the homepage is "/"). Internal links,
  // canonicals, the sitemap and redirect destinations all use it, so no internal click triggers a redirect.
  trailingSlash: false,
  // Next's built-in slash-stripping 308 would run BEFORE our legacy 301s and turn "/about-us/" into
  // 308 -> /about-us -> 301 -> /about (a chain). Disabling it lets the legacy rules below answer old
  // slash URLs with a single 301; the last rule in redirects() strips the slash from every other URL.
  skipTrailingSlashRedirect: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    // Optimised variants are kept for 31 days (Next's default is 60 s), so repeat visitors and the CDN rarely re-encode.
    minimumCacheTTL: 60 * 60 * 24 * 31,
    // Original-site photos are loaded remotely until you run `npm run images:fetch`
    // and set NEXT_PUBLIC_LOCAL_IMAGES=1 (see README).
    remotePatterns: [
      { protocol: 'https', hostname: 'danikaplumbing.com', pathname: '/wp-content/uploads/**' },
    ],
  },
  // Old WordPress URLs -> new routes (301). Mapping lives in legacy-redirects.mjs.
  async redirects() {
    return [
      ...legacyRedirects,
      // Must stay LAST: any other slash URL (e.g. a typed "/contact/") -> canonical no-slash form, one hop.
      { source: '/:path+/', destination: '/:path+', statusCode: 301 },
    ];
  },
  async headers() {
    const longCache = [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }];
    return [
      { source: '/images/:path*', headers: longCache },
      { source: '/brand/:path*', headers: longCache },
      { source: '/video/:path*', headers: longCache },
    ];
  },
};
export default nextConfig;
