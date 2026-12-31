// Cờ vua hai em chơi qua mạng, trong mục Thử thách (thầy yêu cầu 31/12/2026). Dùng ở app/api/co-vua.
// - Một em Tạo bàn; sảnh hiện các bàn đang chờ (mọi khối), chạm là vào và ván bắt đầu ngay. Bốc ngẫu nhiên ai cầm quân trắng.
// - Máy chủ kiểm tra từng nước đi, giữ đồng hồ (mỗi em 10 phút, mỗi nước cộng 5 giây) và phân thắng thua.
// - Không có Realtime: máy mỗi em hỏi trạng thái vài giây một lần. 5 giây cộng thêm bù cho độ trễ này.
// - Chỉ để vui: không cộng Quả Cherry vàng, không tính điểm bậc. Bạn chơi chỉ thấy biệt danh của nhau, không có ô gõ chữ.
import { randomUUID } from 'node:crypto';
import { cvDung, cvViet, cvTroi } from './co-vua-luat.js';
import { theCua, CHU_VANG, PING_GHI, MOI_PHONG, MOI_10P, MOI_NHAC } from './phong.js';
import { tenTam } from './xep-hang.js';
import { sendTo } from './push-core.mjs';

export const GIO = 600000;     // mỗi em 10 phút
export const CONG = 5000;      // mỗi nước đi được cộng 5 giây
export const NGOI = 5000;      // vào bàn rồi 5 giây sau đồng hồ mới chạy
export const VANG = 90000;     // rời bàn cờ quá 90 giây thì thua
export const HOA_CACH = 10;    // xin hòa lại sau ít nhất 10 nước (tính cả hai bên)
const loi = m => Object.assign(new Error(m), { tran: true });
const ms = s => Date.parse(s || '') || 0;
const iso = t => new Date(t).toISOString();
const kia = v => (v === 'chu' ? 'khach' : 'chu');
const vai = (R, acc) => (R.chu === acc.id ? 'chu' : R.khach === acc.id ? 'khach' : null);
const mau = (R, v) => ((v === 'chu') === !!R.chu_trang ? 'w' : 'b');
const cua = (R, m) => (mau(R, 'chu') === m ? 'chu' : 'khach'); // quân màu m là của ai
const luot = R => (R.so % 2 ? 'b' : 'w');
const doc = async (db, id) => (await db.from('ltt_co_vua').select('*').eq('id', String(id || '')).maybeSingle()).data;
const hocSinh = acc => { if (acc.role !== 'student') throw loi('Chơi qua mạng chỉ dành cho học sinh.'); };

async function banMo(db, acc) {
  const out = [];
  for (const cot of ['chu', 'khach']) {
    const { data } = await db.from('ltt_co_vua').select('*').eq(cot, acc.id).in('tt', ['cho', 'dang']);
    out.push(...(data || []));
  }
  return out;
}
const dongCho = (db, acc) => db.from('ltt_co_vua').update({ tt: 'huy' }).eq('chu', acc.id).eq('tt', 'cho');

// Ván đang chơi dở của em (nếu đã quá giờ hay bạn đã bỏ thì chốt luôn)
async function vanDo(db, acc, now) {
  for (const R of await banMo(db, acc)) if (R.tt === 'dang' && (await xet(db, R, now)).tt === 'dang') return R.id;
  return null;
}

export async function sanh(db, acc, now = Date.now(), lan = true) {
  const { data } = await db.from('ltt_co_vua').select('id,chu,chu_the,ping_chu,tao,moi,rieng').eq('tt', 'cho');
  const song = [], chet = [];
  for (const R of data || []) (now - ms(R.ping_chu || R.tao) < CHU_VANG ? song : chet).push(R);
  if (chet.length) await db.from('ltt_co_vua').update({ tt: 'huy' }).in('id', chet.map(R => R.id)).eq('tt', 'cho');
  const moi = R => R.rieng === acc.id || (Array.isArray(R.moi) && R.moi.some(x => x && x.id === acc.id));
  const ds = song.filter(R => R.chu !== acc.id && (!R.rieng || R.rieng === acc.id))
    .sort((a, b) => moi(b) - moi(a) || ms(b.tao) - ms(a.tao)).slice(0, 30).map(R => ({ id: R.id, chu: R.chu_the, ...(moi(R) ? { moi: 1 } : {}) }));
  if (!lan) return { ds };
  // lần đầu mở sảnh: ván đang chơi dở để vào lại, và số ván thắng / hòa / thua
  const cuaEm = await vanDo(db, acc, now), tk = { w: 0, d: 0, l: 0 };
  for (const v of ['chu', 'khach']) {
    const { data: X } = await db.from('ltt_co_vua').select('kq').eq(v, acc.id).eq('tt', 'xong');
    for (const x of X || []) if (x.kq) tk[x.kq === 'hoa' ? 'd' : x.kq === v ? 'w' : 'l']++;
  }
  return { ds, cua: cuaEm, tk };
}

