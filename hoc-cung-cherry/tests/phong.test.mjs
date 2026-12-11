// Đấu 1–1 (lib/phong.js, thầy chốt 04/12/2026): tạo/vào/thoát/mời ra, bắt đầu, mỗi em vào trận của mình (lib/thi-dau.js),
// nộp bài → công bố khi cả hai nộp, thắng/thua/hòa cộng vào data.dk; điểm bậc theo bài riêng; bỏ trận là thua.
import test from 'node:test';
import assert from 'node:assert/strict';
import { moSqlite, dbSqlite, sqliteExec } from '../lib/db/may.mjs';
import { taoDb } from '../lib/db/d1.js';
import { ghiHoSo } from '../lib/ho-so.js';
import { parseBank } from '../lib/latex.js';
import { instantiate, seeded } from '../lib/params.js';
import { batDau, nopBai, TRE } from '../lib/thi-dau.js';
import { sanitize } from '../lib/validate.js';
import { sanh, tao, vao, ra, moiRa, moiBan, MOI_PHONG, batDauPhong, trangThai, aiThang, mixPhong, quenElo, DEM, CHU_VANG, KHACH_VANG, LAI, VAO_TRE } from '../lib/phong.js';
import { chuongCua, khoKhoi, rutDe, quenKho } from '../lib/rut-de.js';
import { tenTam } from '../lib/xep-hang.js';
import { RANK_BY_TIER } from '../lib/rank.js';

const cauEx = i => `\\begin{ex}\nCâu ${i}: chọn $${i}$.\n\\choice{$${i + 1}$}{\\True $${i}$}{$0$}{$-1$}\n\\end{ex}`;
const SRC = ['\\chude{Thử}', '\\man{1}{Một}', ...Array.from({ length: 12 }, (_, i) => cauEx(i + 1)),
  '\\man{2}{Hai}', ...Array.from({ length: 8 }, (_, i) => cauEx(i + 20))].join('\n');
const Q = parseBank(SRC).levels.flatMap((l, li) => l.qs.map(q => ({ q, li })));
const T0 = Date.parse('2026-12-04T03:00:00Z');

async function coSo(boc = x => x) {
  quenElo();
  const db = taoDb(boc(sqliteExec(moSqlite())));
  await db.from('ltt_topics').insert({ id: 'u1', slug: 'k8-thu', title: 'Thử', grade: '8', status: 'published', source: SRC });
  const hs = {};
  for (const [id, name, khoi] of [['an', 'An', '8'], ['binh', 'Bình', '8'], ['chi', 'Chi', '8'], ['dung', 'Dũng', '9']]) {
    await db.from('ltt_accounts').insert({ id, role: 'student', name, secret_hash: 'x', khoi });
    const acc = { id, role: 'student', name, khoi };
    await db.from('ltt_players').upsert({ account_id: id, data: { ...sanitize(null, {}, acc, T0), name } });
    hs[id] = acc;
  }
  return { db, hs };
}
const de10 = () => [...Q.filter(x => x.li === 0).slice(0, 8), ...Q.filter(x => x.li === 1).slice(0, 2)].map(x => ({ tid: 'k8-thu', key: x.q.key }));
const dapAn = (st, ds, dung) => ds.map((x, i) => { const q = instantiate(Q.find(y => y.q.key === x.key).q, seeded(st.seeds[i] >>> 0)); const k = q.opts.findIndex(o => o.ok); return { k: 0, a: dung ? k : (k + 1) % 4 }; });

test('ai thắng: điểm cao hơn; bằng điểm hòa; bỏ trận thua; cả hai bỏ thì không tính', () => {
  assert.equal(aiThang({ score: 50 }, { score: 40 }), 'chu');
  assert.equal(aiThang({ score: 40 }, { score: 50 }), 'khach');
  assert.equal(aiThang({ score: 0, nOk: 1, giay: 100 }, { score: 0, nOk: 2, giay: 300 }), 'khach', 'bằng điểm: đúng nhiều câu hơn thắng');
  assert.equal(aiThang({ score: 40, nOk: 3, giay: 250 }, { score: 40, nOk: 3, giay: 150 }), 'khach', 'bằng điểm, bằng câu: nộp nhanh hơn từ 1 phút thì thắng');
  assert.equal(aiThang({ score: 40, nOk: 3, giay: 210 }, { score: 40, nOk: 3, giay: 150 }), 'khach', 'chênh đúng 60 giây vẫn tính');
  assert.equal(aiThang({ score: 40, nOk: 3, giay: 200 }, { score: 40, nOk: 3, giay: 150 }), 'hoa', 'chênh dưới 1 phút là hòa');
  assert.equal(aiThang({ score: 40, nOk: 3, giay: 150 }, { score: 40, nOk: 3, giay: 150 }), 'hoa');
  assert.equal(aiThang({ score: 0 }, null), 'chu');
  assert.equal(aiThang(null, null), null);
  // độ khó theo Elo hai em (đề nhắm ~65% đúng): Elo 1000 → nửa mức 1 nửa mức 2; 1400 → mức 3, 4; chưa có Elo → như bậc thấp nhất
  assert.deepEqual(mixPhong(1000, 1000), RANK_BY_TIER[2]);
  assert.deepEqual(mixPhong(1400, 1400), RANK_BY_TIER[7]);
  assert.deepEqual(mixPhong(null, null), RANK_BY_TIER[0]);
});

