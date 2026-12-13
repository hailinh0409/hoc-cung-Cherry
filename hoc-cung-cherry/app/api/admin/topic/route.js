import { admin } from '@/lib/db/admin';
import { needTeacher, json, fail } from '@/lib/session';
import { toStatus, SPECIAL_TOPIC } from '@/lib/topics';
import { errorText, parseBank, congThucLoi } from '@/lib/latex';
import { inspectChatSource, replaceChatBlock } from '@/lib/chat-source';
import { plainName } from '@/lib/names';

const PHAN = ['dai-so', 'hinh-hoc', 'thong-ke', 'on-tap', 'thi-dau', 'bai-mau', 'chuyen-de', 'anh']; // anh: Unit môn Tiếng Anh (12/12/2026, chuong = a<khối>-u<số Unit>, client/anh.js); // chuyen-de: Chuyên đề của khu Chuyên Toán (12/12/2026, câu trích từ đề thi thật); thi-dau: Kho Thi đấu theo chương, bai-mau: Bài mẫu theo chương; cả hai có chuong = k<khối>-c<số chương>
const slugify = s => plainName(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'chu-de';
function specialExamError(text, publishing = false) {
  const { levels, errors } = parseBank(text);
  const questions = levels.flatMap(level => level.qs);
  if (questions.some(question => question.type !== 'extl')) return 'Khu Chuyên Toán chỉ nhận câu tự luận.';
  if (errors.length) return 'Đề Chuyên Toán có lỗi LaTeX. Thầy kiểm tra lại nội dung.';
  // Thẻ Phương pháp của chuyên đề (đề mã 0, vd NN0; client/chuyen-toan.js) chỉ có khối lythuyet, không có câu
  if (publishing && !questions.length && !/\\begin\{lythuyet\}/.test(text)) return 'Cần ít nhất một câu tự luận trước khi duyệt.';
  return '';
}
// Công thức lệch ($ thiếu/thừa, ngoặc {} không cân) làm học sinh thấy nguyên mã LaTeX (10/12/2026).
// Chặn khi bản lưu có thêm công thức lệch so với bản cũ (bản cũ đã lệch sẵn vẫn lưu được để sửa dần).
function congThucMoi(text, cu = '') {
  const loi = congThucLoi(text);
  if (loi.length <= congThucLoi(cu).length) return '';
  return 'Công thức bị lệch, học sinh sẽ thấy nguyên mã LaTeX. Thầy sửa giúp:\n' + loi.slice(0, 5).map(e => `Dòng ${e.line}: ${e.msg}`).join('\n');
}
const sameTime = (a, b) => Date.parse(a || 0) === Date.parse(b || 0);

// Sửa chủ đề: nội dung LaTeX (lưu bản trước để hoàn tác), trạng thái, phần, chương, thứ tự.
// action 'create': tạo chủ đề mới (luôn ở trạng thái nháp), dùng cho "Tạo đề ôn tập mới" trong Ngân hàng câu hỏi
// và nút "Dán bài mới" trên bản đồ (gửi kèm text, chuong = mã bài, nguon).
// base: thời điểm sửa gần nhất mà giao diện đang có; nếu chủ đề đã bị sửa ở nơi khác thì từ chối để không ghi đè.
export async function POST(req) {
  if (!(await needTeacher())) return fail('Chỉ giáo viên', 403);
  const b = await req.json().catch(() => ({}));
  const db = admin();

  if (b.action === 'create') {
    const title = String(b.title || '').replace(/\s+/g, ' ').trim().slice(0, 120), grade = String(b.khoi || '');
    const special = grade === SPECIAL_TOPIC;
    const phan = special ? (b.phan === 'chuyen-de' ? 'chuyen-de' : 'on-tap') : (PHAN.includes(b.phan) && b.phan !== 'chuyen-de' ? b.phan : 'on-tap');
    if (!title || (!special && !/^(6|7|8|9|1[0-2])$/.test(grade))) return fail('Thiếu tên hoặc khối');
    const chuong = special ? SPECIAL_TOPIC : phan === 'on-tap' ? null : (String(b.chuong || '').trim() || null);
    if (phan === 'thi-dau' && !new RegExp(`^k${grade}-c\\d+$`).test(chuong || '')) return fail('Kho Thi đấu cần chọn chương');
    if (phan === 'bai-mau' && !new RegExp(`^k${grade}-c\\d+$`).test(chuong || '')) return fail('Bài mẫu cần chọn chương');
    if (phan === 'anh' && !new RegExp(`^a${grade}-(u|de)\\d+$`).test(chuong || '')) return fail('Tiếng Anh cần mã dạng a<khối>-u<số> (Unit) hoặc a<khối>-de<số> (đề ôn tập)');
    const code = phan === 'anh' ? 'anh-' + chuong.replace(/^a\d+-/, '') + '-' : chuong && /^k\d+-[a-z0-9-]+$/.test(chuong) ? chuong.replace(/^k\d+-/, '') + '-' + (phan === 'bai-mau' ? 'mau-' : '') : '';
    const sl = slugify(title), base = `lop${grade}-${code}${phan === 'on-tap' && !/^de-/.test(sl) ? 'de-' : ''}${sl}`.slice(0, 80);
    // Không dùng LIKE: D1 trên Cloudflare giới hạn mẫu LIKE 50 byte, tên dài thì truy vấn lỗi và slug bị trùng (10/12/2026).
    let slug = base;
    for (let i = 2; i < 100; i++) {
      const { data: dung, error: e } = await db.from('ltt_topics').select('id').eq('slug', slug).maybeSingle();
      if (e) return fail('Chưa tạo được: ' + e.message, 500);
      if (!dung) break;
      slug = `${base}-${i}`;
    }
    const text = typeof b.text === 'string' && b.text.trim() ? b.text : `\\chude{${title.replace(/[{}\\]/g, '')}}\n\n\\man{1}{${phan === 'on-tap' ? 'Đề' : 'Nhận biết'}}\n`;
    { const m = congThucMoi(text); if (m) return fail(m); }
    if (chuong === SPECIAL_TOPIC && !special) return fail('Hãy tạo đề từ khu Chuyên Toán.');
    if (special) {
      const message = specialExamError(text);
      if (message) return fail(message);
    }
    // Dùng mã khu vực ở cột chuong để giữ kiểu và giá trị grade tương thích với cơ sở dữ liệu hiện có.
    const { error } = await db.from('ltt_topics').insert({ slug, title, grade: special ? '9' : grade, status: 'draft', source: text, sort: Math.floor(Number(b.thutu) || 0), nguon: String(b.nguon || '').trim().slice(0, 60) || 'Ngân hàng câu hỏi (giáo viên)', phan, chuong });
    return error ? fail('Chưa tạo được: ' + error.message, 500) : json({ ok: true, id: slug });
  }

  const { data: t } = await db.from('ltt_topics').select('id,source,updated_at,chuong,status,phan,nguon').eq('slug', String(b.id || '')).maybeSingle();
  if (!t) return fail('Không tìm thấy chủ đề', 404);
  // Bản thử chỉ thầy thấy → cho học sinh dùng (thầy chốt 09/12/2026): chủ đề nháp cùng mã bài với một chủ đề đang giao.
  // Nội dung bản nháp ghi đè lên chủ đề đang giao (giữ id, slug nên giữ tiến độ học sinh theo số trạm, bài đã giao), bản cũ lưu ở
  // ban_truoc để hoàn tác; rồi xóa bản nháp. Chỉ làm khi đúng một chủ đề đang giao cùng mã bài, cùng khối.
  if (b.action === 'thay') {
    // 10/12/2026: bản thử lỡ "Duyệt cho học sinh" thành hai bài đang giao trùng mã bài: cho gộp vào bài cũ như bản nháp.
    const trung = t.status === 'published' && /^Bản thử/.test(String(t.nguon || ''));
    if (t.status === 'published' && !trung) return fail('Bản này đang giao cho học sinh rồi');
    if (!t.chuong || t.phan === 'on-tap') return fail('Bản này chưa gắn với bài nào trên bản đồ');
    const { data: me } = await db.from('ltt_topics').select('grade').eq('id', t.id).maybeSingle();
    const { data: ds } = await db.from('ltt_topics').select('id,source,grade').eq('chuong', t.chuong).eq('status', 'published');
    const cu = (ds || []).filter(x => x.id !== t.id && String(x.grade) === String(me && me.grade));
    if (cu.length !== 1) return fail(cu.length ? 'Bài này có nhiều chủ đề đang giao, thầy chọn tay giúp nhé' : 'Chưa có chủ đề nào đang giao ở bài này: thầy bấm Duyệt cho học sinh');
    const P = parseBank(t.source);
    if (P.errors.length) return fail('Bản này còn lỗi LaTeX, thầy sửa trước khi giao');
    const now = new Date().toISOString(), m = String(t.source).match(/\\chude\s*\{([^}]*)\}/);
    const { error } = await db.from('ltt_topics').update({ source: t.source, ban_truoc: cu[0].source, updated_at: now, ...(m && m[1].trim() ? { title: m[1].trim() } : {}) }).eq('id', cu[0].id);
    if (error) return fail('Chưa thay được', 500);
    await db.from('ltt_assignments').delete().eq('topic_id', t.id);
    await db.from('ltt_topics').delete().eq('id', t.id);
    return json({ ok: true });
  }
  // Xóa hẳn đề ôn tập (04/12/2026): chỉ đề nháp/đã ẩn, đề đang giao phải ẩn trước để tránh bấm nhầm. Bài giao của đề cũng xóa theo.
  if (b.action === 'delete') {
    if (t.phan !== 'on-tap' && t.phan !== 'chuyen-de') return fail('Chỉ xóa được đề ôn tập');
    if (t.status === 'published') return fail('Đề đang giao cho học sinh. Thầy ẩn đề trước rồi mới xóa.');
    await db.from('ltt_assignments').delete().eq('topic_id', t.id);
    const { error } = await db.from('ltt_topics').delete().eq('id', t.id);
    return error ? fail('Chưa xóa được', 500) : json({ ok: true });
  }
  const editingChat = b.action === 'replace-chat';
  if (editingChat && typeof b.chatSource !== 'string') return fail('Thiếu khối baichat');
  if ((editingChat || (typeof b.text === 'string' && b.base && t.updated_at)) && !sameTime(b.base, t.updated_at))
    return fail('Bài này vừa được sửa ở nơi khác (máy tính, tab khác hoặc Claude). App sẽ tải bản mới, thầy sửa lại giúp nhé.', 409);
  const up = { updated_at: new Date().toISOString() };
  if (editingChat) {
    const draft = inspectChatSource(b.chatSource, { standalone: true });
    if (draft.errors.length) return fail(draft.errors.map(errorText).join('\n'));
    try { up.source = replaceChatBlock(t.source, draft.block); }
    catch (error) { return fail(error.message); }
    up.ban_truoc = t.source;
    const m = congThucMoi(up.source, t.source); if (m) return fail(m);
  }
  if (!editingChat && typeof b.text === 'string') { const m = congThucMoi(b.text, t.source); if (m) return fail(m); }
  if (!editingChat && typeof b.text === 'string') { up.source = b.text; up.ban_truoc = t.source; const m = b.text.match(/\\chude\s*\{([^}]*)\}/); if (m && m[1].trim()) up.title = m[1].trim(); }
  if (b.trangthai) { const s = toStatus(b.trangthai); if (!s) return fail('Trạng thái không hợp lệ'); up.status = s; }
  if (b.phan) { if (!PHAN.includes(b.phan)) return fail('Phần không hợp lệ'); up.phan = b.phan; }
  if (b.chuong !== undefined) up.chuong = String(b.chuong || '') || null;
  if (t.chuong === SPECIAL_TOPIC) {
    if ((up.chuong !== undefined && up.chuong !== SPECIAL_TOPIC) || (up.phan && up.phan !== 'on-tap' && up.phan !== 'chuyen-de'))
      return fail('Đề Chuyên Toán thuộc khu Chuyên Toán.');
    const publishing = (up.status || t.status) === 'published';
    if (up.source !== undefined || up.status === 'published') {
      const message = specialExamError(up.source ?? t.source, publishing);
      if (message) return fail(message);
    }
  } else if (up.chuong === SPECIAL_TOPIC || up.phan === 'chuyen-de') return fail('Hãy tạo đề từ khu Chuyên Toán.');
  if (b.thutu !== undefined) up.sort = Math.floor(Number(b.thutu) || 0);
  let update = db.from('ltt_topics').update(up).eq('id', t.id);
  if (editingChat && t.updated_at) update = update.eq('updated_at', t.updated_at).select('id');
  const { data, error } = await update;
  if (editingChat && t.updated_at && !error && !data?.length) return fail('Bài này vừa được sửa ở nơi khác. Thầy tải lại trước khi lưu nhé.', 409);
  return error ? fail('Chưa lưu được', 500) : json({ ok: true, updated_at: up.updated_at });
}
