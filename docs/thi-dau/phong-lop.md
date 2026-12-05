# Phòng thi đấu cả lớp do thầy mở (thầy đã chốt 05/12/2026)

> **Thầy chốt 05/12/2026 (mục 7, và mục 3.4: màn làm bài tối giản, không biết bạn nào đã nộp; cả lớp nộp xong thì mỗi máy hiện màn tổng kết).** Chỗ nào bên dưới khác mục 7 thì theo mục 7: vào phòng theo khối, có thể đặt mật khẩu phòng; tính điểm bậc và Quả Cherry vàng bình thường; thầy chọn mức đề; thầy chọn số câu lúc bấm Bắt đầu; cả lớp thấy **cả bảng xếp hạng dạng danh sách cuộn** (không chỉ bục 3 bạn đầu).

Yêu cầu của thầy (05/12/2026): *thầy mở phòng thi đấu cho cả lớp, cả lớp vào cùng một phòng thi chung. Giống thi đấu 1–1, khác ở chỗ mỗi phòng có nhiều học sinh hơn (tối đa 40). Cách tính điểm như cũ, các em nộp bài khi hết giờ hoặc làm xong.*

Tài liệu này mô tả cách làm dựa trên mã Đấu 1–1 đang chạy (`lib/phong.js`, `client/dau.js`, `lib/thi-dau.js`), những chỗ phải làm khác vì phòng đông, và các câu thầy cần chốt trước khi viết mã.

## 1. Tóm tắt cho thầy

1. Thầy vào Thi đấu, bấm **Mở phòng cho lớp**, chọn khối (và mức đề nếu muốn). Màn thầy hiện danh sách các em đã vào phòng (n/40).
2. Học sinh khối đó mở Thi đấu thấy thẻ **"Thầy đang mở phòng thi đấu"**, chạm là vào. Em nào đã bật thông báo thì điện thoại báo luôn.
3. Thầy bấm **Bắt đầu**. Cả lớp đếm ngược 10 giây rồi cùng làm **một bộ câu chung** (thứ tự câu và số trong câu có tham số vẫn khác nhau giữa các em, như 1–1).
4. Mỗi em nộp khi làm xong hoặc hết giờ. Máy chủ chấm như trận Thi đấu thường: điểm bậc, Quả Cherry vàng tính theo bài của riêng em.
5. Màn thầy thấy ai đang làm, ai đã nộp, điểm từng em. Hết giờ (hoặc thầy bấm **Kết thúc**), cả lớp thấy **bảng xếp hạng** (bục 3 bạn đầu + thứ hạng của mình), rồi mới xem đáp án, lời giải.

## 2. Giống và khác Đấu 1–1

