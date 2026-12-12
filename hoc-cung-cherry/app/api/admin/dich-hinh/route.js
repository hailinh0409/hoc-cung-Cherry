import { admin } from '@/lib/db/admin';
import { needTeacher, json, fail } from '@/lib/session';
import { figBlocks, figRows } from '@/lib/figcode';
import crypto from 'node:crypto';

// Nút "Dịch hình ngay" của giáo viên (12/12/2026): bấm là chạy ngay workflow "Tự dịch hình TikZ" trên GitHub Actions
// (.github/workflows/tu-dich-hinh.yml), khỏi đợi lịch 15 phút. Khoá GitHub chỉ nằm ở máy chủ (secret của Cloudflare),
// không bao giờ gửi về trình duyệt.
//   GITHUB_DICH_HINH_TOKEN: khoá fine-grained của GitHub, chỉ repo này, quyền "Actions: Read and write".
//   GITHUB_REPO (không bắt buộc): chủ/tên repo, mặc định hailinh0409/hoc-cung-Cherry.
// GET: lần chạy gần nhất + số hình chưa dịch. POST: chạy workflow (đang có lần chạy dở thì không chạy thêm).
const WORKFLOW = 'tu-dich-hinh.yml';
const repo = () => process.env.GITHUB_REPO || 'hailinh0409/hoc-cung-Cherry';
const token = () => process.env.GITHUB_DICH_HINH_TOKEN || '';
const sha1 = c => crypto.createHash('sha1').update(c, 'utf8').digest('hex');

async function gh(path, init = {}) {
  return fetch(`https://api.github.com/repos/${repo()}/actions/workflows/${WORKFLOW}${path}`, {
    ...init,
    headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token()}`, 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'hoc-cung-cherry', ...(init.body ? { 'Content-Type': 'application/json' } : {}) },
  });
}
const ghLoi = async r => {
  const j = await r.json().catch(() => ({}));
  if (r.status === 401 || r.status === 403) return 'Khoá GitHub không đúng hoặc thiếu quyền Actions (Read and write).';
  if (r.status === 404) return 'Không thấy workflow dịch hình trên GitHub (sai tên repo hoặc khoá không có quyền vào repo).';
  return `GitHub báo lỗi ${r.status}${j.message ? ': ' + j.message : ''}`;
};
const gonRun = r => r && { id: r.id, status: r.status, conclusion: r.conclusion, event: r.event, tao: r.created_at, xong: r.status === 'completed' ? r.updated_at : '', url: r.html_url };

async function lanGanNhat() {
  const r = await gh('/runs?per_page=1');
  if (!r.ok) throw new Error(await ghLoi(r));
  const j = await r.json();
  return gonRun((j.workflow_runs || [])[0]);
}

// Số hình TikZ trong mọi chủ đề chưa có SVG (chưa dịch) và số hình dịch lỗi.
async function demHinh() {
  const { data, error } = await admin().from('ltt_topics').select('source');
  if (error) throw new Error(error.message);
  const blocks = [...new Set((data || []).flatMap(t => figBlocks(t.source)))];
  if (!blocks.length) return { chua: 0, loi: 0 };
  const rows = await figRows(admin(), blocks.map(sha1));
  const loi = rows.filter(r => r.error).length;
  return { chua: blocks.length - rows.length, loi };
}

export async function GET() {
  if (!(await needTeacher())) return fail('Chỉ giáo viên', 403);
  const hinh = await demHinh().catch(() => null);
  if (!token()) return json({ coKhoa: false, hinh });
  try { return json({ coKhoa: true, hinh, run: await lanGanNhat() }); }
  catch (e) { return json({ coKhoa: true, hinh, loi: e.message }); }
}

export async function POST(req) {
  if (!(await needTeacher())) return fail('Chỉ giáo viên', 403);
  if (!token()) return fail('Máy chủ chưa có khoá GitHub (GITHUB_DICH_HINH_TOKEN), nên chưa bấm dịch ngay được. Hình vẫn tự dịch sau khoảng 15 phút.', 503);
  const b = await req.json().catch(() => ({}));
  try {
    const cu = await lanGanNhat();
    if (cu && cu.status !== 'completed') return json({ ok: true, dangChay: true, run: cu });
    const inputs = { dich_lai_loi: b.dichLaiLoi === true ? 'true' : 'false' }; // GitHub nhận giá trị dạng chữ, tự đổi sang boolean
    const slug = String(b.slug || '').trim();
    if (/^[a-z0-9-]{1,100}$/.test(slug)) inputs.slug = slug;
    const r = await gh('/dispatches', { method: 'POST', body: JSON.stringify({ ref: 'main', inputs }) });
    if (!r.ok) return fail(await ghLoi(r), 502);
    return json({ ok: true, batDau: new Date().toISOString() });
  } catch (e) { return fail(e.message || 'Chưa gọi được GitHub', 502); }
}
