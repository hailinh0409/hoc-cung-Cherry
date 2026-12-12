// Đấu 1–1 (thầy chốt 04/12/2026). Dùng ở app/api/phong và lib/thi-dau.js.
// - Một em Tạo phòng; sảnh hiện các phòng đang chờ của bạn cùng khối, chạm là vào (không mã, không ghép tự động).
// - Người vào có nút Thoát, chủ phòng có nút mời ra. Chủ bấm Bắt đầu: máy chủ ghi bộ câu chung + giờ phát câu (sau 5 giây đếm ngược).
// - Mỗi em làm bài như trận Thi đấu riêng (ltt_tran, máy chủ chấm). Điểm bậc, Quả Cherry vàng theo bài của riêng em;
//   thắng/thua/hòa chỉ để vui, cộng vào thống kê "Đối kháng" (data.dk = {w, d, l}) trên trang cá nhân.
// - Không có Realtime: máy mỗi em hỏi trạng thái phòng khoảng 2 giây một lần (GET /api/phong?id=…).
import { randomUUID } from 'node:crypto';
import { RANK_BY_TIER, RANK_PICK, TOP, tinhTran } from './rank.js';
import { chanThiDau } from './khoa-thi-dau.js';
import { eloCau0 } from './elo.js';
import { khoKhoi, rutDe } from './rut-de.js';
import { tenTam } from './xep-hang.js';
import { ghiHoSo } from './ho-so.js';
import { TRE, daThay } from './thi-dau.js';
import { sendTo } from './push-core.mjs';

export const DEM = 5000;          // đếm ngược trước khi phát câu (ms)
export const CHU_VANG = 60000;    // chủ phòng không hỏi phòng quá 60 giây: phòng đang chờ tự huỷ
export const KHACH_VANG = 30000;  // bạn vào phòng không hỏi quá 30 giây (lúc chờ): tự ra khỏi phòng
export const VAO_TRE = 90000;     // bấm Bắt đầu rồi mà 90 giây chưa vào trận: tính như bỏ trận
export const PING_GHI = 10000;    // ghi "em còn ở đây" tối đa 10 giây một lần (đỡ tốn lượt ghi D1)
export const LAI = 10000;         // tải lại app lúc đếm ngược (đến 10 giây sau giờ phát câu): vào lại đúng trận của mình
export const ELO_CHENH = 150;     // chỉ ghép hai em Elo chênh không quá 150
export const ELO_TIN = 30;        // làm dưới 30 câu thì Elo chưa ổn định: ước theo bậc
export const ELO_LECH = 100;      // đề nhắm khoảng 65% đúng: Elo trung bình của câu thấp hơn Elo em chừng 100
export const MOI_PHONG = 5;       // một phòng mời tối đa 5 bạn
export const MOI_10P = 10;        // một em gửi tối đa 10 lời mời trong 10 phút (tạo phòng mới cũng không lách được)
export const MOI_NHAC = 600000;   // cùng một bạn: báo về điện thoại tối đa 1 lần mỗi 10 phút (vẫn hiện trong sảnh)
export const GHI_CHO = 20000;     // chờ 20 giây không ai vào phòng: đấu với bản ghi trận của một bạn (thầy chốt 12/12/2026)
export const GHI_MOI = 60000;     // vừa mời bạn: chờ bạn đó thêm 60 giây rồi mới ghép bản ghi
export const GHI_TUOI = 60;       // chỉ lấy bản ghi trong 60 ngày gần đây
const loi = m => Object.assign(new Error(m), { tran: true });
const ms = s => Date.parse(s || '') || 0;
const iso = t => new Date(t).toISOString();

