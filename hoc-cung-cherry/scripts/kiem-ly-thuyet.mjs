// Soát các file lý thuyết bậc thang (ly-thuyet/<mã bài>.js) trước khi đẩy lên: node scripts/kiem-ly-thuyet.mjs
// In từng lỗi kèm chỗ sai (trạm, màn). Cú pháp: docs/ly-thuyet-bac-thang/cu-phap.md.
import { readFileSync } from 'node:fs';
import { docLyThuyet, canhBaoLy, tenTramTex } from './ly-thuyet.mjs';

const texCua = bai => { const k = /^k(\d+)-/.exec(bai); try { return readFileSync(new URL(`../ngan-hang/tram/lop${k[1]}/${bai}.tex`, import.meta.url), 'utf8'); } catch { return ''; } };

const { ra, loi } = await docLyThuyet({ nem: false });
for (const d of ra) {
  const ks = Object.keys(d.trams);
  console.log(`✓ ${d.bai}: trạm ${ks.join(', ')} · ${ks.reduce((n, k) => n + d.trams[k].man.length, 0)} màn · ${d.hocsinh ? 'học sinh thấy' : 'chỉ thầy thấy'}`);
}
const cb = ra.flatMap(d => canhBaoLy(d, d.bai, tenTramTex(texCua(d.bai))));
if (cb.length) { console.log(`
${cb.length} cảnh báo (không chặn build, nên sửa):`); for (const c of cb) console.log('! ' + c); }
if (loi.length) { console.log(`\n${loi.length} lỗi:`); for (const l of loi) console.log('✗ ' + l); process.exit(1); }
console.log('Không có lỗi.');
