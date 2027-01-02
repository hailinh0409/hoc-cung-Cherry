// Trạm luyện (chỉ câu hỏi) và các dạng câu mới (thầy chốt 09/12/2026): docs/ban-do-tram/tram-luyen.md
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { parseBank } from '../lib/latex.js';
import { instantiate } from '../lib/params.js';

const src = readFileSync(new URL('./tram-luyen.tex', import.meta.url), 'utf8');
const bank = body => parseBank('\\chude{x}\n\\man{1}{x}\n' + body);
const loi = body => bank(body).errors.map(e => e.msg).join(' | ');

test('đọc trạm luyện mẫu: đủ dạng, không lỗi, không nhắc', () => {
  const P = parseBank(src);
  assert.deepEqual(P.errors, []);
  assert.deepEqual(P.warnings.map(x => x.msg), ["Trạm 1: nên có 10–15 câu (đang có 6)"]); // bài mẫu đủ dạng, cố ý ngắn
  const tr = P.trams[0];
  assert.equal(tr.luyen, true);
  assert.deepEqual(tr.qs.map(q => q.type), ['expl', 'exld', 'exloi', 'exdien', 'exfbs', 'exuoc']);
  assert.deepEqual(tr.qs.map(q => q.muc), [1, 2, 2, 2, 3, 3]);
  assert.deepEqual(tr.qs[2].kn, ['thu:1', 'chuyen-ve']);
  assert.ok(tr.qs.every(q => q.kn.includes('thu:1')));
  // Thi đấu: câu trạm chia theo \muc
  assert.deepEqual(P.levels.map(l => [l.n, l.qs.length]), [[1, 1], [2, 3], [3, 2]]);
});

test('phân loại, luôn đúng: nhóm và thẻ', () => {
  const [pl, ld] = parseBank(src).trams[0].qs;
  assert.deepEqual(pl.groups, ['Là ba cạnh của tam giác', 'Không là ba cạnh của tam giác']);
  assert.deepEqual(pl.items.map(x => x.g), [0, 0, 1, 1]);
  assert.match(pl.items[2].why, /không lớn hơn/);
  assert.equal(ld.groups.length, 3);
  assert.deepEqual(ld.items.map(x => x.g), [0, 1, 2]);
});

test('tìm dòng sai, điền thẻ, nhiều ô, ước lượng', () => {
  const [, , loiQ, dien, fbs, uoc] = parseBank(src).trams[0].qs;
  assert.deepEqual(loiQ.items.map(x => !!x.x), [false, true, false]);
  assert.equal(loiQ.opts.filter(o => o.ok).length, 1);
  assert.match(dien.stem, /\[\[0\]\].*\[\[1\]\]/);
  assert.deepEqual(dien.steps.map(x => x.t), ['$AB=DE$', 'c.c.c']);
  assert.deepEqual(dien.bad.map(x => x.t), ['c.g.c', 'g.c.g']);
  const x = instantiate(fbs, () => 0.5);
  assert.equal(Number(x.cells[1].ans[0]), 2 * Number(x.cells[0].ans[0]));
  assert.equal(x.key, fbs.key);
  assert.deepEqual(uoc.thanh, { lo: '0', hi: '180', st: '5', da: '60', ss: '10', dv: '°' });
});

test('báo lỗi soạn sai các dạng mới', () => {
  assert.match(loi('\\begin{expl} Đề \\nhom{A}{1}{2}{3} \\end{expl}'), /2–4 \\nhom/);
  assert.match(loi('\\begin{expl} Đề \\nhom{A}{1} \\nhom{B}{2} \\end{expl}'), /3–12 thẻ/);
  assert.match(loi('\\begin{exloi} Đề \\dong{a} \\dong{b} \\end{exloi}'), /đúng một \\dongsai/);
  assert.match(loi('\\begin{exloi} Đề \\dong{a} \\dongsai{b}{c} \\lydo{x}{y} \\end{exloi}'), /đúng một \\True/);
  assert.match(loi('\\begin{exdien} Đề $a=\\dien{b}$ \\end{exdien}'), /ngoài \$…\$/);
  assert.match(loi('\\begin{exfbs} Đề \\oso{x}{1} \\end{exfbs}'), /2–6 \\oso/);
  assert.match(loi('\\begin{exuoc} Đề \\thanh{0}{10}{1}{20}{1} \\end{exuoc}'), /nằm trong khoảng/);
  assert.match(loi('\\begin{ex} \\muc{4} Đề \\choice{\\True a}{b} \\end{ex}'), /\\muc/);
});