// Độ khó trận theo Elo ngầm của hai em (thầy chốt 04/12/2026: em giỏi mới vào Thi đấu thì bậc còn thấp, Elo mới đúng sức).
// Elo của một cơ cấu bậc = Elo trung bình các câu (mức 1: 800 … mức 4: 1400). Chọn cơ cấu có Elo gần (Elo hai em − ELO_LECH) nhất.
// Điểm bậc mỗi em vẫn tính theo chuẩn bậc của mình.
export const eloBac = t => { const w = RANK_BY_TIER[t] || RANK_PICK, n = w.reduce((a, b) => a + b, 0); return w.reduce((s, k, i) => s + k * eloCau0(i + 1), 0) / n; };
export function mixPhong(e1, e2) {
  const e = ((e1 ?? eloBac(0) + ELO_LECH) + (e2 ?? e1 ?? eloBac(0) + ELO_LECH)) / 2 - ELO_LECH;
  let t = 0;
  for (let i = 1; i <= TOP; i++) if (Math.abs(eloBac(i) - e) < Math.abs(eloBac(t) - e)) t = i;
  return RANK_BY_TIER[t] || RANK_PICK;
}
// Elo dùng để ghép: Elo thật nếu đã làm đủ ELO_TIN câu, chưa đủ thì ước theo bậc
export async function eloCua(db, id, tier) {
  const { data } = await db.from('ltt_hs_elo').select('elo,n').eq('account_id', id).maybeSingle();
  if (data && data.n >= ELO_TIN) return data.elo;
  if (tier === undefined) tier = (await theCua(db, id)).tier;
  return eloBac(Number.isInteger(tier) ? tier : 0) + ELO_LECH;
}
// Sảnh hỏi 4 giây một lần: nhớ Elo của em 60 giây (trong một máy chủ) để mỗi lần hỏi chỉ còn 1 truy vấn
const ELO_NHO = new Map();
export const quenElo = () => ELO_NHO.clear();
async function eloNho(db, id, now) {
  const c = ELO_NHO.get(id);
  if (c && now - c.t >= 0 && now - c.t < 60000) return c.e;
  const e = await eloCua(db, id);
  if (ELO_NHO.size > 5000) ELO_NHO.clear();
  ELO_NHO.set(id, { e, t: now });
  return e;
}
const hop = (a, b) => a == null || b == null || Math.abs(a - b) <= ELO_CHENH;
const duocMoi = (R, id) => Array.isArray(R.moi) && R.moi.some(x => x && x.id === id);

// Ai thắng (thầy chốt 04/12/2026): điểm trận cao hơn; bằng điểm thì đúng nhiều câu hơn; vẫn bằng thì nộp nhanh hơn.
// Thời gian chỉ tính khi nộp cách nhau từ CHENH_GIAY trở lên; chênh ít hơn là hòa.
// Chưa nộp (bỏ trận) là thua; cả hai cùng bỏ thì không tính.
// (Điểm trận không dưới 0: hai em đều sai nhiều cùng được 0 điểm, nên cần xét tiếp số câu đúng.)
export const CHENH_GIAY = 60;
export function aiThang(kc, kk) {
  if (!kc && !kk) return null;
  if (!kk) return 'chu';
  if (!kc) return 'khach';
  for (const [a, b] of [[kc.score, kk.score], [kc.nOk, kk.nOk]]) {
    if ((a || 0) > (b || 0)) return 'chu';
    if ((b || 0) > (a || 0)) return 'khach';
  }
  const gc = kc.giay ?? 1e9, gk = kk.giay ?? 1e9;
  if (Math.abs(gc - gk) < CHENH_GIAY) return 'hoa';
  return gc < gk ? 'chu' : 'khach';
}

export async function theCua(db, id) {
  const { data } = await db.from('ltt_players').select('the,data').eq('account_id', id).maybeSingle();
  const t = data?.the || {}, d = data?.data || {};
  // chỉ biệt danh (lib/xep-hang.js anTen): tên thật không xuống máy bạn khác
  return { id, name: String(t.nick || d.nick || '').trim() || tenTam(id), nick: '', avatar: t.avatar || d.avatar || 0, eq: t.eq || d.eq || {}, tier: Number.isInteger(t.tier) ? t.tier : 0 };
}
const vai = (R, acc) => (R.chu === acc.id ? 'chu' : R.khach === acc.id ? 'khach' : null);

// Phòng còn mở (đang chờ / đang đấu) mà em đang ở
async function phongMo(db, acc) {
  const out = [];
  for (const cot of ['chu', 'khach']) {
    const { data } = await db.from('ltt_phong').select('*').eq(cot, acc.id).in('tt', ['cho', 'dang']);
    out.push(...(data || []));
  }
  return out;
}

// Rời các phòng đang chờ (trước khi tạo / vào phòng khác)
async function roiPhongCho(db, acc, tru) {
  for (const R of await phongMo(db, acc)) {
    if (R.tt !== 'cho' || R.id === tru) continue;
    if (R.chu === acc.id) await db.from('ltt_phong').update({ tt: 'huy' }).eq('id', R.id).eq('tt', 'cho');
    else await db.from('ltt_phong').update({ khach: null, khach_the: null, khach_elo: null, ping_khach: null }).eq('id', R.id).eq('khach', acc.id).eq('tt', 'cho');
  }
}

