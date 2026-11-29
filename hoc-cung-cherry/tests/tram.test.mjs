// Bản đồ trạm kỹ năng: bộ đọc khối \begin{tram} (lib/latex.js)
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseBank } from '../lib/latex.js';

const sample = readFileSync(new URL('../../docs/ban-do-tram/k7-b13-tram.tex', import.meta.url), 'utf8');
const tram = body => `\\begin{tram}{Kỹ năng thử}\n\\muctieu{Làm được việc thử}\n${body}\n\\end{tram}`;
const chatTurn = '\\cherry{Chào \\ten!}\n\\begin{thu}{Hỏi?}\n\\dung{A}{Vì A}\n\\sai{B}{Không phải B}\n\\end{thu}';
const exQ = n => `\\begin{ex}\nCâu ${n}?\n\\choice{\\True Đúng}{Sai \\sai{vì sai}}\n\\end{ex}`;
const bank = (...trams) => parseBank('\\chude{Thử}\n' + trams.join('\n'));

test('bài mẫu Toán 7 Bài 13: 6 trạm, mỗi trạm 2 câu, không lỗi', () => {
  const P = parseBank(sample);
  assert.deepEqual(P.errors, []);
  assert.equal(P.trams.length, 6);
  assert.deepEqual(P.trams.map(t => t.qs.length), [2, 2, 2, 2, 2, 2]);
  assert.equal(P.trams[0].name, 'Tìm phần tương ứng');
  assert.match(P.trams[0].goal, /tương ứng/);
  assert.match(P.trams[0].yc, /hai tam giác bằng nhau/);
  // câu của các trạm gộp vào mức 1 để Thi đấu, Câu sai tìm thấy
  assert.equal(P.levels.length, 1);
  assert.equal(P.levels[0].qs.length, 12);
  for (const t of P.trams) assert.equal(t.chat.tram, true);
});

test('trạm: phần chat đọc bằng bộ đọc bài chat, câu hỏi tách riêng', () => {
  const P = bank(tram(chatTurn + '\n' + exQ(1) + '\n' + exQ(2)));
  assert.deepEqual(P.errors, []);
  const [t] = P.trams;
  assert.equal(t.chat.parts.length, 1);
  assert.deepEqual(t.chat.parts[0].screens.map(s => s.type), ['quiz']);
  assert.equal(t.chat.parts[0].screens[0].cherry, 'Chào \\ten!');
  assert.equal(t.qs.length, 2);
  // trạm không cần modau/ketbai: không báo thiếu
  assert.ok(!P.warnings.some(w => /modau|ketbai/.test(w.msg)));
});

test('trạm: báo lỗi thiếu tên, thiếu mục tiêu, thiếu câu chấm sao, thiếu lượt chat', () => {
  const msgs = src => parseBank('\\chude{Thử}\n' + src).errors.map(e => e.msg).join(' | ');
  assert.match(msgs('\\begin{tram}{}\n\\muctieu{x}\n' + chatTurn + exQ(1) + '\\end{tram}'), /cần tên kỹ năng/);
  assert.match(msgs('\\begin{tram}{A}\n' + chatTurn + exQ(1) + '\\end{tram}'), /thiếu \\muctieu/);
  assert.match(msgs(tram(chatTurn)), /cần 1–4 câu chấm sao/);
  assert.match(msgs(tram(exQ(1))), /chưa có lượt chat/);
  assert.match(msgs(tram(chatTurn + '\\begin{exmatch}\nNối\n\\pair{a}{b}\\pair{c}{d}\n\\end{exmatch}')), /chỉ dùng ex, exfb hoặc extf/);
});

test('trạm: không trộn với \\man, khối phải đóng', () => {
  const P = parseBank('\\chude{Thử}\n' + tram(chatTurn + exQ(1)) + '\n\\man{1}{Nhận biết}\n' + exQ(2));
  assert.ok(P.errors.some(e => /không dùng \\man/.test(e.msg)));
  const Q = parseBank('\\chude{Thử}\n\\begin{tram}{A}\n\\muctieu{x}\n' + chatTurn);
  assert.ok(Q.errors.some(e => /chưa đóng/.test(e.msg)));
});