test('trạm luyện: nhắc khi 3 câu trắc nghiệm liền nhau, thiếu kéo thả, không dễ → khó', () => {
  const ex = m => `\\begin{ex}\\muc{${m}} Câu \\choice{\\True a}{b \\sai{x}}\\end{ex}\n`;
  const P = parseBank('\\chude{x}\n\\begin{tram}{A}\n' + ex(2) + ex(1) + ex(1) + '\\end{tram}');
  assert.deepEqual(P.errors, []);
  const w = P.warnings.map(x => x.msg).join(' | ');
  assert.match(w, /3 câu trắc nghiệm liền nhau/);
  assert.match(w, /chưa có câu kéo thả/);
  assert.match(w, /dễ → khó/);
});

test('mọi bài trạm luyện trong ngan-hang/tram-luyen đọc không lỗi', () => {
  const goc = new URL('../ngan-hang/tram-luyen/', import.meta.url);
  const files = [];
  for (const lop of readdirSync(goc).filter(d => /^lop\d+$/.test(d))) {
    const dir = new URL(lop + '/', goc);
    for (const f of readdirSync(dir).filter(f => f.endsWith('.tex'))) files.push([dir, f]);
  }
  assert.ok(files.length >= 3, 'có bài trạm luyện lớp 7 và lớp 9');
  for (const [dir, f] of files) {
    const P = parseBank(readFileSync(new URL(f, dir), 'utf8'));
    assert.deepEqual(P.errors.map(e => e.msg), [], f);
    assert.ok(P.trams.length && P.trams.every(t => t.luyen), f + ': mọi trạm là trạm luyện');
    for (const t of P.trams) for (const q of t.qs) if (q.params) for (let k = 0; k < 20; k++) instantiate(q);
  }
});

test('rương trộn \\ruong: trạm cuối, 6–8 câu, báo lỗi khi đặt sai chỗ (thầy chốt 10/12/2026)', () => {
  const ex = `\\begin{ex}\\muc{1} Câu \\choice{\\True a}{b \\sai{x}}\\end{ex}\n\\begin{expl}\\muc{2} Xếp \\nhom{A}{$1$}{$2$}\\nhom{B}{$3$}\\end{expl}\n`;
  const tram = (ten, ru, n = 3) => `\\begin{tram}{${ten}}\n${ru ? '\\ruong\n' : '\\muctieu{m}\n'}` + ex.repeat(n) + '\\end{tram}\n';
  const P = parseBank('\\chude{x}\n' + tram('A', false, 5) + tram('Rương bài', true, 3));
  assert.deepEqual(P.errors, []);
  assert.equal(P.trams[1].ruong, true);
  assert.equal(P.trams[0].ruong, undefined);
  assert.ok(!P.warnings.some(w => /Trạm 2: nên có 10–15/.test(w.msg)), 'rương không bị nhắc 10–15 câu');
  assert.match(parseBank('\\chude{x}\n' + tram('Rương', true) + tram('A', false, 5)).errors.map(e => e.msg).join(), /đứng cuối bài/);
  assert.match(parseBank('\\chude{x}\n' + tram('A', false, 5) + tram('R1', true) + tram('R2', true)).errors.map(e => e.msg).join(), /chỉ một/);
});

