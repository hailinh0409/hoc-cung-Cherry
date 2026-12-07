// Toán 6 · Bài 2 (KNTT): Cách ghi số tự nhiên — lý thuyết bậc thang.
// Câu lấy sao vẫn ở ngan-hang/tram/lop6/k6-b2.tex.
// Gemini soạn phiếu thiết kế, Trạm 1, nửa đầu Trạm 2 và màn tự làm, thẻ úp Trạm 4; Claude soạn phần còn lại (bản Gemini bị đứt) và soát.
// $‾ab‾$: số có gạch trên.
// 07/12/2026 (PR #143): Claude thêm bảng hàng – lớp (loai: 'bang'), đổi Trạm 1 thành làm mẫu trước – tìm thứ lạc sau, thêm màn cầu nối tới câu lấy sao.
//
// ======================== PHIẾU THIẾT KẾ ========================
//
// TRẠM 1: Đọc và viết số tự nhiên
// - Ý mới (2 ý):
//   1) Hệ thập phân (10 chữ số 0..9, mỗi vị trí là một hàng) và cách tách lớp từ phải sang trái (mỗi lớp 3 chữ số).
//   2) Đọc và viết số có nhiều chữ số theo từng lớp từ trái sang phải (chú ý chữ số 0 đứng đầu lớp giữa).
// - Chỗ học sinh trung bình hay nhầm:
//   1) Tách lớp từ trái sang phải thay vì từ phải sang trái (ví dụ 5412800 tách nhầm thành 541 280 0).
//   2) Quên chữ số 0 giữ hàng ở lớp giữa khi viết số từ lời đọc (ví dụ "7 triệu không trăm sáu mươi nghìn" viết nhầm thành 7 600 000).
//   3) Đọc bỏ sót "không trăm" hoặc đọc nhầm tên lớp khi lớp giữa có chữ số 0 đứng đầu.
// - Tình huống mở đầu: Đồng hồ đếm bước chân cả khối 6 đi bộ trong tháng ghi 2 036 500 bước.
// - Câu lấy sao trong .tex (KHÔNG lặp lại đúng dạng và ngữ cảnh):
//   (1) Đổi chữ -> số 305 020; (2) Số 7 chữ số viết liền hỏi các chữ số lớp nghìn; (3) Số gồm a triệu, b nghìn, c đơn vị;
//   (4) Đếm số chữ số từ số lớp k và m chữ số lớp ngoài cùng; (5) Đếm chữ số 0 trong giá xe máy;
//   (6) Đúng/sai về 40 506 007; (7) Chọn số có lớp nghìn 405; (8) Đọc dân số Việt Nam 100 300 000.
//
// TRẠM 2: Tìm giá trị chữ số theo hàng
// - Ý mới (2 ý):
//   1) Giá trị của mỗi chữ số phụ thuộc vào hàng của nó (đếm hàng từ phải sang trái; cùng chữ số ở hàng khác nhau có giá trị khác nhau).
//   2) Hai hàng liền nhau trong hệ thập phân: cứ 10 đơn vị ở một hàng bằng 1 đơn vị ở hàng liền trước nó.
// - Chỗ học sinh trung bình hay nhầm:
//   1) Nhầm chữ số với giá trị của nó (thấy chữ số 6 ở hàng trăm vẫn nói giá trị là 6).
//   2) Đếm hàng từ trái sang phải, hoặc nhầm chữ số 0 ở hàng chục/trăm có giá trị 10 hay 100.
//   3) Đổi nhầm giữa hai hàng liền nhau (10 chục nhầm thành 10 trăm hoặc 1 nghìn).
// - Tình huống mở đầu: Nhà sách đóng gói 2 465 cây bút chì màu theo cây lẻ (1), hộp (10), thùng nhỏ (100), thùng lớn (1 000).
// - Câu lấy sao trong .tex (KHÔNG lặp lại đúng dạng và ngữ cảnh):
//   (1) Giá trị chữ số hàng trăm trong a dbc; (2) Chữ số 0 trong 4 083 ở hàng nào; (3) Tìm chữ số hàng trăm của a bcd;
//   (4) Giá trị chữ số hàng chục nghìn trong giá ti vi; (5) k trăm bằng bao nhiêu chục;
//   (6) Đúng/sai về 60 418; (7) Chọn số có chữ số 3 mang giá trị 300; (8) So sánh gấp mấy lần hai chữ số 5 trong 5 555.
//
// TRẠM 3: Viết số thành tổng theo hàng
// - Ý mới (2 ý):
//   1) Viết mỗi số tự nhiên thành tổng giá trị các chữ số của nó (và ghép ngược từ tổng về số, chú ý hàng có chữ số 0).
//   2) Kí hiệu số có chữ số bằng chữ ab (gạch trên), abc (gạch trên) với điều kiện a ≠ 0 và viết chúng thành tổng theo hàng.
// - Chỗ học sinh trung bình hay nhầm:
//   1) Chỉ cộng các chữ số mà quên nhân với giá trị hàng (viết 7 842 = 7 + 8 + 4 + 2 hoặc ab gạch trên = a + b).
//   2) Lệch hàng khi gặp chữ số 0 ở giữa (viết 9 041 thành 9×1 000 + 4×100 + 1, hoặc ghép 2×1 000 + 5×10 thành 250).
//   3) Nhầm ab (gạch trên) với phép nhân a × b, hoặc quên điều kiện chữ số đầu a ≠ 0.
// - Tình huống mở đầu: Đổi thẻ điểm hội chợ trường của Chi (thẻ 1 000, 100, 10, 1 điểm) để tính tổng 2 354 điểm.
// - Câu lấy sao trong .tex (KHÔNG lặp lại đúng dạng và ngữ cảnh):
//   (1) Viết a b0c thành tổng; (2) Viết số từ a nghìn, b trăm, c đơn vị; (3) Tính a×10 000 + b×100;
//   (4) Viết a0b (gạch trên) thành tổng; (5) Đúng/sai về ab, ab0, aa (gạch trên);
//   (6) Tính tổng tiền từ tờ 100 000, 10 000, 1 000 của An; (7) Tính ab + ba (gạch trên); (8) Tìm ô vuông ở hàng chục.
//
// TRẠM 4: Đọc, viết số La Mã
// - Ý mới (2 ý):
//   1) Đọc số La Mã từ 1 đến 30 dựa trên 5 thành phần I, V, X, IV, IX (tổng giá trị các thành phần; phân biệt I đứng trước/sau).
//   2) Viết số tự nhiên từ 1 đến 30 thành số La Mã bằng cách tách số, nhớ quy tắc I và X không viết liền nhau quá 3 lần.
// - Chỗ học sinh trung bình hay nhầm:
//   1) Nhầm vị trí chữ I đứng trước và đứng sau V, X (nhầm IV với VI, XIV với XVI, XIX với XXI).
//   2) Viết 4 chữ I liền nhau (IIII, XIIII, XVIIII) thay vì dùng IV, IX.
//   3) Ghép số theo kiểu hệ thập phân thay vì cộng các thành phần (thấy XIII tưởng là 103).
// - Tình huống mở đầu: Số thứ tự các thế kỉ (Thế kỉ XX, Thế kỉ XXI) trên bìa sách Lịch sử lớp 6.
// - Câu lấy sao trong .tex (KHÔNG lặp lại đúng dạng và ngữ cảnh):
//   (1) Đọc XVI; (2) Chương XIV cộng thêm a chương; (3) Tìm số La Mã lớn nhất trong 4 số;
//   (4) Đổi mô tả t chữ X, chữ V, k chữ I ra số; (5) Đếm số chữ X khi viết 9/19/29;
//   (6) Đếm số có chữ V trên mặt đồng hồ I..XII; (7) Đúng/sai về IIII, 30, XXIV, IV; (8) Cặp 9 và 11 viết là IX và XI.
// ================================================================

const CAN = {
  mo: '**Cụ thể trước, kí hiệu sau** (Fyfe và cộng sự 2014). Em gặp số thật (bước chân, bút chì, điểm hội chợ, thế kỉ) trước khi gặp quy tắc.',
  lac: '**Nhiều ví dụ khác loại, có cả “thứ lạc”** (Marton 2015): thứ lạc cho thấy ranh giới (X không phải chữ số, tách lớp từ trái là sai).',
  ten: '**Gọi tên sau khi đã quen việc, lời thường trước, lời SGK sau** (Mayer: dạy tên gọi trước cách làm).',
  mau: '**Bậc ① Cherry làm mẫu từng bước.** Người mới học hiểu nhanh hơn khi xem mẫu trước (Sweller; Kirschner, Sweller & Clark 2006).',
  cung: '**Bậc ② làm cùng.** Cherry làm sẵn một phần, em làm phần còn lại (Renkl & Atkinson 2003).',
  tu: '**Bậc ③ tự làm; sai thì xuống bậc.** Lần 1 gợi ý, lần 2 xem đáp án rồi thêm một câu dễ hơn cùng ý (Bloom 1984).',
  noi: '**Nhiều lượt luyện có dẫn dắt, đúng khoảng 80%** rồi mới tự làm (Rosenshine 2012).',
  chac: '**Chắc / Đoán:** câu chắc mà sai cần ôn sớm nhất (Butterfield & Metcalfe 2001).',
  cuoi: '**Tự nhớ lại cuối phần học** (Roediger & Karpicke 2006), quay lại tình huống mở trạm.',
  on: '**Ôn giãn cách** (Cepeda 2006): đầu trạm gợi lại ý trạm trước bằng một câu tự làm, không cho xem lại.',
  nguoc: '**Làm ngược lại** (từ kết quả về cách viết) giúp em hiểu cách viết chứ không chỉ chép theo mẫu (Rittle-Johnson 2001).',
  dau: '**Chỉ ra chỗ hay nhầm** (quên nhân với hàng, bỏ sót chữ số 0) ngay khi em vừa làm, rồi cho làm lại ngay (Metcalfe 2017: sửa lỗi kèm phản hồi).',
};