export async function tao(db, acc, now = Date.now(), rand = Math.random) {
  hocSinh(acc);
  const dang = await vanDo(db, acc, now);
  if (dang) return { id: dang };
  await dongCho(db, acc);
  const id = randomUUID();
  const { error } = await db.from('ltt_co_vua').insert({ id, chu: acc.id, chu_the: await theCua(db, acc.id), chu_trang: rand() < 0.5 ? 1 : 0, ping_chu: iso(now), tao: iso(now) });
  if (error) throw error;
  return { id };
}

export async function vao(db, acc, id, now = Date.now()) {
  hocSinh(acc);
  const R = await doc(db, id);
  if (R && R.tt === 'dang' && vai(R, acc)) return { id: R.id };
  if (!R || R.tt !== 'cho' || now - ms(R.ping_chu || R.tao) >= CHU_VANG || (R.rieng && R.rieng !== acc.id && R.chu !== acc.id)) throw loi('Bàn cờ này không còn nữa.');
  if (R.chu === acc.id) return { id: R.id };
  const dang = await vanDo(db, acc, now);
  if (dang) return { id: dang }; // còn ván đang chơi dở: vào lại ván đó
  await dongCho(db, acc);
  const { data: ok } = await db.from('ltt_co_vua').update({ khach: acc.id, khach_the: await theCua(db, acc.id), tt: 'dang', gio_t: GIO, gio_d: GIO, luc: iso(now + NGOI), ping_khach: iso(now), ping_chu: iso(now) })
    .eq('id', R.id).eq('tt', 'cho').eq('khach', null).select('id');
  if (!ok || !ok.length) throw loi('Bàn này đã đủ hai bạn.');
  return { id: R.id };
}

export async function dong(db, acc, id) { // chủ bàn thôi chờ
  await db.from('ltt_co_vua').update({ tt: 'huy' }).eq('id', String(id || '')).eq('chu', acc.id).eq('tt', 'cho');
  return { ok: true };
}

// Mời một bạn (bạn bè, khối nào cũng được): bạn thấy bàn ở đầu sảnh, và nhận thông báo điện thoại nếu đã bật
export async function moiBan(db, acc, id, banId, now = Date.now(), gui = sendTo) {
  banId = String(banId || '');
  const R = await doc(db, id);
  if (!R || R.chu !== acc.id) throw loi('Chỉ em tạo bàn mới mời bạn được.');
  if (R.tt !== 'cho') throw loi('Bàn này đã đủ hai bạn.');
  if (!banId || banId === acc.id) throw loi('Em chọn một bạn khác nhé.');
  const { data: B } = await db.from('ltt_accounts').select('id,role').eq('id', banId).maybeSingle();
  if (!B || B.role !== 'student') throw loi('Không tìm thấy bạn này.');
  const cu = Array.isArray(R.moi) ? R.moi : [];
  if (cu.some(x => x.id === banId)) return { ok: true, moi: cu.map(x => x.id) };
  if (cu.length >= MOI_PHONG) throw loi(`Mỗi bàn mời tối đa ${MOI_PHONG} bạn.`);
  const { data: gan } = await db.from('ltt_co_vua').select('moi').eq('chu', acc.id).order('tao', { ascending: false }).limit(20);
  const moiGan = (gan || []).flatMap(P => (Array.isArray(P.moi) ? P.moi : [])).filter(x => now - ms(x.at) < MOI_NHAC);
  if (moiGan.length >= MOI_10P) throw loi('Em mời nhiều quá rồi, đợi một lát nhé.');
  const moi = [...cu, { id: banId, at: iso(now) }];
  const { data: ok } = await db.from('ltt_co_vua').update({ moi }).eq('id', R.id).eq('tt', 'cho').select('id');
  if (!ok || !ok.length) throw loi('Bàn này đã đủ hai bạn.');
  if (!moiGan.some(x => x.id === banId)) {
    try {
      const { data: subs } = await db.from('ltt_push_subs').select('endpoint,sub').eq('account_id', banId);
      if (subs && subs.length) await gui(db, subs, { title: 'Cờ vua', body: `${(R.chu_the && R.chu_the.name) || tenTam(acc.id)} mời em chơi cờ vua! Mở app để vào bàn nhé.`, tag: 'moi-co', url: '/?dau=cv-' + R.id });
    } catch (e) { console.error('moi co vua', e); } // không gửi được thì lời mời vẫn hiện ở sảnh
  }
  return { ok: true, moi: moi.map(x => x.id) };
}