test('sảnh: chỉ phòng đang chờ cùng khối, không có phòng của em; vào phòng đã đủ người thì báo', async () => {
  const { db, hs } = await coSo();
  const { id } = await tao(db, hs.an, T0);
  assert.deepEqual((await sanh(db, hs.binh, T0)).ds.map(x => x.id), [id]);
  assert.equal((await sanh(db, hs.binh, T0)).ds[0].chu.name, tenTam('an'));
  assert.equal((await sanh(db, hs.an, T0)).ds.length, 0);
  assert.equal((await sanh(db, hs.an, T0)).cua, id);
  assert.equal((await sanh(db, hs.dung, T0)).ds.length, 0, 'khác khối không thấy');
  await assert.rejects(vao(db, hs.dung, id, T0), /cùng khối/);
  await vao(db, hs.binh, id, T0);
  assert.equal((await sanh(db, hs.chi, T0)).ds.length, 0, 'phòng đủ người không còn ở sảnh');
  await assert.rejects(vao(db, hs.chi, id, T0), /đủ hai bạn/);
  assert.equal((await sanh(db, hs.chi, T0 + CHU_VANG)).ds.length, 0);
});

test('thoát phòng, chủ mời ra, chủ đóng phòng; chủ vắng lâu thì phòng tự huỷ; người vào vắng lâu thì tự ra', async () => {
  const { db, hs } = await coSo();
  const { id } = await tao(db, hs.an, T0);
  await vao(db, hs.binh, id, T0);
  await ra(db, hs.binh, id);
  assert.equal((await trangThai(db, hs.an, id, T0)).khach, null);
  await vao(db, hs.binh, id, T0);
  await assert.rejects(moiRa(db, hs.binh, id), /chủ phòng/);
  await moiRa(db, hs.an, id);
  assert.equal((await trangThai(db, hs.binh, id, T0)).tt, 'mat', 'bị mời ra thì không xem được phòng');
  await vao(db, hs.binh, id, T0);
  assert.equal((await trangThai(db, hs.an, id, T0 + KHACH_VANG + 1000)).khach, null, 'người vào không hỏi phòng 30 giây thì tự ra');
  await vao(db, hs.binh, id, T0 + KHACH_VANG + 2000);
  await ra(db, hs.an, id);
  assert.equal((await trangThai(db, hs.an, id, T0)).tt, 'huy');
  const p2 = await tao(db, hs.chi, T0);
  assert.equal((await trangThai(db, hs.chi, p2.id, T0 + CHU_VANG + 1)).tt, 'huy');
  // tạo phòng mới thì phòng chờ cũ của em đóng lại
  const a1 = await tao(db, hs.an, T0), a2 = await tao(db, hs.an, T0);
  assert.notEqual(a1.id, a2.id);
  assert.equal((await trangThai(db, hs.an, a1.id, T0)).tt, 'huy');
});

