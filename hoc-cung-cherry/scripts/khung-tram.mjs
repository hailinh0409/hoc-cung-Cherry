// Sinh client/khung-tram.js từ khung trạm đã thiết kế (docs/ban-do-tram/khung-tram/k6–k9.md).
//   node scripts/khung-tram.mjs
// Bản đồ dùng khung này để hiện các trạm "đang soạn" cho bài chưa có khối \begin{tram}.
// Sửa khung trong docs rồi chạy lại lệnh này, commit cả client/khung-tram.js.
import { readFileSync, writeFileSync } from 'node:fs';
const out = {};
for (const k of [6, 7, 8, 9]) {
  const src = readFileSync(new URL(`../../docs/ban-do-tram/khung-tram/k${k}.md`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  let cur = null;
  for (const line of src.split('\n')) {
    const b = /^### Bài (\d+)\./.exec(line);
    if (b) { cur = out[`k${k}-b${b[1]}`] = []; continue; }
    if (/^## /.test(line)) { cur = null; continue; }
    const t = /^\d+\. \*\*(.+?)\*\* — (.+?) · (`.+)$/.exec(line);
    if (t && cur) cur.push([t[1], t[2], [...t[3].matchAll(/`([^`]+)`/g)].map(m => m[1]).join(',')]);
  }
}
const n = Object.keys(out).length, m = Object.values(out).reduce((s, x) => s + x.length, 0);
if (Object.values(out).some(x => !x.length)) throw new Error('Có bài không đọc được trạm nào');
writeFileSync(new URL('../client/khung-tram.js', import.meta.url),
  '// SINH TỰ ĐỘNG bởi scripts/khung-tram.mjs từ docs/ban-do-tram/khung-tram. Không sửa trực tiếp.\n' +
  '// Mã bài → các trạm đã thiết kế: [tên kỹ năng, em làm được gì, mã yêu cầu cần đạt]\n' +
  'const KHUNG_TRAM=' + JSON.stringify(out) + ';\n');
console.log(`Đã tạo client/khung-tram.js: ${n} bài, ${m} trạm`);
