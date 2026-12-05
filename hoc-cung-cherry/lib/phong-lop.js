// Phòng thi đấu cả lớp do thầy mở (thầy chốt 05/12/2026, docs/thi-dau/phong-lop.md). Dùng ở app/api/phong-lop và lib/thi-dau.js.
// - Thầy mở phòng cho một khối (tuỳ chọn mật khẩu). Chỉ học sinh khối đó vào được, tối đa 40 em; thầy mời em lạ ra.
// - Thầy chọn mức đề (bậc 0..7, hoặc để tự động theo Elo ở giữa lớp) và số câu lúc bấm Bắt đầu.
// - Như Đấu 1–1 (lib/phong.js): bộ câu chung, mỗi em làm một trận Thi đấu riêng (ltt_tran, máy chủ chấm), điểm bậc và
//   Quả Cherry vàng tính bình thường theo bài của riêng em. Hạn làm bài chung cho cả lớp.
// - Hết hạn / mọi em đã nộp / thầy bấm Kết thúc ngay: xếp hạng cả lớp (điểm → số câu đúng → nộp sớm hơn).
// - Không có Realtime: máy hỏi trạng thái phòng (GET /api/phong-lop?id=…), lúc chờ 3 giây/lần; lúc làm bài không cần hỏi.
import { randomUUID } from 'node:crypto';
import { RANK_BY_TIER, RANK_PICK, TOP, qGiay } from './rank.js';
import { eloBac, eloCua, theCua, ELO_LECH, CHENH_GIAY } from './phong.js';
import { khoKhoi, rutDe } from './rut-de.js';
import { TRE } from './thi-dau.js';

export const TOI_DA = 40;          // em mỗi phòng
export const DEM_LOP = 10000;      // đếm ngược trước khi phát câu (ms): 40 máy cùng tải đề, công thức
export const VAO_MUON = 120000;    // bắt đầu rồi vẫn cho vào phòng / vào trận trong 2 phút đầu; hạn nộp vẫn chung
export const GV_VANG = 600000;     // phòng đang chờ mà máy thầy không hỏi quá 10 phút: tự huỷ
export const HS_VANG = 90000;      // em đang chờ mà không hỏi phòng quá 90 giây: tự ra khỏi phòng
export const PING_GHI = 15000;     // ghi "em còn ở đây" tối đa 15 giây một lần
export const KET_NGAY = 20000;     // thầy bấm Kết thúc ngay: chờ máy các em tự nộp chừng này rồi chốt
export const SO_CAU = [5, 30];     // thầy chọn số câu trong khoảng này
const loi = m => Object.assign(new Error(m), { tran: true });
const ms = s => Date.parse(s || '') || 0;
const iso = t => new Date(t).toISOString();
const laGv = acc => acc && acc.role === 'teacher';

// Mức đề tự động: bậc có Elo gần (Elo trung vị của lớp − ELO_LECH) nhất (như mixPhong của 1–1)
export function bacTheoElo(ds) {
  const e = ds.filter(x => x != null).sort((a, b) => a - b);
  if (!e.length) return 0;
  const m = e.length % 2 ? e[(e.length - 1) / 2] : (e[e.length / 2 - 1] + e[e.length / 2]) / 2, muc = m - ELO_LECH;
  let t = 0;
  for (let i = 1; i <= TOP; i++) if (Math.abs(eloBac(i) - muc) < Math.abs(eloBac(t) - muc)) t = i;
  return t;
}
// Cơ cấu mức của bậc, đổi sang n câu (giữ tỉ lệ, phần dư chia cho mức có phần lẻ lớn nhất)
export function mixSo(base, n) {
  const w = base || RANK_PICK, tong = w.reduce((a, b) => a + b, 0) || 1;
  const x = w.map(k => (k * n) / tong), out = x.map(Math.floor);
  let du = n - out.reduce((a, b) => a + b, 0);
  for (const i of x.map((v, i) => i).sort((a, b) => (x[b] - out[b]) - (x[a] - out[a]) || b - a)) { if (du <= 0) break; if (w[i]) { out[i]++; du--; } }
  return out;
}
// Xếp hạng: điểm trận → số câu đúng → nộp sớm hơn. Bằng điểm, bằng số câu đúng, nộp cách nhau dưới CHENH_GIAY so với
// em đầu nhóm thì đồng hạng (như hòa ở 1–1). Em chưa nộp (bỏ trận): cuối bảng, không có hạng.
export function xepHang(ds) {
  const nop = ds.filter(x => x.kq && !x.kq.bo), bo = ds.filter(x => !x.kq || x.kq.bo);
  nop.sort((a, b) => (b.kq.score || 0) - (a.kq.score || 0) || (b.kq.nOk || 0) - (a.kq.nOk || 0) || (a.kq.giay ?? 1e9) - (b.kq.giay ?? 1e9));
  let dau = null, h = 0;
  nop.forEach((x, i) => {
    const cung = dau && (x.kq.score || 0) === (dau.kq.score || 0) && (x.kq.nOk || 0) === (dau.kq.nOk || 0) && Math.abs((x.kq.giay ?? 1e9) - (dau.kq.giay ?? 1e9)) < CHENH_GIAY;
    if (!cung) { dau = x; h = i + 1; }
    x.hang = h;
  });
  bo.forEach(x => { x.hang = null; });
  return [...nop, ...bo];
}