test('trận đầy đủ: bắt đầu → đếm ngược → hai em vào trận với bộ câu chung → nộp → công bố, cộng thống kê đối kháng', async () => {
  const { db, hs } = await coSo();
  const { id } = await tao(db, hs.an, T0);
  await assert.rejects(batDauPhong(db, hs.an, id, T0), /Chưa có bạn/);
  await vao(db, hs.binh, id, T0);
  await assert.rejects(batDauPhong(db, hs.binh, id, T0), /chủ phòng/);
  await batDauPhong(db, hs.an, id, T0);
  const s = await trangThai(db, hs.binh, id, T0 + 100);
  assert.equal(s.tt, 'dang'); assert.equal(Date.parse(s.bat_dau), T0 + DEM); assert.equal(s.qs.length, 10);
  const ds = s.qs, dsB = [...ds].reverse();  // mỗi em một thứ tự câu
  await assert.rejects(batDau(db, hs.an, { kind: 'rank', phong: id, qs: de10().slice(0, 9).concat([{ tid: 'k8-thu', key: Q[11].q.key }]) }, T0 + DEM), /Bộ câu/);
  await assert.rejects(batDau(db, hs.chi, { kind: 'rank', phong: id, qs: ds }, T0 + DEM), /không còn/);
  // lấy đề ngay lúc đếm ngược (để máy tải sẵn hình, công thức); đồng hồ trận tính từ hết đếm ngược
  const sa = await batDau(db, hs.an, { kind: 'rank', phong: id, qs: ds }, T0 + 1000);
  assert.equal((await db.from('ltt_tran').select('started_at').eq('id', sa.id).maybeSingle()).data.started_at, new Date(T0 + DEM).toISOString());
  const sb = await batDau(db, hs.binh, { kind: 'rank', phong: id, qs: dsB }, T0 + DEM);
  // tải lại app lúc đếm ngược: lấy lại đúng trận cũ (cùng câu, cùng số, cùng thứ tự); quá hạn thì không
  const sb2 = await batDau(db, hs.binh, { kind: 'rank', phong: id, qs: ds }, T0 + DEM);
  assert.equal(sb2.id, sb.id); assert.deepEqual(sb2.seeds, sb.seeds); assert.deepEqual(sb2.qs.map(x => x.key), dsB.map(x => x.key));
  await assert.rejects(batDau(db, hs.binh, { kind: 'rank', phong: id, qs: dsB }, T0 + DEM + LAI), /vào trận này rồi/);
  // An nộp trước: Bình thấy An đã nộp, chưa thấy điểm
  const ra1 = await nopBai(db, hs.an, { id: sa.id, ans: dapAn(sa, ds, true) }, T0 + DEM + 60000);
  assert.equal(ra1.giay, 60, 'tính giờ từ hết đếm ngược, không từ lúc lấy đề');
  const sB = await trangThai(db, hs.binh, id, T0 + DEM + 61000);
  assert.equal(sB.tt, 'dang'); assert.equal(sB.chu.nop, true); assert.equal(sB.khach.nop, false); assert.equal(sB.chu.kq, null); assert.equal(sB.qs, null);
  const rb = await nopBai(db, hs.binh, { id: sb.id, ans: dapAn(sb, dsB, false) }, T0 + DEM + 90000);
  const kq = await trangThai(db, hs.binh, id, T0 + DEM + 91000);
  assert.equal(kq.tt, 'xong'); assert.equal(kq.thang, 'chu');
  assert.equal(kq.chu.kq.score, ra1.score); assert.equal(kq.khach.kq.score, rb.score);
  const dk = async x => (await db.from('ltt_players').select('data').eq('account_id', x).maybeSingle()).data.data.dk;
  assert.deepEqual(await dk('an'), { w: 1, d: 0, l: 0 });
  assert.deepEqual(await dk('binh'), { w: 0, d: 0, l: 1 });
  // điểm bậc theo bài riêng (như trận thường): An đúng hết được cộng, Bình sai hết bị trừ
  assert.ok(ra1.d > 0 && rb.d <= 0);
  // hỏi lại nhiều lần không cộng thống kê lần nữa; máy học sinh không tự sửa được dk
  await trangThai(db, hs.an, id, T0 + DEM + 92000);
  assert.deepEqual(await dk('an'), { w: 1, d: 0, l: 0 });
  const { data } = await db.from('ltt_players').select('data').eq('account_id', 'an').maybeSingle();
  assert.deepEqual(sanitize(data.data, { ...data.data, dk: { w: 99, d: 0, l: 0 } }, hs.an, T0 + 1e6).dk, { w: 1, d: 0, l: 0 });
});

test('bỏ trận: hết hạn mà một em chưa nộp thì em đó thua', async () => {
  const { db, hs } = await coSo();
  const { id } = await tao(db, hs.an, T0);
  await vao(db, hs.binh, id, T0);
  await batDauPhong(db, hs.an, id, T0);
  const ds = (await trangThai(db, hs.an, id, T0)).qs;
  // lấy đề ngay lúc đếm ngược (để máy tải sẵn hình, công thức); đồng hồ trận tính từ hết đếm ngược
  const sa = await batDau(db, hs.an, { kind: 'rank', phong: id, qs: ds }, T0 + 1000);
  assert.equal((await db.from('ltt_tran').select('started_at').eq('id', sa.id).maybeSingle()).data.started_at, new Date(T0 + DEM).toISOString());
  await batDau(db, hs.binh, { kind: 'rank', phong: id, qs: ds }, T0 + DEM);
  await nopBai(db, hs.an, { id: sa.id, ans: dapAn(sa, ds, false) }, T0 + DEM + 60000);
  assert.equal((await trangThai(db, hs.an, id, T0 + DEM + 70000)).tt, 'dang', 'còn trong giờ: chờ bạn');
  const kq = await trangThai(db, hs.an, id, T0 + DEM + (sa.tot + TRE + 5) * 1000);
  assert.equal(kq.tt, 'xong'); assert.equal(kq.thang, 'chu');
});

