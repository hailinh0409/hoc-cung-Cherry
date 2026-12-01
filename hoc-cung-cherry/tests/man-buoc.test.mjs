// Màn theo bước (thầy duyệt 01/12/2026): gộp lượt đọc vào bước làm, luật chạm là chấm / bấm Kiểm tra (client/chat.js)
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseBank } from '../lib/latex.js';
import { chatPlan, chatGroups, chatTapNow, chatMauAuto, chatIntro } from '../client/chat.js';
import { hinhHocPick, hinhHocCheck, hinhHocReady } from '../client/hinhhoc.js';

const bai = ma => parseBank(readFileSync(new URL(`../ngan-hang/tram/${ma.replace(/-.*/, '').replace('k', 'lop')}/${ma}.tex`, import.meta.url), 'utf8'));
const loai = (screens, g) => g.map(i => screens[i].type + (screens[i].kind ? ':' + screens[i].kind : ''));
const fig = src => ({ figure: { kind: 'hinhrieng', src } });

test('gộp lượt đọc vào bước làm kế tiếp; hình khác nhau thì tách; sao và kết trạm là màn riêng', () => {
  const s = [
    { type: 'read', kind: 'quytac' }, { type: 'read', kind: 'luuy' }, { type: 'quiz' }, // 0-2: một màn
    { type: 'vidu', ...fig('A') }, { type: 'quiz', ...fig('A') }, // 3-4: cùng hình A
    { type: 'read', kind: 'dinhnghia', ...fig('B') }, { type: 'mau', ...fig('C') }, // 5 | 6: hai hình khác nhau
    { type: 'read', kind: 'tinhchat' }, { type: 'tap', ...fig('D') }, // 7-8: thẻ không hình đi cùng hình D
    { type: 'sao' }, { type: 'sao' }, { type: 'closing', sao: true },
  ];
  assert.deepEqual(chatGroups(s), [[0, 1, 2], [3, 4], [5], [6], [7, 8], [9], [10], [11]]);
  // lượt đọc cuối không có bước làm sau: màn riêng trước câu lấy sao
  assert.deepEqual(chatGroups([{ type: 'quiz' }, { type: 'read' }, { type: 'sao' }, { type: 'closing' }]), [[0], [1, 2], [3]]);
});

test('bài mẫu k8-b8 trạm 1: quy tắc + lưu ý + Thử ngay một màn, ví dụ + Thử ngay một màn', () => {
  const t = bai('k8-b8').trams[0], sao = [{ type: 'ex' }, { type: 'exfb' }];
  const { screens } = chatPlan(t.chat, sao), groups = chatGroups(screens);
  assert.deepEqual(groups.map(g => loai(screens, g)), [
    ['calc'], ['tap'], ['read:quytac', 'read:luuy', 'quiz'], ['vidu', 'quiz'], ['quiz'], ['sao'], ['sao'], ['closing'],
  ]);
  assert.ok(groups.length < screens.length);
});

test('mọi trạm của 5 bài mẫu: mỗi lượt vào đúng một màn, theo thứ tự, mỗi màn một hình', () => {
  for (const ma of ['k6-b4', 'k6-b12', 'k7-b12', 'k7-b18', 'k8-b8']) for (const t of bai(ma).trams) {
    const { screens } = chatPlan(t.chat, [{ type: 'ex' }]), groups = chatGroups(screens);
    assert.deepEqual(groups.flat(), screens.map((_, i) => i), ma);
    for (const g of groups) {
      assert.ok(new Set(g.map(i => screens[i].figure?.src).filter(Boolean)).size <= 1, ma + ': một màn hai hình');
      // chỉ lượt cuối của màn là lượt phải làm
      for (const i of g.slice(0, -1)) assert.ok(['read', 'vidu'].includes(screens[i].type), ma);
    }
  }
});

test('câu không tính điểm chạm là chấm; câu lấy sao phải bấm Kiểm tra', () => {
  for (const type of ['quiz', 'calc', 'tap', 'region', 'mau']) assert.equal(chatTapNow({ type }), true, type);
  for (const type of ['sao', 'read', 'vidu', 'closing']) assert.equal(chatTapNow({ type }), false, type);
});