async function phong(db, id) {
  const { data } = await db.from('ltt_phong_lop').select('*').eq('id', String(id || '')).maybeSingle();
  return data;
}
async function thanhVien(db, id) {
  const { data } = await db.from('ltt_phong_lop_hs').select('*').eq('phong', id).order('vao', { ascending: true });
  return data || [];
}
async function cuaEm(db, R, acc) {
  const { data } = await db.from('ltt_phong_lop_hs').select('*').eq('phong', R.id).eq('account_id', acc.id).maybeSingle();
  return data;
}
const ra1 = (db, id, hs) => db.from('ltt_phong_lop_hs').delete().eq('phong', id).eq('account_id', hs);

// ---------- Thầy ----------
export async function mo(db, acc, { khoi, mk, muc } = {}, now = Date.now()) {
  if (!laGv(acc)) throw loi('Chỉ giáo viên mới mở được phòng thi đấu lớp.');
  khoi = String(khoi || '').trim();
  if (!/^(6|7|8|9|10|11|12)$/.test(khoi)) throw loi('Thầy chọn khối nhé.');
  mk = String(mk ?? '').trim().slice(0, 20) || null;
  muc = Number.isInteger(muc) && muc >= 0 && muc <= TOP ? muc : null;
  // mỗi thầy một phòng đang chờ: mở phòng mới thì đóng phòng chờ cũ
  await db.from('ltt_phong_lop').update({ tt: 'huy' }).eq('gv', acc.id).eq('tt', 'cho');
  const id = randomUUID();
  const { error } = await db.from('ltt_phong_lop').insert({ id, khoi, gv: acc.id, mk, muc, tt: 'cho', ping_gv: iso(now), tao: iso(now) });
  if (error) throw error;
  return { id };
}
async function cuaGv(db, acc, id) {
  const R = await phong(db, id);
  if (!R || R.gv !== acc.id) throw loi('Phòng này không phải của thầy.');
  return R;
}
export async function moiRa(db, acc, id, hs) {
  const R = await cuaGv(db, acc, id);
  if (R.tt !== 'cho') throw loi('Trận đã bắt đầu, không mời ra được nữa.');
  await ra1(db, R.id, String(hs || ''));
  return { ok: true };
}
export async function huy(db, acc, id) {
  const R = await cuaGv(db, acc, id);
  if (R.tt === 'cho') await db.from('ltt_phong_lop').update({ tt: 'huy' }).eq('id', R.id).eq('tt', 'cho');
  return { ok: true };
}

