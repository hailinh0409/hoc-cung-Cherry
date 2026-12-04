import { adminExec } from '@/lib/db/admin';
import { dangThi } from '@/lib/dang-thi';
import { needTeacher, json, fail } from '@/lib/session';

// Số em đang thi đấu, số cặp đang đối kháng (lib/dang-thi.js), chỉ giáo viên: trang chủ của thầy.
export async function GET() {
  if (!(await needTeacher())) return fail('Chỉ giáo viên', 403);
  return json(await dangThi(adminExec()));
}
