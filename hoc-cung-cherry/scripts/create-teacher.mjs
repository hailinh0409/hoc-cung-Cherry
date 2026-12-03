// Tạo (hoặc đổi mật khẩu) tài khoản giáo viên:
//   node --env-file=.env.local scripts/create-teacher.mjs <tên đăng nhập> "<mật khẩu>" "<Họ tên>"   (D1 trên Cloudflare)
//   node scripts/create-teacher.mjs <tên đăng nhập> "<mật khẩu>" "<Họ tên>" --may                       (D1 trên máy)
import { scriptDb } from '../lib/db/script.mjs';
import crypto from 'node:crypto';

const [username, password, name = 'Giáo viên'] = process.argv.slice(2).filter(x => x !== '--may');
if (!username || !password || password.length < 8) {
  console.log('Cách dùng: node --env-file=.env.local scripts/create-teacher.mjs <tên đăng nhập> <mật khẩu ≥ 8 ký tự> "Họ tên"');
  process.exit(1);
}
const salt = crypto.randomBytes(16).toString('hex');
const hash = `scrypt$${salt}$${crypto.scryptSync(password, salt, 32, { N: 16384, r: 8, p: 1 }).toString('hex')}`;
const db = await scriptDb();
const u = username.trim().toLowerCase();
const { data: old } = await db.from('ltt_accounts').select('id').eq('username', u).maybeSingle();
const row = { role: 'teacher', username: u, name, name_norm: name.toLowerCase(), name_plain: name.toLowerCase(), secret_hash: hash, is_default: false, mon: ['toan', 'anh'] };
const { error } = old ? await db.from('ltt_accounts').update(row).eq('id', old.id) : await db.from('ltt_accounts').insert(row);
if (error) { console.error('Lỗi:', error.message); process.exit(1); }
console.log(`${old ? 'Đã đổi mật khẩu' : 'Đã tạo'} tài khoản giáo viên "${u}".`);
