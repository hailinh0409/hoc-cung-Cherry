import 'server-only';
import crypto from 'node:crypto';
import { admin } from './db/admin';
import { figBlocks, figRows } from './figcode';
import { cannhoRefs } from './cannho.js';
import { tomTat, dauBai } from './tom-tat.js';

const ST = { draft: 'nhap', published: 'giao', hidden: 'an' }, TS = { nhap: 'draft', giao: 'published', an: 'hidden' };
export const SPECIAL_TOPIC = 'chuyen-toan';
export const toStatus = s => TS[s];
const sha1 = c => crypto.createHash('sha1').update(c, 'utf8').digest('hex');

// Tóm tắt bài (lib/tom-tat.js) nhớ theo mã bài + lần sửa
const TOM = new Map();
const tomCua = t => {
  const k = t.id + '|' + (t.updated_at || '') + '|' + (t.source || '').length;
  let v = TOM.get(k);
  if (!v) { if (TOM.size > 3000) TOM.clear(); v = tomTat(t.source); TOM.set(k, v); }
  return v;
};

// Chủ đề theo định dạng giao diện dùng; học sinh chỉ nhận chủ đề đã duyệt
// khoi: khối của học sinh. Học sinh chỉ nhận bài của khối mình (cộng Chuyên Toán nếu được mở); giáo viên nhận tất cả.
// daCo: tập dấu (dauBai) các bài máy học sinh đã lưu; bài trùng dấu thì không gửi chữ (máy dùng bản đã lưu).
export async function loadTopics(teacher, knownVersion = '', specialAccess = teacher, khoi = '', daCo = null) {
  let manifest = admin().from('ltt_topics').select('id,updated_at,chuong,grade');
  if (!teacher) manifest = manifest.eq('status','published');
  // Mốc thay đổi của hình đã dịch: hình được dịch sau khi bài lưu (GitHub Actions), nên phiên bản phải tính cả hình.
  // Nhờ vậy máy học sinh chỉ tải lại bài khi bài hoặc hình thật sự đổi (trước đây tải lại cả kho 15 phút một lần).
  const [{ data: rows, error }, { data: figRow }, { count: figCount }] = await Promise.all([
    manifest,
    admin().from('ltt_figures').select('updated_at').order('updated_at', { ascending: false, nullsFirst: false }).limit(1).maybeSingle(),
    admin().from('ltt_figures').select('hash', { count: 'exact', head: true }),
  ]);
  if (error) throw error;
  const ownGrade = !teacher && khoi ? String(khoi) : '';
  const allowed = row => row.chuong === SPECIAL_TOPIC ? specialAccess : (!ownGrade || String(row.grade) === ownGrade);
  const visibleRows = (rows || []).filter(allowed);
  const figStamp = [figRow?.updated_at || '', figCount ?? ''];
  const topicVersion = rows && rows.length < 1000 && visibleRows.every(r => r.updated_at)
    ? sha1(JSON.stringify([teacher, specialAccess, ownGrade, figStamp, visibleRows.map(r => [r.id, r.updated_at]).sort()])) : '';
  if (topicVersion && topicVersion === knownVersion) return { topicVersion };
  let q = admin().from('ltt_topics').select('id,slug,title,grade,status,source,sort,nguon,phan,chuong,created_at,updated_at' + (teacher ? ',ban_truoc' : ''));
  if (!teacher) q = q.eq('status', 'published');
  const { data, error: readError } = await q;
  if (readError) throw readError;
  const topics = (data || []).filter(allowed).map(t => {
    const capnhat = t.updated_at || '', co = !!(daCo && capnhat && daCo.has(dauBai(t.slug, capnhat)));
    return { id: t.slug, uid: t.id, khoi: t.chuong === SPECIAL_TOPIC ? SPECIAL_TOPIC : t.grade, phan: t.phan || 'dai-so', chuong: t.chuong || '', title: t.title,
      ...(co ? { daCo: 1 } : { text: t.source }), tom: tomCua(t),
      trangthai: ST[t.status] || 'nhap', thutu: t.sort || 0, nguon: t.nguon || '', tao: t.created_at || '', capnhat, ...(teacher ? { banTruoc: t.ban_truoc || '' } : {}) };
  });
  const cannho = cannhoRefs((data || []).filter(allowed).map(t => ({ text: t.source })), data || []);
  const blocks = [...new Set([...(data || []).filter(allowed).flatMap(t => figBlocks(t.source)), ...Object.values(cannho).flatMap(r => figBlocks(r.tex))])];
  const figs = {};
  if (blocks.length) {
    const hs = Object.fromEntries(blocks.map(b => [sha1(b), b]));
    for (const r of await figRows(admin(), Object.keys(hs))) if (!r.error) figs[hs[r.hash]] = r.hash;
  }
  return { topics, figs, topicVersion, cannho };
}