// Đồng hồ hai bên tại thời điểm now
function gio(R, now) {
  const g = { w: R.gio_t, b: R.gio_d };
  if (R.tt === 'dang') g[luot(R)] -= Math.max(0, now - ms(R.luc));
  return g;
}
// Ghi kết quả: chỉ khi ván vẫn ở đúng nước này, nên hai lượt gọi chen nhau không đè kết quả của nhau
async function chot(db, R, sua) {
  const { data: ok } = await db.from('ltt_co_vua').update({ hoa_xin: null, ...sua }).eq('id', R.id).eq('tt', 'dang').eq('so', R.so).select('*');
  return ok && ok.length ? ok[0] : (await doc(db, R.id)) || R;
}
// Hết giờ, hoặc rời bàn quá lâu
async function xet(db, R, now) {
  if (R.tt !== 'dang') return R;
  const m = luot(R), g = gio(R, now), het = g[m] <= 0;
  const mat = v => now - ms(R['ping_' + v]) >= VANG, vc = mat('chu'), vk = mat('khach');
  if (!het && !vc && !vk) return R;
  if (R.so < 2) return chot(db, R, { tt: 'huy' }); // chưa ai kịp chơi: không tính
  const dongHo = { gio_t: Math.max(0, g.w), gio_d: Math.max(0, g.b) };
  if (het) {
    const thang = m === 'w' ? 'b' : 'w', hoa = cvTroi(cvDung(R.nuoc).s, thang); // bên kia chỉ còn vua thì hòa
    return chot(db, R, { tt: 'xong', kq: hoa ? 'hoa' : cua(R, thang), ly_do: 'het-gio', ...dongHo });
  }
  if (vc && vk) return chot(db, R, { tt: 'huy' });
  return chot(db, R, { tt: 'xong', kq: vc ? 'khach' : 'chu', ly_do: 'vang', ...dongHo });
}

function xem(R, v, now) {
  const g = gio(R, now), ban = kia(v), xongLai = R.tt === 'xong' && R.lai ? { lai: R.lai } : {};
  return {
    id: R.id, tt: R.tt, now, la: mau(R, v), nuoc: R.nuoc, so: R.so, gio: { w: Math.max(0, g.w), b: Math.max(0, g.b) },
    chay: R.tt === 'dang' ? Math.max(0, ms(R.luc) - now) : 0, // còn bao lâu nữa đồng hồ mới chạy
    em: R[v + '_the'], ban: R[ban + '_the'] || null, ...(R.tt === 'dang' ? { vang: Math.max(0, now - ms(R['ping_' + ban])) } : {}),
    hoa: R.hoa_xin ? (R.hoa_xin === v ? 'em' : 'ban') : null, xinDuoc: R.so - R.hoa_so >= HOA_CACH,
    ...(R.tt === 'xong' ? { kq: R.kq === 'hoa' ? 'hoa' : R.kq === v ? 'thang' : 'thua', ly: R.ly_do } : {}),
    ...(R.tt === 'cho' && v === 'chu' ? { moi: (Array.isArray(R.moi) ? R.moi : []).map(x => x.id), rieng: R.rieng ? 1 : 0 } : {}), ...xongLai,
  };
}

export async function trangThai(db, acc, id, now = Date.now()) {
  let R = await doc(db, id);
  const v = R && vai(R, acc);
  if (!v) return { tt: 'mat' };
  if (R.tt === 'cho' && now - ms(R.ping_chu || R.tao) >= CHU_VANG) { await dong(db, acc, R.id); return { tt: 'huy' }; }
  R = await xet(db, R, now); // xét trước khi ghi "em còn ở đây": rời bàn quá lâu rồi mới quay lại thì đã muộn
  if ((R.tt === 'cho' || R.tt === 'dang') && now - ms(R['ping_' + v]) >= PING_GHI) {
    await db.from('ltt_co_vua').update({ ['ping_' + v]: iso(now) }).eq('id', R.id);
    R = { ...R, ['ping_' + v]: iso(now) };
  }
  return xem(R, v, now);
}

