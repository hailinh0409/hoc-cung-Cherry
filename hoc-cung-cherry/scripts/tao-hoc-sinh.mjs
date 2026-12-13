// Tạo hàng loạt tài khoản học sinh từ danh sách họ tên (mỗi dòng một em), giống nút "Thêm học sinh" của thầy
// (app/api/admin/accounts: đăng nhập bằng họ tên, mật khẩu mặc định 0000, lần đầu vào app em tự đổi).
// Mặc định CHỈ KIỂM TRA trùng tên (không ghi gì). Thêm --that để tạo thật.
//   node --env-file=.env.local scripts/tao-hoc-sinh.mjs <file danh sách> --khoi 7 --mon anh          kiểm tra
//   node --env-file=.env.local scripts/tao-hoc-sinh.mjs <file danh sách> --khoi 7 --mon anh --that   tạo
//   --mon: toan | anh | toan,anh. --may: D1 trên máy.
//   --them-mon (cùng --that): em trùng ĐÚNG họ tên có dấu, CÙNG khối, đúng một tài khoản thì thêm môn vào tài khoản cũ (không tạo mới).
// Em trùng họ tên (có dấu hoặc không dấu) với tài khoản đang dùng ở BẤT KỲ khối nào thì KHÔNG tạo, chỉ báo để thầy quyết
// (có thể em đã có tài khoản Toán, chỉ cần thêm môn ở trang giáo viên).
import { readFileSync } from 'node:fs';
import crypto from 'node:crypto';
import { scriptExec } from '../lib/db/script.mjs';
import { taoDb } from '../lib/db/d1.js';

const normName = s => String(s || '').normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim();
const plainName = s => normName(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
const cleanName = s => String(s || '').normalize('NFC').replace(/\s+/g, ' ').trim();
const hash0000 = () => { const salt = crypto.randomBytes(16).toString('hex'); return `scrypt$${salt}$${crypto.scryptSync('0000', salt, 32, { N: 16384, r: 8, p: 1 }).toString('hex')}`; };

const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : ''; };
const file = process.argv[2], khoi = arg('--khoi'), that = process.argv.includes('--that');
const mon = (arg('--mon') || 'toan').split(',').filter(m => ['toan', 'anh'].includes(m));
if (!file || !/^(6|7|8|9|1[0-2])$/.test(khoi) || !mon.length) { console.error('Cách dùng: node scripts/tao-hoc-sinh.mjs <file> --khoi 7 --mon anh [--that]'); process.exit(1); }
const ten = [...new Set(readFileSync(file, 'utf8').split(/\r?\n/).map(cleanName).filter(Boolean))];

const exec = await scriptExec().catch(e => { console.error(e.message); process.exit(1); });
const db = taoDb(exec);
const cu = await exec("SELECT name, name_norm, name_plain, khoi, mon FROM ltt_accounts WHERE role = 'student' AND active = 1");
const themMon = process.argv.includes('--them-mon');
const moi = [], trung = [], them = [];
for (const t of ten) {
  const m = cu.filter(a => a.name_norm === normName(t) || a.name_plain === plainName(t));
  const dung = cu.filter(a => a.name_norm === normName(t) && a.khoi === khoi);
  if (themMon && dung.length === 1) { const mc = Array.isArray(dung[0].mon) ? dung[0].mon : JSON.parse(dung[0].mon || '["toan"]'); if (mon.some(x => !mc.includes(x))) them.push({ t, mc }); else trung.push(`${t}  ←  đã có đủ môn`); continue; }
  if (m.length) trung.push(`${t}  ←  đã có: ${m.map(a => `${a.name} (khối ${a.khoi}, môn ${a.mon})`).join('; ')}`);
  else moi.push(t);
}
console.log(`Danh sách ${ten.length} em, khối ${khoi}, môn ${mon.join('+')}.`);
console.log(`\nTRÙNG TÊN (${trung.length}), không tạo:`); trung.forEach(x => console.log('  ' + x));
console.log(`\nSẼ THÊM MÔN (${them.length}):`); them.forEach(x => console.log(`  ${x.t} (${x.mc.join('+')} → +${mon.join('+')})`));
console.log(`\nSẼ TẠO (${moi.length}):`); moi.forEach(x => console.log('  ' + x));
if (!that) { console.log('\nChỉ kiểm tra. Thêm --that để tạo.'); process.exit(0); }
let n = 0;
for (const name of moi) {
  const { error } = await db.from('ltt_accounts').insert({ role: 'student', name, name_norm: normName(name), name_plain: plainName(name), khoi, mon, secret_hash: hash0000(), is_default: true });
  if (error) console.error('Lỗi tạo ' + name + ': ' + error.message); else n++;
}
let k = 0;
for (const { t, mc } of them) {
  await exec("UPDATE ltt_accounts SET mon = ? WHERE role = 'student' AND active = 1 AND khoi = ? AND name_norm = ?", [JSON.stringify([...new Set([...mc, ...mon])]), khoi, normName(t)]);
  k++;
}
if (them.length) console.log(`\nĐã thêm môn cho ${k}/${them.length} tài khoản.`);
console.log(`\nĐã tạo ${n}/${moi.length} tài khoản (mật khẩu 0000).`);
