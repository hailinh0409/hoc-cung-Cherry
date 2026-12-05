// Kho bài trên máy cũ (02/12/2026): máy chủ gửi tóm tắt bài cho bản đồ, máy chỉ đọc bài khi mở;
// kho bài lưu trên máy, máy chủ chỉ gửi chữ bài mới hoặc vừa sửa.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dauBai as dauMay, dauKho, ghepKho } from '../client/kho-bai.js';
import { tomTat, dauBai as dauChu } from '../lib/tom-tat.js';

const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('dấu bài: máy học sinh và máy chủ tính giống nhau, đổi lần sửa thì đổi dấu', () => {
  for (const [id, u] of [['soan-k8-b1', '2026-12-02T05:00:00.000Z'], ['lop7-so-huu-ti', ''], ['ê ơ', 'x']]) assert.equal(dauMay(id, u), dauChu(id, u));
  assert.notEqual(dauMay('a', '1'), dauMay('a', '2'));
  assert.equal(dauKho([{ id: 'a', capnhat: '1', text: 'x' }, { id: 'b', capnhat: '', text: 'y' }, { id: 'c', capnhat: '2' }]), dauMay('a', '1'), 'chỉ bài có chữ và có lần sửa');
});

test('ghép kho: bài máy chủ không gửi chữ (daCo) lấy chữ trong kho; thiếu thì báo cần tải đầy đủ', () => {
  const cu = [{ id: 'a', capnhat: '1', text: 'A cũ' }, { id: 'b', capnhat: '1', text: 'B' }];
  const ds = ghepKho([{ id: 'a', capnhat: '2', text: 'A mới' }, { id: 'b', capnhat: '1', daCo: 1, title: 'B' }], cu);
  assert.deepEqual(ds, [{ id: 'a', capnhat: '2', text: 'A mới' }, { id: 'b', capnhat: '1', title: 'B', text: 'B' }]);
  assert.equal(ghepKho([{ id: 'c', capnhat: '1', daCo: 1 }], cu), null);
  assert.equal(ghepKho([{ id: 'a', capnhat: '9', daCo: 1 }], cu), null, 'kho có bài nhưng khác lần sửa');
});

test('tóm tắt máy chủ của mọi bài trạm: không lỗi, có câu hỏi, đúng số trạm', () => {
  const G = new URL('../ngan-hang/tram/', import.meta.url);
  let n = 0;
  for (const d of readdirSync(G).filter(x => x.startsWith('lop')))
    for (const f of readdirSync(new URL(d + '/', G))) {
      const s = readFileSync(new URL(d + '/' + f, G), 'utf8');
      const m = tomTat(s);
      assert.equal(m.loi, 0, f);
      assert.equal(m.tram, (s.match(/^\s*\\begin\{tram\}/gm) || []).length, f);
      n++;
    }
  assert.ok(n > 70);
});

test('app chỉ đọc bài khi cần: dựng danh sách bài không phân tích bài nào', () => {
  const app = R('client/app.js');
  const src = app.slice(app.indexOf('let DOC_N=0;'), app.indexOf('return o}', app.indexOf('let DOC_N=0;')) + 9);
  let goi = 0;
  const fromDoc = new Function('PHAN', 'parseTopic', 'window', src + '\nreturn fromDoc;')({ 'dai-so': 1 }, t => { goi++; return { title: 'T', levels: [{ qs: [1] }], errors: [], theory: null, trams: [1, 2] }; }, {});
  const ts = Array.from({ length: 40 }, (_, i) => fromDoc({ id: 'b' + i, data: () => ({ title: 'Bài ' + i, text: '\\chude{x}', tom: { loi: 0, tl: 0, cau: 1, tram: 2 } }) }));
  assert.equal(goi, 0, 'chưa đọc bài nào');
  assert.equal(ts[3].trams.length, 2);
  assert.equal(goi, 1, 'mở một bài thì chỉ đọc bài đó');
  ts[3].theory = { x: 1 };
  assert.deepEqual(ts[3].theory, { x: 1 }, 'sửa lý thuyết (trang giáo viên) vẫn ghi được');
  // bản đồ dùng tóm tắt
  for (const h of ['const tomOf=', 'const visible=t=>{if(GV())return true;if(t.status!==\'giao\')return false;const m=tomOf(t)', 'const hasQ=t=>{const m=tomOf(t)', 'const nMan=t=>{const m=tomOf(t)', 'const isTL=t=>{const m=tomOf(t)'])
    assert.ok(app.includes(h), h);
});

test('máy chủ gửi tóm tắt kèm mỗi bài, bỏ chữ bài máy đã có; app lưu kho trên máy', () => {
  const t = R('lib/topics.js'), sync = R('app/api/sync/route.js'), real = R('client/real.js');
  assert.match(t, /\.\.\.\(co \? \{ daCo: 1 \} : \{ text: source \}\)/);
  assert.match(t, /source: t\.source, tom: tomCua\(t\)/);
  assert.match(t, /KHO\.get\(topicVersion\)/, 'phần nặng nhớ theo phiên bản kho');
  assert.match(sync, /daCo\(params\.get\('co'\)\)/);
  assert.match(real, /\/\*@@KHO-BAI@@\*\//);
  assert.match(real, /const c=await khoDoc\(KHO_ID\)/);
  assert.match(real, /ghepKho\(j\.topics, KHO_RAW\)/);
  const html = R('public/app.html');
  assert.ok(html.includes('function ghepKho') && !html.includes('@@KHO-BAI@@'), 'build đã chèn client/kho-bai.js');
});

test('iPhone cũ: IndexedDB mở mãi không trả lời thì khoDoc vẫn xong (không kẹt màn mở đầu)', async () => {
  const { khoDoc } = await import('../client/kho-bai.js');
  const cu = globalThis.indexedDB;
  globalThis.indexedDB = { open: () => ({}) }; // không bao giờ gọi onsuccess/onerror
  try {
    const t0 = Date.now();
    assert.equal(await khoDoc('acc'), null);
    assert.ok(Date.now() - t0 < 6000);
  } finally { globalThis.indexedDB = cu; }
});
