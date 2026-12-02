// Đo tốc độ app trên máy yếu giả lập (02/12/2026, thầy: iPhone 8, Android cũ phải mượt).
// Mở app bằng Edge chạy ẩn qua giao thức gỡ lỗi (CDP), giới hạn CPU và mạng, đăng nhập tài khoản thử (bản máy, dữ liệu giả),
// rồi ghi: lúc app chạy xong, lúc tải xong kho bài (/api/sync, sau đó chờ 5 s cho app xử lý), lúc bộ vẽ công thức sẵn sàng, thời gian vẽ 40 công thức (bằng một màn chat dày), bộ nhớ JS,
// tổng thời gian các tác vụ dài (> 50 ms, gây giật).
//   node scripts/do-may-cu.mjs [url=http://localhost:3005] [--cpu 6] [--may-cu] [--lan 2]
// --may-cu: giả máy không chạy được cú pháp mới (như Safari 12, Chrome cũ) để app tự chuyển sang bộ vẽ dự phòng.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const URL0 = args.find(a => /^https?:/.test(a)) || 'http://localhost:3005';
const CPU = +opt('--cpu', 6), MAYCU = args.includes('--may-cu'), LAN = +opt('--lan', 2);
const EDGE = process.env.EDGE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const PORT = 9300 + Math.floor(Math.random() * 500);
const dir = mkdtempSync(join(tmpdir(), 'do-may-cu-'));
const edge = spawn(EDGE, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${PORT}`, `--user-data-dir=${dir}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));

let ws, id = 0;
const wait = new Map(), events = [];
const send = (method, params = {}, sessionId) => new Promise((ok, no) => {
  const n = ++id; wait.set(n, { ok, no });
  ws.send(JSON.stringify({ id: n, method, params, ...(sessionId ? { sessionId } : {}) }));
});
async function connect() {
  for (let i = 0; i < 50; i++) {
    try { const v = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json(); ws = new WebSocket(v.webSocketDebuggerUrl); break; } catch { await sleep(200); }
  }
  await new Promise(r => ws.addEventListener('open', r, { once: true }));
  ws.addEventListener('message', e => {
    const m = JSON.parse(e.data);
    if (m.id && wait.has(m.id)) { const w = wait.get(m.id); wait.delete(m.id); m.error ? w.no(new Error(m.error.message)) : w.ok(m.result); }
    else if (m.method) events.push(m);
  });
}
const evalIn = async (s, expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }, s)).result.value;

// Đo trong trang: tác vụ dài, mốc app chạy xong, mốc công thức sẵn sàng
const PROBE = `(() => {
  window.__do = { dai: 0, soDai: 0, t0: performance.now() };
  try { new PerformanceObserver(l => l.getEntries().forEach(e => { __do.dai += e.duration; __do.soDai++; })).observe({ entryTypes: ['longtask'] }); } catch (e) {}
  ${MAYCU ? `const F = window.Function; window.Function = function (...a) { if (/\\?\\.|\\?\\?/.test(a[a.length - 1] || '')) throw new SyntaxError('may cu'); return F(...a); }; window.Function.prototype = F.prototype;` : ''}
})()`;