test('ghép theo Elo: chỉ thấy và vào được phòng của bạn Elo chênh không quá 150', async () => {
  const { db, hs } = await coSo();
  await db.from('ltt_hs_elo').insert({ account_id: 'chi', elo: 1400, n: 40 });   // Chi giỏi, bậc còn thấp
  await db.from('ltt_hs_elo').insert({ account_id: 'binh', elo: 1300, n: 40 });
  await db.from('ltt_hs_elo').insert({ account_id: 'an', elo: 1500, n: 10 });    // làm chưa đủ 30 câu: ước theo bậc
  const { id } = await tao(db, hs.chi, T0);
  assert.equal((await sanh(db, hs.an, T0 + 1000)).ds.length, 0);
  await assert.rejects(vao(db, hs.an, id, T0 + 1000), /mức khác/);
  assert.equal((await sanh(db, hs.binh, T0 + 1000)).ds.length, 1);
  await vao(db, hs.binh, id, T0 + 1000);
  const s = await trangThai(db, hs.chi, id, T0 + 2000);
  assert.deepEqual(s.mix, mixPhong(1400, 1300));
  assert.ok(!JSON.stringify(s).includes('1400'), 'học sinh không thấy Elo');
});

test('máy chủ rút bộ câu: đúng cơ cấu mức, không trùng, ưu tiên câu cả hai em chưa gặp; máy không gửi câu được', async () => {
  const { db, hs } = await coSo();
  const { id } = await tao(db, hs.an, T0);
  await vao(db, hs.binh, id, T0);
  await batDauPhong(db, hs.an, id, T0);
  const s = await trangThai(db, hs.an, id, T0 + 100);
  const lv = new Map(Q.map(x => [x.q.key, x.li]));
  assert.equal(s.qs.length, 10); assert.equal(new Set(s.qs.map(x => x.key)).size, 10);
  assert.deepEqual([0, 1, 2, 3].map(i => s.qs.filter(x => lv.get(x.key) === i).length), s.mix);
  // câu đã gặp xếp sau: kho mức 1 có 12 câu, An đã gặp 4 câu → 8 câu mức 1 của trận là 8 câu chưa gặp
  const R = await khoKhoi(db, '8'), gap = Object.fromEntries(Q.filter(x => x.li === 0).slice(0, 4).map(x => [x.q.key, '3|a']));
  const ds = rutDe(R, [8, 2, 0, 0], [gap, {}]);
  assert.ok(ds.every(x => !gap[x.key] || lv.get(x.key) !== 0));
  // kho không đủ thì báo
  await db.from('ltt_topics').update({ status: 'draft' }).eq('slug', 'k8-thu');
  const p2 = await tao(db, hs.chi, T0 + 1000); await vao(db, hs.binh, p2.id, T0 + 1000);
  await assert.rejects(batDauPhong(db, hs.chi, p2.id, T0 + 1000), /chưa đủ/);
});

test('mốc chương Thi đấu: chỉ lấy chương ≤ mốc; chương của bài học theo chương trình SGK', async () => {
  assert.equal(chuongCua('8', { phan: 'thi-dau', chuong: 'k8-c2' }), 2);
  assert.equal(chuongCua('8', { phan: 'dai-so', chuong: 'k8-b1' }), 1);
  assert.equal(chuongCua('8', { phan: 'dai-so', chuong: 'k8-c3-lt1' }), 3);
  assert.equal(chuongCua('8', { slug: 'lop8-hang-dang-thuc' }), chuongCua('8', { chuong: 'k8-b6' }));
  const { db } = await coSo();
  await db.from('ltt_topics').update({ phan: 'thi-dau', chuong: 'k8-c3' }).eq('slug', 'k8-thu');
  await db.from('ltt_settings').upsert({ key: 'moc_thi_dau', value: { 8: 2 } });
  assert.equal((await khoKhoi(db, '8')).all.flat().length, 0, 'chương 3 chưa tới mốc');
  await db.from('ltt_settings').upsert({ key: 'moc_thi_dau', value: { 8: 3 } });
  assert.equal((await khoKhoi(db, '8')).rec.flat().length, 20, 'chương 3 là chương đang học');
});

