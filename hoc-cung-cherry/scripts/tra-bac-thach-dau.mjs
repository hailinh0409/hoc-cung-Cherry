// Trả lại bậc Thách Đấu cho em bị tụt vì một trận thoát giữa chừng / tắt app (thầy giao 15/12/2026).
// Mặc định CHỈ LIỆT KÊ các trận tụt khỏi Thách Đấu trong N ngày gần đây (không ghi gì).
//   node scripts/tra-bac-thach-dau.mjs [--ngay 14]
//   node scripts/tra-bac-thach-dau.mjs --tran <mã trận> --that     sao lưu hồ sơ (ltt_sao_luu) rồi trả bậc Thách Đấu,
//                                                                  thanh như trước trận đó, lịch sử phong độ giữ nguyên.
import { scriptExec } from '../lib/db/script.mjs';
import { taoDb } from '../lib/db/d1.js';
import { ghiHoSo } from '../lib/ho-so.js';
import { TOP, TIER_LP } from '../lib/rank.js';

const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : ''; };
const ngay = Math.max(1, Math.min(60, +arg('--ngay') || 14)), tranId = arg('--tran'), that = process.argv.includes('--that');
const exec = await scriptExec().catch(e => { console.error(e.message); process.exit(1); });
const db = taoDb(exec);
const tu = new Date(Date.now() - ngay * 864e5).toISOString();
const rows = await exec(`SELECT t.id, t.account_id, t.started_at, t.tot, t.result, a.name, a.khoi, p.data FROM ltt_tran t
  JOIN ltt_accounts a ON a.id = t.account_id LEFT JOIN ltt_players p ON p.account_id = t.account_id
  WHERE t.kind = 'rank' AND t.tier = ? AND t.done = 1 AND t.started_at >= ? ORDER BY t.started_at`, [TOP, tu]);
const tut = rows.map(r => ({ ...r, R: JSON.parse(r.result || '{}'), P: JSON.parse(r.data || '{}') })).filter(r => r.R.tier < TOP);
console.log(`Trận tụt khỏi Thách Đấu trong ${ngay} ngày: ${tut.length}`);
for (const r of tut) console.log([r.id, r.name, 'khối ' + r.khoi, r.started_at, `${r.R.nOk}/${r.R.n} câu đúng`, r.R.tre ? 'TẮT APP/NỘP TRỄ' : '',
  `${r.R.giay}s/${r.tot}s`, `thanh ${r.R.lp - r.R.d}→${r.R.lp}`, `bậc hiện tại ${r.P.tier}`].join(' | '));
if (!tranId) process.exit(0);
const r = tut.find(x => x.id === tranId);
if (!r) { console.error('Không thấy trận tụt bậc ' + tranId); process.exit(1); }
const lp = Math.max(TIER_LP[TOP], r.R.lp - r.R.d);
console.log(`${that ? 'Trả' : 'Sẽ trả'} ${r.name}: bậc Thách Đấu, thanh ${lp}.`);
if (!that) process.exit(0);
await exec(`CREATE TABLE IF NOT EXISTS ltt_sao_luu (dot TEXT NOT NULL, account_id TEXT NOT NULL, data TEXT, saved_at TEXT, at TEXT NOT NULL,
  PRIMARY KEY (dot, account_id))`);
const [sl] = await exec('SELECT data, saved_at FROM ltt_players WHERE account_id = ?', [r.account_id]);
await exec('INSERT OR REPLACE INTO ltt_sao_luu (dot, account_id, data, saved_at, at) VALUES (?, ?, ?, ?, ?)',
  ['tra-bac-' + tranId.slice(0, 12), r.account_id, sl?.data || null, sl?.saved_at || null, new Date().toISOString()]);
await ghiHoSo(db, r.account_id, cu => ({ ...(cu || {}), tier: TOP, lp: Math.max(lp, (cu || {}).lp || 0), shield: 0 }));
console.log('Đã trả bậc. Bản sao lưu: ltt_sao_luu dot=tra-bac-' + tranId.slice(0, 12));
