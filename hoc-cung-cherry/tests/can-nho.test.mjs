// "Cần nhớ" + Ôn nhanh, gợi ý miễn phí câu lấy sao, bậc thang một yếu tố mới (thầy chốt 01/12/2026, bài mẫu k8-b1)
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseBank } from '../lib/latex.js';
import { cannhoRefs } from '../lib/cannho.js';
import { chatGoiY, chatCanNho, chatIntro } from '../client/chat.js';

const src = ma => readFileSync(new URL(`../ngan-hang/tram/${ma.replace(/-.*/, '').replace('k', 'lop')}/${ma}.tex`, import.meta.url), 'utf8');
const bai = ma => parseBank(src(ma));
const mot = body => parseBank('\\chude{Thử}\n\\begin{tram}{Thử}\n\\muctieu{Thử.}\n' + body +
  '\n\\begin{ex}\n\\vuasuc\nCâu?\n\\choice{\\True $1$}{$2$ \\sai{Sai.}}\n\\loigiai{Một.}\n\\end{ex}\n\\end{tram}');

test('\\cannho và \\sai[…]: đọc mã trạm kĩ năng nền, báo lỗi khi viết sai', () => {
  const t = bai('k8-b1').trams;
  assert.deepEqual(t[1].cannho.map(c => c.ma), ['k6-b6:3', 'k6-b16:2', 'k7-b3:3']);
  assert.deepEqual(t[2].cannho.map(c => c.ma), ['k6-b6:1']);
  assert.ok(!t[0].cannho && !t[3].cannho); // kho không có trạm "thu gọn 3a+5a": không bịa
  const onlai = t[1].chat.parts[0].screens.flatMap(s => (s.quiz?.opts || []).filter(o => o.onlai));
  assert.ok(onlai.length >= 3 && onlai.every(o => !o.ok));
  const ok = mot('\\cannho{k6-b6:3}{Nhân lũy thừa}\n\\cherry{Thử.}\n\\begin{thu}{Câu?}\n\\dung{$x^3$}{Đúng.}\n\\sai[k6-b6:3]{$x^2$}{Sai.}\n\\end{thu}');
  assert.deepEqual(ok.errors, []);
  assert.equal(ok.trams[0].chat.parts[0].screens[0].quiz.opts[1].onlai, 'k6-b6:3');
  const thieu = mot('\\cherry{Thử.}\n\\begin{thu}{Câu?}\n\\dung{$x^3$}{Đúng.}\n\\sai[k6-b6:3]{$x^2$}{Sai.}\n\\end{thu}');
  assert.ok(thieu.errors.some(e => /cần \\cannho\{k6-b6:3\}/.test(e.msg)));
  assert.ok(mot('\\cannho{b6-3}{X}\n\\cherry{Thử.}\n\\begin{thu}{C?}\n\\dung{a}{b}\n\\sai{c}{d}\n\\end{thu}').errors.some(e => /mã trạm dạng/.test(e.msg)));
});

test('máy chủ gửi kèm khối trạm cũ cho "Cần nhớ" (học sinh khối 8 không nhận bài khối 6, 7)', () => {
  const rows = ['k6-b6', 'k6-b16', 'k7-b3'].map(ma => ({ chuong: ma, status: 'published', title: ma, source: src(ma) }));
  const refs = cannhoRefs([{ text: src('k8-b1') }], rows);
  assert.deepEqual(Object.keys(refs).sort(), ['k6-b16:2', 'k6-b6:1', 'k6-b6:3', 'k7-b3:3']);
  for (const [ma, r] of Object.entries(refs)) {
    const tr = parseBank('\\chude{x}\n' + r.tex).trams[0];
    assert.equal(tr.name, bai(ma.split(':')[0]).trams[+ma.split(':')[1] - 1].name, ma);
    assert.ok(tr.chat.parts[0].screens.some(s => s.type === 'quiz'), ma + ' có câu Thử ngay để Ôn nhanh');
  }
  assert.deepEqual(cannhoRefs([{ text: '\\cannho{k6-b99:1}{x}' }], rows), {}); // không có thì bỏ, app ẩn chip
  assert.deepEqual(cannhoRefs([{ text: src('k8-b1') }], rows.map(r => ({ ...r, status: 'draft' }))), {}); // bài chưa duyệt
});