// lan: lần đầu mở sảnh thì xem em có đang ở phòng nào không (mở lại app giữa chừng); các lần hỏi sau bỏ qua
export async function sanh(db, acc, now = Date.now(), lan = true) {
  const { data } = await db.from('ltt_phong').select('id,chu,khach,chu_the,chu_elo,ping_chu,tao,moi').eq('khoi', String(acc.khoi || '')).eq('tt', 'cho');
  const song = [], chet = [];
  for (const R of data || []) (now - ms(R.ping_chu || R.tao) < CHU_VANG ? song : chet).push(R);
  // phòng chủ đã bỏ đi: huỷ luôn, để danh sách phòng chờ của khối không phình ra theo thời gian
  if (chet.length) await db.from('ltt_phong').update({ tt: 'huy' }).in('id', chet.map(R => R.id)).eq('tt', 'cho');
  const cho = song.filter(R => R.chu !== acc.id && !R.khach);
  const me = cho.some(R => !duocMoi(R, acc.id)) ? await eloNho(db, acc.id, now) : null;
  // phòng mời em: lên đầu, không xét Elo; phòng khác chỉ hiện của bạn gần sức mình
  const ds = cho.filter(R => duocMoi(R, acc.id) || hop(R.chu_elo, me))
    .sort((a, b) => duocMoi(b, acc.id) - duocMoi(a, acc.id) || ms(b.tao) - ms(a.tao)).slice(0, 30)
    .map(R => ({ id: R.id, chu: R.chu_the, ...(duocMoi(R, acc.id) ? { moi: 1 } : {}) }));
  const mo = lan ? (await phongMo(db, acc))[0] : null;
  return { ds, cua: mo ? mo.id : null };
}

export async function tao(db, acc, now = Date.now()) {
  if (acc.role !== 'student') throw loi('Đấu 1–1 chỉ dành cho học sinh.');
  const dang = (await phongMo(db, acc)).find(R => R.tt === 'dang');
  if (dang) return { id: dang.id };
  await chanThiDau(db, acc, now); // còn bài thầy giao chưa làm (lib/khoa-thi-dau.js)
  await roiPhongCho(db, acc);
  const id = randomUUID(), the = await theCua(db, acc.id);
  const { error } = await db.from('ltt_phong').insert({ id, khoi: String(acc.khoi || ''), chu: acc.id, chu_the: the, chu_elo: await eloCua(db, acc.id, the.tier), tt: 'cho', ping_chu: iso(now), tao: iso(now) });
  if (error) throw error;
  return { id };
}

export async function vao(db, acc, id, now = Date.now()) {
  if (acc.role !== 'student') throw loi('Đấu 1–1 chỉ dành cho học sinh.');
  const { data: R } = await db.from('ltt_phong').select('*').eq('id', String(id || '')).maybeSingle();
  if (!R || R.tt !== 'cho' || now - ms(R.ping_chu || R.tao) >= CHU_VANG) throw loi('Phòng này không còn nữa.');
  if (R.chu === acc.id || R.khach === acc.id) return { id: R.id };
  if (String(R.khoi) !== String(acc.khoi)) throw loi('Chỉ vào được phòng của bạn cùng khối.');
  if (R.khach) throw loi('Phòng đã đủ hai bạn.');
  await chanThiDau(db, acc, now);
  const the = await theCua(db, acc.id), elo = await eloCua(db, acc.id, the.tier);
  if (!duocMoi(R, acc.id) && !hop(R.chu_elo, elo)) throw loi('Bạn này đang luyện ở mức khác em. Em chọn phòng khác nhé.');
  await roiPhongCho(db, acc, R.id);
  const { data: ok } = await db.from('ltt_phong').update({ khach: acc.id, khach_the: the, khach_elo: elo, ping_khach: iso(now) })
    .eq('id', R.id).eq('tt', 'cho').eq('khach', null).select('id');
  if (!ok || !ok.length) throw loi('Phòng đã đủ hai bạn.');
  return { id: R.id };
}

