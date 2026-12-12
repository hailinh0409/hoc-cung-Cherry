// Làm sạch khoá GitHub đọc từ secret của máy chủ (nút "Dịch hình ngay").
// Khoá GitHub chỉ gồm chữ Latin, số và dấu gạch dưới (ghp_…, github_pat_…). Khi dán khoá bằng
// `wrangler secret put` trên Windows hay lẫn thêm thứ khác: dấu BOM, xuống dòng, dấu cách, dấu nháy,
// chữ "Bearer " ở đầu. GitHub gặp các ký tự lạ đó trong tiêu đề Authorization thì trả lỗi 400 trống,
// nên ta bỏ hết những gì không thể là một phần của khoá.
export function lamSachKhoa(s) {
  return String(s || '').replace(/^[\s﻿"'`]*bearer\s+/i, '').replace(/[^A-Za-z0-9_]/g, '');
}

// Câu báo lỗi dễ hiểu từ trả lời của GitHub (không bao giờ chứa khoá).
export function loiGitHub(status, body) {
  if (status === 401 || status === 403) return 'Khoá GitHub không đúng, đã hết hạn hoặc thiếu quyền Actions (Read and write).';
  if (status === 404) return 'Không thấy workflow dịch hình trên GitHub (sai tên repo hoặc khoá không có quyền vào repo).';
  let msg = '';
  try { msg = JSON.parse(body).message || ''; } catch { msg = String(body || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120); }
  return `GitHub báo lỗi ${status}${msg ? ': ' + msg : ''}`;
}