test('sảnh chỉ hiện biệt danh; phòng bỏ dở tự huỷ; sảnh hỏi lần sau không tra phòng của em', async () => {
  const { db, hs } = await coSo();
  await db.from('ltt_accounts').update({ name: 'Nguyễn Văn An' }).eq('id', 'an');
  await db.from('ltt_players').update({ data: { ...sanitize(null, {}, hs.an, T0), name: 'Nguyễn Văn An' } }).eq('account_id', 'an');
  const { id } = await tao(db, hs.an, T0);
  assert.equal((await sanh(db, hs.binh, T0)).ds[0].chu.name, tenTam('an'), 'chưa có biệt danh: tên tạm, không lộ tên thật');
  await db.from('ltt_players').update({ the: { nick: 'Sóc Nâu' } }).eq('account_id', 'binh');
  const p2 = await tao(db, hs.binh, T0);
  assert.equal((await sanh(db, hs.chi, T0)).ds.find(x => x.id === p2.id).chu.name, 'Sóc Nâu');
  assert.equal((await sanh(db, hs.an, T0, false)).cua, null);
  await sanh(db, hs.binh, T0 + CHU_VANG);
  assert.equal((await db.from('ltt_phong').select('tt').eq('id', id).maybeSingle()).data.tt, 'huy');
});

test('nộp bài trận một mình không đụng bảng phòng; máy chủ chỉ tải toàn văn bài khi bài vừa đổi', async () => {
  const log = [];
  const { db, hs } = await coSo(ex => async (sql, p) => { log.push(sql); return ex(sql, p); });
  const t1 = await batDau(db, hs.an, { kind: 'rank', qs: de10() }, T0);
  log.length = 0;
  await nopBai(db, hs.an, { id: t1.id, ans: [] }, T0 + 60000);
  assert.ok(!log.some(q => q.includes('ltt_phong')), 'trận một mình: không tìm phòng');
  const t2 = await batDau(db, hs.an, { kind: 'rank', qs: de10() }, T0 + 70000);
  await nopBai(db, hs.an, { id: t2.id, ans: [] }, T0 + 130000);
  assert.ok(!log.some(q => /SELECT[^;]*"?source"?/i.test(q)), 'bài chưa đổi: không tải lại toàn văn');
  // Đặt hẳn updated_at mới: trigger ltt_topics_touch lấy giờ theo mili giây, sửa ngay trong cùng mili giây với lúc tạo bài
  // thì updated_at không đổi và máy chủ (đúng) coi như chưa sửa; bài kiểm tra từng trượt chập chờn trên CI vì vậy (11/12/2026)
  await db.from('ltt_topics').update({ title: 'Thử 2', updated_at: '2099-01-01T00:00:00.000Z' }).eq('slug', 'k8-thu');   // sửa bài: updated_at đổi
  log.length = 0;
  await batDau(db, hs.an, { kind: 'rank', qs: de10() }, T0 + 140000);
  assert.ok(log.some(q => /source/i.test(q)), 'bài vừa đổi: tải lại');
});

test('ghi hồ sơ không đè nhau: lượt ghi chen vào giữa thì tính lại trên bản mới; nộp bài hai lần cùng lúc chỉ chấm một lần', async () => {
  // Chen một lượt "máy em lưu XP" vào ngay trước lượt ghi đầu tiên của máy chủ (sau khi máy chủ đã đọc hồ sơ)
  let chen = 0;
  const { db, hs } = await coSo(ex => async (sql, p) => {
    if (chen === 1 && /^UPDATE\s+"?ltt_players/i.test(sql)) {
      chen = 2;
      await ex(`UPDATE ltt_players SET saved_at = '2026-12-04T03:00:00.500Z', data = json_set(data, '$.xp', 77) WHERE account_id = 'an'`, []);
    }
    return ex(sql, p);
  });
  chen = 1;
  let lan = 0;
  await ghiHoSo(db, 'an', d => { lan++; return { ...d, dk: { w: 1, d: 0, l: 0 } }; }, T0);
  const d = (await db.from('ltt_players').select('data').eq('account_id', 'an').maybeSingle()).data.data;
  assert.equal(chen, 2); assert.equal(lan, 2, 'bị chen thì đọc lại, tính lại');
  assert.equal(d.xp, 77, 'không mất XP vừa lưu'); assert.deepEqual(d.dk, { w: 1, d: 0, l: 0 }, 'không mất ván thắng');
  const st = await batDau(db, hs.an, { kind: 'rank' }, T0);
  const [a, b] = await Promise.allSettled([nopBai(db, hs.an, { id: st.id, ans: [] }, T0 + 60000), nopBai(db, hs.an, { id: st.id, ans: [] }, T0 + 60000)]);
  assert.ok(a.status === 'fulfilled' || b.status === 'fulfilled');
  assert.equal((await db.from('ltt_players').select('data').eq('account_id', 'an').maybeSingle()).data.data.matches, 1, 'chỉ tính một trận');
});