// Thầy bấm Bắt đầu: chọn mức đề + số câu, rút bộ câu chung (ưu tiên câu ít em đã gặp nhất), ghi giờ phát câu và hạn chung
export async function batDauLop(db, acc, id, { so, muc } = {}, now = Date.now()) {
  const R = await cuaGv(db, acc, id);
  if (R.tt !== 'cho') throw loi('Trận đã bắt đầu rồi.');
  const ds = await thanhVien(db, R.id);
  if (!ds.length) throw loi('Chưa có em nào trong phòng.');
  so = Number.isInteger(so) ? Math.min(SO_CAU[1], Math.max(SO_CAU[0], so)) : RANK_PICK.reduce((a, b) => a + b, 0);
  muc = Number.isInteger(muc) && muc >= 0 && muc <= TOP ? muc : R.muc;
  const bac = muc ?? bacTheoElo(ds.map(x => x.elo));
  const mix = mixSo(RANK_BY_TIER[bac], so);
  const { data: pl } = await db.from('ltt_players').select('account_id,rs:data->rseen').in('account_id', ds.map(x => x.account_id));
  const K = await khoKhoi(db, R.khoi);
  const qs = rutDe(K, mix, (pl || []).map(p => p.rs), true);
  if (qs.length < so) throw loi('Kho câu Thi đấu của khối chưa đủ cho ngần này câu. Thầy chọn ít câu hơn nhé.');
  // mức thật của từng câu (kho mỏng thì được mượn mức liền kề) để tính giờ cả trận
  const loai = new Map(K.all.flat().map(x => [x.q.key, { level: x.li, type: x.q.type }]));
  const mixThat = [0, 0, 0, 0];
  let tot = 0;
  for (const x of qs) { const c = loai.get(x.key) || { level: 0 }; mixThat[c.level]++; tot += qGiay(c); }
  const t0 = now + DEM_LOP, han = t0 + tot * 1000;
  const { data: ok } = await db.from('ltt_phong_lop').update({ tt: 'dang', muc: bac, mix: mixThat, qs, tot, bat_dau: iso(t0), han: iso(han), dong: iso(han + TRE * 1000) })
    .eq('id', R.id).eq('tt', 'cho').select('id');
  if (!ok || !ok.length) throw loi('Trận đã bắt đầu rồi.');
  return { ok: true, mix: mixThat, tot };
}

// Thầy bấm Kết thúc ngay: dời hạn về bây giờ; máy các em thấy thì tự nộp phần đã làm; sau KET_NGAY thì chốt
export async function ketThuc(db, acc, id, now = Date.now()) {
  const R = await cuaGv(db, acc, id);
  if (R.tt !== 'dang') return { ok: true };
  if (ms(R.han) > now) await db.from('ltt_phong_lop').update({ han: iso(now), dong: iso(now + KET_NGAY) }).eq('id', R.id).eq('tt', 'dang');
  return { ok: true };
}

// ---------- Học sinh ----------
// Phòng lớp của khối em: đang chờ, hoặc vừa bắt đầu (còn vào muộn được); kèm phòng em đang ở (mở lại app giữa chừng)
export async function sanhLop(db, acc, now = Date.now()) {
  if (laGv(acc)) {
    const { data } = await db.from('ltt_phong_lop').select('id,khoi,tt').eq('gv', acc.id).in('tt', ['cho', 'dang']).order('tao', { ascending: false }).limit(1);
    return { ds: [], cua: data && data[0] ? data[0].id : null };
  }
  const { data } = await db.from('ltt_phong_lop').select('id,gv,mk,tt,bat_dau,ping_gv,tao').eq('khoi', String(acc.khoi || '')).in('tt', ['cho', 'dang']);
  const song = (data || []).filter(R => (R.tt === 'cho' ? now - ms(R.ping_gv || R.tao) < GV_VANG : now < ms(R.bat_dau) + VAO_MUON));
  let ten = new Map();
  if (song.length) {
    const { data: gv } = await db.from('ltt_accounts').select('id,name').in('id', [...new Set(song.map(R => R.gv))]);
    ten = new Map((gv || []).map(g => [g.id, g.name]));
  }
  const ds = song.sort((a, b) => ms(b.tao) - ms(a.tao)).map(R => ({ id: R.id, gv: ten.get(R.gv) || 'Thầy cô', mk: !!R.mk, tt: R.tt }));
  // phòng em đang ở: chưa kết thúc, hoặc vừa kết thúc trong 10 phút (xem bảng xếp hạng)
  const { data: toi } = await db.from('ltt_phong_lop_hs').select('phong,vao').eq('account_id', acc.id).order('vao', { ascending: false }).limit(3);
  let cua = null;
  for (const m of toi || []) {
    const R = await phong(db, m.phong);
    if (R && (R.tt === 'cho' || R.tt === 'dang' || (R.tt === 'xong' && now - ms(R.dong) < GV_VANG))) { cua = R.id; break; }
  }
  return { ds, cua };
}

