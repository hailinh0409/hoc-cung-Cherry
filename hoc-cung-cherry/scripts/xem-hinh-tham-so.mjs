// Dịch thử mọi bản của các hình theo tham số trong các file .tex, gom thành một trang HTML để soát bằng mắt.
//   node scripts/xem-hinh-tham-so.mjs <file.tex hoặc thư mục>... [--ra xem-hinh.html]
// Không ghi gì lên cơ sở dữ liệu.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, basename } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { hinhTheoThamSo } from '../lib/figcode.js';
import { compileTikz } from './dich-tikz.mjs';

const args = process.argv.slice(2);
const ra = args.includes('--ra') ? args[args.indexOf('--ra') + 1] : 'xem-hinh-tham-so.html';
// Cần TeX Live có gói tkz-euclide (TinyTeX thường thiếu).
const files = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--ra')
  .flatMap(p => (statSync(p).isDirectory() ? readdirSync(p).filter(f => f.endsWith('.tex')).map(f => join(p, f)) : [p]));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
let html = '<!DOCTYPE html><meta charset="utf-8"><title>Hình theo tham số</title><style>body{font:14px sans-serif;margin:16px}h3{margin:18px 0 6px}.g{display:flex;flex-wrap:wrap;gap:8px}.g div{border:1px solid #ccc;padding:4px;width:180px;text-align:center;font-size:11px}.g img{width:170px;height:150px}</style>';
let tong = 0, loi = 0;
for (const f of files) {
  const src = readFileSync(f, 'utf8');
  hinhTheoThamSo(src).forEach((h, k) => {
    html += `<h3>${esc(basename(f))} · hình ${k + 1} · ${h.ban.length} bản</h3><div class="g">`;
    if (h.loi) html += `<b style="color:red">${esc(h.loi)}</b>`;
    for (const b of h.ban) {
      const r = compileTikz(b, {}); tong++;
      const svg = r.svgz ? '<img src="data:image/svg+xml;base64,' + gunzipSync(Buffer.from(r.svgz, 'base64')).toString('base64') + '">' : '';
      if (!svg) loi++;
      const nhan = (b.match(/\(([-\d.]+:[\d.]+)\)\{\w+\}/g) || []).slice(0, 3).join(' ');
      html += `<div>${svg || `<b style="color:red">${esc(r.error || 'lỗi')}</b>`}<br>${esc(nhan)}</div>`;
    }
    html += '</div>';
  });
}
writeFileSync(ra, html);
console.log(`Đã dịch ${tong} bản hình, lỗi ${loi}. Mở ${ra} để xem.`);