test('bạn không vào trận sau 90 giây: em đã nộp thắng ngay, bạn vào muộn không được; hai lượt vào trận cùng lúc chỉ một trận', async () => {
  const { db, hs } = await coSo();
  const { id } = await tao(db, hs.an, T0);
  await vao(db, hs.binh, id, T0);
  await batDauPhong(db, hs.an, id, T0);
  const ds = (await trangThai(db, hs.an, id, T0)).qs;
  const [x, y] = await Promise.allSettled([batDau(db, hs.an, { kind: 'rank', phong: id, qs: ds }, T0 + 1000), batDau(db, hs.an, { kind: 'rank', phong: id, qs: ds }, T0 + 1000)]);
  const ok = [x, y].filter(r => r.status === 'fulfilled').map(r => r.value.id);
  assert.ok(ok.length >= 1 && new Set(ok).size === 1, 'cùng một trận');
  assert.equal((await db.from('ltt_tran').select('id').eq('account_id', 'an')).data.length, 1, 'không sinh hai trận');
  await nopBai(db, hs.an, { id: ok[0], ans: [] }, T0 + DEM + 30000);
  assert.equal((await trangThai(db, hs.an, id, T0 + DEM + VAO_TRE - 1000)).tt, 'dang', 'chưa quá 90 giây: còn chờ bạn');
  const k = await trangThai(db, hs.an, id, T0 + DEM + VAO_TRE + 1000);
  assert.equal(k.tt, 'xong'); assert.equal(k.thang, 'chu');
  await assert.rejects(batDau(db, hs.binh, { kind: 'rank', phong: id, qs: ds }, T0 + DEM + VAO_TRE + 2000), /không còn/);
});

test('máy chủ tự ghi câu đã gặp (máy em không sửa được); trận bỏ dở cũng tính', async () => {
  const { db, hs } = await coSo();
  const st = await batDau(db, hs.an, { kind: 'rank' }, T0);
  await batDau(db, hs.an, { kind: 'rank' }, T0 + 1000);   // bỏ trận đầu: máy chủ đóng trận cũ
  const d = (await db.from('ltt_players').select('data').eq('account_id', 'an').maybeSingle()).data.data;
  // trận bỏ dở: mọi câu tính là sai ("lượt|mã đề|0|mã đề đã sai")
  for (const q of st.qs) assert.match(String(d.rseen[q.key]), /^0\|([0-9a-z]+)\|0\|\1$/);
  assert.deepEqual(sanitize(d, { ...d, rseen: {} }, hs.an, T0 + 2000).rseen, d.rseen, 'máy gửi rseen rỗng không xoá được');
});

test('mục lục kho: máy chủ mới khởi động đọc ltt_kho, không tải toàn văn bài', async () => {
  const log = [];
  const { db } = await coSo(ex => async (sql, p) => { log.push(sql); return ex(sql, p); });
  const R1 = await khoKhoi(db, '8');
  assert.equal((await db.from('ltt_kho').select('slug,cau').eq('slug', 'k8-thu').maybeSingle()).data.cau.length, 20);
  quenKho(); log.length = 0;
  const R2 = await khoKhoi(db, '8');
  assert.ok(!log.some(q => /source/i.test(q)), 'không tải toàn văn');
  assert.deepEqual(R2.all.map(a => a.map(x => x.q.key)), R1.all.map(a => a.map(x => x.q.key)));
  // Đặt hẳn updated_at mới: trigger ltt_topics_touch lấy giờ theo mili giây, sửa ngay trong cùng mili giây với lúc tạo bài
  // thì updated_at không đổi và máy chủ (đúng) coi như chưa sửa; bài kiểm tra từng trượt chập chờn trên CI vì vậy (11/12/2026)
  await db.from('ltt_topics').update({ title: 'Thử 2', updated_at: '2099-01-01T00:00:00.000Z' }).eq('slug', 'k8-thu');
  quenKho(); log.length = 0;
  await khoKhoi(db, '8');
  assert.ok(log.some(q => /source/i.test(q)), 'bài vừa sửa: đọc lại toàn văn, ghi lại mục lục');
});