// Thoát phòng (người vào) / đóng phòng (chủ phòng) / chủ mời người vào ra khỏi phòng
export async function ra(db, acc, id) {
  const { data: R } = await db.from('ltt_phong').select('*').eq('id', String(id || '')).maybeSingle();
  if (!R || R.tt !== 'cho') return { ok: true };
  if (R.chu === acc.id) await db.from('ltt_phong').update({ tt: 'huy' }).eq('id', R.id).eq('tt', 'cho');
  else if (R.khach === acc.id) await db.from('ltt_phong').update({ khach: null, khach_the: null, khach_elo: null, ping_khach: null }).eq('id', R.id).eq('khach', acc.id).eq('tt', 'cho');
  return { ok: true };
}
export async function moiRa(db, acc, id) {
  const { data: R } = await db.from('ltt_phong').select('*').eq('id', String(id || '')).maybeSingle();
  if (!R || R.chu !== acc.id) throw loi('Chỉ chủ phòng mới mời bạn ra được.');
  if (R.tt === 'cho' && R.khach) await db.from('ltt_phong').update({ khach: null, khach_the: null, khach_elo: null, ping_khach: null }).eq('id', R.id).eq('tt', 'cho');
  return { ok: true };
}

// Chủ phòng mời một bạn cùng khối vào trận (thầy 04/12/2026). Bạn được mời thấy phòng ở đầu sảnh Đấu 1–1 (vào được dù Elo chênh),
// và nhận thông báo trên điện thoại nếu đã bật thông báo. Không có chữ tự gõ: lời mời chỉ có biệt danh người mời.
export async function moiBan(db, acc, id, banId, now = Date.now(), gui = sendTo) {
  banId = String(banId || '');
  const { data: R } = await db.from('ltt_phong').select('*').eq('id', String(id || '')).maybeSingle();
  if (!R || R.chu !== acc.id) throw loi('Chỉ chủ phòng mới mời bạn được.');
  if (R.tt !== 'cho' || R.khach) throw loi('Phòng đã đủ hai bạn.');
  if (!banId || banId === acc.id) throw loi('Em chọn một bạn khác nhé.');
  const { data: B } = await db.from('ltt_accounts').select('id,role,khoi').eq('id', banId).maybeSingle();
  if (!B || B.role !== 'student') throw loi('Không tìm thấy bạn này.');
  if (String(B.khoi) !== String(R.khoi)) throw loi('Chỉ mời được bạn cùng khối.');
  const moi = Array.isArray(R.moi) ? R.moi : [];
  if (moi.some(x => x.id === banId)) return { ok: true, moi: moi.map(x => x.id) };
  if (moi.length >= MOI_PHONG) throw loi(`Mỗi phòng mời tối đa ${MOI_PHONG} bạn.`);
  // các phòng em tạo trong 10 phút qua: đếm lời mời, và xem đã báo bạn này chưa
  const { data: gan } = await db.from('ltt_phong').select('id,moi,tao').eq('chu', acc.id).order('tao', { ascending: false }).limit(20);
  const cu = (gan || []).flatMap(P => (Array.isArray(P.moi) ? P.moi : [])).filter(x => now - ms(x.at) < MOI_NHAC);
  if (cu.length >= MOI_10P) throw loi('Em mời nhiều quá rồi, đợi một lát nhé.');
  const moi2 = [...moi, { id: banId, at: iso(now) }];
  const { data: ok } = await db.from('ltt_phong').update({ moi: moi2 }).eq('id', R.id).eq('tt', 'cho').select('id');
  if (!ok || !ok.length) throw loi('Phòng này không còn nữa.');
  if (!cu.some(x => x.id === banId)) {
    try {
      const { data: subs } = await db.from('ltt_push_subs').select('endpoint,sub').eq('account_id', banId);
      const ten = (R.chu_the && R.chu_the.name) || tenTam(acc.id);
      if (subs && subs.length) await gui(db, subs, { title: 'Đấu 1–1', body: `${ten} mời em vào trận! Mở app để vào phòng nhé.`, tag: 'moi-dau', url: '/?dau=' + R.id });
    } catch (e) { console.error('moi push', e); } // không gửi được thông báo thì lời mời vẫn hiện trong sảnh
  }
  return { ok: true, moi: moi2.map(x => x.id) };
}

