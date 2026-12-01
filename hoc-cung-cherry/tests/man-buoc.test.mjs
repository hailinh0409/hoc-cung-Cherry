// Màn theo bước (thầy duyệt 01/12/2026): gộp lượt đọc vào bước làm, luật chạm là chấm / bấm Kiểm tra (client/chat.js)
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseBank } from '../lib/latex.js';
import { chatPlan, chatGroups, chatTapNow, chatMauAuto, chatIntro, chatKetMat, chatKetHoc, CHAT_THE_CHINH } from '../client/chat.js';
import { uocMan, caoChu, rongChu, VUA_MAN } from '../lib/vua-man.js';
const chatGroupsReal = chatGroups;
import { hinhHocPick, hinhHocCheck, hinhHocReady } from '../client/hinhhoc.js';

const bai = ma => parseBank(readFileSync(new URL(`../ngan-hang/tram/${ma.replace(/-.*/, '').replace('k', 'lop')}/${ma}.tex`, import.meta.url), 'utf8'));
const loai = (screens, g) => g.map(i => screens[i].type + (screens[i].kind ? ':' + screens[i].kind : ''));
const fig = src => ({ figure: { kind: 'hinhrieng', src } });

test('gộp lượt đọc vào bước làm kế tiếp; hình khác nhau thì tách; sao và kết trạm là màn riêng', () => {
  const chatGroups = s => chatGroupsReal(s, () => true); // bỏ ngưỡng chiều cao: chỉ xét luật gộp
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

test('bài mẫu k8-b8 trạm 1: thẻ dài không gộp được với câu hỏi thì thành màn đọc riêng', () => {
  const t = bai('k8-b8').trams[0], sao = [{ type: 'ex' }, { type: 'exfb' }];
  const { screens } = chatPlan(t.chat, sao), groups = chatGroups(screens);
  // Phông nội dung LM Sans 20px (01/12/2026): Quy tắc + Lưu ý + câu hỏi không vừa một màn. Sau khi chỉnh ước lượng theo số đo
  // thật (học thử k8-b1 01/12/2026: phân số trong dòng, không nhãn "Thử ngay", bong bóng ẩn) thì "Lưu ý" đi cùng câu hỏi áp dụng nó,
  // Quy tắc thành màn đọc riêng (đã thử ở 390×844: không cuộn)
  assert.deepEqual(groups.map(g => loai(screens, g)), [
    ['calc'], ['tap'], ['read:quytac'], ['read:luuy', 'quiz'], ['vidu'], ['quiz'], ['quiz'], ['sao'], ['sao'], ['closing'],
  ]);
  // bỏ ngưỡng thì gộp như cũ
  assert.deepEqual(chatGroups(screens, () => true).map(g => loai(screens, g)).slice(2, 4),
    [['read:quytac', 'read:luuy', 'quiz'], ['vidu', 'quiz']]);
});

/* Ngưỡng gộp (thầy chốt 01/12/2026): mỗi màn đọc hết trên 390×844 không cuộn. lib/vua-man.js ước chiều cao theo
   chữ đã bỏ lệnh LaTeX, số dòng \\, công thức hiển thị \[…\], có hình hay không. */
const the = (body, kind = 'dinhnghia') => ({ type: 'read', kind, title: 'Thẻ', body });
const hoi = (q, n = 3) => ({ type: 'quiz', quiz: { q, opts: Array.from({ length: n }, (_, i) => ({ text: '$' + i + '$', ok: !i, why: 'Đúng.' })) } });
test('ngưỡng gộp: ước chiều cao theo chữ, dòng \\\\, công thức hiển thị, hình', () => {
  assert.equal(rongChu('\\textbf{ab} cd'), rongChu('ab cd')); // lệnh LaTeX bỏ
  assert.ok(rongChu('$\\dfrac{1}{23}$') < rongChu('$1\\cdot 23$')); // phân số lấy vế dài hơn
  const motDong = caoChu('Một câu ngắn.');
  assert.equal(motDong, VUA_MAN.dong);
  assert.equal(caoChu('Một câu ngắn. \\\\ Câu thứ hai.'), 2 * VUA_MAN.dong); // \\ xuống dòng
  assert.ok(caoChu('Câu. \\[x^2+1\\]') >= motDong + VUA_MAN.congThucRieng); // công thức hiển thị riêng dòng
  assert.ok(caoChu('chữ '.repeat(60)) >= 4 * VUA_MAN.dong); // câu dài tự xuống dòng
  const ngan = the('Đơn thức là biểu thức đại số chỉ gồm một số, hoặc một biến, hoặc một tích giữa các số và các biến.');
  assert.ok(uocMan([ngan, hoi('$2xy^2$ có phải đơn thức không?', 2)]).vua);
  // cùng thẻ và câu hỏi, thêm hình thì không còn vừa
  const hinh = { ...hoi('$2xy^2$ có phải đơn thức không?', 4), figure: { src: 'x' } };
  assert.ok(uocMan([ngan, hinh]).cao > uocMan([ngan, hoi('$2xy^2$ có phải đơn thức không?', 4)]).cao + 150);
  const dai = the(Array.from({ length: 6 }, () => 'Một dòng ví dụ dài $3x\\cdot x\\cdot y$ là các đơn thức.').join(' \\\\ ') + ' \\[2x\\cdot 3xy=(2\\cdot 3)(x\\cdot x)y=6x^2y\\]');
  assert.ok(!uocMan([dai, hoi('Câu hỏi?', 4)]).vua);
  assert.ok(uocMan([dai]).vua); // một mình thì vừa
});
test('ngưỡng gộp: thẻ sát câu hỏi ở lại cùng màn, thẻ trước thành màn đọc riêng; đủ ngắn thì gộp hết', () => {
  const a = the('Thẻ một. '.repeat(30)), b = the('Thẻ hai ngắn.', 'luuy'), q = hoi('Câu hỏi?', 4);
  assert.deepEqual(chatGroups([a, b, q, { type: 'closing' }]), [[0], [1, 2], [3]]);
  assert.deepEqual(chatGroups([the('Ngắn.'), b, hoi('Câu?', 2), { type: 'closing' }]), [[0, 1, 2], [3]]);
  // màn đọc riêng vẫn không quá một màn: hai thẻ dài không gom chung
  assert.deepEqual(chatGroups([a, a, a, q]).length, 4);
});
test('k8-b1 sau khi tách ý: mọi màn ước vừa 390×844; thẻ chính phát biểu không kèm ví dụ', () => {
  for (const t of bai('k8-b1').trams) {
    const { screens } = chatPlan(t.chat, []);
    for (const g of chatGroups(screens)) {
      const lam = g.filter(i => !['read', 'vidu'].includes(screens[i].type));
      if (g.length > 1 || !lam.length) assert.ok(uocMan(g.map(i => screens[i])).vua, t.name + ': ' + loai(screens, g));
    }
    for (const s of screens.filter(s => s.type === 'read')) assert.ok(!/\\\\|\\\[/.test(s.body), t.name + ': thẻ còn ví dụ ' + s.title);
  }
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

test('màn tổng kết trạm: nét mặt theo sao, "Cậu vừa học được" là tiêu đề thẻ chính (tối đa 3), không có thì lấy mục tiêu', () => {
  assert.equal(chatKetMat(3), 'vui');
  assert.equal(chatKetMat(2), 'khen');
  assert.equal(chatKetMat(1), 'khen');
  assert.equal(chatKetMat(0), 'dong-vien');
  const ten = tr => chatKetHoc(tr).map(h => h.title);
  const k8 = bai('k8-b1').trams;
  assert.deepEqual(ten(k8[0]), ['Đơn thức']); // bỏ Lưu ý "Cần nhớ"
  assert.deepEqual(ten(k8[1]), ['Đơn thức thu gọn', 'Thu gọn đơn thức']);
  assert.deepEqual(ten(k8[2]), ['Hệ số, phần biến', 'Bậc của đơn thức']); // thẻ hệ số dạy ở đầu trạm 3
  assert.deepEqual(chatKetHoc(k8[3]).map(h => h.kind), ['dinhnghia', 'quytac']);
  assert.deepEqual(ten(bai('k6-b12').trams[1]), ['Bội chung nhỏ nhất', 'Ba bước tìm BCNN']);
  assert.deepEqual(ten(bai('k6-b4').trams[1]), ['Phép trừ', 'Hiệu thay đổi thế nào']);
  // mọi trạm của các bài màn theo bước đều có ít nhất một dòng
  for (const ma of ['k6-b4', 'k6-b12', 'k7-b12', 'k7-b18', 'k8-b8', 'k8-b1']) for (const tr of bai(ma).trams) {
    const h = chatKetHoc(tr);
    assert.ok(h.length >= 1 && h.length <= 3, ma + ' ' + tr.name);
    assert.ok(h.every(x => CHAT_THE_CHINH.includes(x.kind)), ma + ' ' + tr.name);
  }
  // trạm chỉ có lưu ý: lấy \muctieu; trùng tiêu đề thì một dòng; quá 3 thì cắt
  const read = (kind, title) => ({ type: 'read', kind, title });
  const tram = screens => ({ goal: 'Mục tiêu trạm.', chat: { parts: [{ screens }] } });
  assert.deepEqual(chatKetHoc(tram([read('luuy', 'Cần nhớ')])), [{ kind: '', title: 'Mục tiêu trạm.' }]);
  assert.deepEqual(ten(tram([read('quytac', 'A'), read('tinhchat', 'A'), read('dinhly', 'B'), read('congthuc', 'C'), read('dinhnghia', 'D')])), ['A', 'B', 'C']);
  assert.deepEqual(chatKetHoc({}), []);
  // chỉ màn theo bước có màn tổng kết; chat cũ giữ màn kết cũ
  const src = readFileSync(new URL('../client/tram.js', import.meta.url), 'utf8');
  assert.match(src, /ket:mb\?tramKet\(t,i,st,/);
  assert.match(src, /const st=nOk===res\.length\?3:nOk\?2:nFix\?1:0/); // thang sao không đổi
  const chat = readFileSync(new URL('../client/chat.js', import.meta.url), 'utf8');
  assert.match(chat, /if \(sc\.type === 'closing' && visits\[index\]\.result\?\.ket\) showKet/);
});

test('âm thanh bước không tính điểm: đi qua sfx của app (theo nút tắt âm), không thêm file', () => {
  const fx = readFileSync(new URL('../client/fx.js', import.meta.url), 'utf8');
  for (const k of ['dung', 'sai', 'chon', 'hien', 'tiep', 'ket0', 'ket', 'ket3']) assert.match(fx, new RegExp('\\b' + k + ':\\(\\)=>'), k);
  assert.match(fx, /function tone\([^)]*\)\{if\(muted\)return;/);
  const lesson = readFileSync(new URL('../client/lesson.js', import.meta.url), 'utf8');
  assert.match(lesson, /sfx:typeof sfx==='object'\?sfx:null/);
  const chat = readFileSync(new URL('../client/chat.js', import.meta.url), 'utf8');
  for (const k of ['dung', 'sai', 'tiep', 'hien']) assert.match(chat, new RegExp(`am\\('${k}'\\)|'${k}'`), k);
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

test('k8-b1: hình hai thùng quà TikZ ở mở bài trạm 1 và khép vòng trạm 4 cùng một khối; trạm 2 hộp 3x, x, y', () => {
  const t = bai('k8-b1'), src = tr => chatPlan(tr.chat, []).screens.map(s => s.figure?.src).filter(s => /tikzpicture/.test(s || ''));
  const [a, b, c, d] = t.trams.map(src);
  assert.equal(a.length, 1); assert.equal(b.length, 1); assert.equal(c.length, 0); assert.equal(d.length, 1);
  assert.equal(new Set([...a, ...d]).size, 1);
  assert.match(a[0], /An[\s\S]*Bình/);
  assert.notEqual(b[0], a[0]);
  assert.match(b[0], /\{\$3x\$\}[\s\S]*\{\$x\$\}[\s\S]*\{\$y\$\}/);
  // mở bài không dùng thuật ngữ mới
  const mo = t.trams[0].chat.parts[0].screens[0];
  assert.ok(!/đơn thức|hệ số/i.test(JSON.stringify(mo)));
});

test('kho hình dịch trên máy (ngan-hang/hinh): sha1 khớp mã TikZ, hình không lỗi thì có file .svgz', async () => {
  const { docDanhMuc, svgzMay, sha1 } = await import('../scripts/dich-tikz.mjs');
  const dm = docDanhMuc();
  for (const [h, x] of Object.entries(dm)) {
    assert.equal(sha1(x.tikz), h);
    if (!x.loi) assert.ok(svgzMay(h), h + ' thiếu file .svgz');
  }
});
