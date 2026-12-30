# Tiến độ: Theo dõi học sinh theo từng bài đã giao

- Nhánh: `claude/project-thread-s3njvf`
- Người đang làm: Claude · Cập nhật lần cuối: 30/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Mã ở `hoc-cung-cherry/client/gv-bai-giao.js` (ghép sau `client/gv.js` vào `public/gv.js`, chỉ máy giáo viên tải). Hàm chính: `bgList` (danh sách), `bgMo`/`bgVe` (trang một bài), `bgEm` (một em).

## Mục tiêu
Thầy: "Bổ sung cách theo dõi học sinh làm bài, ở chế độ giáo viên, khi bấm vào bài đã giao sẽ biết tiến độ làm bài và kết quả của học sinh. Hiện tại chỉ có bảng tổng hợp chung."

## Quyết định đã chốt với thầy
- Chưa có; bố cục do Claude chọn, chờ thầy xem.

## Đã xong (đã commit)
- [x] Mục "Bài đã giao" ở đầu Theo dõi khối; đầu cột bảng chung và tên bài trong hộp Giao bài cũng bấm được.
- [x] Trang một bài: số em chưa làm/đang làm/đã xong (bấm để lọc), từng em, câu hay sai kèm tên em, nút Tải lại.
- [x] Một em: sao, giờ qua, thời gian từng trạm, đúng/sai từng câu, bấm câu xem đề và đáp án. Đề ôn tập: điểm từng lần.
- [x] Sửa lỗi máy chủ cắt "Cả 5/6 màn" còn 4 (`app/api/admin/assign/route.js`). Bài giao cũ giữ nguyên mức 4.

## Đang làm dở
- Không có.

## Việc tiếp theo
- `P.man` (sao từng màn nhỏ) không có trong `myDoc` nên không lên máy chủ: em đổi máy giữa trạm sẽ không thấy màn nhỏ đã làm. Trang này đếm theo từng câu (`rev`) nên không bị ảnh hưởng. app.html sát trần dung lượng.

## File liên quan
- `hoc-cung-cherry/client/gv-bai-giao.js`, `hoc-cung-cherry/client/gv.js`, `hoc-cung-cherry/scripts/gv-nguon.mjs`
- `hoc-cung-cherry/app/api/admin/assign/route.js`, `hoc-cung-cherry/tests/bai-giao-gv.test.mjs`

## Cách kiểm tra
`npm test` (491 đạt). Chạy bản Cloudflare trên máy với 11 học sinh giả khối 7, Playwright 390×844, nền sáng và tối.

## Lưu ý cho người tiếp quản
- Tiêu đề trang không được bắt đầu bằng "Theo dõi": `softRefresh` (client/real.js) sẽ vẽ lại bảng chung.
- Không ghi gì lên D1 thật.
