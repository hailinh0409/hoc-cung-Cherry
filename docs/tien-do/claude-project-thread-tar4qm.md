# Tiến độ: Tăng độ khó phần Thử thách

- Nhánh: `claude/project-thread-tar4qm` · PR: xem PR cùng nhánh
- Người đang làm: Claude · Cập nhật lần cuối: 25/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Nối nhanh ở `client/thu-thach.js` (`TT_CAP` mức 0, `TT_CAP1`, `TT_CAP2`, `ttMucCap`, `ttGan`, `ttCap`, `ttNoi`); Đố IQ ở `client/do-iq.js` (`iqMucCau`, `iqPhepMuc`, `IQ_DAY`, `IQ_CHUAN`). Thử nhanh: `node --test tests/thu-thach.test.mjs tests/do-iq.test.mjs`.

## Mục tiêu
Thầy (25/12/2026): "Hãy tăng độ khó cho phần thử thách của app Cherry".

## Quyết định đã chốt với thầy (từ trước, vẫn giữ)
- Kiến thức không vượt khối, câu theo chương mốc; số nhỏ đẹp (trần 150 khối 6–7, 200 khối 8–9); không quá đánh đố.
- Nối nhanh xếp hạng theo kỷ lục mọi thời gian; Đố IQ theo trung bình 5 lượt gần nhất.

## Claude tự chọn, thầy chưa chốt
- Mức Nối nhanh theo thứ tự cặp: 6 cặp đầu như cũ, 8 cặp hai bước, từ cặp 15 là cặp khó (viền vàng, 2 điểm).
- Đố IQ: đường độ khó 1–8 thành 2–10; điểm thô trung bình `IQ_CHUAN` hạ 850 → 750 (ƯỚC LƯỢNG, chưa có số liệu).
- Không xoá, không sửa kỷ lục hay điểm đã lưu của học sinh.

## Đã xong (đã commit)
- [x] Mẫu câu mức 1, 2 cho khối 6–9; một nửa số cặp mới có đáp số dễ lẫn với đáp số trên màn.
- [x] Cả lượt Nối nhanh chung một chữ biến (trước đó mỗi cặp một chữ, chỉ cần ghép theo chữ).
- [x] Sửa `ttMoi`: gặp gần hết câu thì có lúc trả về rỗng hoặc trùng thẻ trên màn.
- [x] Đố IQ: thêm dãy số, phép ★; câu sau bỏ quy luật quá dễ; dãy hình đổi 2–3 thứ cùng lúc.

## Đang làm dở
Không có.

## Việc tiếp theo
Sau khoảng một tuần, tính lại `IQ_CHUAN` theo khối từ `P.tt.iqr`, chỉ lấy các lượt từ sau khi gộp PR này.

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/thu-thach.js`, `thu-thach.css`, `do-iq.js`
- `hoc-cung-cherry/tests/thu-thach.test.mjs`, `do-iq.test.mjs`

## Cách kiểm tra
`npm test` (484 đạt), `npm run build:cf`, máy tự chơi Nối nhanh 20 cặp ở lớp 6, 7, 8 (390 px), lớp 9 (360 px) và một lượt Đố IQ lớp 7 bằng tài khoản học sinh thử. Chưa thử với học sinh thật.

## Lưu ý cho người tiếp quản
Đừng đặt tên lớp CSS `.kho` cho thẻ: app đã dùng tên này, công thức sẽ vỡ. Dùng `.tt2d`.