export async function vao(db, acc, id, mk, now = Date.now()) {
  if (acc.role !== 'student') throw loi('Phòng thi đấu lớp dành cho học sinh.');
  const R = await phong(db, id);
  if (!R || !(R.tt === 'cho' || R.tt === 'dang')) throw loi('Phòng này không còn nữa.');
  if (await cuaEm(db, R, acc)) return { id: R.id };
  if (String(R.khoi) !== String(acc.khoi)) throw loi(`Phòng này dành cho khối ${R.khoi}.`);
  if (R.tt === 'dang' && now >= ms(R.bat_dau) + VAO_MUON) throw loi('Trận đã bắt đầu quá 2 phút, em không vào được nữa.');
  if (R.mk && String(mk ?? '').trim() !== R.mk) throw loi('Mật khẩu phòng chưa đúng.');
  const the = await theCua(db, acc.id), elo = await eloCua(db, acc.id, the.tier);
  const { error } = await db.from('ltt_phong_lop_hs').insert({ phong: R.id, account_id: acc.id, the, elo, vao: iso(now), ping: iso(now) });
  if (error && error.code !== '23505') throw error;
  // giữ đúng 40 em: hai em vào cùng lúc khi phòng còn 1 chỗ thì em vào sau ra lại
  const ds = await thanhVien(db, R.id);
  if (ds.findIndex(x => x.account_id === acc.id) >= TOI_DA) { await ra1(db, R.id, acc.id); throw loi('Phòng đã đủ 40 bạn.'); }
  return { id: R.id };
}
export async function ra(db, acc, id) {
  const R = await phong(db, id);
  if (R && R.tt === 'cho') await ra1(db, R.id, acc.id);
  return { ok: true };
}

// lib/thi-dau.js batDau gọi khi em vào trận của phòng lớp. Trả về thông tin để tạo trận, hoặc {lai} nếu em vào lại
// đúng trận đã lấy (thoát app giữa trận: cùng câu, cùng số; đồng hồ vẫn theo hạn chung).
export async function lopVaoTran(db, acc, id, ds, now = Date.now()) {
  const R = await phong(db, id), m = R && (await cuaEm(db, R, acc));
  if (!m || R.tt !== 'dang') throw loi('Trận đấu này không còn nữa.');
  if (m.tran) {
    if (!m.kq && now < ms(R.han)) {
      const { data: T } = await db.from('ltt_tran').select('id,qs,tot,done').eq('id', m.tran).maybeSingle();
      if (T && !T.done) return { lai: { id: T.id, seeds: T.qs.map(q => q.seed), tot: T.tot, qs: T.qs.map(q => ({ tid: q.tid, key: q.key })) } };
    }
    throw loi('Em đã làm trận này rồi.');
  }
  if (now >= ms(R.bat_dau) + VAO_MUON || now >= ms(R.han)) throw loi('Trận đã bắt đầu quá 2 phút, em không vào được nữa.');
  const a = (R.qs || []).map(x => x.key).sort().join('|'), b = (ds || []).map(x => x && x.key).sort().join('|');
  if (a !== b) throw loi('Bộ câu không đúng với phòng.');
  return { lop: true, R, mix: R.mix, batDau: ms(R.bat_dau), han: ms(R.han) };
}
// Giữ chỗ trước khi tạo trận: hai lượt bấm cùng lúc chỉ một lượt tạo trận
export async function lopGiuCho(db, R, hs, tranId) {
  const { data } = await db.from('ltt_phong_lop_hs').update({ tran: tranId }).eq('phong', R.id).eq('account_id', hs).eq('tran', null).select('phong');
  return !!(data && data.length);
}
export async function lopTraCho(db, R, hs, tranId) {
  await db.from('ltt_phong_lop_hs').update({ tran: null }).eq('phong', R.id).eq('account_id', hs).eq('tran', tranId);
}
// lib/thi-dau.js gọi sau khi chấm: ghi kết quả của em vào phòng (ghi lại lần nữa không sao)
export async function lopNop(db, phongId, tranId, hs, result, now = Date.now()) {
  const R = await phong(db, phongId);
  if (!R || R.tt !== 'dang') return;
  const d = result.dau || result;
  const kq = { score: d.score || 0, nOk: d.nOk || 0, n: d.n || 0, giay: result.giay ?? null, bo: !!result.tre };
  await db.from('ltt_phong_lop_hs').update({ kq }).eq('phong', R.id).eq('account_id', hs).eq('tran', tranId);
  await chot(db, R, now);
}

// Chốt kết quả khi mọi em đã vào trận đều nộp (và hết giờ vào muộn), hoặc quá mốc `dong`. Chỉ một lượt đổi 'dang' → 'xong'.
async function chot(db, R, now = Date.now(), ds = null) {
  if (R.tt !== 'dang') return R;
  ds = ds || await thanhVien(db, R.id);
  const heVao = now >= ms(R.bat_dau) + VAO_MUON || now >= ms(R.han);
  const du = ds.length && ds.every(x => x.kq || (heVao && !x.tran));
  if (!du && now <= ms(R.dong)) return R;
  const { data: ok } = await db.from('ltt_phong_lop').update({ tt: 'xong' }).eq('id', R.id).eq('tt', 'dang').select('id');
  const xong = { ...R, tt: 'xong' };
  if (!ok || !ok.length) return xong;
  for (const x of xepHang(ds)) if (x.hang != null) await db.from('ltt_phong_lop_hs').update({ hang: x.hang }).eq('phong', R.id).eq('account_id', x.account_id);
  return xong;
}