test('màn giới thiệu trạm: chip "Cần nhớ" chỉ hiện kĩ năng app có nội dung', () => {
  const t = bai('k8-b1').trams, v = chatIntro(t, 1, { num: 1, title: 'Đơn thức' }, false);
  assert.equal(v.can.length, 3);
  const html = chatCanNho(v.can, ma => ma !== 'k7-b3:3');
  assert.equal((html.match(/data-cn=/g) || []).length, 2);
  assert.match(html, /Cần nhớ: Nhân hai lũy thừa cùng cơ số/);
  assert.equal(chatCanNho(v.can, () => null), '');
  const chat = readFileSync(new URL('../client/chat.js', import.meta.url), 'utf8');
  assert.match(chat, /Kĩ năng này cậu cần học lại, tớ để vào danh sách Ôn tập nhé!/);
  assert.match(chat, /data-onlai>Học lại cả trạm/);
  assert.match(chat, /Ôn lại: \$\{text\(cn\.nhan\)\}/);
  const tram = readFileSync(new URL('../client/tram.js', import.meta.url), 'utf8');
  assert.match(tram, /P\.hl\[ma\]=\{nhan,bai/);
  const app = readFileSync(new URL('../client/app.js', import.meta.url), 'utf8');
  assert.match(app, /Kĩ năng cần học lại/);
});

test('gợi ý câu lấy sao miễn phí: \\goiy, không có thì câu đầu lời giải nếu không lộ đáp án', () => {
  for (const t of bai('k8-b1').trams) for (const q of t.qs) assert.ok(q.hints?.length, t.name + ': thiếu \\goiy ' + q.stem);
  assert.equal(chatGoiY({ hints: ['Cộng các hệ số.'], sol: 'x' }), 'Cộng các hệ số.');
  assert.equal(chatGoiY({ type: 'ex', opts: [{ t: '$8x$', ok: true }], sol: 'Cộng hai hệ số. Được $8x$.' }), 'Cộng hai hệ số.');
  assert.equal(chatGoiY({ type: 'ex', opts: [{ t: '$8x$', ok: true }], sol: '$3x+5x=8x$. Xong.' }), '');
  assert.equal(chatGoiY({ type: 'exfb', ans: ['7'], sol: 'Vậy $k = 7$.' }), '');
  const chat = readFileSync(new URL('../client/chat.js', import.meta.url), 'utf8');
  assert.match(chat, /data-goiy>Gợi ý/);
  assert.ok(!/data-goiy[\s\S]{0,300}(addCV|P\.gc)/.test(chat)); // không trừ Quả Cherry vàng
});

test('k8-b1 trạm 2: bậc thang mỗi câu thêm một yếu tố mới (số âm trước, số mũ lớn sau)', () => {
  const s = bai('k8-b1').trams[1].chat.parts[0].screens;
  const qs = s.filter(x => x.quiz).map(x => x.quiz.q), vidu = s.findIndex(x => x.type === 'vidu');
  // 02/12/2026: bước số âm (-2x·3xy) nằm trong trò (Lật thẻ, từ 03/12/2026 là Nối ý \hinhmau{noi-y}), ngay sau câu 2x·3xy và trước ví dụ số mũ lớn
  const i2 = s.findIndex(x => x.quiz && /2x\\cdot 3xy/.test(x.quiz.q) && !/-2x/.test(x.quiz.q));
  const i3 = s.findIndex(x => x.fig?.mau?.name === 'noi-y' && x.fig.mau.params.the.includes('-2x\\cdot 3xy'));
  assert.ok(i2 >= 0 && i3 > i2, qs.join(' | '));
  assert.ok(i3 < vidu);
});