test('hình mẫu tập hợp: \\hinhmau{tap-hop} + \\lamhinh + \\nhac', () => {
  const fig = '\\hinhrieng{\\hinhmau{tap-hop}{ten=A; thao=xep; the=tao,chuoi,dau; dung=tao,dau}}\n\\lamhinh{Thả quả đỏ!}{Chuẩn!}{Quả đỏ thôi!}\n\\nhac{chuoi}{Chuối vàng mà!}';
  const P = bank(tram(fig + '\n' + exQ(1)));
  assert.deepEqual(P.errors, []);
  const [sc] = P.trams[0].chat.parts[0].screens;
  assert.equal(sc.type, 'mau');
  assert.deepEqual(sc.fig.mau, { name: 'tap-hop', params: { ten: 'A', thao: 'xep', the: ['tao', 'chuoi', 'dau'], dung: ['tao', 'dau'] } });
  assert.deepEqual(sc.mau, { prompt: 'Thả quả đỏ!', ok: 'Chuẩn!', hint: 'Quả đỏ thôi!', nhac: { chuoi: 'Chuối vàng mà!' } });
  const msgs = src => bank(tram(src + '\n' + exQ(1))).errors.map(e => e.msg).join(' | ');
  assert.match(msgs('\\hinhrieng{\\hinhmau{tap-hop}{ten=A; thao=bay; the=a}}\n\\lamhinh{x}{y}{z}'), /thao=xep/);
  assert.match(msgs('\\hinhrieng{\\hinhmau{tap-hop}{ten=A; thao=xep; the=a,b; dung=c}}\n\\lamhinh{x}{y}{z}'), /Thẻ c chưa có/);
  assert.match(msgs('\\lamhinh{x}{y}{z}'), /cần hình \\hinhmau\{tap-hop\}/);
  assert.match(msgs(fig + '\n\\nhac{dua}{?}'), /thẻ dua không có/);
});

test('hình mẫu tập hợp: luật xếp thẻ', async () => {
  const { tapHopPick, tapHopFinish, tapHop } = await import('../client/taphop.js');
  const p = { ten: 'H', thao: 'liet-ke', the: ['M', 'A', 'M'] }, st = {};
  assert.equal(tapHopPick(p, st, 0, 0, true), '');
  assert.equal(tapHopPick(p, st, 2, 0, true), 'trung:M');
  assert.equal(st.correct, undefined);
  assert.equal(tapHopPick(p, st, 1, 0, true), '');
  assert.equal(st.correct, true);
  const q = { ten: 'B', thao: 'chon-so', the: ['1', '2', '3'], dung: ['2', '3'] }, s2 = {};
  assert.equal(tapHopPick(q, s2, 0, 0, true), 'sai:1');
  assert.equal(tapHopPick(q, s2, 1, -1, false), ''); // thả ra ngoài: không tính
  const r = { thao: 'hai-vung', vong: ['ℕ', 'ℕ*'], the: ['0', '1'], trong: ['1'] }, s3 = {};
  assert.equal(tapHopPick(r, s3, 0, 1, false), 'sai:0');
  assert.equal(tapHopPick(r, s3, 0, 0, false), '');
  assert.equal(tapHopPick(r, s3, 1, 1, false), '');
  assert.equal(s3.correct, true);
  const s4 = {};
  tapHopFinish(q, s4);
  assert.equal(s4.correct, true);
  assert.match(tapHop(q, s4), /B = \{ <b>2<\/b> ; <b>3<\/b> \}/);
});

test('bài không có trạm: giữ nguyên như cũ', () => {
  const P = parseBank('\\chude{Cũ}\n\\man{1}{Nhận biết}\n' + exQ(1));
  assert.deepEqual(P.errors, []);
  assert.deepEqual(P.trams, []);
  assert.equal(P.levels[0].qs.length, 1);
});
