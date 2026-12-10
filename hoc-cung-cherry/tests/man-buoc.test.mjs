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
  // Sau đó bong bóng Cherry cao tối thiểu 3 dòng (thầy góp 01/12/2026: Cherry cùng cỡ, cùng chỗ mọi màn): vùng giữa thấp đi
  // 17 px, "Lưu ý" không còn vừa cùng câu hỏi nên đi cùng thẻ Quy tắc thành màn đọc
  assert.deepEqual(groups.map(g => loai(screens, g)), [
    ['calc'], ['tap'], ['read:quytac', 'read:luuy'], ['quiz'], ['vidu'], ['quiz'], ['quiz'], ['sao'], ['sao'], ['closing'],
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
  for (const ma of ['k6-b4', 'k6-b12', 'k7-b1', 'k7-b12', 'k7-b18', 'k7-b2', 'k8-b8']) for (const t of bai(ma).trams) {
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
  const set = src.match(/MAN_BUOC=new Set\(\[([^\]]*)\]\)/)[1].match(/k\d+-(?:b\d+|c\d+-lt\d+)/g);
  assert.deepEqual(set.sort(), ['k6-b1', 'k6-b10', 'k6-b11', 'k6-b12', 'k6-b13', 'k6-b14', 'k6-b15', 'k6-b16', 'k6-b17', 'k6-b18', 'k6-b19', 'k6-b2', 'k6-b20', 'k6-b21', 'k6-b22', 'k6-b23', 'k6-b3', 'k6-b4', 'k6-b5', 'k6-b6', 'k6-b7', 'k6-b8', 'k6-b9', 'k6-c1-lt1', 'k6-c1-lt2', 'k6-c2-lt1', 'k6-c2-lt2', 'k6-c3-lt1', 'k6-c3-lt2', 'k6-c4-lt1', 'k6-c5-lt1', 'k7-b1', 'k7-b12', 'k7-b18', 'k7-b2', 'k8-b1', 'k8-b2', 'k8-b3', 'k8-b4', 'k8-b5', 'k8-b8', 'k8-c1-lt1', 'k8-c1-lt2']);
  assert.match(src, /buoc:manBuoc\(t\)/);
});

