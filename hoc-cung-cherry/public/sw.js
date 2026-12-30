// Service worker: cho phép cài app; lưu đệm ảnh, hình, phông, file hình mẫu (/hm/) và cả vỏ app (app.html).
// Vỏ app (02/12/2026, máy cũ, mạng yếu phải mở nhanh): mở app thì đưa ngay bản đã lưu, đồng thời hỏi máy chủ bản mới
// (có ETag nên không đổi thì chỉ tốn vài trăm byte); bản mới được lưu cho lần mở sau. Chưa có bản lưu thì lấy từ mạng.
// Dữ liệu học (/api/…) luôn lấy từ mạng.
const CACHE = 'cherry-v1', VO = 'cherry-vo';
// Có bản mới (04/12/2026): trang có thể chưa sẵn sàng khi tải xong, nên vừa báo ngay vừa trả lời khi trang hỏi ('hoi-ban-moi').
let banMoi = false;
const baoBanMoi = () => self.clients.matchAll({ type: 'window' }).then(cs => cs.forEach(c => c.postMessage('ban-moi')));
self.addEventListener('message', e => { if (e.data === 'hoi-ban-moi' && banMoi && e.source) e.source.postMessage('ban-moi'); });
self.addEventListener('install', () => self.skipWaiting());
// File âm sinh lại cùng tên (14/12/2026: sửa cách đọc live, project, row) → xoá bản cũ đã lưu mãi để tải bản mới
const NGHE_DOI = ['0c290ce60d73e3a0', 'f7bf9794bcf9eee2', 'ebcc85eafcdf8200', '46698cd62ca30d48'];
self.addEventListener('activate', e => e.waitUntil(Promise.all([self.clients.claim(),
  caches.open(CACHE).then(c => Promise.all(NGHE_DOI.map(m => c.delete('/nghe/' + m + '.mp3'))))])));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate' && (u.pathname === '/' || u.pathname === '/app.html')) {
    banMoi = false;
    e.respondWith(caches.open(VO).then(async c => {
      const hit = await c.match('/app.html');
      const cu = hit ? hit.clone().text() : null;
      const moi = fetch(e.request).then(async res => {
        if (res.ok && !res.redirected) {
          await c.put('/app.html', res.clone());
          // bản lưu khác bản trên máy chủ: báo trang hiện dòng "Có bản mới, chạm để cập nhật"
          if (cu && (await cu) !== (await res.clone().text())) { banMoi = true; baoBanMoi(); }
        }
        return res;
      });
      if (hit) { e.waitUntil(moi.catch(() => {})); return hit; }
      return moi;
    }));
    return;
  }
  // /hm/<tên>.js?v=<mã băm>, /nghe/<mã băm>.mp3 (bài nghe Tiếng Anh): mỗi bản một địa chỉ nên lưu mãi được
  // /sang.css?v=<mã băm>: giao diện nền sáng (14/12/2026), mỗi bản một địa chỉ
  if (u.pathname === '/sang.css' || u.pathname.startsWith('/hm/') || u.pathname.startsWith('/nghe/') || u.pathname.startsWith('/hinh/') || u.pathname.startsWith('/cherry/') || u.pathname.startsWith('/avatar/') ||u.pathname.startsWith('/tinh-huong/') || u.pathname.startsWith('/phong/') || u.pathname.startsWith('/_next/static/')) {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const res = await fetch(e.request);
      if (res.ok) c.put(e.request, res.clone());
      return res;
    }));
  }
});

// Thông báo bài tập (máy chủ gửi qua Web Push, xem lib/push-core.mjs)
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Học cùng Cherry', {
    body: d.body || 'Em có bài tập mới.', tag: d.tag || 'cherry', renotify: true,
    icon: '/icon-192.png', badge: '/icon-192.png', data: { url: d.url || '/' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const open = list.find(c => new URL(c.url).origin === location.origin);
    // app đang mở: báo cho app (lời mời Đấu 1–1 thì app tự mở sảnh), không tải lại trang
    // thông báo bài tập thì app đang rảnh sẽ vào thẳng bài thầy giao (client/vao-giao.js)
    const q = new URL(url, location.origin).searchParams, dau = q.get('dau');
    if (open) open.postMessage(dau ? { dau } : { giao: 1, bai: q.get('bai') });
    return open ? open.focus() : self.clients.openWindow(url);
  }));
});
