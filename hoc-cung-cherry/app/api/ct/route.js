import { veCongThuc, CT_TOI_DA, CT_DAI_TOI_DA } from '@/lib/cong-thuc';
import { getAccount, json, fail } from '@/lib/session';

// Dựng công thức cho app (02/12/2026; client/ct-gia.js gửi, lib/cong-thuc.js dựng). Chỉ cho người đã đăng nhập,
// mỗi lần tối đa CT_TOI_DA công thức, mỗi công thức tối đa CT_DAI_TOI_DA kí tự.
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req) {
  if (!(await getAccount())) return fail('Chưa đăng nhập', 401);
  const { ds, co } = await req.json().catch(() => ({}));
  if (!Array.isArray(ds) || ds.length > CT_TOI_DA || ds.some(k => typeof k !== 'string' || k.length > CT_DAI_TOI_DA + 1)) return fail('Danh sách công thức không hợp lệ');
  // co: nét chữ app đã có (tối đa 20000 id ngắn), sai dạng thì bỏ qua
  const net = Array.isArray(co) && co.length <= 20000 ? co.filter(x => typeof x === 'string' && x.length < 60) : [];
  return json(await veCongThuc(ds, net));
}