test('trang giáo viên: đếm số em đang thi đấu (đơn / đối kháng), số cặp đang đối kháng, phòng đang chờ', async () => {
  const { dangThi } = await import('../lib/dang-thi.js');
  let E;
  const { db, hs } = await coSo(ex => (E = ex));
  const st = await batDau(db, hs.dung, { kind: 'rank' }, T0).catch(() => null); // khối 9 không có kho: không vào được
  assert.equal(st, null);
  await batDau(db, hs.chi, { kind: 'rank' }, T0);
  const { id } = await tao(db, hs.an, T0);
  await vao(db, hs.binh, id, T0);
  await batDauPhong(db, hs.an, id, T0);
  const ds = (await trangThai(db, hs.an, id, T0)).qs;
  await batDau(db, hs.an, { kind: 'rank', phong: id, qs: ds }, T0 + 1000);
  await tao(db, hs.dung, T0);
  let k = await dangThi(E, T0 + 2000);
  assert.equal(k.em, 2); assert.equal(k.don, 1); assert.equal(k.dk, 1); assert.equal(k.cap, 1); assert.equal(k.cho, 1);
  assert.deepEqual(k.khoi['8'], { em: 2, cap: 1, cho: 0 }); assert.equal(k.khoi['9'].cho, 1);
  k = await dangThi(E, T0 + 3 * 3600e3);
  assert.equal(k.em + k.cap + k.cho, 0, 'hết giờ làm bài thì không còn tính');
});

test('trận kẹt "đang chấm": quá hạn thì chấm lại, không cộng hai lần; gửi lại thì ghi lại kết quả vào phòng', async () => {
  const { db, hs } = await coSo();
  const so = async () => (await db.from('ltt_players').select('data').eq('account_id', 'an').maybeSingle()).data.data.matches;
  const st = await batDau(db, hs.an, { kind: 'rank' }, T0);
  const { data: T } = await db.from('ltt_tran').select('tot').eq('id', st.id).maybeSingle();
  const han = T0 + (T.tot + TRE + 60) * 1000;
  await db.from('ltt_tran').update({ done: 2 }).eq('id', st.id);          // máy chủ bị cắt ngang trước khi ghi hồ sơ
  await assert.rejects(nopBai(db, hs.an, { id: st.id, ans: [] }, T0 + 60000), /đang được chấm/);
  await nopBai(db, hs.an, { id: st.id, ans: [] }, han + 1000);
  assert.equal(await so(), 1, 'quá hạn: chấm lại được');
  await db.from('ltt_tran').update({ done: 2 }).eq('id', st.id);          // bị cắt ngang SAU khi đã ghi hồ sơ
  await nopBai(db, hs.an, { id: st.id, ans: [] }, han + 2000);
  assert.equal(await so(), 1, 'không cộng trận hai lần');
  // Đấu 1–1: chấm xong nhưng ghi vào phòng lỗi → gửi lại thì phòng nhận kết quả
  const { id } = await tao(db, hs.an, T0);
  await vao(db, hs.binh, id, T0);
  await batDauPhong(db, hs.an, id, T0);
  const ds = (await trangThai(db, hs.an, id, T0)).qs;
  const sa = await batDau(db, hs.an, { kind: 'rank', phong: id, qs: ds }, T0 + 1000);
  await nopBai(db, hs.an, { id: sa.id, ans: [] }, T0 + DEM + 30000);
  await db.from('ltt_phong').update({ kq_chu: null }).eq('id', id);
  await nopBai(db, hs.an, { id: sa.id, ans: [] }, T0 + DEM + 31000);
  assert.ok((await db.from('ltt_phong').select('kq_chu').eq('id', id).maybeSingle()).data.kq_chu, 'phòng có lại kết quả');
});

