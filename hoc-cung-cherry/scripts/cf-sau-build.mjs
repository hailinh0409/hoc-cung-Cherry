// Sau `opennextjs-cloudflare build`: trang chủ "/" trên Cloudflare là index.html trong thư mục tệp tĩnh
// (Cloudflare phát thẳng, không qua rewrite của Next). Chép vỏ app sang đó.
import { copyFileSync, existsSync } from 'node:fs';
const dich = '.open-next/assets/index.html';
if (!existsSync('.open-next/assets/app.html')) { console.error('Chưa có .open-next/assets/app.html: chạy opennextjs-cloudflare build trước.'); process.exit(1); }
copyFileSync('.open-next/assets/app.html', dich);
console.log('Đã chép app.html → ' + dich);