// Trạng thái phòng. Thầy: đủ danh sách (tên thật), tiến độ từng em. Học sinh: số bạn, thẻ (biệt danh) các bạn lúc chờ,
// việc của em; lúc làm bài không biết bạn nào đã nộp (thầy chốt 05/12/2026: màn làm bài tối giản);
// khi xong: bảng xếp hạng cả lớp (biệt danh) để máy hiện màn tổng kết. Kèm giờ máy chủ để các máy đếm ngược khớp nhau.
export async function trangThai(db, acc, id, now = Date.now()) {
  let R = await phong(db, id);
  if (!R) return { tt: 'mat' };
  const gv = laGv(acc) && R.gv === acc.id;
  let ds = await thanhVien(db, R.id);
  const toi = gv ? null : ds.find(x => x.account_id === acc.id);
  if (!gv && !toi) return { tt: R.tt === 'huy' ? 'huy' : 'mat' }; // bị mời ra / chưa vào phòng
  if (gv && now - ms(R.ping_gv) >= PING_GHI) await db.from('ltt_phong_lop').update({ ping_gv: iso(now) }).eq('id', R.id);
  if (toi && R.tt === 'cho' && now - ms(toi.ping) >= PING_GHI) await db.from('ltt_phong_lop_hs').update({ ping: iso(now) }).eq('phong', R.id).eq('account_id', acc.id);
  if (R.tt === 'cho') {
    if (now - ms(R.ping_gv || R.tao) >= GV_VANG) { await db.from('ltt_phong_lop').update({ tt: 'huy' }).eq('id', R.id).eq('tt', 'cho'); R = { ...R, tt: 'huy' }; }
    else if (gv) { // em đóng app lúc chờ: thầy hỏi phòng thì dọn ra
      const vang = ds.filter(x => now - ms(x.ping || x.vao) >= HS_VANG);
      for (const x of vang) await db.from('ltt_phong_lop_hs').delete().eq('phong', R.id).eq('account_id', x.account_id).eq('tran', null);
      if (vang.length) ds = ds.filter(x => !vang.includes(x));
    }
  }
  if (R.tt === 'dang') {
    R = await chot(db, R, now, ds);
    if (R.tt === 'xong') ds = await thanhVien(db, R.id);
  }
  const xong = R.tt === 'xong';
  const chung = { id: R.id, tt: R.tt, now, khoi: R.khoi, n: ds.length, toi_da: TOI_DA, mix: R.mix || null, tot: R.tot || null, bat_dau: R.bat_dau || null, han: R.han || null,
  };
  const tienDo = { n_vao: ds.filter(x => x.tran).length, n_nop: ds.filter(x => x.kq).length }; // chỉ thầy thấy
  const bang = () => xepHang(ds.map(x => ({ ...x }))).map(x => ({ hang: x.hang, the: x.the, kq: x.kq || null, id: x.account_id }));
  if (gv) {
    const { data: tk } = await db.from('ltt_accounts').select('id,name').in('id', ds.map(x => x.account_id));
    const ten = new Map((tk || []).map(t => [t.id, t.name]));
    return { ...chung, ...tienDo, la: 'gv', mk: R.mk || '', muc: R.muc,
      ds: (xong ? bang() : ds.map(x => ({ id: x.account_id, the: x.the, kq: x.kq || null }))).map(x => ({ ...x, ten: ten.get(x.id) || '',
        vao: !!(ds.find(y => y.account_id === x.id) || {}).tran })) };
  }
  const coDe = R.tt === 'dang' && ((!toi.tran && now < ms(R.bat_dau) + VAO_MUON && now < ms(R.han)) || (toi.tran && !toi.kq && now < ms(R.han)));
  return { ...chung, la: 'hs',
    toi: { vao: !!toi.tran, nop: !!toi.kq, kq: toi.kq || null, tran: R.tt === 'dang' && !toi.kq ? toi.tran || null : null },
    qs: coDe ? R.qs : null,
    ...(R.tt === 'cho' ? { ban: ds.map(x => x.the) } : {}),
    ...(xong ? { bang: bang().map(({ id: k, ...x }) => (k === acc.id ? { ...x, la_em: 1 } : x)) } : {}) };
}
