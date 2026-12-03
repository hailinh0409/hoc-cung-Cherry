import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';
// Chạy trên Cloudflare Workers (03/12/2026, OpenNext). `next dev` cũng có binding D1 trên máy nhờ dòng dưới.
// MathJax (lib/cong-thuc.js) được gói thẳng vào mã máy chủ: Workers không đọc node_modules lúc chạy.
// Trên Cloudflare, tệp tĩnh (public/) do Cloudflare phát thẳng, không qua Next: tiêu đề HTTP của chúng ở public/_headers,
// trang chủ "/" là index.html (scripts/cf-sau-build.mjs chép từ app.html). Phần headers()/rewrites() dưới đây cho `next dev`.
initOpenNextCloudflareForDev();

/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  async rewrites() { return [{ source: '/', destination: '/app.html' }]; },
  async headers() {
    return [
      { source: '/app.html', headers: [{ key: 'Cache-Control', value: 'no-cache' }] },
      // phông nội dung (LM Sans đã cắt gọn): ít khi đổi, máy nhớ 30 ngày
      { source: '/phong/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] },
      { source: '/:path*', headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'same-origin' },
        { key: 'X-Frame-Options', value: 'DENY' },
      ] },
    ];
  },
};