// Chủ phòng bấm Bắt đầu: máy chủ rút bộ câu chung theo độ khó của phòng (lib/rut-de.js), ưu tiên câu cả hai em chưa gặp
export async function batDauPhong(db, acc, id, now = Date.now()) {
  const { data: R } = await db.from('ltt_phong').select('*').eq('id', String(id || '')).maybeSingle();
  if (!R || R.chu !== acc.id) throw loi('Chỉ chủ phòng mới bắt đầu được.');
  if (R.tt !== 'cho') throw loi('Trận đã bắt đầu rồi.');
  if (!R.khach || now - ms(R.ping_khach) >= KHACH_VANG) throw loi('Chưa có bạn trong phòng.');
  const mix = mixPhong(R.chu_elo, R.khach_elo), n = mix.reduce((a, b) => a + b, 0);
  const { data: pl } = await db.from('ltt_players').select('account_id,data').in('account_id', [R.chu, R.khach]);
  const ds = rutDe(await khoKhoi(db, R.khoi), mix, (pl || []).map(p => p.data?.rseen));
  if (ds.length < n) throw loi('Kho câu Thi đấu của khối chưa đủ để đấu.');
  const { data: ok } = await db.from('ltt_phong').update({ tt: 'dang', mix, qs: ds, bat_dau: iso(now + DEM) })
    .eq('id', R.id).eq('tt', 'cho').select('id');
  if (!ok || !ok.length) throw loi('Trận đã bắt đầu rồi.');
  return { ok: true };
}

// lib/thi-dau.js batDau gọi khi em vào trận của phòng: trả về mix để kiểm tra độ khó; bộ câu phải đúng bộ chung của phòng
export async function phongVaoTran(db, acc, id, ds, now = Date.now()) {
  const { data: R } = await db.from('ltt_phong').select('*').eq('id', String(id || '')).maybeSingle();
  const v = R && vai(R, acc);
  if (!v || R.tt !== 'dang') throw loi('Trận đấu này không còn nữa.');
  if (R['tran_' + v]) {
    // tải lại app lúc đếm ngược: trả lại đúng trận đã lấy (cùng câu, cùng số; đồng hồ vẫn tính từ hết đếm ngược)
    if (!R['kq_' + v] && now < ms(R.bat_dau) + LAI) {
      const { data: T } = await db.from('ltt_tran').select('id,qs,tot,done').eq('id', R['tran_' + v]).maybeSingle();
      if (T && !T.done) return { lai: { id: T.id, seeds: T.qs.map(q => q.seed), tot: T.tot, qs: T.qs.map(q => ({ tid: q.tid, key: q.key })) } };
    }
    throw loi('Em đã vào trận này rồi.');
  }
  const a = (R.qs || []).map(x => x.key).sort().join('|'), b = (ds || []).map(x => x && x.key).sort().join('|');
  if (a !== b) throw loi('Bộ câu không đúng với phòng.');
  return { R, v, mix: R.mix, batDau: ms(R.bat_dau) }; // lấy đề ngay lúc đếm ngược để kịp tải, đồng hồ trận tính từ hết đếm ngược
}
// Giữ chỗ của em trong phòng TRƯỚC khi tạo trận: hai lượt bấm vào trận cùng lúc (mạng chập chờn, hai thẻ) chỉ một lượt giữ được,
// không sinh hai trận cho một em. Trận đã chốt (bạn vắng bị xử thua) thì không giữ được nữa.
export async function phongGiuCho(db, R, v, tranId) {
  const { data } = await db.from('ltt_phong').update({ ['tran_' + v]: tranId })
    .eq('id', R.id).eq('tt', 'dang').eq('tran_' + v, null).select('id');
  return !!(data && data.length);
}
export async function phongTraCho(db, R, v, tranId) {
  await db.from('ltt_phong').update({ ['tran_' + v]: null }).eq('id', R.id).eq('tran_' + v, tranId);
}

// lib/thi-dau.js nopBai gọi sau khi chấm một trận: trận đó thuộc phòng nào thì ghi kết quả cho em
export async function phongNop(db, phongId, tranId, result, now = Date.now()) {
  const { data: R } = await db.from('ltt_phong').select('*').eq('id', phongId).maybeSingle();
  const v = R && R.tt === 'dang' ? (R.tran_chu === tranId ? 'chu' : R.tran_khach === tranId ? 'khach' : null) : null;
  if (!v) return;
  const d = result.dau || result; // điểm trên cả bộ câu (lib/thi-dau.js cham)
  const kq = { score: d.score || 0, nOk: d.nOk || 0, n: d.n || 0, giay: result.giay ?? null, bo: !!result.tre };
  await db.from('ltt_phong').update({ ['kq_' + v]: kq }).eq('id', R.id);
  await chot(db, { ...R, ['kq_' + v]: kq }, now);
}

