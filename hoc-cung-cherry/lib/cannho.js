/* "Cần nhớ" (thầy chốt 01/12/2026): bài có \cannho{k6-b6:3}{nhãn} trỏ tới một trạm của bài cũ, thường ở khối dưới mà
   học sinh không nhận. Gửi kèm đúng khối \begin{tram}…\end{tram} ấy (chỉ bài đã duyệt) để app mở màn Ôn nhanh.
   Trả về { 'k6-b6:3': { bai: tên bài cũ, tex: khối trạm } }; mã không tìm thấy thì bỏ qua (app ẩn chip). */
export function cannhoRefs(topics, rows) {
  const out = {};
  for (const t of topics) for (const m of String(t.text || '').matchAll(/\\cannho\s*\{\s*(k\d+-b\d+):(\d+)\s*\}/g)) {
    const ma = m[1] + ':' + m[2];
    if (out[ma]) continue;
    const r = rows.find(x => x.chuong === m[1] && (!x.status || x.status === 'published') && String(x.source || '').includes('\\begin{tram}'));
    const khoi = r && [...String(r.source || '').matchAll(/\\begin\{tram\}[\s\S]*?\\end\{tram\}/g)][+m[2] - 1];
    if (khoi) out[ma] = { bai: r.title || m[1], tex: khoi[0] };
  }
  return out;
}
