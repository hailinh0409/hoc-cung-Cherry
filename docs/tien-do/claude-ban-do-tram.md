# Tiến độ: Bản đồ trạm kỹ năng (đợt 4, bước 1)

- Nhánh: `claude/ban-do-tram` · PR: (mở sau lần đẩy đầu)
- Người đang làm: Claude · Cập nhật lần cuối: 30/11/2026 (tối)
- Trạng thái: đang sản xuất nội dung HK I dạng trạm. Vercel đóng tới khi app hoàn chỉnh (thầy chốt).

## Sản xuất nội dung HK I (cập nhật 30/11 tối)
Kế hoạch: `docs/ban-do-tram/ke-hoach-san-xuat.md`; luật soạn dùng chung: `docs/ban-do-tram/huong-dan-soan-chuong.md`.
- **CẬP NHẬT 30/11 khuya: TOÀN BỘ HK I XONG** (Chương I–V, 4 khối) = 78 bài, 296 trạm, 1 486 câu lấy sao; mọi bài đã soạn, kiểm toán độc lập, gắn hình; trợ lý nội dung đã rà "mệnh đề đủ ý" Chương I–III. Bộ kiểm 0 lỗi, `npm test` 140/140. Hình mẫu thêm đợt 3: bieu-do, luoi, doi-xung, chon-chu, nét đứt/cung trong hinh-hoc, căn bậc ba.
- (cũ) **Xong (soạn + kiểm toán độc lập + gắn hình):** Chương I–III của cả 4 khối = 52 bài, 196 trạm, 982 câu lấy sao (`hoc-cung-cherry/ngan-hang/tram/lop6..9/`, hai bài chuẩn ở `docs/ban-do-tram/k6-b1-tram.tex`, `k6-b3-tram.tex`). Bộ kiểm `scripts/kiem-tram.mjs` 0 lỗi; `npm test` 115/115.
- **Còn lại HK I:** Chương IV–V mỗi khối = 26 bài, 100 trạm (6: Bài 18–22; 7: Bài 12–19, Bài 13 có bản mẫu cũ `docs/ban-do-tram/k7-b13-tram.tex` cần đưa về chuẩn mới; 8: Bài 15–20; 9: Bài 11–17).
- **Hình mẫu SVG có sẵn:** tap-hop (+ hai vòng giao, thẻ số mũ), tia-so, truc-so (chia phần), tap-nghiem, hang-lop, toa-do, tinh-buoc, luy-thua, cot-doc, phan-loai, dien-tich, hinh-hoc (điểm, đoạn, góc, đường tròn), dang-thuc (số mũ, bất đẳng thức, phân thức, căn). Mọi hình chạm để chọn → Kiểm tra.
- **Hình còn thiếu:** biểu đồ (tranh, cột, quạt tròn, đoạn thẳng) cho 7.V, 8.V; lưới ô vuông/đối xứng (gập hình, trục, tâm) cho 6.IV–V; căn bậc ba có gạch ngang; thẻ chữ chạm được (GT/KL); đường nét đứt trong hinh-hoc; kéo xoay/co giãn hình.
- **Đã thêm:** tóm tắt lý thuyết gom từ trạm + `\tomtat`; Tự luận mức Xếp dòng; tham số `{{~x}}`; bộ kiểm trạm; bản thử artifact `scripts/build-artifact.mjs` (link https://claude.ai/artifact/NiugBr3c2BacU3mFwEfsw8).
- **Phiên phụ:** trợ lý nội dung (sửa Chương I–II theo góp ý, ghi `docs/tien-do/gop-y-noi-dung.md`); luật Thi đấu đã chốt `docs/thi-dau/luat.md` (làm mã sau HK I).
- **Chờ thầy tra SGK:** dấu hiệu "hình thang cân có một góc vuông", "đường chéo là phân giác" (lớp 8); định nghĩa "hai góc bù nhau" (lớp 7); tập nghiệm vẽ tô hay gạch (lớp 9); "phần số" hay "phần số tự nhiên" (lớp 6).
- **Chương III chưa theo luật "mệnh đề đủ ý"** (soạn trước khi có luật).

## Bắt đầu từ đâu
Bộ đọc `\begin{tram}` đã có trong `lib/latex.js` (`parseTram`), bản đồ vẽ trạm trong `client/tram.js` (`tramRows`, gọi từ `journey()` ở `client/app.js`). Chạy thử: `node scripts/build-app.mjs && FAKE_DB=1 SESSION_SECRET=… npx next build && npx next start`, đăng nhập học sinh mẫu **Học sinh lớp bảy / 1234** (khối 7), vào Toán → Khối 7, kéo lên Chương 4.

## Mục tiêu
Thầy: "Đọc artifact bản đồ trạm kỹ năng. Chúng ta sẽ xây dựng bản đồ kiểu mới này." Bước đầu (thầy chọn): cú pháp `\tram` + vẽ bản đồ + một bài mẫu chạy được trên dữ liệu giả. Kế hoạch chung: doc "Kế hoạch nâng cấp app Học cùng Cherry: 4 phần", Phần 1 và đợt 4.

## Quyết định đã chốt với thầy
- Bản đồ dựng lại theo trạm kỹ năng: Chương → chặng nhỏ (một bài SGK) → các trạm. Trạm lấy từ yêu cầu cần đạt CT GDPT 2018 (29/11).
- Bấm trạm vào thẳng học cùng Cherry, không qua bảng 3 lựa chọn (29/11).
- Bài chưa có trạm vẫn hiện như cũ trong lúc Gemini soạn lại (kế hoạch, Phần 1 mục 5).
- Lần này Claude viết mã (thầy chọn 29/11), không giao Codex như kế hoạch ghi.
- Mọi bài có trạm luôn xòe ra, không có nút thu gọn (thầy chốt 29/11).
- Thiết kế trước khung trạm cho mọi bài lớp 6–9 theo yêu cầu cần đạt CT GDPT 2018; nội dung soạn sau (thầy giao 29/11).

## Đã xong (đã commit)
- [x] Cú pháp `\begin{tram}{tên}\muctieu{…}\yccd{…} … \end{tram}` — `lib/latex.js` (`parseTram`, `readQuestions` tách từ `parseBank`); câu của trạm gộp vào `levels[0]`
- [x] Tài liệu cú pháp cho Gemini — `docs/ban-do-tram/cu-phap.md`; bài mẫu Toán 7 Bài 13 (6 trạm) — `docs/ban-do-tram/k7-b13-tram.tex`
- [x] Tiến độ theo trạm: `nMan(t)` = số trạm, sao ở `P.best[mã bài|i]`; `tramOpen`; bài kế mở khi qua mọi trạm (`topicDone`) — `client/app.js`
- [x] Vẽ bản đồ: mọi bài có trạm luôn xòe thành biển "Bài N" + chấm tiến độ, các trạm, rương bài (đã bỏ nút ⌃ thu gọn) — `client/tram.js`, `client/tram.css`
- [x] Vào trạm: chat của trạm (bỏ màn Mục lục, Tóm tắt phần) rồi làm câu chấm sao; kết quả có nút "Trạm i ›"; rương bài +50 XP lần đầu (`P.tch`) — `client/tram.js`, `client/chat.js`, `client/app.js`
- [x] Dữ liệu giả: bài mẫu + học sinh khối 7 — `tests/seed.json`; kiểm thử — `tests/tram.test.mjs`
- [x] Khung trạm lớp 6–9: 151 bài, 558 trạm, mỗi trạm có tên kỹ năng, mục tiêu, mã yêu cầu cần đạt — `docs/ban-do-tram/khung-tram/` (README, k6–k9). Yêu cầu cần đạt trích nguyên văn Thông tư 32/2018, đã đối chiếu hai chiều với văn bản gốc (29/11)
- [x] Bản đồ hiện khung trạm cho mọi bài lớp 6–9: bài chưa có nội dung trạm hiện biển "Bài N · k trạm · đang soạn" và các trạm nét đứt (chạm: báo đang soạn; chạm biển: danh sách trạm sắp có). Bài có câu hỏi kiểu cũ thêm nút "Luyện tập bài" ở cuối chuỗi, vẫn là chặng cũ (`P.best[mã|0]`) — `client/tram.js` (`planRows`, `planGoal`), dữ liệu `client/khung-tram.js` sinh bằng `node scripts/khung-tram.mjs` (thầy chốt 29/11: "sửa luôn bản đồ trạm mới, nội dung thêm sau")
- [x] Bài mẫu Toán 6 Bài 1 Tập hợp (4 trạm theo khung, lời Cherry ít chữ, câu chấm sao lấy lại từ bài cũ + 1 câu mới, giữ khối `lythuyet` cũ cho mục Lý thuyết) — `docs/ban-do-tram/k6-b1-tram.tex`; dữ liệu giả thay nội dung bài `lop6-b1-tap-hop-mau` (giữ slug). 6 câu cũ chưa dùng (đếm phần tử V, số lớn nhất K, chữ số của 2026, 3 câu mức 3) để dành cho Luyện tập chung `k6-c1-lt1`
- [x] Trạm ít chữ hơn: ẩn dòng tên phần + mục tiêu trong chat của trạm; bỏ bong bóng tên trạm trên bản đồ — `client/tram.css`, `client/tram.js` (thầy chốt 29–30/11: "dùng ít từ nhất có thể")
- [x] Hình mẫu tập hợp vẽ bằng SVG trong app (thầy duyệt 30/11): `\hinhmau{tap-hop}{…}` + lượt `\lamhinh{lệnh}{khen}{gợi ý}` + `\nhac{thẻ}{lời}` + `\bt{biểu tượng}`; 4 thao tác xep, liet-ke, chon-so, hai-vung; bộ 8 biểu tượng trái cây — `client/taphop.js`, `lib/latex.js` (`tapHopFields`), `client/chat.js` (`pickToken`, kéo thả), `client/chat.css`. Bài 1 lớp 6 viết lại dùng hình mẫu thay 3 hình TikZ. Đã thử bằng chuột thật trên app: trạm 1 (chạm, kéo, sai, xong), trạm 2 (chữ trùng), trạm 4 (thả sai vùng rồi đúng)

- [x] Giao diện chat mới trong app (theo bản thử "Cherry – khung chat mới", thầy chọn 30/11): phông Nunito tròn đậm, thanh trên màu đêm + thanh tiến độ vàng, avatar Cherry bạn gái 44 px, bong bóng có bóng đổ, thẻ kiến thức và hình không viền, ô chọn chữ to đậm, báo sai màu vàng ấm, nút dưới màu đỏ; ẩn thanh cuộn xám của công thức trong dòng — `client/chat.css` (khối "Giao diện chat mới"), `client/chat.js` (`CHAT_AVATAR`), `client/head.html`. Đã xem trên app 390×844: Bài 1 lớp 6 trạm 1, Bài 13 lớp 7 trạm 1
- [x] MathJax 4.1.3 phông Fira (thầy chốt 29–30/11): biến nghiêng, cỡ 110% cho cân chữ Nunito; tắt đọc to, chữ nổi, menu, tự xuống dòng trong dòng (app đã tự cắt bằng `mathBreak`, `mathFit`). Tải khoảng 320 KB (mã 204 KB + phông 110 KB). Máy không chạy được cú pháp ES2020 hoặc không tải được jsDelivr thì dùng lại MathJax 3.2.2 — `client/head.html`; trang xem thử dùng v4 CHTML — `scripts/build-xem-thu.mjs`. Thầy báo "công thức bị lệch dòng": công thức trong dòng đổi từ hộp inline-block căn giữa sang inline (đúng dòng chữ); chỉ công thức quá rộng mới thành hộp cuộn (`data-mscroll` trong `mathFit`) — `client/app2.css`, `client/app.js`. Thầy chốt 30/11 "công thức quá dài nên xuống dòng, cuộn ngang không tốt": bật tự xuống dòng của MathJax 4 (`linebreaks.inline`, `displayOverflow:'linebreak'`); `mathFit` chỉ thu nhỏ khi một mảnh không ngắt được (ví dụ phân số dài) vẫn rộng hơn khung, giữ cỡ gốc 110% trong `data-mfit`. Máy dùng MathJax 3 dự phòng vẫn theo cách cũ
- [x] Hình mẫu tia số (30/11): `\hinhmau{tia-so}{tu=; den=; thao=dat|chon; the=|dung=}` với `\lamhinh`, `\nhac`; kéo thẻ số đến vạch hoặc chạm số; `tu` âm thành trục số — `client/tiaso.js`, `lib/latex.js` (`tiaSoFields`), `client/chat.js` (bảng `KEO_THA` dùng chung cho tap-hop, tia-so; thả theo vạch gần nhất), `client/chat.css`. Bài mẫu Toán 6 Bài 3 Thứ tự trong tập hợp số tự nhiên (4 trạm) — `docs/ban-do-tram/k6-b3-tram.tex`, dữ liệu giả slug `lop6-b3-thu-tu-mau`. Đã thử trên app 390×844: trạm 1 kéo sai rồi đúng, trạm 4 chạm sai rồi đúng
- [x] Câu lấy sao nằm ngay trong chat của trạm (thầy chốt 30/11: "tích hợp luôn vào đoạn chat"): hết phần học Cherry nói "N câu lấy sao nhé!", câu ex (ô chọn), extf (dòng Đ/S + Kiểm tra), exfb (ô đáp số + bàn phím số ngay dưới câu); trả lời một lần, không tim; sai thì nhắc `\sai`/`\saithuong`, hiện đáp án và lời giải. Cuối chat hiện sao, rương bài, nút "Trạm i ›"/"Bài tiếp theo ›"/"Về bản đồ", và "Làm lại lấy 3 sao" (vào thẳng câu lấy sao, câu tạo mới). Câu lấy sao không lưu trong bộ nhớ chat: mở lại trạm thì phần học còn, làm lại câu từ đầu. Ghi kết quả bằng `passLevel` (tách từ `finish`, dùng chung với màn câu hỏi) — `client/chat.js` (lượt `sao`, `saoHTML`, `saoAct`, `saoGrade`, `startAtSao`), `client/tram.js` (`startTram`), `client/app.js` (`passLevel`), `client/chat.css`. Đã thử trên app 390×844: giáo viên (Bài 3 trạm 1, 2, 4: sai/đúng, bàn phím, lời nhắc \saithuong, làm lại) và học sinh "Học sinh thử" (Bài 1 trạm 2: đóng giữa chừng rồi mở lại, 3 sao, tải lại trang vẫn còn sao, trạm 3 mở)
- [x] Cân độ đậm chữ và công thức (thầy chốt 30/11): chữ trong bong bóng, lời nhắc, dòng Đ/S nửa đậm 600 (câu hỏi, câu trả lời 700; nút, nhãn, tiêu đề giữ đậm); nét công thức MathJax 4 SVG viền thêm 28/1000 em (`mjx-container[jax="SVG"] svg g[stroke-width="0"]`) — `client/chat.css`, `client/app2.css`
- [x] Luôn chọn rồi bấm Kiểm tra cho câu trắc nghiệm (thầy chốt 30/11: "luôn cần sự xác nhận lại từ học sinh", học sinh phàn nàn bấm nhầm): "Thử ngay"/"Cậu tính" trong chat (`quizHTML`, nút `data-qcheck`), câu lấy sao (`data-sao="sel:i"` + Kiểm tra), màn câu hỏi riêng cả Luyện tập, Làm lại câu sai, Thi đấu (`renderQ` nút `#ochk`). Sau khi chấm vẫn hiện đủ đáp án: đúng xanh, chọn sai đỏ, còn lại mờ (`data-mark`, `.opt.dim`). Câu đúng/sai, điền số vốn đã có Kiểm tra — `client/chat.js`, `client/chat.css`, `client/app.js`, `client/app2.css`. Đã thử 390×844: Thử ngay (đổi ý, sai, thử lại, đúng), câu lấy sao, màn câu hỏi riêng (Bài 1 trạm 4). Thi đấu dùng chung `renderQ`, chưa chạy thử một trận
- [x] Gộp nút Kiểm tra và Tiếp tục trong chat (thầy chốt 30/11: "có cùng 2 nút là dư thừa"): nút dưới cùng (dock) là "Kiểm tra" (vàng) khi đã chọn/nhập mà chưa chấm, chấm xong thành "Tiếp tục" (đỏ); khi chưa chọn thì là lời nhắc ("Chọn một đáp án", "Chọn Đ hoặc S mỗi ý", "Nhập đáp số"). Bỏ nút Kiểm tra trong chat và phím Kiểm tra trên bàn phím số — `client/chat.js` (`pendingCheck`, `quizCheck`, `dock`, `next.onclick`), `client/chat.css` (`.is-check`). Màn câu hỏi riêng vốn chỉ có một nút mỗi lúc (Kiểm tra ở dưới, rồi "Câu tiếp theo" trên bảng kết quả)
- [x] Sửa mã sau đánh giá sư phạm (30/11, thầy giao "sửa mã, nội dung làm sau"): (1) sai hết câu lấy sao thì **chưa qua trạm** (`passLevel(...,false)`, không mở trạm sau, Cherry "Chưa qua trạm…", nút "Thử lại" vào thẳng câu lấy sao); (2) sai câu lấy sao thì có nút "Làm lại câu này"/"Làm câu tương tự" (câu có tham số tạo bằng `inst`), làm một lần, **không tính sao** (`state.practice`, data-sao tiền tố `p.`); (3) các ý Đúng/Sai xáo thứ tự mỗi lần làm (`tfOrder`) — `client/chat.js` (`saoQuestionHTML`, `saoAct`, `pendingCheck`), `client/tram.js` (`variant`, `saoDone`). Kiểm thử chấm câu lấy sao — `tests/tram.test.mjs`
- [x] Sửa lỗi logic thầy chỉ ra 30/11 ("hiện đáp án xong cho làm lại thì không còn ý nghĩa"): thay nút "Làm lại câu này" sau lời giải bằng **hai lần làm trước khi lộ đáp án**: sao tính lần đầu; sai lần đầu chỉ nhắc (`\sai`/`\saithuong` của đáp án đã chọn; câu Đ/S chỉ báo "Còn n ý chưa đúng"), gạch đáp án đã chọn sai hoặc ra câu tương tự nếu câu có tham số; xong lần hai mới hiện đáp án, lời giải. Làm lại trạm ưu tiên câu chưa gặp (`saoPick`, nhớ trong localStorage theo tài khoản); hết câu mới thì không hiện "Làm lại lấy 3 sao". Sai hết thì "Học lại trạm" (chat từ đầu, `fresh`). Trạm cho phép 1–8 câu chấm sao (mỗi lượt lấy 2, nên soạn 4–6) — `lib/latex.js`, `docs/ban-do-tram/cu-phap.md`. Sau khi sai, con trỏ bàn phím không đặt vào đáp án còn lại (viền trông như gợi ý, câu 2 đáp án thì luôn trúng đáp án đúng) — cả "Thử ngay"
- [x] Thang sao và cho qua trạm (thầy đồng ý 30/11): ★★★ mọi câu đúng ngay lần đầu · ★★ có câu đúng ngay · ★ chưa đúng ngay câu nào nhưng tự sửa đúng sau lời nhắc · 0 sao vẫn đi qua (`P.tq[mã|i]`, `quaOf`, `topicQua` mở trạm/bài sau), Cherry "Trạm này khó đấy… sẽ quay lại sau", hiện lại thẻ ý chính của trạm, không hiện sao trống; câu sai đã vào Làm lại câu sai; rương bài cần mọi trạm ≥ 1 sao (`topicDone`). Bản đồ: trạm 0 sao là đồng xu nhạt viền nét đứt (`.weak`). Câu Đ/S từ 4 ý: đúng ≥ 3 ý tính đúng, Cherry nói "Đúng 3/4 ý"; lời nhắc sau lần sai "Đúng n/4 ý". Câu 1 không là câu Đ/S (`saoPick`). Sửa lỗi cũ: `pushMine`/`mergeP` không gửi `P.tch` (rương đã mở) — nay gửi cả `tch`, `tq`. Đã thử học sinh "Học sinh thử" Bài 1 trạm 3: 0 sao, trạm 4 mở, xoá bộ nhớ máy tải lại từ máy chủ vẫn giữ
- [x] Câu vừa sức: lệnh `\vuasuc` trong câu chấm sao (`lib/latex.js` → `q.vuasuc`); `saoPick` luôn lấy một câu `\vuasuc` làm câu 1, câu 2 ưu tiên câu thường; chưa đánh dấu thì giữ luật "câu 1 không là Đ/S". Ghi trong `docs/ban-do-tram/cu-phap.md`, kiểm thử trong `tests/tram.test.mjs`
- [x] "Em cần giúp" trên Theo dõi khối (giáo viên): gom theo trạm các em qua với 0 sao (`P.tq`) mà chưa lấy được sao, kèm ngày — `client/app.js` (`needHelp`). Đã thử: Bài 1 Trạm 3 hiện "Học sinh thử (30/11) · 1 em"
- [x] Gộp nhánh `claude/giam-truy-cap` (giảm truy cập máy chủ, tách từ `main`, thầy gộp riêng) vào nhánh này; `myDoc()` gửi thêm `tq`, `tch`
- [x] **Bản đồ mới "Hải đồ"** thay bản đồ cũ (thầy chọn qua bản thử artifact "Hải trình tri thức", 30/11; học sinh chê bản cũ giống Duolingo): mỗi bài một hòn đảo (xen kẽ trái–phải, nghiêng, lồng nhau, eo nước ngẫu nhiên), mỗi chặng một điểm dừng là biểu tượng đồ nghề (ống nhòm, bản đồ, dây thừng, đèn lồng, chìa khoá, xẻng; không đánh số), lối mòn từ bến gỗ tới dấu X; số bài là vòng gỗ ở mép trái biển, chạm mới hiện tên (bài có trạm: bảng mục tiêu; bài cũ: toast); sương mù che bài chưa mở; thuyền đậu ở bài đang học; dải lụa "Chương N"/"Học kì II" giữa các chương (giáo viên có nút ✦ Gemini); hải đăng "Lớp N" khởi hành ở chân, đảo kho báu cuối năm ở đỉnh; la bàn dính góc. Bài chưa có nội dung trạm: chặng nét đứt "đang soạn" + điểm "Luyện tập" (bút chì) nếu có câu kiểu cũ; bài kiểu cũ: 1 điểm dừng; chỉ lý thuyết: điểm quyển sách; Tự luận cuối chương: điểm bút chì. Vẽ SVG, không ảnh; bố cục nhớ theo danh sách bài. Sự kiện gắn theo data-* như cũ (không dùng lớp .tnode/.pgem vì CSS cũ đặt transform đè vị trí điểm SVG); `nudge()` lắc điểm khoá — `client/haido.js`, `client/haido.css`, `client/app.js` (`journey` gọi `HAIDO.render`), `client/tram.js`, `scripts/build-app.mjs`. Đo trên máy: khối 6 (68 đảo) lần đầu 0,19 s, sau 0,05 s (ban đầu 3 s, đã tối ưu tính hình đảo). Đã thử: giáo viên (vào trạm, bảng mục tiêu, chặng đang soạn, bài cũ, nút Gemini) và học sinh "Học sinh thử" (sương mù, thuyền, trạm 0 sao, trạm kế nhấp nháy). `tramRows`/`planRows` (bản đồ cũ) không còn dùng
- [x] Hải đồ cho màn lớn (thầy hỏi 30/11: màn lớn chỉ thấy một dải hẹp): biển phủ hết bề ngang; bề ngang vẽ W theo màn hình (điện thoại 400, màn rộng giữ đảo ~1,2 lần, bậc 50, tối đa 1400); màn rộng chia C = (W−40)/260 cột, hải trình đi chữ chi qua các cột, đảo kế có thể đứng ngang hàng; mọi đảo của chương nằm trên dải tên chương (chừa 56 cho bến, thuyền); số bài trên màn rộng đặt ở mép bờ trên của chính đảo (điện thoại vẫn ở mép trái biển); đổi cỡ cửa sổ/xoay máy tự vẽ lại khi W đổi bậc — `client/haido.js`, `client/haido.css`. Đã thử 1280×800 (3 cột, W 900), 768×1024 (2 cột, W 600), 390×844 (như cũ)

## Đang làm dở
- Không có.

## Việc tiếp theo
- **Sửa nội dung theo đánh giá 30/11 (thầy hẹn làm sau):** Bài 1 trạm 2 dạy "đổi thứ tự liệt kê không đổi tập hợp", đổi câu lấy sao trùng ví dụ MAM; Bài 1 trạm 3 thêm Thử ngay, dạy lấy/bỏ đầu mút, tập chiều liệt kê → tính chất; Bài 1 trạm 1 đổi một câu Đ/S thành câu chọn ∈/∉; Bài 3 trạm 2 cần hình so sánh theo hàng (hình mẫu mới); Bài 3 trạm 3 thêm "0 không có số liền trước"; Bài 3 trạm 4 thêm câu dùng ≥ và câu tự liệt kê tập hợp; mỗi câu lấy sao nên có biến thể (tham số) để làm lại không thuộc lòng. Bài 13 lớp 7: chờ hình tam giác, đổi kí hiệu sang công thức, rút gọn lời, sửa câu mở trạm 6, thêm lythuyet.
- Thầy xem bước 1 trên dữ liệu giả, góp ý giao diện.
- **Chưa ghi Bài 1 lên Supabase thật**: app trên `main` chưa đọc `\begin{tram}` (sẽ báo lỗi bài). Sau khi thầy gộp PR: `update ltt_topics set source = <k6-b1-tram.tex bỏ dòng %> where slug = <slug bài Tập hợp lớp 6 thật>` (đọc `source` mới nhất trước; tiến độ cũ `P.best[slug|0]` thành sao trạm 1).
- Đưa hình mẫu tam giác JSXGraph vào app. Tia số có thể mở rộng: phân số, số thập phân (bước khác 1).
- Thao tác của bản thử chưa có trong bộ chat: kéo thả xếp thẻ lời giải, điền ô kí hiệu, chạm đỉnh/cạnh trên hình tam giác. Bài mẫu tạm dùng `\thu`. Cần thêm lệnh chat mới (ví dụ `\xepthe`, `\dienoo`) nếu thầy muốn giữ.
- Sao ★★★ "vài ngày sau vẫn tự làm được" của bản thử chưa làm: hiện dùng luật sao cũ.
- Gemini soạn nội dung trạm theo khung `docs/ban-do-tram/khung-tram/k*.md` và cú pháp `docs/ban-do-tram/cu-phap.md`, bắt đầu Toán 7 Chương IV (cần thêm mục vào skill soạn bài).
- Thầy rà khung trạm: tên trạm, số trạm mỗi bài. Kiểm tra Thông tư 17/2025 có sửa chương trình môn Toán không.

## Còn lại
- [ ] Bỏ nhãn "Thầy giao" trên nút bản đồ (thuộc đợt 1)
- [ ] Luật khóa Thi đấu không tính câu sai trạm (đợt 5, chờ thầy chốt câu 5)
- [x] Chạy kiểm tra (AGENTS.md mục 3): `npm test` 65/65, `next build` qua

## File liên quan
- `AGENTS.md`
- `docs/ban-do-tram/cu-phap.md`, `docs/ban-do-tram/k7-b13-tram.tex`
- `hoc-cung-cherry/lib/latex.js` (`parseTram`, `readQuestions`)
- `hoc-cung-cherry/client/tram.js`, `hoc-cung-cherry/client/tram.css`
- `hoc-cung-cherry/client/app.js` (`nMan`, `topicOpen`, `tramOpen`, `topicDone`, `journey`, `startLevel`, `finish`)
- `hoc-cung-cherry/client/chat.js` (`chatPlan`, `partLabel` khi `chat.tram`)
- `hoc-cung-cherry/scripts/build-app.mjs`
- `hoc-cung-cherry/tests/tram.test.mjs`, `hoc-cung-cherry/tests/seed.json`

## Cách kiểm tra
- `npm test`; `FAKE_DB=1 SESSION_SECRET=<≥32 kí tự> npx next build`.
- Điện thoại 390×844, học sinh **Học sinh lớp bảy / 1234**: bài Bài 13 khóa cho tới khi qua bài Số hữu tỉ (chặng cũ). Qua rồi: Bài 13 tự xòe, trạm 1 đỏ, chạm vào chat → "Làm 2 câu lấy sao" → kết quả "Trạm 2 ›"; về bản đồ trạm 1 vàng, trạm 2 mở.
- Giáo viên `thaylinh` / `matkhau123`: mọi trạm mở; chạm biển "Bài 13" xem mục tiêu, yêu cầu cần đạt, nút sửa câu hỏi.
- Thử trên điện thoại khi Vercel dừng: `node scripts/build-artifact.mjs` → `xem-thu/artifact.html` (không commit), đăng lên artifact của Claude (https://claude.ai/artifact/NiugBr3c2BacU3mFwEfsw8). Bài lấy từ `tests/seed.json`; tài khoản "Học sinh 6/7/8/9", mật khẩu 1234, hoặc nút "Vào chế độ giáo viên". Tiến độ lưu trong trình duyệt từng máy; hình TikZ (`/hinh/…`) không hiện. Xem trên máy: `node xem-thu/serve.mjs` (cổng 3002).

## Lưu ý cho người tiếp quản
- Không ghi gì lên Supabase thật. Bài mẫu chỉ nằm trong `tests/seed.json` (slug `lop7-b13-hai-tam-giac-bang-nhau`).
- Tiến độ trạm dùng chung khóa `P.best[mã|i]` với chặng cũ, nên máy chủ (`lib/validate.js`) không phải sửa. Đổi thứ tự trạm sẽ lệch sao đã có.
- Bài có trạm thì `levels` chỉ có một mức (mức 1) chứa mọi câu trạm.