async function moLan(s, lan) {
  await send('Page.navigate', { url: URL0 + '/' }, s);
  const t0 = Date.now();
  let app = null, mj = null, bai = null;
  const e0 = events.length;
  const xongKho = () => events.slice(e0).some(e => e.method === 'Network.loadingFinished' && syncIds().has(e.params.requestId));
  const syncIds = () => new Set(events.slice(e0).filter(e => e.method === 'Network.responseReceived' && /\/api\/sync/.test(e.params.response.url)).map(e => e.params.requestId));
  while (Date.now() - t0 < 90000 && (app === null || mj === null || bai === null)) {
    await sleep(100);
    const st = await evalIn(s, `({ up: !!window.__cherryUp, mj: !!window.__mjReady })`).catch(() => ({}));
    if (st.up && app === null) app = Date.now() - t0;
    if (st.mj && mj === null) mj = Date.now() - t0;
    if (bai === null && xongKho()) bai = Date.now() - t0;
  }
  await sleep(5000); // chờ app xử lý xong kho bài vừa tải (phần này gây giật nhiều nhất khi kho lớn)
  // dung lượng tải kho bài (/api/sync) qua mạng
  const syncId = syncIds();
  const syncKB = Math.round(events.slice(e0).filter(e => e.method === 'Network.loadingFinished' && syncId.has(e.params.requestId)).reduce((a, e) => a + e.params.encodedDataLength, 0) / 1024);
  await sleep(1500);
  // Vẽ 40 công thức như một màn chat dày (mỗi màn thật thường 5–15 công thức)
  const veCT = await evalIn(s, `(async () => {
    if (!window.MathJax || !MathJax.typesetPromise) return null;
    const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:0;top:0;width:360px;opacity:0;pointer-events:none';
    const ct = ['3x^2y', '-\\\\dfrac{1}{2}x^3y', '(-3xy^2)^2', '2x\\\\cdot 3xy', '4xy^2-7xy^2+xy^2', 'x^{m+1}y^{n+1}', '\\\\sqrt{2}\\\\,xy', '-2x^2y\\\\cdot 3xy^3'];
    d.innerHTML = Array.from({ length: 40 }, (_, i) => '<p>Thu gọn $' + ct[i % ct.length] + '$ nhé.</p>').join('');
    document.body.appendChild(d);
    const t = performance.now(); await MathJax.typesetPromise([d]); const ms = performance.now() - t; d.remove(); return Math.round(ms);
  })()`).catch(() => null);
  const m = Object.fromEntries((await send('Performance.getMetrics', {}, s)).metrics.map(x => [x.name, x.value]));
  const dai = await evalIn(s, `({ dai: Math.round(__do.dai), so: __do.soDai, v4: !!(window.MathJax && MathJax.version && MathJax.version[0] === '4') })`);
  return { lan, appMs: app, taiKhoBaiXongMs: bai, taiKhoBaiKB: syncKB, congThucSanSangMs: mj, ve40CongThucMs: veCT, tacVuDaiMs: dai.dai, soTacVuDai: dai.so,
    boNhoJsMB: +(m.JSHeapUsedSize / 1048576).toFixed(1), chayMaMs: Math.round(m.ScriptDuration * 1000), mathjax: dai.v4 ? 4 : 3 };
}

try {
  await connect();
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId: s } = await send('Target.attachToTarget', { targetId, flatten: true });
  for (const d of ['Page', 'Runtime', 'Network', 'Performance']) await send(d + '.enable', {}, s);
  await send('Emulation.setDeviceMetricsOverride', { width: 375, height: 667, deviceScaleFactor: 2, mobile: true }, s);
  await send('Page.addScriptToEvaluateOnNewDocument', { source: PROBE }, s);
  // Đăng nhập tài khoản thử của dữ liệu giả (README: mật khẩu mặc định 0000), chưa giới hạn tốc độ
  await send('Page.navigate', { url: URL0 + '/' }, s); await sleep(3000);
  const dn = await evalIn(s, `fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: 'Nguyễn Văn An', khoi: '8', pin: '0000' }) }).then(r => r.status)`);
  // Máy yếu: CPU chậm CPU lần, mạng 4G yếu (độ trễ 150 ms, tải 1,6 Mb/s, gửi 0,75 Mb/s)
  await send('Emulation.setCPUThrottlingRate', { rate: CPU }, s);
  await send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 0.75e6 / 8 }, s);
  await send('Network.clearBrowserCache', {}, s);
  // lần đầu thật sự: xoá cả bộ nhớ đệm của service worker (lúc đăng nhập trang đã chạy và lưu vỏ app), giữ cookie đăng nhập
  await evalIn(s, `(async () => { for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); for (const k of await caches.keys()) await caches.delete(k); })()`);
  const kq = [];
  for (let i = 1; i <= LAN; i++) kq.push(await moLan(s, i === 1 ? 'mở lần đầu' : 'mở lại'));
  console.log(JSON.stringify({ url: URL0, cpuCham: CPU, mayCu: MAYCU, dangNhap: dn, kq }, null, 1));
} finally {
  try { ws?.close(); } catch {}
  edge.kill();
  await sleep(500);
  try { rmSync(dir, { recursive: true, force: true }); } catch {}
}
