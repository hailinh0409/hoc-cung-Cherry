/* Kho bài lưu trên máy học sinh (02/12/2026, máy cũ, mạng yếu).
   Trước đây mỗi lần mở app, máy tải lại chữ của mọi bài trong khối (khối đủ 40 bài khoảng 1,3 MB chữ). Nay:
   - kho bài lần trước được lưu trong IndexedDB (một tài khoản trên một máy, đổi tài khoản thì ghi đè);
   - mở app: dùng ngay kho đã lưu, hỏi máy chủ phiên bản (/api/sync?topics=…); đổi thì gửi kèm dấu các bài đã có (?co=…),
     máy chủ chỉ gửi chữ của bài mới hoặc vừa sửa (lib/topics.js dauBai);
   - kho lưu quá 24 giờ thì tải lại đầy đủ (phòng bài bị sửa thẳng trên Supabase mà không đổi updated_at).
   File này được chèn ngay trước client/real.js bởi scripts/build-app.mjs. */
export const KHO_HAN = 24 * 3600000;

// Dấu một bản bài: mã bài + lần sửa (cùng công thức với lib/topics.js dauBai)
export function dauBai(id, capnhat) {
  let h = 5381;
  const s = id + '|' + (capnhat || '');
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

// Danh sách dấu gửi lên máy chủ
export const dauKho = ds => (ds || []).filter(t => t && typeof t.text === 'string' && t.capnhat).map(t => dauBai(t.id, t.capnhat)).join('.');

// Ghép bài máy chủ gửi với kho đã lưu: bài daCo lấy chữ từ kho. Thiếu bài nào thì trả null (cần tải lại đầy đủ).
export function ghepKho(moi, cu) {
  const kho = new Map((cu || []).map(t => [t.id + '|' + t.capnhat, t]));
  const out = [];
  for (const t of moi || []) {
    if (!t.daCo) { out.push(t); continue; }
    const c = kho.get(t.id + '|' + t.capnhat);
    if (!c || typeof c.text !== 'string') return null;
    const x = Object.assign({}, t, { text: c.text });
    delete x.daCo;
    out.push(x);
  }
  return out;
}

// IndexedDB: một bản ghi 'kho' = { acc, v, at, topics, figs, cannho }. Không có IndexedDB (chế độ riêng tư…) thì bỏ qua.
// Safari iOS cũ (iPhone 8…) có lúc mở IndexedDB không bao giờ trả lời: không chờ quá KHO_CHO, coi như không có kho
// (05/12/2026: em đã đăng nhập sẵn kẹt ở màn mở đầu vì onLogin chờ khoDoc mãi).
const KHO_CHO = 2500;
const henGio = (p, ms, du) => new Promise(ok => {
  const t = setTimeout(() => ok(du), ms);
  p.then(v => { clearTimeout(t); ok(v); }, () => { clearTimeout(t); ok(du); });
});
function khoMo() {
  return new Promise((ok, no) => {
    let het = false;
    const t = setTimeout(() => { het = true; no(new Error('kho: hết giờ')); }, KHO_CHO);
    try {
      const r = indexedDB.open('cherry-kho', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kho');
      r.onsuccess = () => { clearTimeout(t); if (het) { try { r.result.close(); } catch (e) {} return; } ok(r.result); };
      r.onerror = () => { clearTimeout(t); no(r.error); };
      r.onblocked = () => { clearTimeout(t); no(new Error('kho: bị chặn')); };
    } catch (e) { clearTimeout(t); no(e); }
  });
}
export function khoDoc(acc) {
  return henGio(khoMo().then(db => new Promise(ok => {
    const r = db.transaction('kho').objectStore('kho').get('kho');
    r.onsuccess = () => { const v = r.result; db.close(); ok(v && v.acc === acc && Array.isArray(v.topics) && Date.now() - v.at < KHO_HAN ? v : null); };
    r.onerror = () => { db.close(); ok(null); };
  })), 2 * KHO_CHO, null);
}
export function khoGhi(v) {
  return khoMo().then(db => new Promise(ok => {
    const tx = db.transaction('kho', 'readwrite');
    tx.objectStore('kho').put(v, 'kho');
    tx.oncomplete = tx.onerror = tx.onabort = () => { db.close(); ok(); };
  })).catch(() => {});
}
