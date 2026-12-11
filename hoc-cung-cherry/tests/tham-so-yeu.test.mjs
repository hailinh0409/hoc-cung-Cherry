// Bịt kẽ hở học thuộc đáp án trong Thi đấu (thầy chốt 11/12/2026, docs/thi-dau/luat.md mục 1):
// - câu có tham số "yếu" (đáp án không đổi theo số, ít bộ số) tính như câu cố định: lib/tham-so-yeu.js, lib/rut-de.js, lib/thi-dau.js;
// - sang mùa mới, câu đã gặp ở Thi đấu chuyển sang data.rcu: câu cố định trong đó chỉ tính XP (lib/validate.js, lib/thi-dau.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { moSqlite, dbSqlite } from '../lib/db/may.mjs';
import { parseBank } from '../lib/latex.js';
import { instantiate, seeded } from '../lib/params.js';
import { thamSoYeu } from '../lib/tham-so-yeu.js';
import { mucLuc, khoKhoi, rutDon, quenKho } from '../lib/rut-de.js';
import { batDau, nopBai, daThay } from '../lib/thi-dau.js';
import { sanitize, RCU_GIU } from '../lib/validate.js';

const mot = src => parseBank('\\chude{Thử}\n\\man{1}{Một}\n' + src).levels[0].qs[0];
// Đúng/Sai đổi số nhưng mẫu đáp án luôn Đ S
const TF_CO_DINH = mot(['\\begin{extf}', '%@ a = ngaunhien(2, 50)', 'Cho số ${{a}}$.',
  '\\choiceTF{\\True ${{a}}+0={{a}}$}{${{a}}<0$}', '\\end{extf}'].join('\n'));
// Trắc nghiệm đổi số nhưng đáp án luôn là chữ "hợp số"
const EX_CO_DINH = mot(['\\begin{ex}', '%@ a = ngaunhien(2, 40)', 'Số ${{2*a}}$ là', '\\choice{số nguyên tố}{\\True hợp số}{số $0$}{số $1$}', '\\end{ex}'].join('\n'));
// Ít bộ số: chỉ 3 đề
const IT_BO = mot(['\\begin{exfb}', '%@ a = ngaunhien(1, 3)', 'Tính ${{a}}+1$.', '\\shortans{{{a+1}}}', '\\end{exfb}'].join('\n'));
// Tham số thật: nhiều bộ số, đáp án đổi theo số
const THAT = mot(['\\begin{exfb}', '%@ a = ngaunhien(2, 60)', 'Tính ${{a}}+1$.', '\\shortans{{{a+1}}}', '\\end{exfb}'].join('\n'));

test('nhận ra câu có tham số yếu: đáp án không đổi theo số, hoặc ít bộ số', () => {
  assert.ok(TF_CO_DINH.params && EX_CO_DINH.params && IT_BO.params && THAT.params);
  assert.equal(thamSoYeu(TF_CO_DINH), true, 'Đúng/Sai luôn cùng một mẫu');
  assert.equal(thamSoYeu(EX_CO_DINH), true, 'trắc nghiệm luôn cùng một đáp án');
  assert.equal(thamSoYeu(IT_BO), true, 'chỉ 3 bộ số');
  assert.equal(thamSoYeu(THAT), false);
  assert.equal(thamSoYeu(mot('\\begin{ex}\nCâu: chọn $1$.\n\\choice{$2$}{\\True $1$}{$0$}{$3$}\n\\end{ex}')), false, 'câu cố định không phải câu tham số yếu');
});

const cauEx = i => `\\begin{ex}\nCâu ${i}: chọn $${i}$.\n\\choice{$${i + 1}$}{\\True $${i}$}{$0$}{$-1$}\n\\end{ex}`;
const SRC = ['\\chude{Thử}', '\\man{1}{Một}',
  '\\begin{exfb}', '%@ a = ngaunhien(1, 3)', 'Tính ${{a}}+1$.', '\\shortans{{{a+1}}}', '\\end{exfb}',
  '\\begin{exfb}', '%@ a = ngaunhien(2, 60)', 'Tính ${{a}}+2$.', '\\shortans{{{a+2}}}', '\\end{exfb}',
  ...Array.from({ length: 10 }, (_, i) => cauEx(i + 1)), '\\man{2}{Hai}', ...Array.from({ length: 6 }, (_, i) => cauEx(i + 20))].join('\n');
const Q = parseBank(SRC).levels.flatMap(l => l.qs);
const YEU = Q[0].key, THAT_K = Q[1].key;
const T0 = Date.parse('2026-12-11T03:00:00Z');
const acc = { id: 'hs', role: 'student', name: 'An', khoi: '8' };
async function moKho(extra = {}) {
  quenKho();
  const db = dbSqlite(moSqlite());
  await db.from('ltt_accounts').insert({ id: 'hs', role: 'student', name: 'An', secret_hash: 'x', khoi: '8' });
  await db.from('ltt_topics').insert({ id: 'u1', slug: 'k8-thu', title: 'Thử', grade: '8', status: 'published', source: SRC, ...extra });
  return db;
}