export default {
  bai: 'k6-b2',
  hocsinh: false,
  trams: {
    1: {
      ten: 'Đọc và viết số tự nhiên',
      nhip: ['Tình huống', 'Tách lớp', 'Đọc số', 'Viết số', 'Tự làm'],
      dai: [['l', 'Tách lớp'], ['d', 'Đọc số'], ['v', 'Viết số']],
      the: {
        htp: {
          nhan: 'Hệ thập phân',
          tieu: 'Chữ số, hàng và lớp',
          loi: [
            'Mọi số tự nhiên đều viết từ $10$ chữ số: $0; 1; 2; 3; 4; 5; 6; 7; 8; 9$. Vị trí của mỗi chữ số là một **hàng**.',
            'Tách từng **lớp** gồm **$3$ chữ số** kể từ **phải sang trái**: lớp đơn vị, lớp nghìn, lớp triệu, lớp tỉ. Lớp ngoài cùng bên trái có thể ít hơn $3$ chữ số.',
          ],
          sgk: 'Trong hệ thập phân, mỗi số tự nhiên được viết dưới dạng một dãy những chữ số lấy trong mười chữ số 0; 1; 2; 3; 4; 5; 6; 7; 8; 9. Vị trí của các chữ số trong dãy gọi là hàng. Khi viết số có từ bốn chữ số trở lên, ta tách số thành từng lớp, mỗi lớp gồm ba chữ số, kể từ phải sang trái: lớp đơn vị, lớp nghìn, lớp triệu, lớp tỉ.',
        },
        doc: {
          nhan: 'Quy tắc',
          tieu: 'Đọc và viết số nhiều chữ số',
          loi: [
            'Đọc từng lớp từ **trái sang phải**: đọc số của lớp rồi đọc tên lớp (lớp đơn vị không đọc tên lớp).',
            'Lớp ở giữa có chữ số $0$ đứng đầu vẫn đọc đủ, ví dụ lớp nghìn $036$ đọc là “không trăm ba mươi sáu nghìn”.',
          ],
          sgk: 'Để đọc một số có nhiều chữ số, ta đọc lần lượt từng lớp từ trái sang phải: đọc số của lớp rồi đọc tên lớp đó (lớp đơn vị không đọc tên lớp).',
        },
      },
      can: CAN,
      man: [
        {
          nhip: 0,
          can: 'mo',
          ten: 'Xếp số bước chân vào bảng hàng – lớp',
          dai: {},
          noi: [['chao', 'Chào @ten! Đồng hồ đi bộ của khối 6 ghi $2036500$ bước. Cậu xếp từng chữ số vào bảng nhé!']],
          lam: {
            loai: 'bang',
            so: '2036500',
            xep: true,
            nut: 'Chạm ô, bắt đầu từ bên phải',
            nhac: 'Chữ số cuối cùng đứng ở **hàng đơn vị**, ô ngoài cùng bên phải. Xếp từ phải sang trái nhé!',
            xepXong: 'Xếp xong! Cứ **3 hàng** thành **1 lớp**.',
            tim: [{ o: 4, vi: 'Hàng chục nghìn là cột “chục” của **lớp nghìn**.' }, { o: 6 }],
            xong: 'Chuẩn! Mỗi chữ số đứng ở một hàng, ba hàng liền nhau làm thành một lớp.',
          },
        },
        {
          nhip: 0,
          can: 'ten',
          ten: 'Thẻ: hệ thập phân và tách lớp',
          soTay: 'htp',
          noi: [['y-tuong', 'Ba hàng liền nhau ghép thành một **lớp**. Ghi vào sổ tay nhé!']],
          lam: { loai: 'the', the: 'htp', moi: true },
        },
        {
          nhip: 1,
          can: 'mau',
          ten: 'Xem mẫu: tách lớp số bước chân',
          noi: [['chi-tay', 'Xem tớ tách lớp số **$2 036 500$** từ **phải sang trái** nhé!']],
          lam: {
            loai: 'mau',
            buoc: [
              { hien: '$2036$[[$500$]]', loi: 'Đếm từ phải sang: $3$ chữ số đầu là **$500$** — đây là **lớp đơn vị**.' },
              { hien: '$2$ [[$036$]] $500$', loi: 'Đếm tiếp $3$ chữ số nữa là **$036$** — đây là **lớp nghìn**.' },
              { hien: '[[$2$]] $036$ $500$', loi: 'Còn lại **$2$** ở ngoài cùng bên trái — đây là **lớp triệu** (được ít hơn $3$ chữ số).' },
              { hien: '$2$ | $036$ | $500$', loi: 'Xong! Tách từ phải sang trái: lớp triệu $2$, lớp nghìn $036$, lớp đơn vị $500$.' },
            ],
          },
          daiSau: { l: 'Phải → trái' },
        },
        {
          nhip: 1,
          can: 'lac',
          ten: 'Làm quen: chữ số và nhóm 3 chữ số',
          noi: [['suy-nghi', 'Mỗi nhóm lẫn **một** thứ sai. Tìm thứ lạc nhé!']],
          lam: {
            loai: 'lac',
            xong: 'Chuẩn! Số tự nhiên dùng $10$ chữ số $0$ đến $9$ và tách nhóm $3$ chữ số từ bên phải.',
            nhom: [
              { tieu: 'Các chữ số từ 0 đến 9', pt: ['0', '5', 'X', '9'], la: 2, vi: 'Đây là chữ số quen thuộc của số tự nhiên mà!' },
              { tieu: 'Các nhóm có đúng 3 chữ số', pt: ['108', '450', '25', '900'], la: 2, vi: 'Số này có đủ 3 chữ số đấy!' },
              { tieu: 'Cách tách 3 chữ số từ bên phải', pt: ['1 250', '34 600', '123 4', '2 036 500'], la: 2, vi: 'Số này tách đúng 3 chữ số từ phải sang trái mà!' },
            ],
          },
        },
        {
          nhip: 1,
          can: 'cung',
          ten: 'Mẫu rồi làm cùng: tách lớp đúng hay sai',
          noi: [['vui', 'Tớ làm mẫu số đầu, cậu xem các số sau tách lớp đúng hay sai nhé!']],
          lam: {
            loai: 'dong',
            bac: 2,
            mau: { v: '4 512', hien: '$4 512$ → Đúng', loi: 'Từ phải sang: 512 đủ 3 chữ số, còn lại 4.' },
            dong: [
              { trai: '$15 800$', chon: ['Đúng', 'Sai'], dung: 0, vi: 'Từ phải sang: 800 là 3 chữ số, 15 sang lớp nghìn. Đúng!' },
              { trai: '$234 5$', chon: ['Đúng', 'Sai'], dung: 1, vi: 'Tách từ trái sang là sai! Đúng phải là 2 345.' },
              { trai: '$6 072 100$', chon: ['Đúng', 'Sai'], dung: 0, vi: 'Từ phải sang: 100, rồi 072, rồi 6. Đúng!' },
            ],
          },
        },
        {
          nhip: 1,
          can: 'noi',
          ten: 'Làm cùng: gọi tên lớp của 8 190 425',
          noi: [['suy-nghi', 'Số **$8 190 425$** đã tách sẵn ba lớp. Mỗi nhóm thuộc lớp nào?']],
          lam: {
            loai: 'dong',
            bac: 2,
            dong: [
              { trai: 'Nhóm $425$ ở cuối', chon: ['Đơn vị', 'Nghìn'], dung: 0, vi: 'Ba chữ số ngoài cùng bên phải là lớp đơn vị.' },
              { trai: 'Nhóm $190$ ở giữa', chon: ['Triệu', 'Nghìn'], dung: 1, vi: 'Ngay bên trái lớp đơn vị là lớp nghìn.' },
              { trai: 'Chữ số $8$ ở đầu', chon: ['Nghìn', 'Triệu'], dung: 1, vi: 'Bên trái lớp nghìn là lớp triệu.' },
            ],
          },
        },
        {
          nhip: 1,
          can: 'cung',
          ten: 'Mẫu rồi làm cùng: số lớp và số chữ số',
          noi: [['suy-nghi', 'Biết số lớp thì đếm được số chữ số. Tớ làm mẫu một số, cậu làm tiếp nhé!']],
          lam: {
            loai: 'dong',
            bac: 2,
            mau: { v: '45 120 300', hien: '$45 120 300$: $2 + 3 + 3 = 8$ chữ số', loi: 'Các lớp bên phải luôn đủ $3$ chữ số; chỉ lớp ngoài cùng bên trái có thể ít hơn.' },
            dong: [
              { trai: '3 lớp, lớp ngoài cùng bên trái có $1$ chữ số', chon: ['$7$', '$9$'], dung: 0, vi: 'Hai lớp bên phải đủ $3$ chữ số: $1 + 3 + 3 = 7$.' },
              { trai: '2 lớp, lớp ngoài cùng bên trái có $3$ chữ số', chon: ['$5$', '$6$'], dung: 1, vi: 'Cả hai lớp đủ $3$ chữ số: $3 + 3 = 6$.' },
              { trai: '4 lớp, lớp ngoài cùng bên trái có $2$ chữ số', chon: ['$11$', '$12$'], dung: 0, vi: 'Ba lớp bên phải đủ $3$ chữ số: $2 + 3 + 3 + 3 = 11$.' },
            ],
          },
        },
        {
          nhip: 1,
          can: 'tu',
          ten: 'Tự làm: tách lớp số 5412800',
          noi: [['suy-nghi', 'Đến lượt cậu tự tách lớp số viết liền **$5412800$** nhé!']],
          lam: {
            loai: 'chon',
            cot2: true,
            hoi: 'Cách tách lớp đúng của số $5412800$ là',
            nhan: 'Tách lớp từ phải sang trái',
            pa: [
              { h: '$541 280 0$', vi: 'Đang tách từ trái sang phải rồi. Phải đếm từ bên phải!' },
              { h: '$5 412 800$', dung: true, vi: 'Chuẩn! Đếm từ phải: 800, rồi 412, còn lại 5.' },
              { h: '$54 128 00$', vi: 'Lớp đơn vị ở cuối chỉ có 2 chữ số là chưa đủ 3 chữ số.' },
              { h: '$541 2800$', vi: 'Nhóm cuối có tới 4 chữ số, mỗi lớp chỉ có 3 chữ số.' },
            ],
            giai: 'Đếm từ phải sang, cứ 3 chữ số một lớp: $800$, rồi $412$, còn $5$ nên là $5 412 800$.',
            de: {
              can: 'tu',
              ten: 'Câu dễ hơn: tách lớp số 4 chữ số',
              noi: [['dong-vien', 'Thử số ngắn hơn trước nhé: đếm 3 chữ số từ bên phải!']],
              lam: {
                loai: 'chon',
                bac: 2,
                cot2: true,
                hoi: 'Cách tách lớp đúng của $7320$ là',
                pa: [
                  { h: '$7 320$', dung: true, vi: 'Đúng! Từ phải sang lấy 320, còn lại 7.' },
                  { h: '$732 0$', vi: 'Đừng đếm từ trái sang nhé, phải đếm 3 chữ số từ bên phải.' },
                ],
                giai: 'Từ phải sang lấy $320$, còn lại $7$: $7 320$.',
              },
            },
          },
        },
        {
          nhip: 2,
          can: 'mau',
          ten: 'Xem mẫu: đọc số bước chân 2 036 500',
          soTay: 'doc',
          noi: [['chi-tay', 'Tách lớp xong thì đọc từ **trái sang phải**. Xem tớ đọc **$2 036 500$** nhé!']],
          lam: {
            loai: 'mau',
            buoc: [
              { hien: '[[$2$]] | $036$ | $500$', loi: 'Lớp triệu là $2$: đọc **“hai triệu”**.' },
              { hien: '$2$ | [[$036$]] | $500$', loi: 'Lớp nghìn có $0$ đứng đầu: vẫn đọc đủ **“không trăm ba mươi sáu nghìn”**.' },
              { hien: '$2$ | $036$ | [[$500$]]', loi: 'Lớp đơn vị là $500$: đọc **“năm trăm”** (không đọc chữ “đơn vị”).' },
              { hien: '$2 036 500$', loi: 'Ghép lại: **hai triệu không trăm ba mươi sáu nghìn năm trăm**.' },
            ],
          },
          daiSau: { d: 'Trái → phải' },
        },
        {
          nhip: 2,
          can: 'ten',
          ten: 'Thẻ: cách đọc số nhiều chữ số',
          noi: [['khen', 'Nhớ kĩ chữ số $0$ đứng đầu lớp ở giữa vẫn phải đọc nhé!']],
          lam: { loai: 'the', the: 'doc' },
        },
        {
          nhip: 2,
          can: 'cung',
          ten: 'Làm cùng: đọc lớp có chữ số 0',
          noi: [['vui', 'Xét số **$7 018 005$**. Bốn bạn đọc hai lớp sau, ai đúng ai sai?']],
          lam: {
            loai: 'dong',
            bac: 2,
            dong: [
              { trai: 'An: $018$ đọc “không trăm mười tám”', chon: ['Đúng', 'Sai'], dung: 0, vi: 'Lớp nghìn 018 đọc đủ “không trăm mười tám nghìn”.' },
              { trai: 'Bình: $018$ đọc “một trăm tám mươi”', chon: ['Đúng', 'Sai'], dung: 1, vi: '018 không phải 180! Chữ số 0 ở hàng trăm nghìn.' },
              { trai: 'Chi: $005$ đọc “không trăm linh năm”', chon: ['Đúng', 'Sai'], dung: 0, vi: 'Lớp đơn vị 005 đọc là “không trăm linh năm”.' },
              { trai: 'Dũng: $005$ đọc “năm trăm”', chon: ['Đúng', 'Sai'], dung: 1, vi: '5 ở hàng đơn vị, không phải hàng trăm!' },
            ],
          },
        },
        {
          nhip: 3,
          can: 'mau',
          ten: 'Xem mẫu: viết số từ lời đọc',
          noi: [['chi-tay', 'Giờ làm ngược lại: nghe đọc rồi viết **“bốn triệu không trăm bảy mươi nghìn hai trăm”**.']],
          lam: {
            loai: 'mau',
            buoc: [
              { hien: '[[$4$]] | … | …', loi: '“Bốn triệu” → lớp triệu ghi **$4$**.' },
              { hien: '$4$ | [[$070$]] | …', loi: '“Không trăm bảy mươi nghìn” → lớp nghìn phải đủ $3$ chữ số: **$070$**.' },
              { hien: '$4$ | $070$ | [[$200$]]', loi: '“Hai trăm” → lớp đơn vị là **$200$**.' },
              { hien: '$4 070 200$', loi: 'Viết đủ ba lớp: **$4 070 200$**. Đừng quên chữ số $0$ đầu lớp nghìn nhé!' },
            ],
          },
          daiSau: { v: 'Đủ 3 chữ số' },
        },
        {
          nhip: 3,
          can: 'cung',
          ten: 'Làm cùng: ghép từng lớp khi viết số',
          noi: [['vui', 'Viết số **“chín triệu không trăm linh tám nghìn năm trăm”**. Chọn đúng từng lớp nhé!']],
          lam: {
            loai: 'dong',
            bac: 2,
            dong: [
              { trai: 'Lớp triệu (“chín triệu”)', chon: ['$9$', '$90$'], dung: 0, vi: 'Chín triệu thì lớp triệu chỉ có chữ số 9.' },
              { trai: 'Lớp nghìn (“không trăm linh tám”)', chon: ['$800$', '$008$'], dung: 1, vi: 'Đủ 3 chữ số: không trăm, linh (0 chục), tám → 008.' },
              { trai: 'Lớp đơn vị (“năm trăm”)', chon: ['$500$', '$005$'], dung: 0, vi: 'Năm trăm là 500, còn 005 là không trăm linh năm.' },
            ],
          },
        },
        {
          nhip: 4,
          can: 'chac',
          ten: 'Tự làm: sửa lỗi viết của Chi',
          noi: [['vui', 'Tự làm nhé! Chọn xong, cho tớ biết cậu chắc hay đoán.']],
          lam: {
            loai: 'chon',
            chac: true,
            cot2: true,
            hoi: 'Chi viết giá bộ máy chiếu “bảy triệu không trăm sáu mươi nghìn” là $7 600 000$. Viết đúng phải là',
            nhan: 'Viết số có chữ số 0 ở đầu lớp',
            pa: [
              { h: '$7 600 000$', vi: 'Đây là bảy triệu sáu trăm nghìn, bị sai lớp nghìn 060.' },
              { h: '$7 006 000$', vi: '006 là không trăm linh sáu nghìn, không phải sáu mươi nghìn.' },
              { h: '$7 060 000$', dung: true, vi: 'Chuẩn! Lớp triệu 7, lớp nghìn 060, lớp đơn vị 000.' },
              { h: '$7 060$', vi: 'Thiếu lớp đơn vị 000 rồi! Số có triệu phải đủ 3 lớp.' },
            ],
            giai: 'Lớp triệu $7$, lớp nghìn $060$, lớp đơn vị $000$ nên số đúng là $7 060 000$.',
            de: {
              can: 'tu',
              ten: 'Câu dễ hơn: lớp nghìn có số 0 đứng đầu',
              noi: [['dong-vien', 'Thử câu ngắn này trước nhé: nhìn kĩ lớp nghìn “không trăm năm mươi”!']],
              lam: {
                loai: 'chon',
                bac: 2,
                cot2: true,
                hoi: 'Số “ba triệu không trăm năm mươi nghìn” viết là',
                pa: [
                  { h: '$3 050 000$', dung: true, vi: 'Đúng! Không trăm năm mươi là 050.' },
                  { h: '$3 500 000$', vi: '500 là năm trăm nghìn, còn đề nói không trăm năm mươi nghìn.' },
                ],
                giai: 'Lớp nghìn là $050$, lớp đơn vị $000$: $3 050 000$.',
              },
            },
          },
        },
        {
          nhip: 4,
          can: 'cuoi',
          ten: 'Thẻ úp cuối Trạm 1',
          noi: [['thi-tham', 'Nhớ số bước chân $2 036 500$ mở bài không? Điền lại nhé!']],
          lam: {
            loai: 'up',
            tieu: 'Đọc và viết số',
            mat: 'doc',
            doan: [
              'Tách lớp cứ $3$ chữ số kể từ ',
              { chon: ['phải sang trái', 'trái sang phải'], dung: 0 },
              '. Đọc số thì đọc từng lớp từ ',
              { chon: ['trái sang phải', 'phải sang trái'], dung: 0 },
              '. Trong $2 036 500$, lớp nghìn là ',
              { chon: ['$036$', '$203$'], dung: 0 },
              ', đọc là “không trăm ba mươi sáu nghìn”.',
            ],
          },
        },
        {
          ten: 'Xong phần học',
          noi: [['khen', 'Xong phần học Trạm 1 rồi! Giờ cậu làm 4 câu lấy sao nhé.']],
          lam: { loai: 'xong' },
        },
      ],
    },
    2: {
      ten: 'Tìm giá trị chữ số theo hàng',
      nhip: ['Ôn', 'Tên hàng', 'Giá trị', '10 lần', 'Tự làm'],
      dai: [['h', 'Đếm hàng'], ['g', 'Giá trị'], ['m', '2 hàng liền']],
      the: {
        gt: {
          nhan: 'Quy tắc',
          tieu: 'Giá trị của chữ số theo hàng',
          loi: [
            'Mỗi chữ số có giá trị tùy vào **hàng** nó đứng (đếm từ phải sang: đơn vị, chục, trăm, nghìn, chục nghìn…).',
            'Chữ số $a$ ở hàng đơn vị, chục, trăm, nghìn có giá trị lần lượt là $a$, $a × 10$, $a × 100$, $a × 1 000$…',
          ],
          sgk: 'Giá trị của mỗi chữ số phụ thuộc vào hàng của nó. Chữ số a ở hàng đơn vị, hàng chục, hàng trăm, hàng nghìn, … có giá trị lần lượt là a, a × 10, a × 100, a × 1 000, …',
        },
        hl: {
          nhan: 'Tính chất',
          tieu: 'Hai hàng liền nhau',
          loi: [
            'Cứ **$10$ đơn vị** ở một hàng thì bằng **$1$ đơn vị** ở hàng liền trước nó.',
            'Ví dụ: $10$ đơn vị $= 1$ chục; $10$ chục $= 1$ trăm; $10$ trăm $= 1$ nghìn.',
          ],
          sgk: 'Trong hệ thập phân, cứ 10 đơn vị ở một hàng thì bằng 1 đơn vị ở hàng liền trước nó.',
        },
      },
      can: CAN,
      man: [
        {
          nhip: 0,
          can: 'on',
          ten: 'Ôn: tách lớp',
          noi: [['chao', 'Chào @ten! Trước khi học Trạm 2, nhớ lại Trạm 1 một chút nhé.']],
          lam: {
            loai: 'chon',
            cot2: true,
            hoi: 'Trong số $3 045 200$, lớp nghìn gồm các chữ số nào?',
            nhan: 'Ôn: xác định lớp',
            pa: [
              { h: '$3; 0; 4$', vi: 'Đừng đếm từ trái sang! Tách lớp từ phải sang trái nhé.' },
              { h: '$0; 4; 5$', dung: true, vi: 'Đúng! Từ phải sang: lớp đơn vị 200, lớp nghìn 045.' },
              { h: '$2; 0; 0$', vi: 'Đó là lớp đơn vị ở ngoài cùng bên phải.' },
              { h: '$4; 5; 2$', vi: 'Lớp đơn vị là 200, nên chữ số 2 không thuộc lớp nghìn.' },
            ],
            giai: 'Tách từ phải sang: lớp đơn vị $200$, lớp nghìn $045$, lớp triệu $3$.',
          },
        },
        {
          nhip: 1,
          can: 'mo',
          ten: 'Xem mẫu: đóng gói 2 465 cây bút chì',
          noi: [['chi-tay', 'Nhà sách nhập **$2 465$** cây bút chì đóng theo thùng, hộp và cây lẻ. Xem tên hàng nhé!']],
          lam: {
            loai: 'mau',
            buoc: [
              { hien: '$2 46$[[$5$]]', loi: 'Đếm từ phải sang: $5$ cây lẻ ở **hàng đơn vị**.' },
              { hien: '$2 4$[[$6$]]$5$', loi: '$6$ hộp (mỗi hộp $10$ cây) ở **hàng chục**.' },
              { hien: '$2$ [[$4$]]$65$', loi: '$4$ thùng nhỏ (mỗi thùng $100$ cây) ở **hàng trăm**.' },
              { hien: '[[$2$]] $465$', loi: '$2$ thùng lớn (mỗi thùng $1 000$ cây) ở **hàng nghìn**.' },
            ],
          },
          daiSau: { h: 'ĐV ← C ← T ← N' },
        },
        {
          nhip: 1,
          can: 'cung',
          ten: 'Làm cùng: gọi tên hàng của 8 391',
          noi: [['vui', 'Cậu đếm hàng từ **phải sang trái** cho từng chữ số của **$8 391$** nhé!']],
          lam: {
            loai: 'dong',
            bac: 2,
            dong: [
              { trai: 'Chữ số $1$', chon: ['Hàng đơn vị', 'Hàng chục'], dung: 0, vi: 'Đứng ngoài cùng bên phải là hàng đơn vị.' },
              { trai: 'Chữ số $9$', chon: ['Hàng trăm', 'Hàng chục'], dung: 1, vi: 'Từ phải sang: đơn vị (1), rồi chục (9).' },
              { trai: 'Chữ số $3$', chon: ['Hàng trăm', 'Hàng nghìn'], dung: 0, vi: 'Từ phải sang: đơn vị (1), chục (9), trăm (3).' },
              { trai: 'Chữ số $8$', chon: ['Hàng trăm', 'Hàng nghìn'], dung: 1, vi: 'Số có 4 chữ số, chữ số đứng đầu là hàng nghìn.' },
            ],
          },
        },
        {
          nhip: 1,
          can: 'cung',
          ten: 'Làm cùng: tìm hàng trong bảng (60 418)',
          noi: [['vui', 'Số lớn hơn thì nhìn bảng hàng – lớp. Tìm từng hàng trong số **$60 418$** nhé!']],
          lam: {
            loai: 'bang',
            so: '60418',
            tim: [{ o: 4, vi: 'Hàng chục nghìn là cột “chục” của **lớp nghìn**.' }, { o: 3 }, { o: 1 }],
            xong: 'Chuẩn! Tên hàng ở lớp nghìn là tên cột ghép với “nghìn”: chục nghìn, trăm nghìn.',
          },
        },
        {
          nhip: 2,
          can: 'mau',
          ten: 'Xem mẫu: giá trị theo hàng',
          soTay: 'gt',
          noi: [['chi-tay', 'Biết hàng rồi thì tìm ra ngay mỗi chữ số trong **$2 465$** đáng bao nhiêu cây!']],
          lam: {
            loai: 'mau',
            buoc: [
              { hien: '$6$ chục $= 6 × 10 =$ [[$60$]]', loi: 'Chữ số $6$ ở hàng chục nên có giá trị $60$.' },
              { hien: '$4$ trăm $= 4 × 100 =$ [[$400$]]', loi: 'Chữ số $4$ ở hàng trăm nên có giá trị $400$.' },
              { hien: '$2$ nghìn $= 2 × 1 000 =$ [[$2 000$]]', loi: 'Chữ số $2$ ở hàng nghìn nên có giá trị $2 000$.' },
              { hien: '$8 808$: [[$8 000$]], [[$800$]], [[$8$]]', loi: 'Cùng chữ số $8$ nhưng khác hàng thì giá trị khác hẳn nhau!' },
            ],
          },
          daiSau: { g: 'a × hàng' },
        },
        {
          nhip: 2,
          can: 'ten',
          ten: 'Thẻ: giá trị của chữ số',
          noi: [['y-tuong', 'Giá trị của chữ số tùy vào hàng nó đứng. Ghi vào sổ tay nhé!']],
          lam: { loai: 'the', the: 'gt', moi: true },
        },
        {
          nhip: 2,
          can: 'cung',
          ten: 'Mẫu rồi làm cùng: giá trị trong 36 209',
          noi: [['vui', 'Số **$36 209$** có $5$ chữ số. Tớ làm chữ số $9$, cậu làm tiếp nhé!']],
          lam: {
            loai: 'dong',
            bac: 2,
            mau: { v: '9', hien: 'Chữ số $9$ → giá trị $9$', loi: '9 ở hàng đơn vị nên có giá trị 9.' },
            dong: [
              { trai: 'Chữ số $2$', chon: ['$20$', '$200$'], dung: 1, vi: 'Từ phải sang: 9 đơn vị, 0 chục, 2 trăm → giá trị 200.' },
              { trai: 'Chữ số $0$', chon: ['$0$', '$10$'], dung: 0, vi: '0 ở hàng chục là 0 × 10 = 0. Chữ số 0 luôn có giá trị 0!' },
              { trai: 'Chữ số $6$', chon: ['$6 000$', '$600$'], dung: 0, vi: 'Từ phải sang: đơn vị, chục, trăm, nghìn. 6 ở hàng nghìn → 6 000.' },
              { trai: 'Chữ số $3$', chon: ['$3 000$', '$30 000$'], dung: 1, vi: 'Bên trái hàng nghìn là hàng chục nghìn: 3 × 10 000 = 30 000.' },
            ],
          },
        },
        {
          nhip: 3,
          can: 'mau',
          ten: 'Xem mẫu: 10 cái thành 1 gói lớn hơn',
          soTay: 'hl',
          noi: [['chi-tay', 'Nhà sách gom bút thế nào? Cứ đủ **$10$** thì đóng thành một gói lớn hơn. Xem nhé!']],
          lam: {
            loai: 'mau',
            buoc: [
              { hien: '$10$ cây lẻ $=$ [[$1$ hộp]]', loi: '$10$ đơn vị $= 1$ chục.' },
              { hien: '$10$ hộp $=$ [[$1$ thùng nhỏ]]', loi: '$10$ chục $= 1$ trăm.' },
              { hien: '$10$ thùng nhỏ $=$ [[$1$ thùng lớn]]', loi: '$10$ trăm $= 1$ nghìn.' },
              { hien: 'đơn vị → chục → trăm → nghìn', loi: 'Sang trái một hàng là gấp **$10$** lần. Đủ $10$ ở hàng nào thì đổi được $1$ ở hàng bên trái.' },
            ],
          },
          daiSau: { m: '10 → 1' },
        },
        {
          nhip: 3,
          can: 'ten',
          ten: 'Thẻ: hai hàng liền nhau',
          noi: [['y-tuong', '$10$ ở hàng này bằng $1$ ở hàng liền bên trái. Ghi vào sổ tay nhé!']],
          lam: { loai: 'the', the: 'hl', moi: true },
        },
        {
          nhip: 3,
          can: 'cung',
          ten: 'Làm cùng: đổi giữa hai hàng liền nhau',
          noi: [['vui', 'Cậu đổi thử nhé. Nhớ: chỉ sang **một** hàng bên trái thôi!']],
          lam: {
            loai: 'dong',
            bac: 2,
            dong: [
              { trai: '$10$ đơn vị $=$', chon: ['$1$ chục', '$1$ trăm'], dung: 0, vi: 'Bên trái hàng đơn vị là hàng chục.' },
              { trai: '$10$ trăm $=$', chon: ['$1$ triệu', '$1$ nghìn'], dung: 1, vi: 'Bên trái hàng trăm là hàng nghìn.' },
              { trai: '$10$ chục $=$', chon: ['$1$ trăm', '$1$ nghìn'], dung: 0, vi: 'Bên trái hàng chục là hàng trăm.' },
            ],
          },
        },
        {
          nhip: 3,
          can: 'mau',
          ten: 'Xem mẫu: đổi nhiều đơn vị, gấp mấy lần',
          noi: [['chi-tay', '$1$ trăm $= 10$ chục. Vậy $3$ trăm bằng bao nhiêu chục? Xem tớ nhé!']],
          lam: {
            loai: 'mau',
            buoc: [
              { hien: '$1$ trăm $= 10$ chục', loi: 'Mỗi trăm là $10$ chục.' },
              { hien: '$3$ trăm $= 3 × 10 =$ [[$30$ chục]]', loi: '$3$ trăm là $3$ lần $10$ chục: $30$ chục.' },
              { hien: '$2 222$: [[$20$]] và [[$2$]]', loi: 'Chữ số $2$ ở hàng chục có giá trị $20$, ở hàng đơn vị có giá trị $2$.' },
              { hien: '$20 : 2 =$ [[$10$]]', loi: 'Sang trái một hàng, giá trị gấp $10$ lần. Sang trái hai hàng thì gấp $100$ lần.' },
            ],
          },
        },
        {
          nhip: 3,
          can: 'cung',
          ten: 'Làm cùng: đổi nhiều đơn vị, gấp mấy lần',
          noi: [['vui', 'Cậu thử nhé. Nhớ: mỗi lần sang trái một hàng là gấp $10$ lần!']],
          lam: {
            loai: 'dong',
            bac: 2,
            dong: [
              { trai: '$4$ trăm $=$', chon: ['$40$ chục', '$4$ chục'], dung: 0, vi: 'Mỗi trăm là $10$ chục: $4 × 10 = 40$ chục.' },
              { trai: '$6$ nghìn $=$', chon: ['$600$ trăm', '$60$ trăm'], dung: 1, vi: 'Mỗi nghìn là $10$ trăm: $6 × 10 = 60$ trăm.' },
              { trai: 'Trong $7 777$, chữ số $7$ hàng trăm gấp chữ số $7$ hàng đơn vị', chon: ['$100$ lần', '$10$ lần'], dung: 0, vi: '$700 : 7 = 100$. Sang trái hai hàng là gấp $100$ lần.' },
            ],
          },
        },
        {
          nhip: 4,
          can: 'chac',
          ten: 'Tự làm: giá trị chữ số 5 trong 6 507',
          noi: [['vui', 'Tự làm nhé! Chọn xong, cho tớ biết cậu chắc hay đoán.']],
          lam: {
            loai: 'chon',
            chac: true,
            cot2: true,
            hoi: 'Trong số $6 507$, chữ số $5$ có giá trị là',
            nhan: 'Giá trị của chữ số theo hàng',
            pa: [
              { h: '$5$', vi: '5 là chữ số. Giá trị còn tùy hàng: đếm từ phải sang xem 5 ở hàng nào.' },
              { h: '$50$', vi: 'Hàng chục là chữ số 0. Chữ số 5 đứng xa hơn một hàng nữa.' },
              { h: '$500$', dung: true, vi: 'Chuẩn! Đơn vị 7, chục 0, trăm 5: giá trị 5 × 100 = 500.' },
              { h: '$5 000$', vi: 'Hàng nghìn là chữ số 6. Nhớ đếm hàng từ bên phải nhé.' },
            ],
            giai: 'Đếm từ phải: $7$ hàng đơn vị, $0$ hàng chục, $5$ hàng trăm. Giá trị là $5 × 100 = 500$.',
            de: {
              can: 'tu',
              ten: 'Câu dễ hơn: giá trị chữ số trong số 3 chữ số',
              noi: [['dong-vien', 'Thử số ngắn hơn nhé: đếm hàng từ bên phải!']],
              lam: {
                loai: 'chon',
                bac: 2,
                cot2: true,
                hoi: 'Trong số $352$, chữ số $5$ có giá trị là',
                pa: [
                  { h: '$50$', dung: true, vi: 'Đúng! 5 ở hàng chục: 5 × 10 = 50.' },
                  { h: '$5$', vi: 'Hàng đơn vị là chữ số 2. Chữ số 5 ở hàng chục.' },
                ],
                giai: 'Chữ số $5$ ở hàng chục nên có giá trị $5 × 10 = 50$.',
              },
            },
          },
        },
        {
          nhip: 4,
          can: 'cuoi',
          ten: 'Thẻ úp cuối Trạm 2',
          noi: [['thi-tham', 'Nhớ $2 465$ cây bút chì mở bài không? Điền lại nhé!']],
          lam: {
            loai: 'up',
            tieu: 'Giá trị theo hàng',
            mat: 'gt',
            doan: [
              'Đếm hàng từ ',
              { chon: ['phải sang trái', 'trái sang phải'], dung: 0 },
              '. Trong $2 465$, chữ số $4$ có giá trị ',
              { chon: ['$400$', '$4$'], dung: 0 },
              '. Cứ $10$ chục bằng ',
              { chon: ['$1$ trăm', '$1$ nghìn'], dung: 0 },
              '.',
            ],
          },
        },
        {
          ten: 'Xong phần học',
          noi: [['khen', 'Xong phần học Trạm 2 rồi! Giờ cậu làm 4 câu lấy sao nhé.']],
          lam: { loai: 'xong' },
        },
      ],
    },
    3: {
      ten: 'Viết số thành tổng theo hàng',
      nhip: ['Ôn', 'Tách tổng', 'Ghép số', 'Kí hiệu', 'Tự làm'],
      dai: [['t', 'Tách'], ['g', 'Ghép'], ['k', 'Kí hiệu']],
      the: {
        tong: {
          nhan: 'Quy tắc',
          tieu: 'Viết số thành tổng theo hàng',
          loi: [
            'Mỗi số bằng **tổng giá trị** các chữ số của nó: $2 354 = 2 × 1 000 + 3 × 100 + 5 × 10 + 4$.',
            'Hàng nào có chữ số $0$ thì bỏ qua khi tách, nhưng phải giữ chữ số $0$ khi ghép lại thành số.',
          ],
          sgk: 'Mỗi số tự nhiên viết trong hệ thập phân đều biểu diễn được thành tổng giá trị các chữ số của nó. Ví dụ: 236 = (2 × 100) + (3 × 10) + 6.',
        },
        ki: {
          nhan: 'Kí hiệu',
          tieu: 'Số viết bằng chữ có gạch trên',
          loi: [
            '$‾ab‾$ là số có hai chữ số: $a$ chục, $b$ đơn vị ($a ≠ 0$). $‾ab‾ = a × 10 + b$.',
            '$‾abc‾ = a × 100 + b × 10 + c$ ($a ≠ 0$). Gạch trên để không nhầm với phép nhân $a × b$.',
          ],
          sgk: '$‾ab‾$ là số tự nhiên có chữ số hàng chục là $a$, chữ số hàng đơn vị là $b$ ($a ≠ 0$): $‾ab‾ = a × 10 + b$. $‾abc‾$ là số có chữ số hàng trăm là $a$, hàng chục là $b$, hàng đơn vị là $c$ ($a ≠ 0$): $‾abc‾ = a × 100 + b × 10 + c$.',
        },
      },
      can: CAN,
      man: [
        {
          nhip: 0,
          can: 'on',
          ten: 'Ôn: giá trị chữ số',
          noi: [['chao', 'Chào @ten! Nhớ lại Trạm 2 một chút trước khi học tiếp nhé.']],
          lam: {
            loai: 'chon',
            cot2: true,
            hoi: 'Trong số $9 371$, chữ số $3$ có giá trị là',
            nhan: 'Ôn: giá trị chữ số',
            pa: [
              { h: '$3$', vi: '3 là chữ số. Giá trị tùy hàng: 3 đứng ở hàng trăm.' },
              { h: '$30$', vi: 'Hàng chục là chữ số 7. Đếm lại từ bên phải nhé.' },
              { h: '$300$', dung: true, vi: 'Đúng! 3 ở hàng trăm: 3 × 100 = 300.' },
              { h: '$3 000$', vi: 'Hàng nghìn là chữ số 9 mà.' },
            ],
            giai: 'Đếm từ phải: $1$ đơn vị, $7$ chục, $3$ trăm. Giá trị là $3 × 100 = 300$.',
          },
        },
        {
          nhip: 1,
          can: 'mo',
          ten: 'Xem mẫu: đếm thẻ điểm hội chợ',
          noi: [['chi-tay', 'Chi đổi được **$2 354$** điểm hội chợ: thẻ $1 000$, $100$, $10$ và $1$ điểm. Xem tớ đếm nhé!']],
          lam: {
            loai: 'mau',
            buoc: [
              { hien: '[[$2$]] thẻ nghìn $= 2 × 1 000$', loi: 'Chữ số $2$ ở hàng nghìn: $2$ thẻ $1 000$ điểm.' },
              { hien: '[[$3$]] thẻ trăm $= 3 × 100$', loi: 'Chữ số $3$ ở hàng trăm: $3$ thẻ $100$ điểm.' },
              { hien: '[[$5$]] thẻ chục $= 5 × 10$; [[$4$]] thẻ $1$ điểm', loi: '$5$ thẻ $10$ điểm và $4$ thẻ $1$ điểm.' },
              { hien: '$2 354 = 2 × 1 000 + 3 × 100 + 5 × 10 + 4$', loi: 'Cộng giá trị mọi chữ số lại là ra số ban đầu.' },
            ],
          },
          daiSau: { t: 'Chữ số × hàng' },
        },
        {
          nhip: 1,
          can: 'ten',
          ten: 'Thẻ: viết số thành tổng',
          noi: [['y-tuong', 'Mỗi số là tổng giá trị các chữ số của nó. Ghi vào sổ tay nhé!']],
          lam: { loai: 'the', the: 'tong', moi: true },
        },
        {
          nhip: 1,
          can: 'cung',
          ten: 'Mẫu rồi làm cùng: tách 6 718',
          noi: [['vui', 'Tách số **$6 718$** thành tổng. Tớ làm chữ số $6$, cậu làm tiếp nhé!']],
          lam: {
            loai: 'dong',
            bac: 2,
            mau: { v: '6', hien: 'Chữ số $6$ → $6 × 1 000$', loi: '6 ở hàng nghìn nên viết 6 × 1 000.' },
            dong: [
              { trai: 'Chữ số $7$', chon: ['$7$', '$7 × 100$'], dung: 1, vi: '7 ở hàng trăm, phải nhân với 100.' },
              { trai: 'Chữ số $1$', chon: ['$1 × 10$', '$1 × 100$'], dung: 0, vi: 'Từ phải sang: 8 đơn vị, 1 chục.' },
              { trai: 'Chữ số $8$', chon: ['$8$', '$8 × 10$'], dung: 0, vi: '8 ở hàng đơn vị, giữ nguyên là 8.' },
            ],
          },
        },
        {
          nhip: 1,
          can: 'dau',
          ten: 'Làm cùng: ai tách đúng?',
          noi: [['suy-nghi', 'Ba bạn tách số thành tổng. Cậu xem ai đúng, ai sai nhé!']],
          lam: {
            loai: 'dong',
            bac: 2,
            dong: [
              { trai: 'An: $7 842 = 7 + 8 + 4 + 2$', chon: ['Đúng', 'Sai'], dung: 1, vi: 'Quên nhân với hàng! 7 + 8 + 4 + 2 chỉ bằng 21.' },
              { trai: 'Bình: $905 = 9 × 100 + 5$', chon: ['Đúng', 'Sai'], dung: 0, vi: 'Hàng chục là 0 nên bỏ qua. Đúng!' },
              { trai: 'Chi: $604 = 6 × 100 + 4 × 10$', chon: ['Đúng', 'Sai'], dung: 1, vi: 'Hàng chục là 0; chữ số 4 ở hàng đơn vị, giữ nguyên là 4.' },
            ],
          },
        },
        {
          nhip: 2,
          can: 'nguoc',
          ten: 'Xem mẫu: ghép tổng thành số',
          noi: [['chi-tay', 'Giờ làm ngược lại: từ tổng ghép về số. Chỗ nào thiếu hàng thì sao? Xem nhé!']],
          lam: {
            loai: 'mau',
            buoc: [
              { hien: '$3 × 1 000 + 5 × 10 + 2$', loi: 'Có nghìn, có chục, có đơn vị. Còn hàng trăm thì không thấy!' },
              { hien: '[[$3$]] nghìn, [[$0$]] trăm', loi: 'Hàng nghìn ghi $3$. Không có trăm thì hàng trăm ghi **$0$** để giữ chỗ.' },
              { hien: '$3$ nghìn, $0$ trăm, [[$5$]] chục, [[$2$]] đơn vị', loi: 'Hàng chục ghi $5$, hàng đơn vị ghi $2$.' },
              { hien: '[[$3 052$]]', loi: 'Ghép lại được $3 052$. Quên chữ số $0$ thì thành $352$, sai hẳn!' },
            ],
          },
          daiSau: { g: 'Thiếu hàng → 0' },
        },
        {
          nhip: 2,
          can: 'cung',
          ten: 'Làm cùng: ghép tổng thành số',
          noi: [['vui', 'Cậu ghép thử nhé. Hàng nào vắng thì nhớ chữ số $0$!']],
          lam: {
            loai: 'dong',
            bac: 2,
            dong: [
              { trai: '$7 × 100 + 3$', chon: ['$73$', '$703$'], dung: 1, vi: 'Không có chục nên hàng chục là 0: 703.' },
              { trai: '$4 × 1 000 + 6 × 10$', chon: ['$4 060$', '$460$'], dung: 0, vi: 'Hàng trăm và hàng đơn vị đều là 0: 4 060.' },
              { trai: '$1 × 1 000 + 9 × 100 + 8$', chon: ['$1 908$', '$198$'], dung: 0, vi: 'Hàng chục vắng nên ghi 0: 1 908.' },
            ],
          },
        },
        {
          nhip: 3,
          can: 'mau',
          ten: 'Xem mẫu: kí hiệu số ab gạch trên',
          soTay: 'ki',
          noi: [['chi-tay', 'Số có hai chữ số mà chưa biết chữ số nào, ta viết bằng chữ có **gạch trên**. Xem nhé!']],
          lam: {
            loai: 'mau',
            buoc: [
              { hien: '$‾ab‾$: [[$a$ chục]], [[$b$ đơn vị]]', loi: '$a$ là chữ số hàng chục, $b$ là chữ số hàng đơn vị.' },
              { hien: '$‾ab‾ = a × 10 + b$', loi: 'Tách theo hàng như mọi số khác.' },
              { hien: '$a = 4$, $b = 7$: $‾ab‾ = 47 = 4 × 10 + 7$', loi: 'Thay chữ bằng chữ số là ra một số thật.' },
              { hien: '$‾ab‾ ≠ a × b$; $a ≠ 0$', loi: 'Gạch trên để khỏi nhầm với phép nhân. Chữ số đầu $a$ phải khác $0$.' },
            ],
          },
          daiSau: { k: '$‾ab‾$, $‾abc‾$' },
        },
        {
          nhip: 3,
          can: 'ten',
          ten: 'Thẻ: kí hiệu số có gạch trên',
          noi: [['y-tuong', 'Kí hiệu này còn dùng nhiều ở các bài sau. Ghi vào sổ tay nhé!']],
          lam: { loai: 'the', the: 'ki', moi: true },
        },
        {
          nhip: 3,
          can: 'cung',
          ten: 'Làm cùng: đúng hay sai với kí hiệu',
          noi: [['suy-nghi', 'Mỗi dòng dưới đây đúng hay sai? Nhớ gạch trên nghĩa là gì nhé!']],
          lam: {
            loai: 'dong',
            bac: 2,
            dong: [
              { trai: '$‾ab‾ = a + b$', chon: ['Đúng', 'Sai'], dung: 1, vi: 'Quên nhân với hàng: a là chục nên a × 10.' },
              { trai: '$‾ab‾ = a × b$', chon: ['Đúng', 'Sai'], dung: 1, vi: 'Gạch trên không phải phép nhân. Ví dụ 47 ≠ 4 × 7.' },
              { trai: '$‾abc‾ = a × 100 + b × 10 + c$', chon: ['Đúng', 'Sai'], dung: 0, vi: 'a hàng trăm, b hàng chục, c hàng đơn vị. Đúng!' },
            ],
          },
        },
        {
          nhip: 3,
          can: 'cung',
          ten: 'Mẫu rồi làm cùng: kí hiệu có chữ số 0, thay số',
          noi: [['suy-nghi', 'Kí hiệu cũng có thể có chữ số $0$, hoặc thay chữ bằng số. Tớ làm mẫu một dòng nhé!']],
          lam: {
            loai: 'dong',
            bac: 2,
            mau: { v: 'a0b', hien: '$‾a0b‾ = a × 100 + b$', loi: 'Hàng chục là $0$ nên bỏ qua, giống $905 = 9 × 100 + 5$.' },
            dong: [
              { trai: '$a = 2$, $b = 7$: $‾a0b‾ =$', chon: ['$207$', '$27$'], dung: 0, vi: 'Giữ chữ số $0$ ở hàng chục: $207$.' },
              { trai: '$‾ab0‾ =$', chon: ['$a × 100 + b × 10$', '$a × 10 + b$'], dung: 0, vi: '$a$ ở hàng trăm, $b$ ở hàng chục, hàng đơn vị là $0$.' },
              { trai: '$a = 3$, $b = 5$: $‾ab‾ + ‾ba‾ =$', chon: ['$35 + 53 = 88$', '$3 + 5 + 5 + 3 = 16$'], dung: 0, vi: '$‾ab‾ = 35$, $‾ba‾ = 53$: thay chữ số vào rồi mới cộng.' },
            ],
          },
        },
        {
          nhip: 4,
          can: 'chac',
          ten: 'Tự làm: tách số 5 009',
          noi: [['vui', 'Tự làm nhé! Chọn xong, cho tớ biết cậu chắc hay đoán.']],
          lam: {
            loai: 'chon',
            chac: true,
            hoi: 'Số $5 009$ viết thành tổng giá trị các chữ số là',
            nhan: 'Viết số thành tổng (có chữ số 0)',
            pa: [
              { h: '$5 + 0 + 0 + 9$', vi: 'Quên nhân với hàng rồi: tổng này chỉ bằng 14.' },
              { h: '$5 × 100 + 9$', vi: '5 ở hàng nghìn, không phải hàng trăm. Đếm lại từ phải nhé.' },
              { h: '$5 × 1 000 + 9$', dung: true, vi: 'Chuẩn! Hàng trăm, hàng chục đều là 0 nên bỏ qua.' },
              { h: '$5 × 1 000 + 9 × 10$', vi: '9 ở hàng đơn vị, giữ nguyên là 9.' },
            ],
            giai: '$5$ ở hàng nghìn, hai chữ số $0$ bỏ qua, $9$ ở hàng đơn vị: $5 009 = 5 × 1 000 + 9$.',
            de: {
              can: 'tu',
              ten: 'Câu dễ hơn: tách số 3 chữ số có chữ số 0',
              noi: [['dong-vien', 'Thử số ngắn hơn nhé: $603$ có hàng chục là $0$.']],
              lam: {
                loai: 'chon',
                bac: 2,
                cot2: true,
                hoi: 'Số $603$ viết thành tổng là',
                pa: [
                  { h: '$6 × 100 + 3$', dung: true, vi: 'Đúng! 6 trăm, 0 chục, 3 đơn vị.' },
                  { h: '$6 × 10 + 3$', vi: '6 × 10 + 3 = 63. Chữ số 6 ở hàng trăm.' },
                ],
                giai: '$6$ ở hàng trăm, hàng chục là $0$: $603 = 6 × 100 + 3$.',
              },
            },
          },
        },
        {
          nhip: 4,
          can: 'cuoi',
          ten: 'Thẻ úp cuối Trạm 3',
          noi: [['thi-tham', 'Nhớ $2 354$ điểm hội chợ của Chi không? Điền lại nhé!']],
          lam: {
            loai: 'up',
            tieu: 'Viết số thành tổng',
            mat: 'tong',
            doan: [
              '$2 354 = 2 × 1 000 + 3 × 100 + $',
              { chon: ['$5 × 10$', '$5$'], dung: 0 },
              '$ + 4$. Số $‾ab‾$ bằng ',
              { chon: ['$a × 10 + b$', '$a + b$'], dung: 0 },
              ', với chữ số $a$ ',
              { chon: ['khác $0$', 'bằng $0$'], dung: 0 },
              '.',
            ],
          },
        },
        {
          ten: 'Xong phần học',
          noi: [['khen', 'Xong phần học Trạm 3 rồi! Giờ cậu làm 4 câu lấy sao nhé.']],
          lam: { loai: 'xong' },
        },
      ],
    },
    4: {
      ten: 'Đọc, viết số La Mã',
      nhip: ['Ôn', 'Năm mảnh', 'Đọc số', 'Viết số', 'Tự làm'],
      dai: [['m', '5 mảnh'], ['d', 'Đọc'], ['v', 'Viết']],
      the: {
        lm: {
          nhan: 'Số La Mã',
          tieu: 'Số La Mã từ 1 đến 30',
          loi: [
            'Năm mảnh: **I** là $1$, **V** là $5$, **X** là $10$, **IV** là $4$, **IX** là $9$.',
            'Giá trị số La Mã là **tổng** giá trị các mảnh. Chữ I và X không viết liền nhau quá $3$ lần.',
          ],
          sgk: 'Các số La Mã từ 1 đến 30 được ghép từ các thành phần I, V, X, IV, IX, có giá trị lần lượt là 1, 5, 10, 4, 9. Giá trị của một số La Mã bằng tổng giá trị các thành phần của nó. Mỗi chữ I, X không được viết liền nhau quá ba lần.',
        },
        vlm: {
          nhan: 'Quy tắc',
          tieu: 'Viết số La Mã',
          loi: [
            'Tách số thành chục và phần lẻ: $24 = 20 + 4$ → XX và IV → **XXIV**.',
            'Mảnh lớn viết trước, mảnh nhỏ viết sau.',
          ],
        },
      },
      can: CAN,
      man: [
        {
          nhip: 0,
          can: 'on',
          ten: 'Ôn: viết số thành tổng',
          noi: [['chao', 'Chào @ten! Nhớ lại Trạm 3 một chút trước khi học số La Mã nhé.']],
          lam: {
            loai: 'chon',
            cot2: true,
            hoi: 'Số $508$ viết thành tổng là',
            nhan: 'Ôn: viết số thành tổng',
            pa: [
              { h: '$5 × 100 + 8$', dung: true, vi: 'Đúng! Hàng chục là 0 nên bỏ qua.' },
              { h: '$5 × 10 + 8$', vi: '5 × 10 + 8 = 58. Chữ số 5 ở hàng trăm.' },
              { h: '$5 + 0 + 8$', vi: 'Quên nhân với hàng: tổng này chỉ bằng 13.' },
              { h: '$5 × 100 + 8 × 10$', vi: '8 ở hàng đơn vị, giữ nguyên là 8.' },
            ],
            giai: '$5$ trăm, $0$ chục, $8$ đơn vị: $508 = 5 × 100 + 8$.',
          },
        },
        {
          nhip: 1,
          can: 'mo',
          ten: 'Xem mẫu: thế kỉ XXI trên bìa sách',
          noi: [['chi-tay', 'Bìa sách Lịch sử 6 có ghi **Thế kỉ XXI**. Chữ cái mà là số đấy! Xem tớ đọc nhé.']],
          lam: {
            loai: 'mau',
            buoc: [
              { hien: 'Thế kỉ [[XXI]]', loi: 'Đây là **số La Mã**: người La Mã xưa ghi số bằng chữ cái.' },
              { hien: '[[X]] [[X]] I', loi: 'Mỗi chữ **X** là $10$.' },
              { hien: 'X X [[I]]', loi: 'Chữ **I** là $1$.' },
              { hien: '$10 + 10 + 1 =$ [[$21$]]', loi: 'Cộng lại được $21$: thế kỉ $21$, thế kỉ chúng ta đang sống!' },
            ],
          },
          daiSau: { m: 'I V X IV IX' },
        },
        {
          nhip: 1,
          can: 'ten',
          ten: 'Thẻ: năm mảnh của số La Mã',
          noi: [['y-tuong', 'Chỉ cần nhớ **5 mảnh** này là đọc được mọi số từ $1$ đến $30$. Ghi vào sổ tay nhé!']],
          lam: { loai: 'the', the: 'lm', moi: true },
        },
        {
          nhip: 1,
          can: 'cung',
          ten: 'Mẫu rồi làm cùng: giá trị từng mảnh',
          noi: [['vui', 'Tớ làm mảnh V, cậu làm các mảnh còn lại nhé!']],
          lam: {
            loai: 'dong',
            bac: 2,
            mau: { v: 'V', hien: 'V → $5$', loi: 'Mảnh V có giá trị 5.' },
            dong: [
              { trai: 'X', chon: ['$10$', '$100$'], dung: 0, vi: 'Mảnh X có giá trị 10.' },
              { trai: 'IV', chon: ['$6$', '$4$'], dung: 1, vi: 'I đứng trước V là mảnh IV, giá trị 4. VI mới là 6.' },
              { trai: 'IX', chon: ['$9$', '$11$'], dung: 0, vi: 'I đứng trước X là mảnh IX, giá trị 9. XI mới là 11.' },
            ],
          },
        },
        {
          nhip: 2,
          can: 'mau',
          ten: 'Xem mẫu: đọc XXIV',
          noi: [['chi-tay', 'Đọc số La Mã: tách thành các mảnh rồi **cộng** lại. Xem tớ đọc **XXIV** nhé!']],
          lam: {
            loai: 'mau',
            buoc: [
              { hien: 'XXIV → [[X]] [[X]] [[IV]]', loi: 'Tách mảnh: X, X, IV. Chữ I đứng trước V nên IV đi liền một mảnh.' },
              { hien: '$10 + 10 + 4 =$ [[$24$]]', loi: 'Cộng giá trị các mảnh: XXIV là $24$.' },
              { hien: 'XXVI → X X V I → [[$26$]]', loi: 'Còn XXVI: I đứng **sau** V nên là hai mảnh V và I: $10 + 10 + 5 + 1 = 26$.' },
            ],
          },
          daiSau: { d: 'Cộng các mảnh' },
        },
        {
          nhip: 2,
          can: 'cung',
          ten: 'Làm cùng: đọc số La Mã',
          noi: [['vui', 'Cậu đọc thử nhé. Tách mảnh trước rồi mới cộng!']],
          lam: {
            loai: 'dong',
            bac: 2,
            dong: [
              { trai: 'XIII', chon: ['$13$', '$103$'], dung: 0, vi: 'Không ghép như số thường: X + I + I + I = 10 + 3 = 13.' },
              { trai: 'XIV', chon: ['$16$', '$14$'], dung: 1, vi: 'Tách X và IV: 10 + 4 = 14. XVI mới là 16.' },
              { trai: 'XXIX', chon: ['$29$', '$31$'], dung: 0, vi: 'Tách X, X, IX: 10 + 10 + 9 = 29.' },
            ],
          },
        },
        {
          nhip: 3,
          can: 'nguoc',
          ten: 'Xem mẫu: viết 28 bằng số La Mã',
          soTay: 'vlm',
          noi: [['chi-tay', 'Giờ làm ngược lại: viết **$28$** bằng số La Mã. Xem nhé!']],
          lam: {
            loai: 'mau',
            buoc: [
              { hien: '$28 = 20 + 8$', loi: 'Tách thành phần chục và phần lẻ.' },
              { hien: '$20$ → [[XX]]', loi: '$20 = 10 + 10$: hai chữ X.' },
              { hien: '$8 = 5 + 3$ → [[VIII]]', loi: '$8 = 5 + 1 + 1 + 1$: V rồi ba chữ I.' },
              { hien: '$28$ → [[XXVIII]]', loi: 'Mảnh lớn viết trước: XXVIII. Ba chữ I liền nhau vẫn được, bốn thì không.' },
            ],
          },
          daiSau: { v: 'Lớn trước, nhỏ sau' },
        },
        {
          nhip: 3,
          can: 'ten',
          ten: 'Thẻ: cách viết số La Mã',
          noi: [['y-tuong', 'Tách số, viết mảnh lớn trước. Ghi vào sổ tay nhé!']],
          lam: { loai: 'the', the: 'vlm', moi: true },
        },
        {
          nhip: 3,
          can: 'cung',
          ten: 'Làm cùng: chọn cách viết đúng',
          noi: [['suy-nghi', 'Mỗi số có hai cách viết. Cậu chọn cách đúng nhé!']],
          lam: {
            loai: 'dong',
            bac: 2,
            dong: [
              { trai: 'Số $15$', chon: ['XV', 'VX'], dung: 0, vi: 'Mảnh lớn viết trước: X (10) rồi V (5).' },
              { trai: 'Số $24$', chon: ['XXIIII', 'XXIV'], dung: 1, vi: 'Không viết bốn chữ I liền nhau: 4 là mảnh IV.' },
              { trai: 'Số $27$', chon: ['XXVII', 'XXIIIIIII'], dung: 0, vi: '27 = 10 + 10 + 5 + 1 + 1: XXVII.' },
            ],
          },
        },
        {
          nhip: 4,
          can: 'chac',
          ten: 'Tự làm: sửa cách viết số 19 của Chi',
          noi: [['vui', 'Tự làm nhé! Chọn xong, cho tớ biết cậu chắc hay đoán.']],
          lam: {
            loai: 'chon',
            chac: true,
            cot2: true,
            hoi: 'Chi viết số $19$ bằng số La Mã là XVIIII. Bạn ấy viết sai. Viết đúng số $19$ là',
            nhan: 'Viết số La Mã có phần 4, 9',
            pa: [
              { h: 'XXI', vi: 'XXI = 10 + 10 + 1 = 21, không phải 19.' },
              { h: 'IXX', vi: 'Phải viết phần chục X trước, rồi mới đến phần 9 là IX.' },
              { h: 'XIX', dung: true, vi: 'Chuẩn! 19 = 10 + 9: viết X rồi IX.' },
              { h: 'XVIIII', vi: 'Chữ I đứng liền nhau 4 lần là sai luật.' },
            ],
            giai: 'Tách $19 = 10 + 9$: $10$ là X, $9$ là IX nên viết là XIX.',
            de: {
              can: 'tu',
              ten: 'Câu dễ hơn: viết số 14',
              noi: [['dong-vien', 'Thử tách số 14 = 10 + 4 trước nhé!']],
              lam: {
                loai: 'chon',
                bac: 2,
                cot2: true,
                hoi: 'Số $14 = 10 + 4$ viết bằng số La Mã là',
                pa: [
                  { h: 'XIV', dung: true, vi: 'Đúng! 10 là X, 4 là IV → XIV.' },
                  { h: 'XIIII', vi: 'Chữ I không được viết liền nhau quá 3 lần.' },
                ],
                giai: '$10$ là X, $4$ là IV nên $14$ viết là XIV.',
              },
            },
          },
        },
        {
          nhip: 4,
          can: 'cuoi',
          ten: 'Thẻ úp cuối Trạm 4',
          noi: [['thi-tham', 'Thẻ úp cuối bài, không nhìn sổ tay nhé!']],
          lam: {
            loai: 'up',
            tieu: 'Số La Mã',
            mat: 'lm',
            doan: [
              'Số La Mã từ $1$ đến $30$ ghép từ $5$ mảnh: I, V, X, ',
              { chon: ['IV, IX', 'VI, XI'], dung: 0 },
              '. Chữ I và X không viết liền quá ',
              { chon: ['$3$ lần', '$4$ lần'], dung: 0 },
              '. Thế kỉ XXI là thế kỉ ',
              { chon: ['$21$', '$19$'], dung: 0 },
              '.',
            ],
          },
        },
        {
          ten: 'Xong phần học',
          noi: [['an-mung', 'Xong phần học Trạm 4, xong cả Bài 2 rồi! Giờ cậu làm 4 câu lấy sao nhé.']],
          lam: { loai: 'xong' },
        },
      ],
    },
  },
};
