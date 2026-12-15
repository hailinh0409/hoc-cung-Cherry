// Bảng xếp hạng, bạn bè gọn nhẹ (03/12/2026, migrations/0002_xep_hang.sql).
// Trước: mỗi lần đồng bộ gửi hồ sơ MỌI học sinh (cả điểm từng bài) về máy → chậm khi đông, lộ thông tin khi mở cho người ngoài.
// Nay máy chủ chỉ gửi "thẻ gọn" (tên, ảnh, bậc, XP tuần…) của những người màn hình cần:
//   bản thân · người em theo dõi (đủ hồ sơ công khai, cho Bảng tin) · người theo dõi em · top 50 tuần (khối em, toàn CLB)
//   · top 50 mỗi bậc thi đấu · 40 bạn cùng khối nhiều XP (gợi ý kết bạn)
// kèm số bạn mỗi bậc (BXH) và tổng câu đúng tuần của khối (Thử thách cả khối). Hồ sơ đầy đủ một bạn: /api/player.
// exec(sql, params) → Promise<dòng[]> (lib/db/d1.js d1Exec, lib/db/may.mjs sqliteExec).
import { tierOfP, PD_N, PD_MIN, pdOf, seasonName, SEASON_DROP } from './rank.js';
import { vnDay, addDays } from './srs.js';
import { plainName } from './names.js';
import { publicOf } from './validate.js';

// Tên học sinh (thầy chốt 04/12/2026): máy học sinh chỉ thấy BIỆT DANH của bạn khác, tên thật chỉ giáo viên thấy.
// Bạn chưa đặt biệt danh: tên tạm cố định theo mã tài khoản ("Bạn Cherry 274"). name = tên hiện, nick bỏ trống
// (máy hiện p.nick || p.name, và hiện tên thật bên dưới khi có nick: bỏ nick để không lộ tên).
export const tenTam = id => { let h = 0; for (const c of String(id || '')) h = (h * 31 + c.charCodeAt(0)) >>> 0; return 'Bạn Cherry ' + (100 + h % 900); };
export const anTen = p => (p ? { ...p, name: String(p.nick || '').trim() || tenTam(p.id), nick: '' } : p);

export const TOP_N = 50, GOI_Y_N = 40, THEO_TOI_DA = 300;
// Tuần (ngày thứ Hai) như client/app.js weekId
export const weekId = (day = vnDay()) => addDays(day, -((new Date(day + 'T00:00:00Z').getUTCDay() + 6) % 7));

// Thẻ gọn: đủ cho bảng xếp hạng, danh sách bạn bè, thử thách khối (client: avatarOf, tierP, titleOf, liveStreak)
export function theOf(d) {
  d = d || {};
  return {
    name: d.name || '', khoi: d.khoi || '', nick: d.nick || '', avatar: d.avatar || 0, eq: d.eq || {},
    xp: d.xp || 0, lp: d.lp || 0, tier: tierOfP(d), tdh: Array.isArray(d.tdh) ? d.tdh.slice(-PD_N) : [], matches: d.matches || 0,
    season: d.season || '', wk: d.wk || {}, st: d.st || {}, tt: ttOf(d.tt),
  };
}
// Thử thách 60 giây (client/thu-thach.js, 10/12/2026): điểm cao nhất tuần của 3 trò, cho bảng xếp hạng top 10 tuần
export const TT_TRO = ['nn', 'nc', 'pq', 'iq'], TT_TOP = 10;
// Trần điểm mỗi trò: 200 (Đố IQ theo thang 100 ± 15, tối đa 145)
export const ttTran = () => 200;
export function ttOf(t) {
  if (!t || typeof t !== 'object' || typeof t.w !== 'string') return null;
  const o = { w: t.w.slice(0, 10) };
  for (const g of TT_TRO) o[g] = Math.max(0, Math.min(ttTran(g), Math.floor(Number(t[g]) || 0)));
  return o;
}
// Các cột chép từ data (ghi cùng lúc lưu tiến độ)
export function cotXepHang(d) {
  d = d || {};
  const t = theOf(d), wk = d.wk || {};
  return {
    khoi: t.khoi || null, xp: Math.floor(+t.xp || 0), lp: Math.floor(+t.lp || 0), tier: t.tier, season: t.season, tran: Math.floor(+t.matches || 0),
    pd: pdOf(t.tdh), pd_ok: t.tdh.length >= PD_MIN ? 1 : 0,
    wk_w: typeof wk.w === 'string' ? wk.w : '', wk_xp: Math.floor(+wk.xp || 0), wk_c: Math.floor(+wk.c || 0),
    tim: plainName((t.name || '') + ' ' + (t.nick || '')), the: t,
  };
}

