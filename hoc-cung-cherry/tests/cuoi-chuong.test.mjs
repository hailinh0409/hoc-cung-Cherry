// Bài tập cuối chương (thầy chốt 02/12/2026): một bài, app tự phân loại ôn tập / học vượt; đạt thì mở các trạm chưa qua.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const src = R('client/cuoi-chuong.js');
const { ccCham, CC_DAT, CC_LUOT_NGAY } = new Function(src + '\nreturn { ccCham, CC_DAT, CC_LUOT_NGAY };')();

const de = (ds) => ds.flatMap(([bai, n, ok]) => Array.from({ length: n }, (_, i) => ({ _ok: i < ok, _cc: { bai, ten: bai + ' · Trạm ' + (i + 1) } })));

test('đạt: từ 80% và bài nào cũng đúng ít nhất một nửa', () => {
  assert.equal(CC_DAT, 0.8); assert.equal(CC_LUOT_NGAY, 2);
  assert.equal(ccCham(de([['b1', 4, 4], ['b2', 4, 3], ['b3', 3, 3], ['b4', 4, 3], ['b5', 3, 2]])).dat, true, '15/18 = 83%');
  assert.equal(ccCham(de([['b1', 4, 3], ['b2', 4, 3], ['b3', 3, 2], ['b4', 4, 3], ['b5', 3, 2]])).dat, false, '13/18 = 72%');
  const lech = ccCham(de([['b1', 4, 4], ['b2', 4, 4], ['b3', 3, 3], ['b4', 4, 4], ['b5', 3, 1]]));
  assert.equal(lech.pc, 89); assert.equal(lech.deuBai, false); assert.equal(lech.dat, false, 'đủ 80% nhưng một bài yếu thì chưa đạt');
  assert.equal(ccCham([]).dat, false);
});

test('app: ô cuối chương tự phân loại, học vượt đạt thì mở trạm (P.vuot), không sao không rương; tối đa 2 lần mỗi ngày', () => {
  const app = R('client/app.js');
  assert.match(src, /chua=ds\.filter\(x=>!quaOf\(x\.t,x\.i\)\)/);
  assert.match(src, /vuot:chua\.length>0/);
  assert.match(src, /if\(dat&&S\.chua\.length\)\{P\.vuot=P\.vuot\|\|\{\};for\(const x of S\.chua\)\{P\.vuot\[key_\(x\)\]=vnDay\(\)/);
  assert.doesNotMatch(src, /passLevel|P\.best\[/, 'không cộng sao');
  assert.match(app, /\|\|!!\(P&&P\.vuot&&P\.vuot\[key\(t,i\)\]\);/);
  assert.match(app, /if\(G\.mode==='cc'\)return ccKet\(tm\);/);
  assert.match(app, /q\._ok=ok;/);
  assert.match(src, /newG\('cc',items,\{ccK:k,ccN:n,/, 'không đè G.k (số thứ tự câu)');
  assert.match(app, /if\(ch&&ch\.n&&ccCo\(k,ch\.n\)\)out\.push\(\{cc:ch\}\)/);
  assert.match(app, /vuot:P\.vuot\|\|\{\},cc:P\.cc\|\|\{\}/);
  assert.match(R('scripts/build-app.mjs'), /R\('client\/cuoi-chuong\.js'\)/);
  assert.match(R('public/app.html'), /function ccKet/);
});
