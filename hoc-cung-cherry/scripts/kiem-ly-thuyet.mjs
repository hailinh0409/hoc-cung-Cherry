// Soát các file lý thuyết bậc thang (ly-thuyet/<mã bài>.js) trước khi đẩy lên: node scripts/kiem-ly-thuyet.mjs
// In từng lỗi kèm chỗ sai (trạm, màn). Cú pháp: docs/ly-thuyet-bac-thang/cu-phap.md.
import { docLyThuyet } from './ly-thuyet.mjs';

const { ra, loi } = await docLyThuyet({ nem: false });
for (const d of ra) {
  const ks = Object.keys(d.trams);
  console.log(`✓ ${d.bai}: trạm ${ks.join(', ')} · ${ks.reduce((n, k) => n + d.trams[k].man.length, 0)} màn · ${d.hocsinh ? 'học sinh thấy' : 'chỉ thầy thấy'}`);
}
if (loi.length) { console.log(`\n${loi.length} lỗi:`); for (const l of loi) console.log('✗ ' + l); process.exit(1); }
console.log('Không có lỗi.');
