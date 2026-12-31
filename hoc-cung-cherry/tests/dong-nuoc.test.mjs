// Đong nước (31/12/2026): luật rót, bộ giải (lib/dong-nuoc.js), kho màn (client/dong-nuoc-man.js), lưu tiến độ (lib/validate.js)
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dnDau, dnLam, dnDat, dnGiai } from '../lib/dong-nuoc.js';

const KHO = new Function(readFileSync(new URL('../client/dong-nuoc-man.js', import.meta.url), 'utf8') + ';return DN_KHO')();
const vo = (b, v) => ({ b, voi: -1, bo: 1, dich: [v] });

test('bộ giải đúng với các bài cổ điển', () => {
  assert.equal(dnGiai(vo([3, 5], 4)).it, 6);
  assert.equal(dnGiai({ b: [3, 5, 8], d: [0, 0, 8], voi: 0, bo: 0, dich: [4, 4] }).it, 7);
  assert.equal(dnGiai(vo([4, 6], 3)), null); // số lẻ không đong được bằng hai bình chẵn
});

test('luật rót: đầy bình nhận thì dừng, bể có hạn, không vòi, không đổ bỏ', () => {
  const m = { b: [3, 5], voi: 6, bo: 1, dich: [4] };
  let s = dnLam(m, dnDau(m), 'v', 1); assert.deepEqual(s, [0, 5, 1]);
  s = dnLam(m, s, 1, 0); assert.deepEqual(s, [3, 2, 1]);
  assert.deepEqual(dnLam(m, s, 'v', 1), [3, 3, 0]);
  assert.deepEqual(dnLam(m, s, 0, 'x'), [0, 2, 1]);
  const k = { b: [3, 5, 8], d: [0, 0, 8], voi: 0, bo: 0, dich: [4] };
  assert.equal(dnLam(k, dnDau(k), 'v', 0), null); assert.equal(dnLam(k, dnDau(k), 2, 'x'), null);
});

test('kho màn: 6 nhóm × 5 màn, bộ số không trùng, lời giải của máy đi được thật', () => {
  assert.equal(KHO.length, 6); const da = new Set();
  for (const [ten, ms] of KHO) {
    assert.equal(ms.length, 5);
    ms.forEach((kho, i) => {
      assert.ok(kho.length >= 2, `${ten} ${i + 1}: ${kho.length} bộ`);
      const its = kho.map(m => {
        const c = JSON.stringify(m); assert.ok(!da.has(c), 'trùng ' + c); da.add(c);
        const r = dnGiai(m); let s = dnDau(m);
        for (const [a, z] of r.di) { assert.ok(!dnDat(m, s)); s = dnLam(m, s, a, z); assert.ok(s); }
        assert.ok(dnDat(m, s)); assert.ok(r.it >= 3 && r.it <= 13); return r.it;
      });
      assert.ok(Math.max(...its) - Math.min(...its) <= 3, `${ten} ${i + 1}: độ khó lệch ${its}`);
    });
  }
});

test('máy chủ giữ tiến độ Đong nước, bỏ chuỗi hỏng; hai máy gộp lấy kết quả tốt hơn', async () => {
  const src = readFileSync(new URL('../lib/validate.js', import.meta.url), 'utf8');
  assert.match(src, /\{ dns: t\.dns \}/);
  const tt = readFileSync(new URL('../client/thu-thach.js', import.meta.url), 'utf8');
  const gop = tt.slice(tt.indexOf('function ttGop'), tt.indexOf('/* ---------- học tới đâu'));
  const sao = tt.slice(tt.indexOf('function ttDnSao'), tt.indexOf('const TT_DNICO'));
  const T = { w: 'a', b: {}, dm: {}, dk: {}, dns: '12' + '0'.repeat(28) }, kq = {};
  new Function('ttData', 'TT_TRO', sao + gop + ';ttGop({w:"a",dns:"301"+"0".repeat(27)});ttGop({w:"a",dns:"9"})')(() => T, {});
  assert.equal(T.dns, '321' + '0'.repeat(27));
  // tiến độ bản đầu (có giới hạn số lần): màn đã qua tính 3 sao
  new Function('kq', 'ttData', sao + ";kq.a=ttDnSao({dn:'12'+'0'.repeat(28)});kq.b=ttDnSao({})")(kq, () => ({}));
  assert.equal(kq.a, '33' + '0'.repeat(28)); assert.equal(kq.b, '0'.repeat(30));
});

test('chấm sao (thầy chốt 31/12): ít nhất 3 sao, hơn 1 lần 2 sao, hơn từ 2 lần 1 sao', () => {
  const src = readFileSync(new URL('../client/dong-nuoc.js', import.meta.url), 'utf8').match(/const dnSaoCua=[^\n]+/)[0];
  const sao = new Function(src + ';return dnSaoCua')();
  assert.deepEqual([6, 7, 8, 9, 30].map(n => sao(n, 6)), [3, 2, 1, 1, 1]);
});

test('giao diện: public/dong-nuoc.js đúng cú pháp', () => {
  new Function(readFileSync(new URL('../public/dong-nuoc.js', import.meta.url), 'utf8'));
});
