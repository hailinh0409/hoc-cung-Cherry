// Kiểm tra dữ liệu tiến độ học sinh gửi lên: không cho tự cộng XP vô lý,
// tự thêm đồ không trả tiền, hay tự nâng điểm thi đấu.
import { ITEMS, ITEM } from './items.js';
import { vnDay, fzToiDa, FZ_MAX } from './srs.js';
import { seasonName, RANK_UP, RANK_DOWN, TOP, TIER_LP, capOf, tierOfP, seasonStart, PD_N, SEASON_THU } from './rank.js';
import { TRUONG_BAI } from './xoa-tien-do.js';
import { CV_HINT, FZ_GIA, CV_X, cvMua, cvRaMat, cvSoGoiY } from './cherry-vang.js';

const MAX_BYTES = 450000;
export const RCU_GIU = 3000; // số mã câu Thi đấu các mùa trước được nhớ (data.rcu)
// Trước khi đổi sang Quả Cherry vàng (01/12/2026): mỗi gợi ý tự luận tốn 10 XP. Chỉ còn dùng ở lần đồng bộ đầu tiên sau khi đổi.
export const HINT_XP = 10;
// Gợi ý đã mua: { mã câu: số gợi ý đã mở }. Chỉ tăng, không giảm (gửi thiếu không làm mất gợi ý đã trả tiền).
export function mergeTlh(oldT, newT) {
  const out = {};
  for (const src of [oldT, newT]) for (const [k, v] of Object.entries(src && typeof src === 'object' ? src : {})) {
    if (typeof k !== 'string' || k.length > 40) continue;
    const c = Math.max(0, Math.min(20, Math.floor(num(v))));
    if (c > (out[k] || 0)) out[k] = c;
  }
  return out;
}
export const hintSpent = tlh => Object.values(tlh || {}).reduce((s, c) => s + c, 0) * HINT_XP;
const num = x => (Number.isFinite(+x) ? +x : 0);

// Quả đã tiêu: giá các món đang có (trừ đồ đã có lúc đổi tiền) + gợi ý tự luận mở sau lúc đổi tiền + Đóng băng chuỗi đã mua (fzm)
export const cvSpent = (own, d) => priceOfOwn(own) - num(d.gcL) + Math.max(0, cvSoGoiY(d.tlh) - num(d.gcH)) * CV_HINT + num(d.fzm) * FZ_GIA;

export function priceOfOwn(own) {
  let s = 0;
  for (const id of Object.keys(own || {})) { const it = ITEM[id]; if (it && !it.special) s += it.price; }
  return s;
}

// 15/12/2026 (thầy chốt): giá đồ và mọi mức thưởng nhân CV_X, số quả đang có cũng nhân CV_X một lần (dấu _x10, chỉ máy chủ ghi)
export const cvNhan = o => (o._x10 ? o : { ...o, gc: CV_X * num(o.gc), gc0: CV_X * num(o.gc0), gcm: CV_X * num(o.gcm), gcL: CV_X * num(o.gcL), _x10: 1 });