// Đồng bộ bảng ltt_follows với data.follow của một học sinh
export async function ghiTheoDoi(exec, id, follow) {
  const f = Object.entries(follow || {}).slice(0, THEO_TOI_DA);
  await exec('DELETE FROM ltt_follows WHERE nguoi = ? AND theo NOT IN (SELECT key FROM json_each(?))', [id, JSON.stringify(Object.fromEntries(f))]);
  if (f.length) await exec('INSERT INTO ltt_follows (nguoi, theo, luc) SELECT ?, key, value FROM json_each(?) WHERE true ON CONFLICT(nguoi, theo) DO UPDATE SET luc = excluded.luc',
    [id, JSON.stringify(Object.fromEntries(f))]);
}

// Bù cột cho các dòng chưa tính (dữ liệu chép từ Supabase, dữ liệu mẫu): mỗi lần tối đa 200 dòng
export async function buThe(exec) {
  const rows = await exec('SELECT account_id, data FROM ltt_players WHERE the IS NULL LIMIT 200');
  for (const r of rows) {
    let d = {};
    try { d = JSON.parse(r.data || '{}'); } catch {}
    const c = cotXepHang(d), ks = Object.keys(c);
    await exec(`UPDATE ltt_players SET ${ks.map(k => `"${k}" = ?`).join(', ')} WHERE account_id = ?`, [...ks.map(k => (k === 'the' ? JSON.stringify(c[k]) : c[k])), r.account_id]);
    await ghiTheoDoi(exec, r.account_id, d.follow);
  }
  return rows.length;
}

// Học sinh đang hoạt động + bậc theo mùa hiện tại (như client tierP: sang mùa mới tụt SEASON_DROP bậc)
const C = `WITH c AS (SELECT p.account_id AS id, p.the, p.mau, p.khoi, p.xp, p.lp, p.tran, p.pd, p.pd_ok, p.wk_w, p.wk_xp, p.wk_c,
    CASE WHEN p.season = '' OR p.season = ? THEN p.tier ELSE max(0, p.tier - ${SEASON_DROP}) END AS et
  FROM ltt_players p JOIN ltt_accounts a ON a.id = p.account_id AND a.active = 1 AND a.role = 'student' WHERE p.the IS NOT NULL) `;
const the = r => { let t = {}; try { t = typeof r.the === 'string' ? JSON.parse(r.the) : r.the || {}; } catch {} return { ...t, id: r.id, mau: !!r.mau }; };

