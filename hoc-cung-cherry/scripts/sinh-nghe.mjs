// Bài nghe Tiếng Anh (14/12/2026): liệt kê các câu \nghe{…} trong file bài, câu nào chưa có file âm public/nghe/<mã>.mp3
// thì ghi vào danh sách việc cho scripts/sinh_nghe.py (giọng Kokoro v1.0 chạy trên máy thầy, sherpa-onnx).
//   node scripts/sinh-nghe.mjs [file .tex hoặc thư mục…]      (mặc định: ngan-hang/tram-luyen)
//   --lai=live,read  sinh LẠI cả file đã có nếu câu chứa một trong các từ này (vd sửa cách đọc từ đồng tự khác âm)
//   → ghi nghe-can-sinh.json; rồi: python scripts/sinh_nghe.py nghe-can-sinh.json public/nghe
// Mã file: lib/nghe-ma.js (băm câu + bộ giọng). Hội thoại \nghe{A | B}: lượt lẻ giọng nữ af_heart, lượt chẵn giọng nam am_michael.
import { readFileSync, readdirSync, statSync, existsSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ngheMa, NGHE_GIONG } from '../lib/nghe-ma.js';

const repo = fileURLToPath(new URL('..', import.meta.url));
const goc = process.argv.slice(2).filter(a => !a.startsWith('--'));
if (!goc.length) goc.push(join(repo, 'ngan-hang/tram-luyen'));
const tex = [];
const walk = p => statSync(p).isDirectory() ? readdirSync(p).sort().forEach(f => walk(join(p, f))) : /\.tex$/.test(p) && tex.push(p);
for (const g of goc) walk(resolve(g));

// \nghe{…}: lấy phần trong ngoặc nhọn cân bằng
function cauNghe(s) {
  const out = [];
  for (let k = s.indexOf('\\nghe{'); k >= 0; k = s.indexOf('\\nghe{', k + 1)) {
    let d = 0, i = k + 5;
    for (; i < s.length; i++) { if (s[i] === '{') d++; else if (s[i] === '}' && !--d) break; }
    out.push(s.slice(k + 6, i).trim());
  }
  return out;
}

const lai = (process.argv.find(a => a.startsWith('--lai=')) || '').slice(6).split(',').filter(Boolean);
const laiRe = lai.length && new RegExp(`\\b(${lai.join('|')})\\b`, 'i');
const [, giong] = NGHE_GIONG.split(':'), G = giong.split(',');
const viec = new Map(); let tong = 0;
for (const f of tex) for (const c of cauNghe(readFileSync(f, 'utf8'))) {
  tong++;
  const ma = ngheMa(c);
  if (viec.has(ma) || existsSync(join(repo, 'public/nghe', ma + '.mp3')) && !(laiRe && laiRe.test(c))) continue;
  viec.set(ma, { ma, cau: c, luot: c.split('|').map((t, i) => ({ giong: G[i % G.length], t: t.trim() })) });
}
writeFileSync('nghe-can-sinh.json', JSON.stringify([...viec.values()], null, 1));
console.log(`${tong} câu nghe trong ${tex.length} file; ${viec.size} file âm cần sinh → nghe-can-sinh.json`);