export function sanitize(old, doc, acc, now = Date.now()) {
  const o = cvNhan(old && typeof old === 'object' ? old : {});
  if (!doc || typeof doc !== 'object') throw new Error('Dữ liệu không hợp lệ');
  if (JSON.stringify(doc).length > MAX_BYTES) throw new Error('Dữ liệu quá lớn');
  const n = { ...o, ...doc }; // gộp: gói tin thiếu trường không làm mất dữ liệu cũ
  n._x10 = 1;
  n.name = acc.name; n.khoi = acc.khoi;
  // Thầy đã xoá tiến trình học (lib/xoa-tien-do.js, dấu đợt xoá o.xtd chỉ script ghi): máy chưa biết đợt xoá này
  // (gửi thiếu hoặc khác xtd, kể cả bản app cũ) thì không nhận tiến độ bài học máy gửi, giữ bản máy chủ.
  if (o.xtd && doc.xtd !== o.xtd) for (const f of TRUONG_BAI) { if (o[f] !== undefined) n[f] = o[f]; else delete n[f]; }
  if (o.xtd) n.xtd = o.xtd; else delete n.xtd;
  // Trạm thầy mở hộ (P.mo): chỉ giáo viên ghi qua app/api/admin/accounts (action 'motram'), học sinh gửi lên thì bỏ
  if (o.mo) n.mo = o.mo; else delete n.mo;
  // Câu đã làm ở phần luyện tập (P.rev): máy chủ dùng để biết câu cố định nào em đã thấy đáp án (Thi đấu không tính điểm câu đó,
  // lib/thi-dau.js). Máy không bao giờ xoá dòng của P.rev, nên giữ mọi dòng cũ: gửi thiếu không làm câu đã luyện thành câu mới.
  const ob = x => x && typeof x === 'object' && !Array.isArray(x);
  if (ob(o.rev)) n.rev = { ...o.rev, ...(ob(n.rev) ? n.rev : {}) };
  // Câu đã nhận quả (P.qq, client/qua.js): chỉ thêm, không bớt (máy gửi thiếu không làm em nhận lại quả câu cũ)
  if (ob(o.qq) || ob(n.qq)) n.qq = Object.fromEntries(Object.keys({ ...(ob(o.qq) ? o.qq : {}), ...(ob(n.qq) ? n.qq : {}) }).filter(k => k.length <= 40).map(k => [k, 1]));
  delete n.mau;

  // XP và số trận: "xô token" nạp lại theo thời gian, gửi nhiều lần cũng không vượt được
  const last = Date.parse(o._saved || 0) || 0;
  const mins = last ? Math.max(0, (now - last) / 60000) : 0;
  const tok = Math.floor(Math.min(800, (last ? num(o._tok ?? 800) : 1500) + 60 * mins));
  const oxp = num(o.xp), gain = Math.max(0, Math.min(Math.floor(num(n.xp)) - oxp, tok));
  n.xp = oxp + gain; n._tok = Math.floor(tok - gain);
  // Điểm chăm chỉ tuần (wk.xp, bảng Xếp hạng 11/12/2026): không tăng nhanh hơn XP được nhận ở lần lưu này
  if (ob(n.wk)) {
    const ow = ob(o.wk) ? o.wk : {};
    const cung = n.wk.w === ow.w;
    n.wk = { ...n.wk, xp: Math.max(0, Math.min(Math.floor(num(n.wk.xp)), (cung ? num(ow.xp) : 0) + gain)) };
    // Phần XP tuần ở môn Tiếng Anh (wk.xa, bảng Chăm chỉ tách Toán/Anh 15/12/2026): không vượt XP tuần, không tăng nhanh hơn XP nhận
    if (n.wk.xa !== undefined || (cung && ow.xa !== undefined)) n.wk.xa = Math.max(0, Math.min(Math.floor(num(n.wk.xa !== undefined ? n.wk.xa : ow.xa)), n.wk.xp, (cung ? num(ow.xa) : 0) + gain));
  }
  // Thi đấu do máy chủ chấm (lib/thi-dau.js, 04/12/2026): bậc, điểm, khiên, phong độ, số trận, lịch sử trận, bài kiểm tra
  // thăng hạng chỉ máy chủ ghi; máy học sinh gửi lên thì bỏ. Ở đây chỉ còn xử lý sang mùa mới (mùa 30 ngày):
  // tụt 2 bậc, thanh về đầu bậc, bỏ khiên và phong độ; Quả Cherry vàng thưởng cuối mùa theo bậc + số trận của mùa đó.
  const om = num(o.matches), oLp = num(o.lp);
  const day = vnDay(now), ses = seasonName(day), t0 = tierOfP(o);
  for (const k of ['tier', 'lp', 'shield', 'tdh', 'matches', 'hist', 'pr', 'prh', 'gct', 'prw', 'seasons', 'dk', 'rseen', 'rcu', 'tl', 'trx']) { if (o[k] !== undefined) n[k] = o[k]; else delete n[k]; }
  n.matches = om;
  n.gcm = num(o.gcm); n._ms = num(o._ms);
  if (o.season !== ses) {
    if (SEASON_THU.includes(o.season)) {
      // Hết mùa chơi thử: về Đồng từ đầu, bỏ mùa thử khỏi lịch sử, không thưởng cuối mùa
      n.seasons = (Array.isArray(o.seasons) ? o.seasons : []).filter(x => !SEASON_THU.includes(x && x.s));
      n.tier = 0; n.lp = 0; n.shield = 0; n.tdh = []; n.prw = [];
    } else if (o.season) {
      n.gcm += cvMua(t0, om - num(o._ms));
      const S = seasonStart(t0);
      n.seasons = [...(Array.isArray(o.seasons) ? o.seasons : []), { s: o.season, lp: oLp, t: t0 }].slice(-12);
      n.tier = S.tier; n.lp = S.lp; n.shield = 0; n.tdh = []; n.prw = [];
    }
    n._ms = om;
    // Sang mùa mới mọi câu Thi đấu lại là câu mới (thầy chốt 05/12/2026, docs/thi-dau/luat.md mục 1), trừ câu em đã thấy đáp án
    // (thầy chốt 11/12/2026): mã các câu đã gặp chuyển sang rcu (chỉ máy chủ ghi). Câu cố định / có tham số yếu trong rcu chỉ
    // tính XP như câu đã luyện (lib/thi-dau.js daThay); câu có tham số thật vẫn là câu mới vì máy đổi số. Giữ RCU_GIU mã gần nhất.
    if (o.season) {
      const cu = o.rcu && typeof o.rcu === 'object' && !Array.isArray(o.rcu) ? o.rcu : {};
      const moi = o.rseen && typeof o.rseen === 'object' && !Array.isArray(o.rseen) ? Object.keys(o.rseen) : [];
      const co = new Set(moi), ks = [...Object.keys(cu).filter(k => !co.has(k)), ...moi].slice(-RCU_GIU);
      if (ks.length) n.rcu = Object.fromEntries(ks.map(k => [k, 1])); else delete n.rcu;
      delete n.rseen;
    }
  }
  n.tier = Math.max(0, Math.min(TOP, Number.isInteger(n.tier) ? n.tier : tierOfP(o)));
  n.lp = Math.max(0, Math.min(num(n.lp), capOf(n.tier)));
  n.season = ses;
  delete n._lpd; delete n._mt;
  n.shield = Math.max(0, Math.min(5, Math.floor(num(n.shield))));
  n.tdh = (Array.isArray(n.tdh) ? n.tdh : []).slice(-PD_N).map(x => Math.max(0, Math.min(1, num(x))));

  // Quả Cherry vàng kiếm được (gc): chỉ tăng. Thầy bỏ "xô quả" giới hạn theo giờ (15/12/2026): em chăm thì kiếm thêm quả.
  n.gc = Math.max(num(o.gc), Math.floor(num(n.gc))); delete n._cvt;

  // Vật phẩm: giữ đồ cũ; đồ mới phải trả đủ quả, đồ đặc biệt phải đạt điều kiện
  const own = { ...(o.own || {}) };
  const fresh = Object.keys(n.own || {}).filter(id => ITEM[id] && !own[id]);
  for (const id of fresh.filter(id => ITEM[id].special)) { const it = ITEM[id]; try { if (it.cond({ ...n, st: n.st || {}, stats: n.stats || {} })) own[id] = n.own[id]; } catch {} }
  const buy = fresh.filter(id => !ITEM[id].special).sort((a, b) => ITEM[a].price - ITEM[b].price);
  n.tlh = mergeTlh(o.tlh, n.tlh);
  // Đóng băng chuỗi (12/12/2026): fzm = số cái đã mua từ trước tới nay, chỉ tăng; máy chủ thu quả sau khi tính đồ mua
  const ofz = Math.max(0, Math.floor(num(o.fzm))), muaFz = Math.max(0, Math.min(FZ_MAX, Math.floor(num(n.fzm)) - ofz));
  n.fzm = ofz;
  if (!o._cv) {
    // Lần đồng bộ đầu sau khi đổi tiền: đồ mua bằng XP mà máy chưa kịp gửi vẫn trả bằng XP như trước (giá XP cũ = giá quả từ 15/12/2026).
    // Không đổi XP còn lại ra quả; thưởng 1 lần theo chuỗi dài nhất (dữ liệu cũ của máy chủ).
    let spentXP = priceOfOwn(own) + hintSpent(n.tlh);
    for (const id of buy) { const p = ITEM[id].price; if (spentXP + p <= n.xp) { own[id] = new Date(now).toISOString(); spentXP += p; } }
    n.spent = spentXP;
    n.gc0 = cvRaMat(o.st && o.st.best_streak);
    n.gcL = priceOfOwn(own);        // đồ đã có lúc đổi tiền: không trừ quả
    n.gcH = cvSoGoiY(n.tlh);        // gợi ý đã mở lúc đổi tiền: không trừ quả
    n._cv = 1;
  } else {
    n.gc0 = num(o.gc0); n.gcL = num(o.gcL); n.gcH = num(o.gcH); n.spent = num(o.spent); n._cv = 1;
    let vi = n.gc0 + n.gcm + n.gc - cvSpent(own, n);
    for (const id of buy) { const p = ITEM[id].price; if (p <= vi) { own[id] = new Date(now).toISOString(); vi -= p; } }
    n.fzm = ofz + Math.max(0, Math.min(muaFz, Math.floor(vi / FZ_GIA)));
  }
  // Số đóng băng đang giữ: không quá số cũ + số vừa trả quả + số được tặng ở mốc 7 ngày
  const ost = ob(o.st) ? o.st : {};
  if (ob(n.st)) {
    const tran = fzToiDa(ost, n.st, n.fzm - ofz);
    n.st = { ...n.st, shields: Math.max(0, Math.min(tran, Math.floor(num(n.st.shields ?? 1)))) };
  }
  for (const id of Object.keys(own)) if (!ITEM[id]) delete own[id];
  n.own = own; n.gs = cvSpent(own, n);
  const eq = {};
  for (const [slot, id] of Object.entries(n.eq || {})) if (id && own[id] && ITEM[id].slot === slot) eq[slot] = id;
  n.eq = eq;
  // Sân khấu trang cá nhân (client/ca-nhan.js): tối đa 2 đạo cụ em đã có, kiểu chào 0..9, tối đa 3 thẻ tính cách (số thứ tự trong danh sách có sẵn, không chữ tự do)
  const sk = n.sk && typeof n.sk === 'object' ? n.sk : {}, arr = x => (Array.isArray(x) ? x : []);
  n.sk = {
    dc: [...new Set(arr(sk.dc).filter(id => typeof id === 'string' && own[id] && ITEM[id] && ITEM[id].slot === 'dc'))].slice(0, 2),
    chao: Math.max(0, Math.min(9, Math.floor(num(sk.chao)))),
    tag: [...new Set(arr(sk.tag).map(x => Math.floor(num(x))).filter(x => x >= 0 && x < 64))].slice(0, 3),
  };

  if (typeof n.nick === 'string') n.nick = n.nick.slice(0, 20); else n.nick = '';
  n.avatar = Math.max(0, Math.min(23, Math.floor(num(n.avatar)))); // 0..11 con vật cũ, 12..23 nhân vật ảnh a1..a12 (12, 13 = a1, a2 mặc định) (client/avatar-anh.js)
  // theo dõi: tối đa 300 người, không tự theo dõi mình
  const fol = {};
  for (const [k, v] of Object.entries(n.follow || {}).slice(0, 300)) if (typeof k === 'string' && k !== acc.id && k.length < 64) fol[k] = String(v).slice(0, 30);
  n.follow = fol;
  // Thử thách 60 giây (client/thu-thach.js): chỉ giữ số trong khoảng hợp lí, 60 giây không thể quá 200 câu
  if (n.tt !== undefined) {
    const t = n.tt && typeof n.tt === 'object' ? n.tt : {}, so = x => Math.max(0, Math.min(200, Math.floor(num(x))));
    // Đố IQ ('iq', client/do-iq.js): trước 13/12/2026 bị lọc mất ở đây nên bảng Đố IQ không có ai ngoài chính em
    const g3 = o2 => Object.fromEntries(['nn', 'nc', 'pq', 'iq'].filter(g => o2 && o2[g] != null).map(g => [g, typeof o2[g] === 'string' ? o2[g].slice(0, 10) : so(o2[g])]));
    const ds = (a, k, tran) => (Array.isArray(a) ? a.slice(-k).map(x => Math.max(0, Math.min(tran, Math.floor(num(x))))) : []);
    n.tt = { w: typeof t.w === 'string' ? t.w.slice(0, 10) : '', ...g3({ nn: t.nn, nc: t.nc, pq: t.pq, iq: t.iq }), b: g3(t.b), dm: g3(t.dm), dk: g3(t.dk),
      iqd: ds(t.iqd, 5, 200), iqr: ds(t.iqr, 20, 5000), iqm: so(t.iqm),
      // Đố thế cờ đã giải (client/co-vua.js): mỗi mục một chuỗi 0/1
      ...(t.tc && typeof t.tc === 'object' ? { tc: Object.fromEntries(['1', '2', '3'].filter(k => /^[01]{1,200}$/.test(t.tc[k] || '')).map(k => [k, t.tc[k]])) } : {}),
      ...(typeof t.dn === 'string' && /^[012]{30}$/.test(t.dn) ? { dn: t.dn } : {}),
      ...(typeof t.dns === 'string' && /^[0-3]{30}$/.test(t.dns) ? { dns: t.dns } : {}) }; // dns: Đong nước, số sao 30 màn (client/dong-nuoc.js); dn: bản đầu 31/12
  }
  n._saved = new Date(now).toISOString();
  return n;
}

// Phần hồ sơ ai cũng xem được (bảng xếp hạng, trang cá nhân)
export function publicOf(id, d, mau) {
  d = d || {};
  return {
    id, mau: !!mau, name: d.name, khoi: d.khoi, nick: d.nick || '', avatar: d.avatar || 0, eq: d.eq || {}, sk: d.sk || null,
    xp: d.xp || 0, lp: d.lp || 0, tier: tierOfP(d), tdh: Array.isArray(d.tdh) ? d.tdh.slice(-PD_N) : [], matches: d.matches || 0, season: d.season || '', seasons: d.seasons || [],
    wk: d.wk || {}, st: d.st || {}, stats: d.stats || {}, ach: d.ach || {}, own: d.own || {}, follow: d.follow || {},
    best: Object.fromEntries(Object.entries(d.best || {}).map(([k, b]) => [k, { st: b && b.st || 0, t: b && b.t || null }])), hist: (d.hist || []).slice(-5), dk: d.dk || null,
  };
}
export const itemCount = () => ITEMS.length;
