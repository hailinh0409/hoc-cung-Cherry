#!/usr/bin/env node
// Đẩy file .tex lên app Học cùng Cherry (cơ sở dữ liệu D1 trên Cloudflare) từ BẤT KỲ project nào.
// Dùng đúng bộ đọc LaTeX và lệnh nạp của app, lấy từ nhánh main mới nhất (không phụ thuộc nhánh đang mở trên máy).
//
//   node nap.mjs kiemtra <file.tex ...>          kiểm tra cú pháp bằng bộ đọc của app (không cần mạng tới D1)
//   node nap.mjs thu     <file.tex ...>          chạy thử: báo SẼ TẠO MỚI / SẼ CẬP NHẬT, không ghi
//   node nap.mjs day     <file.tex ...> [--ep]   ghi thật (bài mới luôn ở trạng thái nháp)
//   node nap.mjs xem --khoi 10 [--phan on-tap]   liệt kê chủ đề đang có trên app (đếm câu theo mức/dạng)
//   node nap.mjs keo --khoi 10 [--phan on-tap] --ra <thư mục>   kéo bản mới nhất về để sửa
//
// Repo app: biến môi trường CHERRY_REPO, mặc định D:/hoc-cung-cherry-moi.
// Quyền ghi D1: dùng CF_ACCOUNT_ID / CF_D1_ID / CF_API_TOKEN nếu có; không có thì dùng phiên `wrangler login` trên máy.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync, rmSync, mkdirSync, cpSync } from 'node:fs';
import { tmpdir, homedir } from 'node:os';
import { join, resolve } from 'node:path';

const REPO = process.env.CHERRY_REPO || 'D:/hoc-cung-cherry-moi';
const [cmd, ...rest] = process.argv.slice(2);
const LENH = { kiemtra: 'kiemtra', thu: 'day', day: 'day', xem: 'thongke', keo: 'keo' };
if (!LENH[cmd]) { console.log('Lệnh: kiemtra | thu | day | xem | keo  (xem đầu file nap.mjs)'); process.exit(1); }
if (!existsSync(join(REPO, '.git'))) { console.error(`Không thấy repo app ở ${REPO}. Đặt CHERRY_REPO=<thư mục repo hoc-cung-Cherry>.`); process.exit(1); }

const sh = (file, args, opt = {}) => execFileSync(file, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...opt });

// 1. Lấy bộ đọc + lệnh nạp từ origin/main mới nhất vào một thư mục tạm.
try { sh('git', ['-C', REPO, 'fetch', '-q', 'origin', 'main']); }
catch { console.error('(Không tải được main mới nhất, dùng bản origin/main đã có trên máy.)'); }
const tam = mkdtempSync(join(tmpdir(), 'cherry-nap-'));
const tar = join(tam, 'main.tar');
sh('git', ['-C', REPO, 'archive', '-o', tar, 'origin/main', 'hoc-cung-cherry/lib', 'hoc-cung-cherry/scripts/ngan-hang.mjs', 'hoc-cung-cherry/package.json', 'hoc-cung-cherry/wrangler.jsonc']);
sh('tar', ['-xf', 'main.tar'], { cwd: tam }); // đường dẫn tương đối: tar của Git Bash hiểu "C:" là tên máy
const APP = join(tam, 'hoc-cung-cherry');
const ban = sh('git', ['-C', REPO, 'log', '-1', '--format=%h %s', 'origin/main']).trim();

// 2. Đường dẫn file: đổi thành tuyệt đối (script chạy trong thư mục tạm).
const args = [];
let ra = null;
for (let i = 0; i < rest.length; i++) {
  const a = rest[i];
  if (a === '--ra') { ra = resolve(rest[++i]); continue; }
  if (a === '--khoi' || a === '--phan') { args.push(a, rest[++i]); continue; }
  args.push(a.startsWith('--') ? a : resolve(a));
}
if (cmd === 'thu') args.push('--thu');

// 3. Quyền ghi D1.
const env = { ...process.env };
if (cmd !== 'kiemtra' && !(env.CF_ACCOUNT_ID && env.CF_D1_ID && env.CF_API_TOKEN)) {
  const wr = readFileSync(join(APP, 'wrangler.jsonc'), 'utf8');
  const d1 = wr.match(/"database_name":\s*"cherry"[^}]*"database_id":\s*"([0-9a-f-]{36})"/);
  // `wrangler whoami` gọi API nên tự làm mới phiên đăng nhập nếu đã hết hạn.
  const who = spawnSync('npx', ['--yes', 'wrangler', 'whoami'], { cwd: join(REPO, 'hoc-cung-cherry'), encoding: 'utf8', shell: true });
  const acc = (who.stdout || '').match(/│\s*[^│]*│\s*([0-9a-f]{32})\s*│/);
  const cfgs = [process.env.WRANGLER_CONFIG,
    join(process.env.APPDATA || '', 'xdg.config', '.wrangler', 'config', 'default.toml'),
    join(homedir(), '.config', '.wrangler', 'config', 'default.toml'),
    join(homedir(), 'Library', 'Preferences', '.wrangler', 'config', 'default.toml'),
    join(homedir(), '.wrangler', 'config', 'default.toml')].filter(Boolean);
  const cfg = cfgs.find(existsSync);
  const tok = cfg && readFileSync(cfg, 'utf8').match(/^oauth_token\s*=\s*"([^"]+)"/m);
  if (!d1 || !acc || !tok) {
    console.error('Chưa có quyền ghi D1. Thầy chạy một lần trong thư mục repo: `npx wrangler login` (đăng nhập Cloudflare), rồi chạy lại.');
    rmSync(tam, { recursive: true, force: true }); process.exit(1);
  }
  Object.assign(env, { CF_ACCOUNT_ID: acc[1], CF_D1_ID: d1[1], CF_API_TOKEN: tok[1] });
}

// 4. Chạy lệnh nạp của app.
console.log(`Bộ đọc của app: main ${ban}`);
const r = spawnSync(process.execPath, ['--no-warnings', join(APP, 'scripts', 'ngan-hang.mjs'), LENH[cmd], ...args], { cwd: APP, env, stdio: 'inherit' });
if (cmd === 'thu') console.log('(Chạy thử: CHƯA ghi gì lên app. "đã ghi" ở trên là số chủ đề sẽ ghi khi chạy `day`.)');
if (cmd === 'keo' && r.status === 0) {
  const dich = ra || resolve('cherry-keo');
  mkdirSync(dich, { recursive: true });
  cpSync(join(APP, 'ngan-hang'), dich, { recursive: true });
  console.log(`Đã chép bản kéo về: ${dich}`);
}
rmSync(tam, { recursive: true, force: true });
process.exit(r.status ?? 1);
