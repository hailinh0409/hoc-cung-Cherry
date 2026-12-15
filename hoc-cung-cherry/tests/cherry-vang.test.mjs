// Quả Cherry vàng: bảng thưởng (thầy chốt 01/12/2026, docs/tien-do/tien-te-golden-cherry.md)
import test from 'node:test';
import assert from 'node:assert/strict';
import { CV, CV_MUA, QUA_CAU, QUA_CB, cvChuoi, cvTran, cvBac, cvMua, cvRaMat, cvKhoiMuc, cvDe, cvSoGoiY } from '../lib/cherry-vang.js';
import { ITEM, ITEMS } from '../lib/items.js';

// 15/12/2026 thầy chốt: mỗi câu đúng +5, combo 5/10/15 thêm 10/20/30; mọi mức khác ×10; bỏ thưởng theo sao
test('câu đúng và combo', () => {
  assert.equal(QUA_CAU, 5); assert.deepEqual(QUA_CB, { 5: 10, 10: 20, 15: 30 });
});
test('chuỗi ngày: +1 mỗi ngày, mốc 7 và 30 ngày', () => {
  assert.equal(cvChuoi(1), 20); assert.equal(cvChuoi(7), 70); assert.equal(cvChuoi(14), 70);
  assert.equal(cvChuoi(30), 220); assert.equal(cvChuoi(210), 270); assert.equal(cvChuoi(0), 0);
});
test('trận thi đấu: dưới 50% (đoán bừa) không có quả', () => {
  assert.equal(cvTran(4, 10), 0); assert.equal(cvTran(5, 10), 20); assert.equal(cvTran(7, 10), 20); assert.equal(cvTran(8, 10), 30); assert.equal(cvTran(0, 0), 0);
});
test('lên bậc và thưởng cuối mùa', () => {
  assert.equal(cvBac(1), 50); assert.equal(cvBac(7), 350);
  assert.equal(cvMua(3, 12), 250); assert.equal(cvMua(7, 9), 0); assert.equal(cvMua(7, 10), 1000); assert.equal(CV_MUA.length, 8);
});
test('thưởng ra mắt: 3 × chuỗi dài nhất, tối đa 90', () => {
  assert.deepEqual([0, 7, 30, 100].map(cvRaMat), [0, 210, 900, 900]);
});
test('thử thách cả khối, đề ôn tập, gợi ý', () => {
  assert.equal(cvKhoiMuc(3), 200); assert.equal(cvKhoiMuc(30), 1200);
  assert.equal(cvDe(79), CV.de); assert.equal(cvDe(80), CV.de + CV.de80);
  assert.equal(cvSoGoiY({ a: 2, b: 1 }), 3);
});
test('giá đồ: ×10 từ 15/12/2026, màu Kim ×2 (đắt nhất 5200 quả)', () => {
  assert.equal(ITEM['hat-len-0'].price, 120);
  assert.equal(ITEM['hat-vuongmien-9'].price, 5200);
  const max = Math.max(...ITEMS.filter(x => !x.special).map(x => x.price));
  assert.equal(max, 5200);
  // 2 cảnh sân khấu miễn phí (05/12/2026): Sân thượng đêm sao, Lớp học buổi sáng
  assert.ok(ITEMS.filter(x => !x.special && x.id !== 'canh-dem' && x.id !== 'canh-lop').every(x => x.price >= 1));
});

