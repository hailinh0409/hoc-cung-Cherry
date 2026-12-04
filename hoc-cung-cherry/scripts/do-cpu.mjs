// Đo thời gian tính toán (CPU) của từng đường gọi trên Cloudflare, từ nhật ký Workers Logs (observability trong wrangler.jsonc).
//   node scripts/do-cpu.mjs [số giờ, mặc định 24]
// Cần CF_API_TOKEN, CF_ACCOUNT_ID (file .env.local). Mỗi lần lấy tối đa 2000 lượt gọi gần nhất.
// Mốc so sánh 04/12/2026 (trước PR #105): 721 lượt, p90 431 ms; /api/sync 73% tổng CPU, p50 143 ms, p90 1678 ms.
import { readFileSync } from 'node:fs';
const env = Object.fromEntries(readFileSync(new URL('../.env.local', import.meta.url), 'utf8').split(/\r?\n/)
  .map(l => /^\s*([A-Z_]+)\s*=\s*"?([^"]*)"?\s*$/.exec(l)).filter(Boolean).map(m => [m[1], m[2]]));
const tok = process.env.CF_API_TOKEN || env.CF_API_TOKEN, acc = process.env.CF_ACCOUNT_ID || env.CF_ACCOUNT_ID;
const gio = Number(process.argv[2]) || 24, to = Date.now(), from = to - gio * 3600e3;
const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${acc}/workers/observability/telemetry/query`, {
  method: 'POST', headers: { Authorization: 'Bearer ' + tok, 'content-type': 'application/json' },
  body: JSON.stringify({ queryId: 'do-cpu', timeframe: { from, to }, view: 'events', limit: 2000, parameters: { datasets: ['cloudflare-workers'] } }),
});
const j = await r.json();
if (!j.success) { console.error(JSON.stringify(j.errors)); process.exit(1); }
const ev = j.result.events.events.filter(e => e.$workers && 'cpuTimeMs' in e.$workers);
const nhom = new Map(), tat = [];
for (const e of ev) {
  const m = /^(\w+) https?:\/\/[^/]+(\/[^?]*)/.exec(e.source?.message || '');
  const k = m ? m[1] + ' ' + m[2].replace(/\/[0-9a-f-]{20,}/g, '/:id') : '?';
  const c = e.$workers.cpuTimeMs;
  if (!nhom.has(k)) nhom.set(k, []);
  nhom.get(k).push(c); tat.push(c);
}
const p = (a, q) => { a = [...a].sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(a.length * q))] ?? 0; };
const tong = tat.reduce((s, x) => s + x, 0);
console.log(`${gio} giờ qua: ${tat.length} lượt gọi, CPU p50 ${p(tat, .5)} ms, p90 ${p(tat, .9)} ms, p99 ${p(tat, .99)} ms, tổng ${tong} ms`);
for (const [k, a] of [...nhom].sort((x, y) => y[1].reduce((s, v) => s + v, 0) - x[1].reduce((s, v) => s + v, 0)).slice(0, 15)) {
  const t = a.reduce((s, v) => s + v, 0);
  console.log(`${k.padEnd(36)} n=${String(a.length).padStart(4)} p50=${String(p(a, .5)).padStart(4)} p90=${String(p(a, .9)).padStart(5)} max=${String(Math.max(...a)).padStart(5)} ${(100 * t / (tong || 1)).toFixed(0)}%`);
}