test('mục lục kho: câu tham số yếu ghi 2, tham số thật ghi 3; mục lục cũ (ghi 1) thì đọc lại bài', async () => {
  const ml = mucLuc(SRC);
  assert.equal(ml.find(c => c[0] === YEU)[3], 2);
  assert.equal(ml.find(c => c[0] === THAT_K)[3], 3);
  const db = await moKho();
  const { data: t } = await db.from('ltt_topics').select('updated_at').eq('slug', 'k8-thu').maybeSingle();
  // mục lục cũ: mọi câu tham số ghi 1
  await db.from('ltt_kho').upsert({ slug: 'k8-thu', updated_at: t.updated_at || null, cau: ml.map(c => [c[0], c[1], c[2], c[3] ? 1 : 0]) });
  const R = await khoKhoi(db, '8');
  const x = k => R.all[0].find(c => c.q.key === k);
  assert.equal(x(YEU).q.params, null, 'câu tham số yếu rút như câu cố định');
  assert.equal(x(THAT_K).q.params, 1);
  const moi = (await db.from('ltt_kho').select('cau').eq('slug', 'k8-thu').maybeSingle()).data.cau;
  assert.equal(moi.find(c => c[0] === YEU)[3], 2, 'đã ghi lại mục lục mới');
});

test('trận thật: câu tham số yếu đã gặp chỉ tính XP; câu tham số thật đã gặp vẫn tính', async () => {
  const db = await moKho();
  const rseen = Object.fromEntries(Q.map(q => [q.key, '0|zz|1'])); // đã gặp cả kho, đã đúng (nghỉ đủ lượt)
  await db.from('ltt_players').upsert({ account_id: 'hs', data: { ...sanitize(null, {}, acc, T0), rseen, tl: 40 } });
  const st = await batDau(db, acc, { kind: 'rank' }, T0);
  const i = k => st.qs.findIndex(x => x.key === k);
  assert.ok(i(THAT_K) >= 0 && !st.qs[i(THAT_K)].lap, 'câu tham số thật: đổi số, tính điểm');
  assert.equal(st.qs.filter(x => x.lap).length, st.qs.length - 1, 'mọi câu khác, kể cả câu tham số yếu: nhãn Ôn, chỉ tính XP');
});

test('trận thật: câu tham số yếu đã luyện ở Hành trình chỉ tính XP như câu cố định', async () => {
  const db = await moKho();
  const rev = Object.fromEntries(Q.map(q => [q.key, { box: 1, tid: 'k8-thu' }]));
  await db.from('ltt_players').upsert({ account_id: 'hs', data: { ...sanitize(null, {}, acc, T0), rev } });
  const st = await batDau(db, acc, { kind: 'rank' }, T0);
  const de = st.qs.map((x, n) => instantiate(Q.find(q => q.key === x.key), seeded(st.seeds[n] >>> 0)));
  const ans = de.map(q => ({ k: 0, a: q.type === 'ex' ? q.opts.findIndex(o => o.ok) : q.ans[0] }));
  const r = await nopBai(db, acc, { id: st.id, ans }, T0 + 60000);
  const yeu = st.qs.findIndex(x => x.key === YEU);
  if (yeu >= 0) assert.equal(r.cu[yeu], true, 'câu tham số yếu đã luyện không tính điểm');
  assert.equal(r.n, 1, 'chỉ câu tham số thật được tính điểm');
});

test('sang mùa mới: câu đã gặp ở Thi đấu chuyển sang rcu; máy em không sửa được rcu', () => {
  const t1 = Date.parse('2026-12-11T03:00:00Z'), t2 = Date.parse('2027-01-10T03:00:00Z');
  const P1 = { ...sanitize(null, {}, acc, t1), rseen: { a: '1|h|1', b: '2|h|0' } };
  const P2 = sanitize(P1, {}, acc, t2);
  assert.notEqual(P1.season, P2.season, 'hai thời điểm thuộc hai mùa');
  assert.equal(P2.rseen, undefined, 'dấu đã gặp mùa trước bị xoá như cũ');
  assert.deepEqual(P2.rcu, { a: 1, b: 1 });
  assert.deepEqual(sanitize(P2, { rcu: {} }, acc, t2 + 1000).rcu, { a: 1, b: 1 }, 'gửi rcu rỗng không xoá được');
  assert.deepEqual(sanitize(P2, { rcu: { a: 1, b: 1, c: 1 } }, acc, t2 + 2000).rcu, { a: 1, b: 1 }, 'gửi thêm cũng không nhận');
  assert.deepEqual(daThay({ rcu: { a: 1 }, rev: { b: { box: 1 } } }), { a: 1, b: { box: 1 } });
  // giữ tối đa RCU_GIU mã gần nhất
  const nhieu = Object.fromEntries(Array.from({ length: RCU_GIU + 5 }, (_, i) => ['k' + i, 1]));
  const P3 = sanitize({ ...P2, season: P1.season, rcu: nhieu, rseen: { moi: '1|h|1' } }, {}, acc, t2 + 3000);
  assert.equal(Object.keys(P3.rcu).length, RCU_GIU);
  assert.ok(P3.rcu.moi && !P3.rcu.k0);
});

