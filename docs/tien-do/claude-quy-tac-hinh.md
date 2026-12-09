# Tiến độ: Quy tắc chọn loại hình (hình mẫu cho lý thuyết, TikZ cho câu hỏi)

- Nhánh: `claude/quy-tac-hinh` · PR: (xem PR của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 05/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Chỉ sửa tài liệu, không sửa mã. Quy tắc nằm ở `docs/ban-do-tram/cu-phap.md` mục "Chọn loại hình"; tóm tắt ở `quy-tac-gemini.md` mục 4.1 và `AGENTS.md` mục 5.

## Mục tiêu
Thầy nhận xét: "Hình tikz có vẻ chỉ hợp với đề bài và hợp với phần câu hỏi. Không hợp với phần học lý thuyết", và bảo "Ghi quy tắc".

## Quyết định đã chốt với thầy
- Phần học lý thuyết (phần chat của trạm) dùng hình mẫu `\hinhmau` (app vẽ SVG, tô sáng, hiện dần, chạm được) và ảnh `\anh`; không dùng TikZ hay `hinhbuoc`.
- TikZ (ảnh tĩnh dịch trên máy chủ) dùng cho đề bài, câu hỏi chỉ cần nhìn hình, lời giải.
- Câu có thao tác trên hình luôn dùng hình mẫu.

## Đã xong (đã commit)
- [x] Mục "Chọn loại hình" — `docs/ban-do-tram/cu-phap.md`
- [x] Thay dòng "không TikZ (trừ khi…)" bằng quy tắc mới — `docs/ban-do-tram/quy-tac-gemini.md` mục 4.1
- [x] Một gạch đầu dòng trỏ tới quy tắc — `AGENTS.md` mục 5

## Đang làm dở
Không có.

## Việc tiếp theo
Hiện dần từng bước cho hình mẫu `hinh-hoc` (đã bàn với thầy, chưa làm): cho `\hinhmau` nằm trong `hinhbuoc` với `\loibuoc`, mỗi nét ghi bước bắt đầu hiện (`hienK=`), nét chưa tới lượt vẽ trong suốt, nét mới có chuyển động (kẻ dần, cung compa quay dần) như artifact "Góc đố của Cherry". Chỗ sửa: `lib/latex.js` (đọc hình của `hinhbuoc`, ~dòng 1632, 1967), `client/chat.js` (`frames` ~dòng 429, `figureHTML` ~dòng 633 truyền bước cho hình mẫu), `client/hinhhoc.js` + `lib/hinhhoc.js`. Khi xong thì cập nhật mục "Dựng hình qua từng bước" trong `cu-phap.md`.

## File liên quan
- `AGENTS.md`
- `docs/ban-do-tram/cu-phap.md`
- `docs/ban-do-tram/quy-tac-gemini.md`

## Cách kiểm tra
Chỉ sửa tài liệu; đọc lại ba chỗ đã sửa.

## Lưu ý cho người tiếp quản
Không có dữ liệu ghi lên Supabase.
