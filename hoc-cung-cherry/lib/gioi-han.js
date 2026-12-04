// Giới hạn số lượt gọi /api/ (04/12/2026). App chạy ở địa chỉ workers.dev, không có tên miền riêng nên không dùng được
// luật Rate limiting của Cloudflare WAF; dùng Rate Limiting của Workers (binding GIOI_HAN trong wrangler.jsonc: 100 lượt / 10 giây).
// Chặn ngay ở cửa (worker-cherry.js), trước Next.js và trước cơ sở dữ liệu: lượt bị chặn gần như không tốn gì.
// Khoá đếm: phiên đăng nhập (cookie cherry_s) — nhiều em chung một mạng trường không chặn lẫn nhau; chưa đăng nhập thì theo IP.
import { createHmac } from 'node:crypto';

export const LOI_NHANH = 'Em thao tác nhanh quá, chờ vài giây rồi thử lại nhé.';

// Phiên phải đúng chữ ký (như lib/session.js): gửi cookie giả mỗi lượt để lách giới hạn thì vẫn bị đếm theo IP.
export function khoaDem(req, secret) {
  const ip = 'ip:' + (req.headers.get('cf-connecting-ip') || 'x');
  const m = /(?:^|;\s*)cherry_s=([^;]+)/.exec(req.headers.get('cookie') || '');
  if (!m || !secret) return ip;
  const [body, sig] = decodeURIComponent(m[1]).split('.');
  if (!body || !sig || createHmac('sha256', secret).update(body).digest('base64url') !== sig) return ip;
  return 's:' + sig.slice(0, 32);
}

// Trả về Response 429 nếu vượt giới hạn, null nếu cho qua. Không có binding (máy thử, test) hoặc binding lỗi thì cho qua.
export async function gioiHan(req, env) {
  const rl = env && env.GIOI_HAN;
  if (!rl || !new URL(req.url).pathname.startsWith('/api/')) return null;
  try {
    const { success } = await rl.limit({ key: khoaDem(req, env.SESSION_SECRET) });
    if (success) return null;
  } catch { return null; }
  return Response.json({ error: LOI_NHANH }, { status: 429, headers: { 'Cache-Control': 'no-store', 'Retry-After': '10' } });
}