// Danh sách cho máy học sinh a: { players, tierDem: {bậc: số bạn}, khoiTuan: { n, c } }
export async function danhSachHs(exec, a, { day = vnDay() } = {}) {
  await buThe(exec);
  const s = seasonName(day), w = weekId(day), k = a.khoi || '', me = a.id;
  const [rank, dem, tuanK, tuanAll, tuanAnh, goiY, kt, fw, mine, ...ttTop] = await Promise.all([
    exec(C + `SELECT id, the, mau FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY et ORDER BY pd_ok DESC, pd DESC, lp DESC, xp DESC) AS rn
      FROM c WHERE lp > 0 OR tran > 0) WHERE rn <= ${TOP_N}`, [s]),
    exec(C + 'SELECT et, count(*) AS n FROM c WHERE lp > 0 OR tran > 0 GROUP BY et', [s]),
    exec(C + `SELECT id, the, mau FROM c WHERE khoi = ? AND wk_w = ? AND wk_xp > 0 ORDER BY wk_xp DESC LIMIT ${TOP_N}`, [s, k, w]),
    // Bảng Chăm chỉ tách Toán / Tiếng Anh (15/12/2026): wk.xa là phần XP tuần ở môn Tiếng Anh (trong thẻ gọn), Toán = wk_xp − xa
    exec(C + `SELECT id, the, mau FROM c WHERE wk_w = ? AND wk_xp > coalesce(json_extract(the, '$.wk.xa'), 0) ORDER BY wk_xp - coalesce(json_extract(the, '$.wk.xa'), 0) DESC LIMIT ${TOP_N}`, [s, w]),
    exec(C + `SELECT id, the, mau FROM c WHERE wk_w = ? AND json_extract(the, '$.wk.xa') > 0 ORDER BY json_extract(the, '$.wk.xa') DESC LIMIT ${TOP_N}`, [s, w]),
    exec(C + `SELECT id, the, mau FROM c WHERE khoi = ? AND mau = 0 AND id <> ? ORDER BY xp DESC LIMIT ${GOI_Y_N}`, [s, k, me]),
    exec(C + 'SELECT count(*) AS n, sum(CASE WHEN wk_w = ? THEN wk_c ELSE 0 END) AS c FROM c WHERE khoi = ? AND mau = 0 AND id <> ?', [s, w, k, me]),
    exec(C + `SELECT c.id, c.the, c.mau, f.luc FROM ltt_follows f JOIN c ON c.id = f.nguoi WHERE f.theo = ? LIMIT ${THEO_TOI_DA}`, [s, me]),
    exec("SELECT data -> '$.follow' AS follow FROM ltt_players WHERE account_id = ?", [me]),
     // Thử thách: top 10 CHUNG mọi khối (thầy chốt 11/12/2026), mỗi trò. Thầy chốt 12/12/2026: xếp theo KỶ LỤC MỌI THỜI GIAN
     // (data.tt.b, không làm mới theo tuần) để các em nhìn kỷ lục mà phá. Đọc từ data nên kỷ lục cũ có ngay, không chờ em lưu lại.
    ...TT_TRO.map(g => exec(C + `SELECT c.id, c.the, c.mau, json_extract(p.data, '$.tt.b.${g}') AS kl FROM c JOIN ltt_players p ON p.account_id = c.id
      WHERE json_extract(p.data, '$.tt.b.${g}') > 0 ORDER BY kl DESC LIMIT ${TT_TOP}`, [s])),
  ]);
  const out = new Map();
  for (const r of [...rank, ...tuanK, ...tuanAll, ...tuanAnh, ...goiY, ...ttTop.flat()]) if (!out.has(r.id)) out.set(r.id, the(r));
  // Kỷ lục Thử thách gắn vào thẻ: p.tt.b = { nn, nc, pq } (client/thu-thach.js ttXh)
  ttTop.forEach((rows, i) => { for (const r of rows) { const p = out.get(r.id), t = p.tt || {}; p.tt = { ...t, b: { ...(t.b || {}), [TT_TRO[i]]: Math.min(ttTran(TT_TRO[i]), Math.floor(+r.kl || 0)) } }; } });
  // Người theo dõi em: thẻ gọn + đúng một khoá follow (em) để biết "Theo dõi lại", "mới"
  for (const r of fw) { const p = out.get(r.id) || the(r); p.follow = { ...(p.follow || {}), [me]: r.luc || '' }; out.set(r.id, p); }
  // Người em theo dõi: hồ sơ công khai đầy đủ (Bảng tin cần thành tích, bài đã qua, đồ mới…)
  let follow = {};
  try { follow = JSON.parse(mine[0]?.follow || '{}') || {}; } catch {}
  const ids = Object.keys(follow).filter(x => x !== me).slice(0, THEO_TOI_DA);
  if (ids.length) {
    const rows = await exec(`SELECT p.account_id AS id, p.data, p.mau FROM ltt_players p JOIN ltt_accounts a ON a.id = p.account_id AND a.active = 1
      WHERE p.account_id IN (SELECT value FROM json_each(?))`, [JSON.stringify(ids)]);
    for (const r of rows) {
      let d = {};
      try { d = JSON.parse(r.data || '{}'); } catch {}
      const p = publicOf(r.id, d, !!r.mau), cu = out.get(r.id);
      p.follow = p.follow && p.follow[me] ? { [me]: p.follow[me] } : {};
      p._full = 1;
      out.set(r.id, cu && cu.follow ? { ...p, follow: { ...cu.follow, ...p.follow } } : p);
    }
  }
  const tierDem = Object.fromEntries(dem.map(r => [r.et, Number(r.n) || 0]));
  return { players: [...out.values()].map(p => (p.id === me ? p : anTen(p))), tierDem, khoiTuan: { n: Number(kt[0]?.n) || 0, c: Number(kt[0]?.c) || 0 } };
}