test('hình mẫu chạm nhiều mục: chọn đúng mà chưa đủ thì chờ, chọn sai hoặc đủ đúng thì chấm luôn', () => {
  const t = bai('k7-b12').trams[0];
  const sc = t.chat.parts[0].screens.find(s => s.type === 'mau' && /ABD/.test(s.mau.prompt));
  const p = sc.fig.mau.params, kind = { check: hinhHocCheck, ready: hinhHocReady };
  const after = i => { const st = {}; hinhHocPick(p, st, i); return st; };
  const n = p.the.length, cho = [...Array(n).keys()].filter(i => !chatMauAuto(kind, p, after(i)));
  assert.equal(cho.length, 3); // ba góc của tam giác ABD: đúng mà chưa đủ, chờ chạm tiếp
  const st = {};
  for (const i of cho) hinhHocPick(p, st, i);
  assert.equal(chatMauAuto(kind, p, st), true);
  assert.equal(st.correct, undefined); // thử trên bản sao, không đổi trạng thái thật
  assert.equal(hinhHocCheck(p, st), '');
  assert.equal(st.correct, true);
  assert.equal(chatMauAuto({ can: () => true }, p, {}), true); // chọn một phép tính (tinh-buoc…): chọn là chấm
});

test('bật màn theo bước đúng các bài đã duyệt, theo mã bài', () => {
  const src = readFileSync(new URL('../client/tram.js', import.meta.url), 'utf8');
  const set = src.match(/MAN_BUOC=new Set\(\[([^\]]*)\]\)/)[1].match(/k\d+-b\d+/g);
  assert.deepEqual(set.sort(), ['k6-b12', 'k6-b4', 'k7-b12', 'k7-b18', 'k8-b1', 'k8-b8']);
  assert.match(src, /buoc:manBuoc\(t\)/);
});

test('màn giới thiệu: trạm 1 giới thiệu bài, trạm 2 trở đi giới thiệu trạm, làm lại lấy sao thì không', () => {
  const trams = bai('k8-b1').trams, L = { num: 1, title: 'Đơn thức', ch: { n: 1, title: 'Đa thức' } };
  const dau = chatIntro(trams, 0, L, false);
  assert.equal(dau.face, 'chao');
  assert.equal(dau.say, 'Chào \\ten! Bài này mình cùng học đơn thức nhé!');
  assert.equal(dau.kick, 'Chương 1. Đa thức · Bài 1');
  assert.deepEqual(dau.list, ['Nhận ra đơn thức', 'Thu gọn đơn thức', 'Tìm hệ số, phần biến, bậc', 'Cộng, trừ đơn thức đồng dạng']);
  for (const i of [1, 2, 3]) {
    const v = chatIntro(trams, i, L, false);
    assert.equal(v.face, 'chao');
    assert.equal(v.kick, `Trạm ${i + 1}/4`);
    assert.equal(v.goal, trams[i].goal);
    assert.ok(!v.list);
  }
  assert.equal(chatIntro(trams, 1, L, false).say, 'Chào \\ten! Trạm này ta cùng học thu gọn đơn thức nhé!');
  assert.equal(chatIntro(trams, 3, L, false).say, 'Chào \\ten! Trạm này ta cùng học cộng, trừ đơn thức đồng dạng nhé!');
  assert.ok(chatIntro(trams, 1, L, 'lai')); // học lại từ đầu: vẫn giới thiệu
  for (const i of [0, 1, 3]) assert.equal(chatIntro(trams, i, L, 'sao'), null); // "Làm lại lấy 3 sao"
  // chỉ bài màn theo bước mới có; chat.js không hiện khi vào thẳng câu lấy sao hoặc đang học dở
  const tram = readFileSync(new URL('../client/tram.js', import.meta.url), 'utf8');
  assert.match(tram, /intro:manBuoc\(t\)\?chatIntro\(t\.trams,i,L,mode\):null/);
  const chat = readFileSync(new URL('../client/chat.js', import.meta.url), 'utf8');
  assert.match(chat, /const intro = buoc && options\.intro && !options\.startAtSao && !visits\.length/);
});

test('k8-b1: hình hộp TikZ ở mở bài trạm 1, khép vòng trạm 2 và trạm 4, cùng một khối', () => {
  const t = bai('k8-b1'), src = tr => chatPlan(tr.chat, []).screens.map(s => s.figure?.src).filter(s => /tikzpicture/.test(s || ''));
  const [a, b, c, d] = t.trams.map(src);
  assert.equal(a.length, 1); assert.equal(b.length, 1); assert.equal(c.length, 0); assert.equal(d.length, 1);
  assert.equal(new Set([...a, ...b, ...d]).size, 1);
  assert.match(a[0], /\{\$3x\$\}[\s\S]*\{\$x\$\}[\s\S]*\{\$y\$\}/);
});

test('kho hình dịch trên máy (ngan-hang/hinh): sha1 khớp mã TikZ, hình không lỗi thì có file .svgz', async () => {
  const { docDanhMuc, svgzMay, sha1 } = await import('../scripts/dich-tikz.mjs');
  const dm = docDanhMuc();
  for (const [h, x] of Object.entries(dm)) {
    assert.equal(sha1(x.tikz), h);
    if (!x.loi) assert.ok(svgzMay(h), h + ' thiếu file .svgz');
  }
});