test('màn tổng kết trạm: nét mặt theo sao, "Cậu vừa học được" là tiêu đề thẻ chính (tối đa 3), không có thì lấy mục tiêu', () => {
  assert.equal(chatKetMat(3), 'an-mung');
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
  assert.deepEqual(ten(bai('k6-b4').trams[1]), ['Phép trừ', 'Hiệu không đổi']);
  // mọi trạm của các bài màn theo bước đều có ít nhất một dòng
  for (const ma of ['k6-b4', 'k6-b12', 'k7-b1', 'k7-b12', 'k7-b18', 'k7-b2', 'k8-b8', 'k8-b1']) for (const tr of bai(ma).trams) {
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
  assert.match(src, /const st=saoThang\(nOk,res\.length\)/); // thang sao chống bấm bừa (02/12/2026, tests/chong-bam-bua.test.mjs)
  const chat = readFileSync(new URL('../client/chat.js', import.meta.url), 'utf8');
  assert.match(chat, /if \(sc\.type === 'closing' && visits\[index\]\.result\?\.ket\) showKet/);
});

test('âm thanh bước không tính điểm: đi qua sfx của app (theo nút tắt âm), không thêm file', () => {
  const fx = readFileSync(new URL('../client/fx.js', import.meta.url), 'utf8');
  for (const k of ['dung', 'sai', 'chon', 'hien', 'tiep', 'ket0', 'ket', 'ket3']) assert.match(fx, new RegExp('\\b' + k + ':\\([^)]*\\)=>'), k);
  assert.match(fx, /function tone\([^)]*\)\{if\(muted\)return;/);
  assert.match(fx, /function amC\(\)\{if\(muted\)return null;/); // bộ âm mới màn bản đồ (09/12/2026) cũng theo nút tắt âm
  for (const k of ['noi', 'dung', 'sai', 'luot', 'tram', 'sao', 'vang']) assert.match(fx, new RegExp('\\b' + k + ':\\('), k);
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

test('k8-b1: hình hai thùng quà (app tự vẽ do-vat) ở mở bài trạm 1 và khép vòng trạm 4 cùng tham số; trạm 2 hộp 3x, x, y (hop-cn)', () => {
  const t = bai('k8-b1'), mau = tr => chatPlan(tr.chat, []).screens.map(s => s.figure?.mau).filter(m => ['do-vat', 'hop-cn'].includes(m?.name));
  const [a, b, c, d] = t.trams.map(mau);
  assert.equal(a.length, 1); assert.equal(b.length, 1); assert.equal(c.length, 0); assert.equal(d.length, 1);
  assert.equal(a[0].name, 'do-vat'); assert.deepEqual(d[0], a[0]);
  assert.deepEqual(a[0].params.hang.map(h => [h.ten, h.nhom[0].n]), [['An', 3], ['Bình', 5]]);
  assert.deepEqual(b[0], { name: 'hop-cn', params: { dai: '3x', rong: 'x', cao: 'y' } });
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

/* Thầy chốt 01/12/2026 (bài mẫu k8-b1): màn nào cũng có lời Cherry; Cherry đổi nét mặt theo tình huống; nhịp tương tác
   không quá 2 câu chọn phương án liền nhau. */
test('k8-b1: mọi màn có lời Cherry riêng; màn thiếu thì app thêm câu dự phòng ngắn theo loại màn, xoay vòng', async () => {
  const { chatThieuLoi, chatLoiDuPhong } = await import('../client/chat.js');
  for (const t of bai('k8-b1').trams) {
    const { screens } = chatPlan(t.chat, [{ type: 'ex' }]);
    for (const g of chatGroups(screens)) assert.ok(!chatThieuLoi(screens, g), t.name + ': ' + loai(screens, g));
  }
  const s = [{ type: 'read', kind: 'luuy', body: 'x' }, { type: 'quiz', quiz: { q: 'Câu?', opts: [] } },
    { type: 'vidu', body: 'a', sol: 'b' }, { type: 'mau', mau: { prompt: 'Kéo!' } }, { type: 'read', kind: 'dinhnghia', cherry: 'Đây!' },
    { type: 'sao' }, { type: 'closing' }];
  assert.ok(chatThieuLoi(s, [0, 1]));
  assert.ok(!chatThieuLoi(s, [3])); // lệnh \lamhinh lên bong bóng là lời riêng
  assert.ok(!chatThieuLoi(s, [4]) && !chatThieuLoi(s, [5]) && !chatThieuLoi(s, [6]));
  const loi = [0, 1, 2].map(k => chatLoiDuPhong(s, [0, 1], k));
  assert.equal(new Set(loi).size, 3); // xoay vòng
  assert.ok(loi.every(x => [...x.replace('\ten', 'Minh')].length <= 26)); // một dòng bong bóng
  assert.notEqual(chatLoiDuPhong(s, [1]), chatLoiDuPhong(s, [2])); // câu thử khác ví dụ
  // bong bóng luôn có ít nhất một dòng: ước chiều cao không còn cộng thêm chỗ cho màn "Cherry im lặng"
  assert.equal(uocMan([the('Ngắn.')]).vung, VUA_MAN.vung);
});

test('nét mặt Cherry: hỏi suy-nghi, thẻ y-tuong, đúng khen, đúng ngay liền ≥ 3 câu ngac-nhien/vui, sai dong-vien', async () => {
  const { chatMood, chatChuoiDung, chatDungNgay } = await import('../client/chat.js');
  const q = { type: 'quiz', quiz: { q: 'Câu?', opts: [] } }, m = { type: 'mau', mau: {} }, sao = { type: 'sao', q: {} };
  assert.equal(chatMood(q, {}), 'suy-nghi');
  assert.equal(chatMood(q, { sai: 1 }), 'dong-vien'); // chọn sai, chưa chọn lại
  assert.equal(chatMood(q, { correct: true, sai: 1 }), 'khen');
  // 8 ảnh mới (thầy duyệt 02/12/2026): an-mung, buon-tiec, co-len, hoi-hop, thi-tham, chi-tay
  assert.equal(chatMood(q, { correct: true }, false, 3), 'an-mung');
  assert.equal(chatMood(q, { correct: true }, false, 4), 'vui');
  assert.equal(chatMood(q, { sai: 2 }), 'buon-tiec'); // sai lần 2 trong cùng câu
  assert.equal(chatMood(q, {}, false, 0, { truocSai: true }), 'co-len'); // câu mới ngay sau câu vừa sai
  assert.equal(chatMood(m, { msg: 'Biến ở mẫu!' }), 'dong-vien');
  assert.equal(chatMood(sao, {}), 'co-len'); // câu lấy sao khó (không \vuasuc)
  assert.equal(chatMood({ type: 'sao', q: { vuasuc: true } }, {}), 'suy-nghi');
  assert.equal(chatMood(sao, { sel: 1 }), 'hoi-hop'); // đã chọn, chờ Kiểm tra
  assert.equal(chatMood(sao, { goiy: true }), 'thi-tham');
  assert.equal(chatMood(sao, { tries: 1 }), 'dong-vien');
  assert.equal(chatMood(sao, { tries: 1, done: true, last: false }), 'buon-tiec');
  assert.equal(chatMood(sao, { done: true, last: true }), 'khen');
  assert.equal(chatMood({ type: 'read', kind: 'dinhnghia' }, {}), 'y-tuong'); // gọi tên ý mới
  assert.equal(chatMood({ type: 'read', kind: 'quytac' }, {}), 'chi-tay');
  assert.equal(chatMood({ type: 'vidu' }, {}), 'chi-tay');
  assert.equal(chatMood({ type: 'read', kind: 'luuy' }, {}), 'ngac-nhien');
  const { chatTruocSai } = await import('../client/chat.js');
  assert.equal(chatTruocSai([q, { type: 'read' }, q], [{ correct: true, sai: 1 }, {}, {}], 2), true);
  assert.equal(chatTruocSai([q, q], [{ correct: true }, {}], 1), false);
  // đủ 15 ảnh, file riêng (không nhúng app)
  const art = readFileSync(new URL('../client/art.js', import.meta.url), 'utf8');
  for (const n of ['buon-tiec', 'co-len', 'an-mung', 'chi-tay', 'thi-tham', 'doc-sach', 'hoi-hop', 'tam-biet']) {
    assert.match(art, new RegExp("'" + n + "'"));
    assert.ok(readFileSync(new URL(`../public/cherry/${n}.webp`, import.meta.url)).length < 25000, n);
  }
  // chuỗi đúng ngay: thẻ không ngắt chuỗi; câu có lần sai đếm lại
  const sc = [q, { type: 'read', kind: 'quytac' }, m, q, sao, q];
  const v = [{ correct: true }, {}, { correct: true }, { correct: true, sai: 1 }, { done: true, last: true }, { correct: true }];
  assert.deepEqual([0, 2, 3, 4, 5].map(i => chatChuoiDung(sc, v, i)), [1, 2, 0, 1, 2]);
  assert.equal(chatChuoiDung([q, m, q], [{ correct: true }, { correct: true }, { correct: true }], 2), 3);
  assert.equal(chatDungNgay(sao, { done: true, tries: 1 }), false);
  assert.equal(chatDungNgay({ type: 'read' }, {}), null);
  // đổi nét mặt mượt, ảnh tải trước
  const chat = readFileSync(new URL('../client/chat.js', import.meta.url), 'utf8');
  assert.match(chat, /function doiMat\(img, src\)/);
  assert.match(chat, /chatMood\(sc, state, !g, chatChuoiDung\(screens, visits, ids\.at\(-1\)\), \{ truocSai: chatTruocSai\(screens, visits, ids\[0\]\) \}\)/);
  assert.match(chat, /tamBiet\(\(\) => options\.onClose\?\.\(\)\)/); // thoát trạm: tam-biet
  assert.match(chat, /chatImg\('doc-sach'\)/); // Tóm tắt, Ôn nhanh: doc-sach
  const tt = readFileSync(new URL('../client/tai-truoc.js', import.meta.url), 'utf8');
  assert.match(tt, /Object\.values\(CHERRY_IMG\)/);
  // Cherry cùng cỡ, cùng chỗ mọi màn: bong bóng cao tối thiểu 3 dòng, màn không lời vẫn giữ chỗ; ước màn tính cỡ này
  const css = readFileSync(new URL('../client/chat.css', import.meta.url), 'utf8');
  assert.match(css, /\.mb-say\{[^}]*min-height:calc\(3em \* var\(--mb-dong\) \+ 24px\)/);
  assert.match(css, /\.mb-talk\{[^}]*align-items:flex-start/);
  assert.match(chat, /toggleAttribute\('data-trong', !say\.length\)/);
  assert.equal(VUA_MAN.bongToiThieu, 3);
});

test('k8-b1: nhịp tương tác, không trạm nào quá 2 câu chọn phương án liền nhau; trạm nào cũng có tương tác khác', () => {
  const LAM = ['quiz', 'tap', 'region', 'slide', 'mau', 'calc', 'act'];
  for (const t of bai('k8-b1').trams) {
    const lam = t.chat.parts[0].screens.filter(s => LAM.includes(s.type)).map(s => s.type);
    let lien = 0, max = 0;
    for (const x of lam) { lien = x === 'quiz' ? lien + 1 : 0; max = Math.max(max, lien); }
    assert.ok(max <= 2, t.name + ': ' + lam.join(' '));
    assert.ok(lam.some(x => x !== 'quiz'), t.name);
  }
});

test('hết bài thì về bản đồ, không nối thẳng sang bài kế (thầy chốt 02/12/2026)', () => {
  for (const f of ['tram.js', 'app.js']) {
    const src = readFileSync(new URL('../client/' + f, import.meta.url), 'utf8');
    assert.ok(!src.includes('Bài tiếp theo'), `client/${f} còn nút "Bài tiếp theo"`);
  }
  const tram = readFileSync(new URL('../client/tram.js', import.meta.url), 'utf8');
  assert.match(tram, /go=!qua\?\(hocLai\?lai:luot\):i\+1<n\?\(\)=>startTram\(t,i\+1\):\(\)=>journey\(\);/);
});