// Giáo viên: thẻ gọn của mọi học sinh (cả dữ liệu mẫu); hồ sơ đầy đủ theo khối ở /api/admin/players
export async function danhSachGv(exec, { day = vnDay() } = {}) {
  await buThe(exec);
  // Kỷ lục Thử thách (data.tt.b) cho bảng top 10 trên máy thầy: thẻ gọn không có, trước 13/12/2026 máy thầy thấy bảng trống
  return (await exec(C + `SELECT c.id, c.the, c.mau, json_extract(p.data, '$.tt.b') AS ttb FROM c JOIN ltt_players p ON p.account_id = c.id`, [seasonName(day)])).map(r => {
    const p = the(r);
    let b = null;
    try { b = typeof r.ttb === 'string' ? JSON.parse(r.ttb) : r.ttb; } catch {}
    if (b && typeof b === 'object') {
      const o = Object.fromEntries(TT_TRO.filter(g => +b[g] > 0).map(g => [g, Math.min(ttTran(g), Math.floor(+b[g]))]));
      if (Object.keys(o).length) p.tt = { ...(p.tt || {}), b: o };
    }
    return p;
  });
}

// Hồ sơ công khai đầy đủ của một bạn + thẻ gọn những người bạn ấy theo dõi / theo dõi bạn ấy
export async function hoSo(exec, id, xem, { day = vnDay(), gv = false } = {}) {
  const s = seasonName(day);
  const [r] = await exec(`SELECT p.account_id AS id, p.data, p.mau FROM ltt_players p JOIN ltt_accounts a ON a.id = p.account_id AND a.active = 1
    WHERE p.account_id = ?`, [id]);
  if (!r) return null;
  let d = {};
  try { d = JSON.parse(r.data || '{}'); } catch {}
  const p = publicOf(r.id, d, !!r.mau);
  const ids = Object.keys(p.follow || {}).slice(0, THEO_TOI_DA);
  const [dang, fw] = await Promise.all([
    ids.length ? exec(C + 'SELECT id, the, mau FROM c WHERE id IN (SELECT value FROM json_each(?))', [s, JSON.stringify(ids)]) : [],
    exec(C + `SELECT c.id, c.the, c.mau, f.luc FROM ltt_follows f JOIN c ON c.id = f.nguoi WHERE f.theo = ? LIMIT ${THEO_TOI_DA}`, [s, id]),
  ]);
  // Bạn ấy theo dõi những ai: chỉ giữ người còn hoạt động. Người xem (xem) có trong follow thì giữ để hiện "Theo dõi lại".
  const con = new Set(dang.map(x => x.id));
  p.follow = Object.fromEntries(Object.entries(p.follow || {}).filter(([k]) => con.has(k) || k === xem));
  p._full = 1;
  p._fw = fw.map(x => x.id);
  const ban = [...dang.map(the), ...fw.map(x => ({ ...the(x), follow: { [id]: x.luc || '' } }))];
  if (gv) return { player: p, ban };
  return { player: id === xem ? p : anTen(p), ban: ban.map(x => (x.id === xem ? x : anTen(x))) };
}

// Tìm bạn theo biệt danh (bỏ dấu), lọc khối. Học sinh không tìm được bạn theo tên thật
// (cột tim có cả tên: lọc lại theo biệt danh; giáo viên tìm cả tên thật).
export async function timBan(exec, q, khoi, me, { day = vnDay(), gv = false } = {}) {
  const t = plainName(q).replace(/[\\%_]/g, '').slice(0, 40);
  if (!t) return [];
  const ds = (await exec(C + `SELECT c.id, c.the, c.mau FROM c JOIN ltt_players p ON p.account_id = c.id
    WHERE p.tim LIKE ? AND (? = '' OR c.khoi = ?) AND c.id <> ? ORDER BY c.xp DESC LIMIT ${gv ? GOI_Y_N : 300}`,
  [seasonName(day), '%' + t + '%', khoi || '', khoi || '', me || ''])).map(the);
  return gv ? ds : ds.filter(p => plainName(p.nick || '').includes(t)).slice(0, GOI_Y_N).map(anTen);
}
