// Ai đang online trong danh sách bạn bè (thầy dặn 01/12/2026): dựa vào "lần cuối hoạt động", không dùng Realtime.
// Máy học sinh đang mở app (tab đang hiện) báo "còn đây" khoảng 2 phút một lần (client/real.js);
// hoạt động trong 5 phút gần nhất = Đang online. Dùng chung cho giao diện (scripts/build-app.mjs ghép vào app)
// và máy chủ (lib/online-db.js).
export const ONL_MS = 5 * 60000;   // trong 5 phút gần nhất: Đang online
export const ONL_PING = 2 * 60000; // máy đang mở app báo "còn đây" 2 phút một lần

// Nhãn lần cuối hoạt động: {on, txt}; chưa có giờ thì null (không hiện gì).
export function onlNhan(iso, now = Date.now()) {
  const t = Date.parse(iso || '');
  if (!Number.isFinite(t)) return null;
  const m = (now - t) / 60000;
  if (m < ONL_MS / 60000) return { on: true, txt: 'Đang online' };
  if (m < 60) return { on: false, txt: Math.floor(m) + ' phút trước' };
  if (m < 1440) return { on: false, txt: Math.floor(m / 60) + ' giờ trước' };
  const d = Math.floor(m / 1440);
  return { on: false, txt: d === 1 ? 'hôm qua' : d + ' ngày trước' };
}
export const onlNow = (iso, now = Date.now()) => !!(onlNhan(iso, now) || {}).on;

// Bạn đang online lên đầu, còn lại giữ nguyên thứ tự cũ. seen: {id: giờ ISO}
export function onlXep(list, seen, now = Date.now()) {
  return list.map((p, i) => [p, i, onlNow(seen && p && seen[p.id], now)]).sort((a, b) => (b[2] - a[2]) || (a[1] - b[1])).map(x => x[0]);
}

// Bạn bè = theo dõi hai chiều: em theo dõi bạn và bạn cũng theo dõi em.
// myFollow: {id: giờ} của em; rows: [{id, follow}] người em đang theo dõi.
export function banHaiChieu(meId, myFollow, rows) {
  const f = myFollow || {};
  return (rows || []).filter(r => r && r.id !== meId && f[r.id] && r.follow && r.follow[meId]).map(r => r.id);
}