// Hạn cuối của trận: giờ phát câu + thời gian cả trận + 2 phút nộp trễ; chưa ai vào trận thì chờ VAO_TRE
async function hanCuoi(db, R) {
  const t0 = ms(R.bat_dau);
  const ids = [R.tran_chu, R.tran_khach].filter(Boolean);
  let tot = 0;
  for (const id of ids) {
    const { data } = await db.from('ltt_tran').select('tot').eq('id', id).maybeSingle();
    tot = Math.max(tot, data?.tot || 0);
  }
  return t0 + Math.max(VAO_TRE, (tot + TRE) * 1000);
}

// Công bố kết quả khi cả hai đã nộp (hoặc hết hạn): chỉ một lượt gọi đổi được 'dang' → 'xong', lượt đó cộng thống kê
async function chot(db, R, now = Date.now(), ep = false) {
  if (R.tt !== 'dang') return R;
  // bạn không vào trận sau VAO_TRE giây kể từ giờ phát câu: coi như bỏ trận, em đã nộp không phải chờ hết hạn
  const vang = w => !R['tran_' + w] && now > ms(R.bat_dau) + VAO_TRE;
  // đấu với bản ghi: kết quả bản ghi đã có sẵn, em nộp xong là công bố ngay
  if (R.ghi) R = { ...R, kq_khach: R.ghi.kq };
  const du = (R.kq_chu || vang('chu')) && (R.kq_khach || vang('khach'));
  // trận ngắn nhất cũng ≥ 30 giây mỗi câu: trước mốc đó chắc chắn chưa hết hạn, khỏi hỏi ltt_tran mỗi lần
  const som = ms(R.bat_dau) + Math.max(VAO_TRE, ((R.qs || []).length * 30 + TRE) * 1000);
  if (!du && !(ep && now > som && now > await hanCuoi(db, R))) return R;
  const thang = aiThang(R.kq_chu, R.kq_khach);
  const { data: ok } = await db.from('ltt_phong').update({ tt: 'xong', thang, ...(R.ghi ? { kq_khach: R.kq_khach } : {}) }).eq('id', R.id).eq('tt', 'dang').select('id');
  if (!ok || !ok.length) return { ...R, tt: 'xong', thang };
  if (thang) for (const v of ['chu', 'khach']) {
    if (!R[v]) continue; // bản ghi: bạn kia không chơi trận này, không cộng thắng/thua cho bạn ấy
    const k = thang === 'hoa' ? 'd' : thang === v ? 'w' : 'l';
    // cộng không đè lượt lưu tiến độ của máy em chen vào cùng lúc (lib/ho-so.js)
    await ghiHoSo(db, R[v], d => { d = d || {}; const dk = { w: 0, d: 0, l: 0, ...(d.dk || {}) }; dk[k] = (dk[k] || 0) + 1; return { ...d, dk }; }, now)
      .catch(e => console.error('dk', e));
  }
  return { ...R, tt: 'xong', thang };
}

// Trạng thái phòng cho một trong hai em (mỗi ~2 giây). Kèm giờ máy chủ để hai máy đếm ngược khớp nhau.
export async function trangThai(db, acc, id, now = Date.now()) {
  let { data: R } = await db.from('ltt_phong').select('*').eq('id', String(id || '')).maybeSingle();
  const v = R && vai(R, acc);
  if (!R || (!v && R.tt !== 'cho')) return { tt: 'mat' };
  if (!v) return { tt: 'mat' }; // bị mời ra / phòng đã đổi người
  if (now - ms(R['ping_' + v]) >= PING_GHI) await db.from('ltt_phong').update({ ['ping_' + v]: iso(now) }).eq('id', R.id);
  if (R.tt === 'cho') {
    if (now - ms(R.ping_chu || R.tao) >= CHU_VANG) { await db.from('ltt_phong').update({ tt: 'huy' }).eq('id', R.id).eq('tt', 'cho'); R.tt = 'huy'; }
    else if (R.khach && v === 'chu' && now - ms(R.ping_khach) >= KHACH_VANG) {
      await db.from('ltt_phong').update({ khach: null, khach_the: null, khach_elo: null, ping_khach: null }).eq('id', R.id).eq('khach', R.khach).eq('tt', 'cho');
      R = { ...R, khach: null, khach_the: null };
    }
  }
  if (R.tt === 'dang') R = await chot(db, R, now, true);
  const xong = R.tt === 'xong';
  const ben = w => ({ the: R[w + '_the'], vao: !!R['tran_' + w], nop: !!R['kq_' + w], kq: xong ? R['kq_' + w] || null : null });
  return {
    id: R.id, tt: R.tt, la: v, now, chu: ben('chu'), khach: R.ghi ? benGhi(R, now) : R.khach ? ben('khach') : null,
    ...(v === 'chu' && R.tt === 'cho' && !R.khach ? { ghi_luc: lucGhi(R) } : {}), // giờ máy chủ sẽ ghép bản ghi nếu vẫn chưa ai vào
    ...(v === 'chu' && R.tt === 'cho' ? { moi: (Array.isArray(R.moi) ? R.moi : []).map(x => x.id) } : {}), // chủ phòng: các bạn đã mời
    mix: R.tt === 'cho' ? mixPhong(R.chu_elo, R.khach_elo) : R.mix,
    qs: R.tt === 'dang' && (!R['tran_' + v] || (!R['kq_' + v] && now < ms(R.bat_dau) + LAI)) ? R.qs : null, bat_dau: R.bat_dau, thang: xong ? R.thang : null,
    tran: R.tt === 'dang' && !R['kq_' + v] ? R['tran_' + v] || null : null, // trận của em chưa nộp (vào lại app giữa trận thì nộp phần đã làm)
  };
}