async function vanCuaEm(db, acc, id, now) {
  let R = await doc(db, id);
  const v = R && vai(R, acc);
  if (!v) throw loi('Bàn cờ này không còn nữa.');
  R = await xet(db, R, now);
  return { R, v };
}

// Đi một nước. so: số nước máy em đang thấy, để gửi lại (mạng chập chờn) không đi hai lần
export async function di(db, acc, id, so, nuoc, now = Date.now()) {
  const { R, v } = await vanCuaEm(db, acc, id, now), m = mau(R, v);
  if (R.tt !== 'dang') return xem(R, v, now);
  if (R.so !== Number(so)) return xem(R, v, now); // đã ghi rồi, hoặc máy em chưa cập nhật: trả thế cờ đúng
  if (luot(R) !== m) throw loi('Chưa tới lượt em.');
  const D = cvDung(R.nuoc);
  if (!D.ds.some(x => cvViet(x) === nuoc)) throw loi('Nước đi này không hợp lệ.');
  const day = (R.nuoc ? R.nuoc + ' ' : '') + nuoc, sau = cvDung(day), g = gio(R, now);
  g[m] += CONG;
  const ket = sau.het ? { tt: 'xong', kq: sau.het.thang ? cua(R, sau.het.thang) : 'hoa', ly_do: sau.het.ly } : {};
  // bạn xin hòa mà em đi tiếp là không đồng ý; em tự xin rồi đi thì lời xin vẫn còn
  const S = await chot(db, R, { nuoc: day, so: R.so + 1, gio_t: g.w, gio_d: g.b, luc: iso(now), ['ping_' + v]: iso(now), hoa_xin: R.hoa_xin === v && !sau.het ? v : null, ...ket });
  return xem(S, v, now);
}

export async function thua(db, acc, id, now = Date.now()) {
  const { R, v } = await vanCuaEm(db, acc, id, now);
  if (R.tt !== 'dang') return xem(R, v, now);
  const g = gio(R, now), dongHo = { gio_t: g.w, gio_d: g.b };
  return xem(await chot(db, R, R.so < 2 ? { tt: 'huy' } : { tt: 'xong', kq: kia(v), ly_do: 'thua', ...dongHo }), v, now);
}

// Xin hòa; bạn đang xin mà em cũng bấm thì là đồng ý. khong: từ chối lời xin
export async function hoa(db, acc, id, khong, now = Date.now()) {
  const { R, v } = await vanCuaEm(db, acc, id, now);
  if (R.tt !== 'dang') return xem(R, v, now);
  if (khong) return xem(R.hoa_xin === kia(v) ? await chot(db, R, {}) : R, v, now);
  if (R.hoa_xin === kia(v)) { const g = gio(R, now); return xem(await chot(db, R, { tt: 'xong', kq: 'hoa', ly_do: 'dong-y', gio_t: g.w, gio_d: g.b }), v, now); }
  if (R.hoa_xin === v) return xem(R, v, now);
  if (R.so < 2 || R.so - R.hoa_so < HOA_CACH) throw loi('Em vừa xin hòa rồi, chơi thêm vài nước nhé.');
  return xem(await chot(db, R, { hoa_xin: v, hoa_so: R.so }), v, now);
}

// Đấu lại: em bấm trước mở bàn riêng cho bạn vừa chơi (đổi màu quân), em bấm sau vào đúng bàn đó
export async function dauLai(db, acc, id, now = Date.now()) {
  hocSinh(acc);
  const R = await doc(db, id), v = R && vai(R, acc);
  if (!v || R.tt !== 'xong') throw loi('Ván này chưa xong.');
  if (R.lai) return vao(db, acc, R.lai, now);
  const dang = await vanDo(db, acc, now);
  if (dang) return { id: dang };
  await dongCho(db, acc);
  const lai = randomUUID();
  const { error } = await db.from('ltt_co_vua').insert({ id: lai, chu: acc.id, chu_the: R[v + '_the'], chu_trang: mau(R, v) === 'w' ? 0 : 1, rieng: R[kia(v)], ping_chu: iso(now), tao: iso(now) });
  if (error) throw error;
  const { data: ok } = await db.from('ltt_co_vua').update({ lai }).eq('id', R.id).eq('lai', null).select('id');
  if (ok && ok.length) return { id: lai };
  await dong(db, acc, lai); // hai em bấm cùng lúc: bạn mở bàn trước, em vào bàn của bạn
  return vao(db, acc, (await doc(db, R.id)).lai, now);
}