// Trạm luyện chia 3 phần ngắn (thầy chốt 11/12/2026)
import { chiaPhan, PHAN_MIN, PHAN_3 } from '../lib/latex.js';
test('chia trạm 3 phần: Dễ = mức 1, Vừa = mức 2, Trộn nhanh = mức 3 + câu tham số lấy lại', () => {
  const q = (muc, params) => ({ muc, ...(params ? { params: ['a = ngaunhien(1, 5)'] } : {}) });
  const a = Array.from({ length: 8 }, (_, k) => q(1, k % 2)), b = Array.from({ length: 7 }, () => q(2, 1)), c = [q(3, 1), q(3)];
  const P = chiaPhan([...a, ...b, ...c]);
  assert.equal(P[0].length, 8); assert.equal(P[1].length, 7);
  assert.equal(P[2].length, PHAN_3);
  assert.ok(c.every(x => P[2].includes(x)));
  assert.ok(P[2].filter(x => !c.includes(x)).every(x => x.params && (a.includes(x) || b.includes(x))));
  assert.equal(chiaPhan([...a.slice(0, PHAN_MIN - 1), ...b, ...c]), null); // trạm cũ: một lượt như trước
  assert.equal(chiaPhan([...a, ...b.slice(0, PHAN_MIN - 1)]), null);
});

// Màn nhỏ \mannho (micro learning, thầy chốt 11/12/2026)
import { chiaMan, MAN_TRON, parseBank as docBaiMan } from '../lib/latex.js';
test('\\mannho chia trạm luyện thành màn nhỏ; app thêm màn ⚡ Trộn nhanh trước màn 🏆', () => {
  const c = (m, k) => `\\begin{ex}\n\\muc{${m}}\n%@ a = ngaunhien(2, 5)\nCâu ${k}: $x={{a}}$?\n\\choice{\\True $x={{a}}$}{$x={{a+1}}$}\n\\end{ex}\n`;
  const src = `\\chude{x}\n\\begin{tram}{Thử}\n\\mannho{Bước một}\n${c(1, 1)}${c(1, 2)}${c(1, 3)}\\mannho{Bước hai}\n${c(2, 4)}${c(2, 5)}${c(2, 6)}\\mannho{Giải trọn}\n${c(3, 7)}${c(3, 8)}${c(3, 9)}\\end{tram}`;
  const r = docBaiMan(src);
  assert.deepEqual(r.errors, []);
  const tr = r.trams[0];
  assert.ok(tr.luyen);
  assert.deepEqual(tr.mans.map(m => [m.ten, m.n]), [['Bước một', 3], ['Bước hai', 3], ['Giải trọn', 3]]);
  assert.deepEqual(tr.qs.map(q => q.man), [0, 0, 0, 1, 1, 1, 2, 2, 2]);
  const M = chiaMan(tr);
  assert.deepEqual(M.map(m => m.loai), ['kn', 'kn', 'tron', 'cup']);
  assert.equal(M[2].qs.length, MAN_TRON);
  assert.ok(M[2].qs.every(q => q.man < 2));
  // câu nằm trước \mannho đầu tiên là lỗi
  assert.ok(docBaiMan(`\\chude{x}\n\\begin{tram}{Thử}\n${c(1, 0)}\\mannho{A}\n${c(1, 1)}${c(1, 2)}\\end{tram}`).errors.some(e => /sau \\mannho/.test(e.msg)));
  assert.equal(chiaMan({ qs: [] }), null); // trạm không có \mannho: như cũ
});
test('exdien: \\cachkhac nhận thứ tự khác cũng đúng, không đổi mã câu; sai từ thì báo lỗi (02/01/2027)', () => {
  const cau = them => parseBank(`\\chude{T}\n\\man{1}{x}\n\\begin{exdien}\nSắp xếp: \\dien{Lan} \\dien{and} \\dien{Mai} \\dien{walk}\n${them}\\end{exdien}`);
  const a = cau(''), b = cau('\\cachkhac{Mai and  Lan walk}\n'), q = b.levels[0].qs[0];
  assert.deepEqual(q.khac, ['Mai and Lan walk']);
  assert.doesNotMatch(q.stem, /cachkhac/);
  assert.equal(q.key, a.levels[0].qs[0].key);
  assert.match(cau('\\cachkhac{Mai and Nam walk}\n').errors.map(e => e.msg).join(), /đúng các từ/);
});