// ---------- Đấu với bản ghi trận (thầy chốt 12/12/2026) ----------
// 90% phòng Đấu 1–1 bị huỷ vì không ai vào. Chủ phòng chờ GHI_CHO giây không ai vào (vừa mời bạn thì chờ thêm GHI_MOI) thì máy
// ghép em với bản ghi một trận Thi đấu thật đã chấm của bạn cùng khối, gần sức em: em làm đúng bộ câu của trận đó (số được đổi
// như mọi trận), "bạn" tiến dần theo thời gian thật của bản ghi, nộp xong là so điểm. Phòng ghi rõ đây là bản ghi.
// Chống học thuộc đáp án vẫn như trận thường (lib/thi-dau.js: câu đã gặp không tính điểm); thêm: chọn bản ghi có ít câu em đã
// gặp nhất, và chỉ gửi xuống máy em kết quả gộp (điểm, số câu đúng, thời gian), không gửi đáp án từng câu của bạn.
// Bạn có bản ghi không bị cộng thắng/thua (bạn ấy không chơi trận này).
export const lucGhi = R => {
  const moi = (Array.isArray(R.moi) ? R.moi : []).reduce((m, x) => Math.max(m, ms(x && x.at)), 0);
  return Math.max(ms(R.tao) + GHI_CHO, moi ? moi + GHI_MOI : 0);
};
function benGhi(R, now) {
  const k = R.ghi.kq || {}, n = (R.qs || []).length || k.n || 0, xong = R.tt === 'xong';
  const t = R.bat_dau ? now - ms(R.bat_dau) : 0, het = (k.giay || 0) * 1000;
  const nop = xong || (R.tt === 'dang' && t >= het);
  return { the: R.khach_the, ghi: 1, vao: true, nop, cau: nop ? n : Math.max(0, Math.min(n, Math.floor((n * t) / Math.max(1, het)))), n, kq: xong ? k : null };
}
// Điểm của bản ghi trên cả bộ câu (như điểm Đấu 1–1, lib/thi-dau.js cham): trận đơn trước đây chỉ ghi điểm trên câu mới, nên tính lại
export function kqBanGhi(T) {
  const r = T.result || {};
  if (r.dau) return { score: r.dau.score || 0, nOk: r.dau.nOk || 0, n: r.dau.n || 0, giay: r.giay ?? null };
  const ok = Array.isArray(r.ok) ? r.ok : [];
  const tot = T.tot || 1, giay = r.giay ?? tot, ds = T.qs.map((q, i) => [q, ok[i]]).filter(([, g]) => g !== null && g !== undefined);
  const t = tinhTran({ qs: ds.map(([q]) => q), kq: ds.map(([, g]) => g), leftFrac: r.timeUp || giay >= tot ? 0 : Math.max(0, 1 - giay / tot), P: { tier: T.tier } });
  return { score: t.score, nOk: t.nOk, n: t.n, giay };
}
// Bản ghi dùng được: trận Thi đấu thường đã chấm của học sinh, không bỏ dở, không phải trận toàn câu đã gặp
const dungDuoc = (T, han) => {
  const r = T.result;
  return r && !r.gv && !r.tre && !r.khongTinh && r.kind === 'rank' && Array.isArray(r.ok) && Array.isArray(T.qs)
    && T.qs.length >= 5 && r.ok.length === T.qs.length && r.giay > 0 && String(T.started_at || '') >= han;
};
export async function chonBanGhi(db, acc, now = Date.now(), rand = Math.random) {
  const khoi = String(acc.khoi || '');
  const { data: ban } = await db.from('ltt_accounts').select('id').eq('khoi', khoi).eq('role', 'student');
  const ids = (ban || []).map(b => b.id).filter(x => x !== acc.id);
  if (!ids.length) return null;
  const { data: ds } = await db.from('ltt_tran').select('id,account_id,kind,tier,qs,tot,started_at,result').in('account_id', ids)
    .eq('done', 1).eq('kind', 'rank').order('started_at', { ascending: false }).limit(150);
  const han = iso(now - GHI_TUOI * 86400000);
  const ung = (ds || []).filter(T => dungDuoc(T, han));
  if (!ung.length) return null;
  // còn trong kho Thi đấu của khối (thầy chưa xoá / ẩn câu)
  const R = await khoKhoi(db, khoi), co = new Set(R.all.flat().map(x => x.tid + '|' + x.q.key));
  const { data: pl } = await db.from('ltt_players').select('data').eq('account_id', acc.id).maybeSingle();
  const P = pl?.data || {}, rs = P.rseen && typeof P.rseen === 'object' ? P.rseen : {}, lv = daThay(P);
  const me = await eloCua(db, acc.id);
  const chon = [];
  for (const T of ung) {
    if (!T.qs.every(q => co.has(q.tid + '|' + q.key))) continue;
    const lech = Math.abs(eloBac(Number.isInteger(T.tier) ? T.tier : 0) + ELO_LECH - me);
    if (lech > 2 * ELO_CHENH) continue; // không ghép với bản ghi của bạn lệch sức quá nhiều
    const gap = T.qs.filter(q => rs[q.key] != null || lv[q.key]).length;
    if (gap * 2 > T.qs.length) continue; // quá nửa bộ câu em đã gặp: trận gần như không tính điểm
    chon.push({ T, diem: gap * 1000 + lech + rand() * 60 });
  }
  if (!chon.length) return null;
  chon.sort((a, b) => a.diem - b.diem);
  // mỗi bạn chỉ giữ bản ghi tốt nhất, rồi bốc ngẫu nhiên trong 3 bản ghi tốt nhất để mỗi lần đấu một bạn khác
  const mot = [], da = new Set();
  for (const c of chon) if (!da.has(c.T.account_id)) { da.add(c.T.account_id); mot.push(c); }
  return mot[Math.floor(rand() * Math.min(3, mot.length))].T;
}
// Chủ phòng (máy tự gọi khi tới giờ ghi_luc): ghép bản ghi rồi bắt đầu trận ngay (đếm ngược 5 giây như trận thường)
export async function ghepBanGhi(db, acc, id, now = Date.now(), rand = Math.random) {
  const { data: R } = await db.from('ltt_phong').select('*').eq('id', String(id || '')).maybeSingle();
  if (!R || R.chu !== acc.id) throw loi('Chỉ chủ phòng mới đấu với bản ghi được.');
  if (R.tt !== 'cho') throw loi('Trận đã bắt đầu rồi.');
  if (R.khach) throw loi('Đã có bạn vào phòng.');
  if (now < lucGhi(R) - 1500) throw loi('Em chờ bạn thêm một chút nhé.');
  await chanThiDau(db, acc, now);
  const T = await chonBanGhi(db, acc, now, rand);
  if (!T) throw loi('Chưa có bản ghi trận nào hợp với em. Em rủ bạn vào phòng nhé.');
  const mix = [0, 0, 0, 0];
  for (const q of T.qs) mix[Math.min(3, Math.max(0, q.level || 0))]++;
  const ban = await theCua(db, T.account_id);
  const ghi = { tran: T.id, ai: T.account_id, kq: kqBanGhi(T) };
  const { data: ok } = await db.from('ltt_phong').update({ khach_the: { ...ban, ghi: 1 }, khach_elo: eloBac(T.tier || 0) + ELO_LECH, ghi, tt: 'dang', mix, qs: T.qs.map(q => ({ tid: q.tid, key: q.key })), bat_dau: iso(now + DEM) })
    .eq('id', R.id).eq('tt', 'cho').eq('khach', null).select('id');
  if (!ok || !ok.length) throw loi('Đã có bạn vào phòng.');
  return { ok: true };
}
