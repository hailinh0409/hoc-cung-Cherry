// Elo câu hỏi và học sinh (thầy chốt 03/12/2026): chạy ngầm trên máy chủ, chỉ giáo viên xem; học sinh không thấy.
// Mỗi lần một em làm một câu LẦN ĐẦU là một "ván" em ↔ câu: đúng thì em thắng, sai thì câu thắng.
//   kỳ vọng E = g + (1 − g) / (1 + 10^((Elo câu − Elo em) / 400))   (g: xác suất đoán mò, trắc nghiệm 4 phương án = 0,25)
//   Elo em  += K_em  × (S − E),  Elo câu −= K_câu × (S − E)          (S: 1 đúng, 0 sai, câu nhiều ý/sắp xếp: tỉ lệ đúng)
// Máy học sinh gửi kèm khi lưu (client/app.js recordQ → hàng LAM), máy chủ chỉ tính lần đầu nhờ bảng ltt_lam.

export const ELO_HS0 = 1000, LAM_MAX = 100, ELO_DU = 15; // ELO_DU: số lượt tối thiểu để thầy tin Elo câu
const kep = (x, a, b) => Math.min(b, Math.max(a, x));
export const mucOf = m => kep(Math.round(Number(m) || 2), 1, 4);
export const eloCau0 = m => 600 + 200 * mucOf(m); // mức 1: 800, 2: 1000, 3: 1200, 4: 1400
export const mucTheoElo = e => kep(Math.round((e - 600) / 200), 1, 4); // Elo này "khó như mức mấy"
export const kyVong = (eHs, eCau, g = 0) => g + (1 - g) / (1 + 10 ** ((eCau - eHs) / 400));
export const kHs = n => (n < 30 ? 40 : 20);
// Câu: K lớn lúc đầu để sau ~15 lượt đã thấy câu gắn lệch mức; sau đó giảm dần, tối thiểu 12 (dao động ~±35 điểm)
export const kCau = n => Math.max(12, 120 / (1 + n / 8));

// Gói tin từ máy học sinh: [{k: mã câu, t: slug bài, m: mức, y: kiểu, s: 0..1, g: đoán mò}], bỏ phần sai dạng, trùng câu
export function lamSach(lam) {
  if (!Array.isArray(lam)) return [];
  const out = [], seen = new Set();
  for (const x of lam.slice(0, LAM_MAX)) {
    if (!x || typeof x !== 'object') continue;
    const k = String(x.k || ''), s = Number(x.s);
    if (!/^[0-9a-f]{16}$/.test(k) || seen.has(k) || !(s >= 0 && s <= 1)) continue;
    seen.add(k);
    out.push({ k, t: String(x.t || '').slice(0, 120), m: Number(x.m) ? mucOf(x.m) : 0, // 0: câu không gắn mức (trạm, cuối chương)
      y: String(x.y || '').slice(0, 10), s, g: kep(Number(x.g) || 0, 0, 0.5) });
  }
  return out;
}

// Ghi các lượt làm của một em, cập nhật Elo em và Elo từng câu. Trả về số lượt được tính (lần đầu).
export async function ghiLam(exec, id, lam, now = new Date()) {
  const ds = lamSach(lam);
  if (!ds.length) return 0;
  const luc = now.toISOString();
  // Đánh dấu "đã làm": câu nào em đã làm trước đó thì bỏ qua (máy chủ quyết, không tin máy học sinh)
  const moi = new Set((await exec(`INSERT OR IGNORE INTO ltt_lam (account_id, qkey, s, luc)
    SELECT ?, json_extract(value, '$.k'), json_extract(value, '$.s'), ? FROM json_each(?) RETURNING qkey`, [id, luc, JSON.stringify(ds)])).map(r => r.qkey));
  const lan = ds.filter(x => moi.has(x.k));
  if (!lan.length) return 0;
  const cu = {};
  for (const r of await exec(`SELECT qkey, elo, n, dung FROM ltt_q_elo WHERE qkey IN (SELECT value FROM json_each(?))`, [JSON.stringify(lan.map(x => x.k))])) cu[r.qkey] = r;
  const hs = (await exec(`SELECT elo, n, dung FROM ltt_hs_elo WHERE account_id = ?`, [id]))[0] || { elo: ELO_HS0, n: 0, dung: 0 };
  const cau = [];
  for (const x of lan) {
    const c = cu[x.k] || { elo: eloCau0(x.m), n: 0, dung: 0 };
    const d = x.s - kyVong(hs.elo, c.elo, x.g);
    hs.elo += kHs(hs.n) * d; hs.n++; hs.dung += x.s;
    cau.push({ k: x.k, t: x.t, m: x.m, y: x.y, e: c.elo - kCau(c.n) * d, n: c.n + 1, d: c.dung + x.s });
  }
  await exec(`INSERT INTO ltt_q_elo (qkey, tid, muc, kieu, elo, n, dung, capnhat)
    SELECT json_extract(value, '$.k'), json_extract(value, '$.t'), json_extract(value, '$.m'), json_extract(value, '$.y'),
      json_extract(value, '$.e'), json_extract(value, '$.n'), json_extract(value, '$.d'), ? FROM json_each(?) WHERE true
    ON CONFLICT (qkey) DO UPDATE SET tid = excluded.tid, muc = CASE WHEN excluded.muc > 0 THEN excluded.muc ELSE ltt_q_elo.muc END, kieu = excluded.kieu,
      elo = excluded.elo, n = excluded.n, dung = excluded.dung, capnhat = excluded.capnhat`, [luc, JSON.stringify(cau)]);
  await exec(`INSERT INTO ltt_hs_elo (account_id, elo, n, dung, capnhat) VALUES (?, ?, ?, ?, ?)
    ON CONFLICT (account_id) DO UPDATE SET elo = excluded.elo, n = excluded.n, dung = excluded.dung, capnhat = excluded.capnhat`,
    [id, hs.elo, hs.n, hs.dung, luc]);
  return lan.length;
}

// Giáo viên: Elo các câu của một khối → {mã câu: [elo, lượt, tỉ lệ đúng %, mức gắn]}
export async function eloKhoi(exec, khoi) {
  const rows = await exec(`SELECT e.qkey, e.elo, e.n, e.dung, e.muc FROM ltt_q_elo e
    JOIN ltt_topics t ON t.slug = e.tid WHERE t.grade = ? OR t.chuong = ?`, [khoi, khoi]);
  const q = {};
  for (const r of rows) q[r.qkey] = [Math.round(r.elo), r.n, r.n ? Math.round((100 * r.dung) / r.n) : 0, r.muc];
  return q;
}