test('thành tích: thưởng ít 5–20 quả, đủ 18 thành tích, tổng 200', async () => {
  const { CV_ACH, cvAch } = await import('../lib/cherry-vang.js');
  const { readFileSync } = await import('node:fs');
  const app = readFileSync(new URL('../client/app.js', import.meta.url), 'utf8');
  const ids = [...app.slice(app.indexOf('const ACH_NHOM=')).split('];')[0].matchAll(/ids:\[([^\]]*)\]/g)].flatMap(m => m[1].match(/'[^']+'/g).map(x => x.slice(1, -1)));
  assert.equal(ids.length, 18);
  assert.deepEqual(Object.keys(CV_ACH).sort(), ids.slice().sort());
  for (const id of ids) assert.ok(cvAch(id) >= 50 && cvAch(id) <= 200 && cvAch(id) % 50 === 0, id);
  assert.equal(Object.values(CV_ACH).reduce((s, x) => s + x, 0), 2000);
  assert.equal(cvAch('khong-co'), 0);
  // cân bằng: em chăm tuần đầu (~125 quả/tuần) thường đạt các thành tích dưới đây; thưởng thêm không quá nửa tuần học
  const tuanDau = ['start', 'perfect', 'top', 'c100', 'combo5', 'combo10', 's7', 'chest7'].reduce((s, id) => s + cvAch(id), 0);
  assert.equal(tuanDau, 550);
  assert.ok(tuanDau <= 1250 / 2);
  // thành tích khó thưởng nhiều hơn thành tích dễ cùng nhóm
  for (const [a, b, c] of [['c100', 'c500'], ['combo5', 'combo10', 'combo20'], ['s7', 's30'], ['gold', 'dia', 'chal'], ['col10', 'col50', 'col150']])
    assert.ok(cvAch(a) < cvAch(b) && (!c || cvAch(b) < cvAch(c)), a);
});

test('thành tích: thưởng 1 lần qua addCV, ghi P.achcv, đồng bộ và gộp; không thưởng bù thành tích cũ', async () => {
  const { readFileSync } = await import('node:fs');
  const app = readFileSync(new URL('../client/app.js', import.meta.url), 'utf8');
  const chk = app.slice(app.indexOf('function checkAch(){'), app.indexOf('function achMung('));
  assert.match(chk, /if\(DB&&DBSTATE!=='ok'\)return/, 'chưa tải xong dữ liệu máy chủ thì chưa xét');
  assert.match(chk, /if\(!P\.ach\[a\.id\]&&a\.t\(P\)\)\{P\.ach\[a\.id\]=/, 'chỉ xét thành tích vừa đạt lần đầu');
  assert.match(chk, /if\(!P\.achcv\[a\.id\]\)\{const q=addCV\(cvAch\(a\.id\),0,false\);if\(q\)P\.achcv\[a\.id\]=q\}/);
  assert.match(app, /ach:P\.ach,achcv:P\.achcv\|\|\{\},/, 'gửi lên máy chủ');
  assert.match(app, /if\(d\.achcv\)P\.achcv=\{\.\.\.d\.achcv,\.\.\.\(P\.achcv\|\|\{\}\)\}/, 'gộp giữa các máy');
  assert.match(app, /function addCV\(n,lap,el\)\{if\(!P\|\|!ACC\|\|ACC\.teacher/, 'giáo viên không có quả');
  // mô phỏng: thành tích đã có trong P.ach (đạt từ trước) không được thưởng; thành tích mới thưởng đúng 1 lần
  const { cvAch } = await import('../lib/cherry-vang.js');
  const ACH = [{ id: 'start', t: () => true }, { id: 'c100', t: () => true }, { id: 'c500', t: () => false }];
  const P = { ach: { start: '2026-11-01' }, gc: 0 }; let DB = null, DBSTATE = 'ok';
  const addCV = n => { P.gc += n; return n };
  const checkAch = new Function('P', 'ACH', 'DB', 'DBSTATE', 'addCV', 'cvAch', 'save', 'syncMine', 'setTimeout', 'achMung', 'ACH_Q',
    chk.replace(/^function checkAch\(\)\{/, '').replace(/\}\s*$/, ''));
  const run = () => checkAch(P, ACH, DB, DBSTATE, addCV, cvAch, () => {}, () => {}, () => {}, () => {}, []);
  run(); assert.equal(P.gc, cvAch('c100')); assert.deepEqual(Object.keys(P.achcv), ['c100']);
  run(); run(); assert.equal(P.gc, cvAch('c100'), 'mở lại không thưởng trùng');
  delete P.ach.c100; run(); assert.equal(P.gc, cvAch('c100'), 'máy khác mất P.ach nhưng có P.achcv: không thưởng lại');
});
