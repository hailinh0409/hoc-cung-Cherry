// Sinh lệnh dán vào Gemini để soạn từng bài của một khối (03/12/2026).
//   node scripts/lenh-gemini.mjs 7   → ghi docs/ban-do-tram/lenh-gemini-k7.md
// Gemini đọc 4 Google Docs trong Drive của thầy (thư mục "Cherry - Gemini soạn bài"): quy tắc, cú pháp, khung trạm, bài mẫu.
// Danh sách bài lấy từ chương trình trong client/app.js (CURR), tên trạm từ docs/ban-do-tram/khung-tram/kK.md.
import { readFileSync, writeFileSync } from 'node:fs';
const K = process.argv[2] || '7';
const R = new URL('../', import.meta.url), D = new URL('../../docs/ban-do-tram/', import.meta.url);
const DOC = id => `https://docs.google.com/document/d/${id}/edit`;
const DRIVE = {
  quyTac: '1Xd_CL_I78Ui11hIdVrQbd1-9wiwSZmbkusQhWufmLjo',
  cuPhap: '1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ',
  khung: { 6: '1joHEsV92aOqCyxBbnClJCWNwwO3K6pM01oNSQ9P9IlY', 7: '16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18' },
  mau: { 'dai-so': ['1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54', 'k6-b4, đại số'], 'hinh-hoc': ['1kGNNL9DJFloavPThQZTLi3Lsr1E1Qqp55CnLJwmh-LM', 'k6-b20, hình học'],
    'thong-ke': ['1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54', 'k6-b4'], lt: ['1l-fQi4fQYCWExlC0pcS1wtCIJngC9DWS48uB-xfNbM4', 'k6-c1-lt1, Luyện tập chung'] },
};
if (!DRIVE.khung[K]) throw new Error('Chưa tải khung trạm lớp ' + K + ' lên Drive');
// chương trình khối K: [[tên chương, phần, [bài…]], …]
const app = readFileSync(new URL('client/app.js', R), 'utf8');
const i0 = app.indexOf(`'${K}':[[`), i1 = app.indexOf(`'${+K + 1}':[[`, i0);
const src = app.slice(i0 + `'${K}':`.length, i1 > 0 ? i1 : undefined).replace(/,\s*$/, '').replace(/'HK1',?/g, '');
const CURR = Function('return ' + src.replace(/\]\],?\s*$/, ']]'))();
const khung = readFileSync(new URL(`khung-tram/k${K}.md`, D), 'utf8').replace(/\r/g, '');
const tramOf = n => { const m = khung.split(/\n(?=### Bài )/).find(p => p.startsWith(`### Bài ${n}.`)); return m ? [...m.matchAll(/^\d+\. \*\*([^*]+)\*\*/gm)].map(x => x[1]) : []; };
let out = `# Lệnh Gemini soạn bài Toán ${K}\n\nSinh bằng \`node scripts/lenh-gemini.mjs ${K}\` (03/12/2026). Cách dùng:\n` +
  `1. Mở Gemini, **cuộc trò chuyện mới cho mỗi bài**, chọn bản Pro (Nâng cao).\n2. Chép nguyên khối lệnh của bài, dán, gửi. **Để trang mở** tới khi Gemini trả xong.\n` +
  `3. Gemini trả khối mã LaTeX → gửi Claude: **"Nạp bài này"** kèm khối mã.\n4. Gemini viết thiếu thì nhắn: "Viết đủ cả tệp, không cắt."\n\n` +
  `Tài liệu Gemini đọc nằm trong Google Drive của thầy, thư mục "Cherry - Gemini soạn bài". Sửa quy tắc thì sửa bản trong repo rồi nhờ Claude tải lại.\n`;
let num = 0, daHoc = [];
CURR.forEach((c, ci) => {
  const [tenCh, phan, bais] = c, cn = ci + 1;
  out += `\n## Chương ${cn}. ${tenCh}\n`;
  let lt = 0; const trongCh = [];
  bais.forEach((b, bi) => {
    let ma, ten, mau, them;
    if (b === 'LT') {
      lt++; ma = `k${K}-c${cn}-lt${lt}`; ten = `Luyện tập chung ${lt} của Chương ${cn}. ${tenCh}`; mau = DRIVE.mau.lt;
      them = `Bài phối hợp: ${trongCh.map(x => `Bài ${x.num} ${x.ten}`).join('; ')} (trọng tâm các bài ngay trước ô này). Luyện tập chung: không lythuyet, không thẻ, 3 trạm, mỗi trạm một dạng phối hợp; tự đặt tên trạm.`;
    } else {
      num++; ma = `k${K}-b${num}`; ten = `Bài ${num}. ${b}`; mau = DRIVE.mau[phan] || DRIVE.mau['dai-so'];
      const tr = tramOf(num);
      them = tr.length ? `Các trạm theo khung: ${tr.map((t, i) => `${i + 1}) ${t}`).join('; ')}.` : 'Trạm theo khung trạm lớp ' + K + '.';
      trongCh.push({ num, ten: b });
    }
    const sau = bais.slice(bi + 1).filter(x => x !== 'LT').slice(0, 3);
    const lenh = `@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" ${DOC(DRIVE.quyTac)} — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" ${DOC(DRIVE.cuPhap)} — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp ${K}" ${DOC(DRIVE.khung[K])} — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (${mau[1]}) ${DOC(mau[0])} — cách viết mã LaTeX.
Sau đó soạn ${ten} (mã ${ma}, phan: ${phan}) Toán ${K} sách Kết nối tri thức.
${them}
Học sinh đã học: Toán 6${daHoc.length ? '; Toán ' + K + ' ' + daHoc.join(', ') : ''}.
Chưa học (không dùng): ${sau.length ? sau.join('; ') + ' và các bài sau' : 'các chương sau'}.
\\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán ${K} đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".`;
    out += `\n### ${ma} · ${ten.replace(/ của Chương.*/, '')}\n\n\`\`\`\n${lenh}\n\`\`\`\n`;
    if (b !== 'LT') daHoc.push(`Bài ${num}`);
  });
});
const f = new URL(`lenh-gemini-k${K}.md`, D);
writeFileSync(f, out);
console.log('Đã ghi', f.pathname, '·', num, 'bài');