test('câu đã gặp (kho đã cạn) không tính điểm; Đấu 1–1 vẫn so điểm trên cả bộ câu', async () => {
  const { db, hs } = await coSo();
  const daGap = keys => ghiHoSo(db, 'an', d => ({ ...d, rseen: Object.fromEntries(keys.map(k => [k, '0|x'])) }), T0);
  const lp = async () => (await db.from('ltt_players').select('data').eq('account_id', 'an').maybeSingle()).data.data.lp || 0;
  const dsOf = st => st.qs.map(x => ({ tid: x.tid, key: x.key }));
  // em đã gặp cả kho: trận vẫn ra nhưng không cộng, không trừ
  await daGap(Q.map(x => x.q.key));
  const st = await batDau(db, hs.an, { kind: 'rank' }, T0);
  const lp0 = await lp();
  const r = await nopBai(db, hs.an, { id: st.id, ans: dapAn(st, dsOf(st), true) }, T0 + 60000);
  assert.equal(r.khongTinh, true); assert.equal(r.d, 0); assert.equal(r.n, 0); assert.ok(r.cu.every(Boolean));
  assert.ok(r.ok.every(x => x === true), 'vẫn chấm từng câu để em xem lại');
  assert.equal(await lp(), lp0);
  // gặp một phần: chỉ câu mới tính điểm
  const st2 = await batDau(db, hs.an, { kind: 'rank' }, T0 + 100000);
  const t2 = (await db.from('ltt_tran').select('qs').eq('id', st2.id).maybeSingle()).data.qs;
  await db.from('ltt_tran').update({ qs: t2.map((x, i) => i < 4 ? { ...x, cu: undefined } : x) }).eq('id', st2.id);
  const r2 = await nopBai(db, hs.an, { id: st2.id, ans: dapAn(st2, dsOf(st2), true) }, T0 + 160000);
  assert.equal(r2.n, 4); assert.equal(r2.nOk, 4); assert.ok(r2.d > 0); assert.equal(r2.cu.filter(Boolean).length, 6);
  // Đấu 1–1: An đã gặp hết, Bình chưa gặp; cả hai đúng hết thì so điểm cả bộ (An không thua vì câu không tính)
  const { id } = await tao(db, hs.an, T0 + 200000);
  await vao(db, hs.binh, id, T0 + 200000);
  await batDauPhong(db, hs.an, id, T0 + 200000);
  const s = await trangThai(db, hs.an, id, T0 + 200100);
  const sa = await batDau(db, hs.an, { kind: 'rank', phong: id, qs: s.qs }, T0 + 200000 + DEM);
  const sb = await batDau(db, hs.binh, { kind: 'rank', phong: id, qs: s.qs }, T0 + 200000 + DEM);
  const ra = await nopBai(db, hs.an, { id: sa.id, ans: dapAn(sa, s.qs, true) }, T0 + 200000 + DEM + 60000);
  await nopBai(db, hs.binh, { id: sb.id, ans: dapAn(sb, s.qs, true) }, T0 + 200000 + DEM + 60000);
  assert.equal(ra.khongTinh, true);
  const kq = await trangThai(db, hs.an, id, T0 + 200000 + DEM + 61000);
  assert.equal(kq.chu.kq.score, kq.khach.kq.score); assert.equal(kq.chu.kq.nOk, 10); assert.equal(kq.thang, 'hoa');
});

test('mời bạn vào trận: chỉ chủ phòng, cùng khối; bạn được mời thấy phòng ở đầu sảnh, vào được dù Elo chênh; báo điện thoại một lần', async () => {
  const { db, hs } = await coSo();
  await db.from('ltt_hs_elo').insert({ account_id: 'chi', elo: 1600, n: 40 }); // Chi giỏi hơn An nhiều: bình thường không thấy phòng của An
  await db.from('ltt_push_subs').insert({ endpoint: 'https://push.test/chi', account_id: 'chi', sub: { endpoint: 'https://push.test/chi', keys: { p256dh: 'x', auth: 'y' } } });
  const gui = [], g = async (_db, rows, tin) => { gui.push({ rows, tin }); return { sent: rows.length } };
  const { id } = await tao(db, hs.an, T0);
  assert.equal((await sanh(db, hs.chi, T0)).ds.length, 0);
  await assert.rejects(moiBan(db, hs.binh, id, 'chi', T0, g), /chủ phòng/);
  await assert.rejects(moiBan(db, hs.an, id, 'dung', T0, g), /cùng khối/);   // Dũng khối 9
  await assert.rejects(moiBan(db, hs.an, id, 'an', T0, g), /bạn khác/);
  const r = await moiBan(db, hs.an, id, 'chi', T0, g);
  assert.deepEqual(r.moi, ['chi']);
  assert.equal(gui.length, 1);
  assert.match(gui[0].tin.body, /mời em vào trận/);
  assert.equal(gui[0].tin.url, '/?dau=' + id);
  assert.ok(gui[0].tin.body.startsWith(tenTam('an'))); // chỉ biệt danh, không tên thật
  await moiBan(db, hs.an, id, 'chi', T0 + 1000, g); // mời lại cùng phòng: không báo thêm
  assert.equal(gui.length, 1);
  const s = await sanh(db, hs.chi, T0 + 2000);
  assert.equal(s.ds.length, 1);
  assert.equal(s.ds[0].moi, 1);
  assert.deepEqual((await trangThai(db, hs.an, id, T0 + 2000)).moi, ['chi']);
  await vao(db, hs.chi, id, T0 + 3000);
  assert.equal((await trangThai(db, hs.an, id, T0 + 3000)).khach.the.id, 'chi');
  await assert.rejects(moiBan(db, hs.an, id, 'binh', T0 + 4000, g), /đủ hai bạn/);
  // phòng mới trong 10 phút: mời lại Chi thì hiện trong sảnh nhưng không báo điện thoại nữa
  await ra(db, hs.chi, id);
  await ra(db, hs.an, id);
  const p2 = await tao(db, hs.an, T0 + 5000);
  await moiBan(db, hs.an, p2.id, 'chi', T0 + 6000, g);
  assert.equal(gui.length, 1);
  assert.equal((await sanh(db, hs.chi, T0 + 7000)).ds[0].moi, 1);
  assert.equal(MOI_PHONG, 5);
});
