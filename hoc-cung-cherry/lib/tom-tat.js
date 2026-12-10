// Tóm tắt một bài cho bản đồ (02/12/2026, máy cũ): trước đây máy học sinh phải đọc (phân tích) mọi bài của khối ngay lúc
// đăng nhập chỉ để biết bài có lỗi không, có câu hỏi không, có mấy trạm. Cả khối 40 bài làm máy cũ đơ khoảng 6 giây.
// Nay máy chủ đọc sẵn (lib/topics.js) và gửi kèm; máy chỉ đọc bài khi học sinh mở bài đó (client/app.js fromDoc, tomOf).
import { parseBank, isTLBank } from './latex.js';
import { inspectChatSource } from './chat-source.js';

export function tomTat(text) {
  const P = parseBank(text);
  // k: mã các câu của bài (Sổ tay đếm câu sai còn trong bài mà không phải đọc bài, client/app.js qNhe)
  return { loi: P.errors.length, tl: isTLBank(P.levels) ? 1 : 0, cau: P.levels.some(l => l.qs.length) ? 1 : 0, tram: (P.trams || []).length,
    ten: (P.trams || []).map(t => t.name), // tên các trạm (bản đồ: client/tram.js tramRows)
    ...((P.trams || []).some(t => t.ruong) ? { ru: 1 } : {}), // trạm cuối là rương trộn (\ruong, 10/12/2026)
    k: P.levels.flatMap(l => l.qs.map(q => q.key)),
    // nút Lý thuyết (client/lesson.js hasTheory): bài chat hợp lệ, có lý thuyết/bài giảng
    chat: P.chat && !inspectChatSource(text).errors.length ? 1 : 0, ly: (P.lesson && P.lesson.parts.length) || (P.theory && P.theory.length) ? 1 : 0 };
}

// Dấu một bản bài (mã + lần sửa). Máy học sinh gửi lên dấu các bài đã lưu (client/kho-bai.js, cùng công thức) để máy chủ
// khỏi gửi lại chữ bài.
export function dauBai(id, capnhat) {
  let h = 5381;
  const s = id + '|' + (capnhat || '');
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}
