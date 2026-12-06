// Gói đính kèm cho Gemini (trên web) soạn lý thuyết bậc thang một bài: gộp mọi thứ Gemini cần vào MỘT file.
//   node scripts/goi-gemini.mjs k6-b2            → goi-gemini/k6-b2.md
//   node scripts/goi-gemini.mjs k6-b2 k6-b3 …    → mỗi bài một file
// Thầy kéo file .md vào Gemini, gửi kèm câu "Soạn theo lời nhắn ở đầu file." (docs/ly-thuyet-bac-thang/ke-hoach-gemini.md)
// Thư mục goi-gemini/ không đưa lên GitHub (.gitignore).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { tenTramTex } from './ly-thuyet.mjs';

const goc = new URL('../../', import.meta.url), app = new URL('../', import.meta.url);
const doc = (u, p) => readFileSync(new URL(p, u), 'utf8');
const MAU = 'k6-b1';

// Phần của bài trong khung trạm (docs/ban-do-tram/khung-tram/k<N>.md) và các dòng Yêu cầu cần đạt nó trỏ tới
function khung(bai, lop) {
  let md = '';
  try { md = doc(goc, `docs/ban-do-tram/khung-tram/k${lop}.md`); } catch { return '(chưa có khung trạm cho khối này)'; }
  const so = bai.split('-b')[1], dong = md.split('\n');
  const i = dong.findIndex(l => new RegExp(`^### Bài ${so}\\.`).test(l));
  if (i < 0) return '(không thấy bài này trong khung trạm)';
  let j = i + 1; while (j < dong.length && !/^#{2,3} /.test(dong[j])) j++;
  const phan = dong.slice(i, j).join('\n').trim();
  const ma = [...new Set([...phan.matchAll(/`(\d+\.[A-Z]+\d+)`/g)].map(m => m[1]))];
  const yc = ma.map(m => dong.find(l => l.includes('`' + m + '`'))).filter(Boolean).join('\n');
  return `${phan}\n\nYêu cầu cần đạt (trích nguyên văn):\n${yc}`;
}

const ds = process.argv.slice(2);
if (!ds.length) { console.log('Cách dùng: node scripts/goi-gemini.mjs <mã bài> [mã bài …]   ví dụ: k6-b2'); process.exit(1); }
mkdirSync(new URL('goi-gemini/', app), { recursive: true });
for (const bai of ds) {
  const m = /^k(\d+)-b\d+$/.exec(bai);
  if (!m) { console.log(`✗ ${bai}: mã bài phải dạng k6-b2`); continue; }
  const texP = `ngan-hang/tram/lop${m[1]}/${bai}.tex`;
  if (!existsSync(new URL(texP, app))) { console.log(`✗ ${bai}: không có ${texP}`); continue; }
  if (existsSync(new URL(`ly-thuyet/${bai}.js`, app))) console.log(`! ${bai}: đã có ly-thuyet/${bai}.js (gói vẫn tạo, Gemini sẽ soạn lại từ đầu)`);
  const tex = doc(app, texP), tram = tenTramTex(tex);
  const out = [
    doc(goc, 'docs/ly-thuyet-bac-thang/loi-nhan-gemini.md').trim(),
    `\n---\n\n# Bài cần soạn: \`${bai}\` (${tram.length} trạm)\n\nFile cần trả về: \`hoc-cung-cherry/ly-thuyet/${bai}.js\`\n\n` + tram.map((t, k) => `- Trạm ${k + 1}: ${t}`).join('\n'),
    `\n---\n\n# Khung trạm và yêu cầu cần đạt\n\n${khung(bai, m[1])}`,
    `\n---\n\n# Cú pháp và cách dạy (cu-phap.md)\n\n${doc(goc, 'docs/ly-thuyet-bac-thang/cu-phap.md').trim()}`,
    `\n---\n\n# File mẫu đã duyệt: ${MAU}.js\n\n\`\`\`js\n${doc(app, `ly-thuyet/${MAU}.js`).trim()}\n\`\`\``,
    `\n---\n\n# File .tex của bài: ${texP} (câu lấy sao, KHÔNG sửa)\n\n\`\`\`latex\n${tex.trim()}\n\`\`\``,
  ].join('\n');
  const f = new URL(`goi-gemini/${bai}.md`, app);
  writeFileSync(f, out + '\n');
  console.log(`✓ goi-gemini/${bai}.md · ${tram.length} trạm · ${Math.round(out.length / 1024)} KB`);
}
