// Service worker: cho phép cài app; lưu đệm ảnh, hình, phông, file hình mẫu (/hm/) và cả vỏ app (app.html).
// Vỏ app (02/12/2026, máy cũ, mạng yếu phải mở nhanh): mở app thì đưa ngay bản đã lưu, đồng thời hỏi máy chủ bản mới
// (có ETag nên không đổi thì chỉ tốn vài trăm byte); bản mới được lưu cho lần mở sau. Chưa có bản lưu thì lấy từ mạng.
// Dữ liệu học (/api/…) luôn lấy từ mạng.
const CACHE = 'cherry-v1', VO = 'cherry-vo';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate' && (u.pathname === '/' || u.pathname === '/app.html')) {
    e.respondWith(caches.open(VO).then(async c => {
      const hit = await c.match('/app.html');
      const moi = fetch(e.request).then(res => { if (res.ok && !res.redirected) c.put('/app.html', res.clone()); return res; });
      if (hit) { e.waitUntil(moi.catch(() => {})); return hit; }
      return moi;
    }));
    return;
  }
  // /hm/<tên>.js?v=<mã băm>: mỗi bản một địa chỉ nên lưu mãi được
  if (u.pathname.startsWith('/hm/') || u.pathname.startsWith('/hinh/') || u.pathname.startsWith('/cherry/') || u.pathname.startsWith('/avatar/') ||u.pathname.startsWith('/tinh-huong/') || u.pathname.startsWith('/phong/') || u.pathname.startsWith('/_next/static/')) {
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
    return open ? open.focus() : self.clients.openWindow(url);
  }));
});