test('rút đề mùa mới: câu cố định đã gặp mùa trước chỉ ra khi cạn câu mới; câu tham số thật vẫn là câu mới', () => {
  const cau = (key, params) => ({ q: { key, type: 'ex', params: params ? 1 : null }, tid: 'A', li: 0 });
  const R = () => ({ m: 0, all: [[cau('a0'), cau('a1'), cau('b0'), cau('b1'), cau('p0', true)], [], [], []], rec: [[], [], [], []], old: [[], [], [], []] });
  const lv = daThay({ rcu: { a0: 1, a1: 1, p0: 1 } });
  for (let n = 0; n < 20; n++) assert.deepEqual(rutDon(R(), [3, 0, 0, 0], {}, 1, false, lv).map(x => x.key).sort(), ['b0', 'b1', 'p0']);
});

// \Neu{biểu thức}: phương án / ý Đúng-Sai đúng khi biểu thức đúng với bộ số (làm dày kho, 11/12/2026)
test('\\Neu: đáp án đổi theo bộ số, lời "sai" chỉ hiện khi ý sai', () => {
  const ex = mot(['\\begin{ex}', '%@ n = ngaunhien(2, 60)', 'Số ${{n}}$ là', '\\choice{\\Neu{nguyento(n)} số nguyên tố \\sai{Có ước khác 1 và chính nó.}}',
    '{\\Neu{nguyento(n) == 0} hợp số \\sai{Chỉ có hai ước.}}{số $0$}{số $1$}', '\\end{ex}'].join('\n'));
  const tf = mot(['\\begin{extf}', '%@ a = ngaunhien(2, 60)', 'Cho số ${{a}}$.', '\\choiceTF{\\Neu{a \\% 2 == 0} ${{a}}$ chẵn \\sai{${{a}}$ lẻ.}}{\\True ${{a}}>1$}', '\\end{extf}'].join('\n'));
  assert.equal(ex.opts[0].dk, 'nguyento(n)');
  assert.equal(tf.items[0].dk, 'a % 2 == 0');
  for (let s = 1; s <= 40; s++) {
    const r = instantiate(ex, seeded(s)), n = +r.stem.match(/\d+/)[0];
    const nt = n > 1 && Array.from({ length: n - 2 }, (_, i) => i + 2).every(d => n % d);
    assert.deepEqual(r.opts.map(o => o.ok), [nt, !nt, false, false]);
    assert.equal(!!r.opts[0].why, !nt, 'phương án đúng không mang lời "sai"'); assert.equal(!!r.opts[1].why, nt);
    const t = instantiate(tf, seeded(s)), a = +t.stem.match(/\d+/)[0];
    assert.equal(t.items[0].ok, a % 2 === 0);
    assert.equal(!!t.items[0].why, a % 2 !== 0);
  }
  assert.equal(thamSoYeu(ex), false); assert.equal(thamSoYeu(tf), false);
});

test('\\Neu: báo lỗi khi dùng sai', () => {
  const loi = src => parseBank('\\chude{T}\n\\man{1}{M}\n' + src).errors.map(e => e.msg).join(' | ');
  assert.match(loi('\\begin{ex}\nChọn\n\\choice{\\Neu{1} a}{\\True b}{c}{d}\n\\end{ex}'), /Neu/, 'không có tham số');
  assert.match(loi('\\begin{ex}\n%@ a = ngaunhien(1, 5)\nChọn ${{a}}$\n\\choice{\\True\\Neu{a > 2} a}{b}{c}{d}\n\\end{ex}'), /Neu/, 'vừa \\True vừa \\Neu');
  // bộ số làm 2 phương án cùng đúng: báo lỗi ngay khi đọc bài
  assert.match(loi('\\begin{ex}\n%@ a = ngaunhien(1, 5)\nChọn ${{a}}$\n\\choice{\\Neu{a > 0} x}{\\Neu{a > 0} y}{c}{d}\n\\end{ex}'), /phương án đúng/);
});

test('kho Thi đấu trong docs/thi-dau dựng đề không lỗi', async () => {
  const fs = await import('node:fs'), path = await import('node:path');
  const thu = new URL('../../docs/thi-dau/', import.meta.url);
  if (!fs.existsSync(thu)) return;
  for (const f of fs.readdirSync(thu).filter(f => /^k\d.*\.tex$/.test(f))) {
    const P = parseBank(fs.readFileSync(new URL(f, thu), 'utf8'));
    assert.deepEqual(P.errors, [], f);
    for (const q of P.levels.flatMap(l => l.qs).filter(q => q.params))
      for (let s = 1; s <= 30; s++) assert.doesNotThrow(() => instantiate(q, seeded(s * 7919)), `${f}: ${q.stem.slice(0, 60)}`);
  }
});