| | Đấu 1–1 hiện nay | Phòng lớp |
|---|---|---|
| Ai mở phòng | Học sinh | Chỉ giáo viên (thầy không làm bài) |
| Số em | 2 | 1 → 40 |
| Ai vào được | Bạn cùng khối, Elo chênh ≤ 150, hoặc được mời | Mọi em cùng khối (không xét Elo); thầy mời ra được |
| Độ khó đề | Theo Elo trung bình hai em | Mặc định theo Elo **trung vị** của các em trong phòng; thầy chọn mức khác được |
| Bộ câu | Chung, ưu tiên câu cả hai chưa gặp | Chung, ưu tiên câu **ít em đã gặp nhất** |
| Chấm, điểm bậc | Mỗi em một trận `ltt_tran`, máy chủ chấm | Giữ nguyên |
| Thắng/thua | So hai em: điểm → số câu đúng → nộp nhanh hơn (chênh dưới 60 giây là hòa) | Xếp hạng cả phòng cùng thứ tự ưu tiên đó |
| Đếm ngược | 5 giây | 10 giây (40 máy tải đề, tải công thức cùng lúc) |
| Hỏi máy chủ | 2 giây/lần lúc chờ, 5 giây/lần lúc làm | Xem mục 5: phải thưa hơn |
| Đáp án sau khi nộp | Hiện ngay (PR #110) | **Chỉ hiện khi phòng kết thúc**, để em nộp sớm không đọc đáp án cho bạn |

## 3. Luồng chi tiết

### 3.1 Thầy mở phòng
- Nút ở màn Thi đấu của tài khoản giáo viên (mã viết trong `client/gv.js`, đúng quy tắc "tính năng chỉ cho giáo viên").
- Thầy chọn: **khối**; **mức đề** (Tự động theo lớp / chọn một bậc từ Đồng đến Thách Đấu); tuỳ chọn **chương** (mặc định mốc chương Thi đấu hiện tại).
- Mỗi giáo viên chỉ có một phòng mở cùng lúc. Phòng đang chờ mà thầy rời màn quá 10 phút thì tự huỷ (phòng 1–1 là 60 giây; thầy hay phải đi lại trong lớp nên để dài hơn).
- Máy chủ gửi thông báo điện thoại cho học sinh cùng khối đã bật thông báo (dùng `sendTo` như lời mời 1–1, mỗi em tối đa 1 lần / 10 phút).

### 3.2 Học sinh vào phòng
- Màn Thi đấu (`ranked`) khi mở hỏi máy chủ một lần: khối em có phòng lớp đang chờ không. Có thì hiện thẻ ở đầu màn.
- Chạm thẻ: vào phòng chờ. Màn chờ hiện số bạn đã vào và ảnh đại diện (chỉ **biệt danh**, như 1–1; tên thật chỉ thầy thấy).
- Em đang ở phòng 1–1 đang chờ thì tự rời phòng đó khi vào phòng lớp. Em đang làm trận khác thì phải xong trận đó trước.
- Đủ 40 em thì báo "Phòng đã đầy".
- Thầy chạm vào một em trong danh sách để mời ra (em vào nhầm lớp).

### 3.3 Bắt đầu
- Thầy bấm Bắt đầu (cần ít nhất 1 em). Máy chủ chốt danh sách, tính mức đề, rút bộ câu chung, ghi giờ phát câu = bây giờ + 10 giây.
- Máy các em thấy trạng thái "đang đấu" thì lấy đề ngay trong lúc đếm ngược (như 1–1) để kịp vẽ công thức.
- **Vào muộn**: em vào phòng sau khi đã bắt đầu thì vẫn cho làm trong 2 phút đầu, nhưng hạn nộp vẫn là hạn chung (em vào muộn có ít giờ hơn). Sau 2 phút không vào được nữa.
- **Thoát app giữa trận**: cho vào lại đúng trận của mình (cùng câu, cùng số), đồng hồ vẫn chạy theo hạn chung. Đáp án đã chọn lưu tạm trên máy (localStorage) nên mở lại không mất. (1–1 hiện chỉ cho vào lại trong 10 giây đầu; phòng lớp cần rộng hơn vì một em rớt mạng không nên mất cả bài.)

### 3.4 Làm bài, nộp bài
- Mỗi em làm như trận Thi đấu thường; thời gian cả trận = tổng giờ các câu (`qGiay`), như hiện nay.
- Nộp khi làm xong, hoặc máy tự nộp khi hết giờ. Máy chủ vẫn nhận nộp trễ 2 phút (mạng chậm).
- **Màn làm bài tối giản** (thầy chốt 05/12/2026): chỉ câu hỏi, đồng hồ, nút nộp; không có dải "bạn nào đã nộp", không đếm số bạn đã nộp.
- Nộp xong: màn chờ đơn giản ("Em đã nộp bài, chờ cả lớp nộp xong nhé"), không số đếm, **chưa** hiện điểm hay đáp án, lời giải.
- **Cả lớp nộp xong (hoặc hết hạn / thầy kết thúc): máy mỗi em tự chuyển sang màn tổng kết** — điểm của em, hạng, bảng xếp hạng cả lớp (danh sách cuộn), rồi nút Xem lại bài.

### 3.5 Kết thúc, xếp hạng
- Phòng kết thúc khi: mọi em đã vào trận đều nộp; hoặc quá hạn chung (giờ phát câu + giờ cả trận + 2 phút); hoặc thầy bấm **Kết thúc ngay** (em chưa nộp bị chấm phần đã làm như hết giờ — máy em nhận lệnh thì tự nộp; máy mất mạng thì tính bỏ trận).
- Xếp hạng: điểm trận (trên cả bộ câu, kể cả câu em đã gặp — như 1–1) → số câu đúng → nộp sớm hơn. Hai em bằng điểm, bằng số câu đúng, nộp cách nhau dưới 60 giây thì **đồng hạng**. Em không nộp xếp cuối, ghi "Bỏ trận".
- Học sinh thấy: bục 3 bạn đầu, thứ hạng của mình (ví dụ "Hạng 7/32"), rồi nút **Xem lại bài** (đáp án, lời giải như PR #110).
- Thầy thấy: bảng đủ cả lớp (tên thật, điểm, số câu đúng, thời gian), và tỉ lệ đúng từng câu (để chữa bài ngay trên lớp). Có nút phóng to để chiếu lên màn hình lớp.
- Trang cá nhân em: thêm dòng "Thi cùng lớp: n lần, hạng tốt nhất …" (giống thống kê Đối kháng `P.dk`).

## 4. Mã cần viết

### 4.1 Cơ sở dữ liệu (migration mới, `migrations/0010_phong_lop.sql`)
Không nhét 40 em vào một dòng JSON như phòng 1–1 (`chu`/`khach`): 40 máy cùng ghi một dòng sẽ đè mất lượt ghi của nhau. Tách mỗi em một dòng:

Đã làm (bước 1): `hoc-cung-cherry/migrations/0010_phong_lop.sql` — bảng `ltt_phong_lop` (phòng: khối, giáo viên, mật khẩu, mức đề, bộ câu, giờ phát câu, hạn chung, mốc chốt) và `ltt_phong_lop_hs` (mỗi em một dòng: thẻ, Elo, trận, kết quả, hạng); thêm cột `ltt_tran.phong_lop`. Số em đã vào trận / đã nộp đếm thẳng từ `ltt_phong_lop_hs` (40 dòng, rẻ), không cần cột đếm riêng.

### 4.2 Máy chủ
- `lib/phong-lop.js` (mới), theo khuôn `lib/phong.js`: `mo` (thầy mở), `sanhLop` (khối em có phòng không), `vao`, `ra`, `moiRa`, `batDau`, `ketThuc`, `trangThai` (hai bản: cho thầy đủ danh sách, cho học sinh chỉ số đếm + thẻ của mình), `vaoTran`/`giuCho`/`nop`/`chot`.
- `app/api/phong-lop/route.js` (mới): GET trạng thái / sảnh, POST các thao tác; thao tác của thầy kiểm tra `role === 'teacher'`.
- `lib/thi-dau.js`: `batDau` nhận thêm `body.phongLop` (như `body.phong`), dùng `mix` và bộ câu của phòng lớp; `cham` tính `result.dau` và gọi `nop` của phòng lớp. Không đổi gì với trận thường và 1–1.
- `lib/rut-de.js`: thêm cách rút "ít em đã gặp nhất" khi có nhiều `rseen` (hiện `rutDe` đã nhận mảng `rseen`; với 40 em chỉ cần đổi tiêu chí từ "không ai gặp" sang "đếm số em đã gặp, lấy câu đếm thấp nhất"). Nếu thầy chọn chương: lọc kho theo chương đó.
- Độ khó tự động: Elo trung vị của các em lúc bấm Bắt đầu, rồi chọn cơ cấu như `mixPhong`.
- Chốt kết quả: một lượt đổi `dang → xong` duy nhất (như `chot` của 1–1), lượt đó xếp hạng, ghi `hang`, cộng thống kê vào hồ sơ từng em (`ghiHoSo`).

### 4.3 Giao diện
- `client/dau-lop.js` (học sinh: thẻ trên màn Thi đấu, phòng chờ, màn chờ nộp, bảng xếp hạng) — tải khi cần, như `dau.js`.
- `client/gv.js` (thầy: mở phòng, danh sách, nút Bắt đầu / Kết thúc ngay, bảng kết quả, tỉ lệ đúng từng câu, chế độ chiếu).
- Màn nộp bài của trận phòng lớp: ẩn đáp án/lời giải cho tới khi phòng `xong`.
- Lưu đáp án tạm trên máy trong lúc làm (để vào lại giữa trận).

### 4.4 Kiểm tra
- `tests/phong-lop.test.mjs` với `fakedb.cjs`: 40 em vào cùng lúc, đầy phòng, mời ra, vào muộn, thoát vào lại, 40 lượt nộp cùng lúc chỉ chốt một lần, xếp hạng đồng hạng, thầy kết thúc ngay, phòng bỏ dở tự huỷ.
- Chạy thử trên máy với 1 tài khoản thầy + vài học sinh mẫu ở cỡ điện thoại 390×844.

## 5. Tải máy chủ (Cloudflare Workers + D1)

Một phòng 40 em, trận khoảng 10 phút (tổng giờ 10 câu ở bậc Đồng ≈ 5,5 phút, bậc Thách Đấu ≈ 12 phút):

| Cách hỏi | Lượt gọi / trận | Ghi D1 / trận |
|---|---|---|
| Chép y 1–1 (2 giây lúc chờ, 5 giây lúc làm, ghi "còn ở đây" 10 giây/lần) | ≈ 40 × (90 + 150) ≈ 10 000 | ≈ 2 400 |
| Đề xuất: chờ 3 giây; lúc làm **không hỏi** (chỉ nộp), sau khi nộp 5 giây; không ghi "còn ở đây" lúc làm | ≈ 40 × (60 + 40) ≈ 4 000 | ≈ 400 |

- Giới hạn chống gọi dồn (`lib/gioi-han.js`: 100 lượt / 10 giây) đếm theo **phiên đăng nhập**, nên 40 em chung wifi trường không chặn lẫn nhau.
- Màn thầy hỏi 3 giây một lần, đọc cả danh sách 40 dòng — chỉ một máy nên không đáng kể.
- Số em đã vào trận / đã nộp đếm từ 40 dòng của phòng: một truy vấn có chỉ mục, rẻ.
- Lúc bắt đầu, 40 lượt "vào trận" và cuối giờ 40 lượt "nộp bài" dồn trong vài giây: mỗi lượt ghi dòng riêng của em (trận, hồ sơ, dòng phòng của em), không tranh nhau một dòng, D1 xử lý được. Không có cột đếm chung nên không có chỗ tranh ghi.
- Cần thầy xem gói Cloudflare đang dùng: gói miễn phí giới hạn 100 000 lượt gọi Workers mỗi ngày; một phòng lớp ~4 000 lượt là ổn, nhưng nhiều lớp mỗi ngày cộng với học bình thường thì nên theo dõi.

## 6. Rủi ro và cách xử lý

- **Đọc đáp án cho bạn**: ẩn đáp án tới khi phòng kết thúc (mục 3.4). Thứ tự câu và số trong câu tham số khác nhau giữa các em, nhưng câu không tham số vẫn giống nhau — ngồi cạnh nhau vẫn nhìn được; đây là việc thầy quản lớp.
- **Kho câu cạn nhanh**: một phòng làm 40 em cùng "gặp" 10 câu. Bằng đúng mỗi em đánh một trận thường, nên không tệ hơn; nhưng câu không tham số đã gặp sẽ không tính điểm bậc ở trận sau (luật mục 1). Ưu tiên câu có tham số khi rút đề phòng lớp.
- **Em bậc thấp gặp đề khó** (và ngược lại): điểm bậc vẫn tính theo chuẩn bậc của em như 1–1, nên em yếu làm đề khó bị trừ ít, em giỏi làm đề dễ được cộng ít. Nếu thầy thấy không công bằng, có thể chọn "phòng lớp không tính điểm bậc" (câu hỏi B dưới đây).
- **Mạng trường yếu**: đếm ngược 10 giây + lấy đề trong lúc đếm; vào lại giữa trận không mất đáp án.
- **Em vào nhầm lớp cùng khối** (thầy dạy nhiều lớp cùng khối giờ khác nhau): thầy mời ra; nếu hay xảy ra thì thêm mã phòng 4 số (câu hỏi A).

## 7. Thầy đã chốt (05/12/2026)

- **A. Ai vào được:** thầy mở phòng khối nào thì chỉ học sinh khối đó vào được; khối khác không bấm vào được. Thầy mời em lạ ra. **Tuỳ chọn mật khẩu phòng**: thầy đặt thì em phải gõ đúng mới vào.
- **B. Điểm:** tính điểm xếp hạng (điểm bậc) và Quả Cherry vàng bình thường, như trận Thi đấu.
- **C. Độ khó:** có mục tuỳ chọn để thầy chọn mức đề (bậc Đồng → Thách Đấu); để "Tự động" thì máy chọn theo sức học ở giữa lớp.
- **D. Số câu:** thầy chọn số câu lúc bấm Bắt đầu (5–30 câu, mặc định 10). Tỉ lệ câu các mức giữ như cơ cấu của mức đề, giờ cả trận = tổng giờ các câu.
- **E. Vào muộn:** cho vào trong 2 phút đầu sau khi bắt đầu, hạn nộp vẫn chung cả lớp.
- **F. Bảng xếp hạng:** học sinh thấy cả lớp dạng danh sách (biệt danh, hạng, điểm, số câu đúng), cuộn được nếu dài; dòng của em được tô nổi. Thầy thấy tên thật.

## 8. Thứ tự làm đề xuất (mỗi bước một PR)

1. ✅ Cơ sở dữ liệu + `lib/phong-lop.js` + API `app/api/phong-lop` + test `tests/phong-lop.test.mjs` (chưa có giao diện) — PR #117.
2. ✅ Màn thầy (`client/gv.js`, nút "Phòng thi đấu cả lớp" ở màn Thi đấu của tài khoản thầy): mở phòng, danh sách, mời ra, chọn số câu + mức đề, bắt đầu, theo dõi, kết thúc ngay, bảng kết quả — PR #117.
3. ✅ Màn học sinh (cuối `client/dau.js` + `dau.css`, thẻ `lopThe` trong `client/app.js`): thẻ trên màn Thi đấu, mật khẩu, phòng chờ, đếm ngược 10 giây, làm bài tối giản, tự nộp khi thầy Kết thúc ngay, màn chờ, tổng kết + bảng xếp hạng cuộn; đáp án mở khi phòng xong — PR #117. **Chưa làm:** lưu đáp án tạm trên máy (mở lại app giữa trận thì vào lại đúng trận, đồng hồ đúng, nhưng các câu đã chọn mất).
4. Thông báo điện thoại, chế độ chiếu, tỉ lệ đúng từng câu, thống kê trên trang cá nhân.
