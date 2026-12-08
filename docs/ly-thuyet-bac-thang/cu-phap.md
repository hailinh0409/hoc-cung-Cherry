# Soạn lý thuyết bậc thang (file lý thuyết riêng, không dùng LaTeX)

Thầy chốt 06/12/2026 (PR #134): phần **học lý thuyết** của trạm viết thành file dữ liệu riêng cho mỗi bài. **Câu lấy sao và bài tập vẫn ở file `.tex`** (`hoc-cung-cherry/ngan-hang/tram/lop<N>/<mã bài>.tex`) như cũ.

- File: `hoc-cung-cherry/ly-thuyet/<mã bài>.js`, ví dụ `k6-b1.js`. Mẫu đầy đủ: [k6-b1.js](../../hoc-cung-cherry/ly-thuyet/k6-b1.js).
- Bài có file này: trạm nào có trong file thì phần học chạy kiểu bậc thang. Học xong, em làm câu lấy sao của trạm như cũ.
- Trạm không có trong file vẫn học kiểu cũ từ `.tex`.
- Soát trước khi đẩy: `cd hoc-cung-cherry && node scripts/kiem-ly-thuyet.mjs`. Lệnh in từng lỗi kèm trạm, màn (build cũng dừng nếu file có lỗi), và các cảnh báo nên sửa.
- Soạn hàng loạt với Gemini: [ke-hoach-gemini.md](ke-hoach-gemini.md); lời nhắn gửi Gemini: [loi-nhan-gemini.md](loi-nhan-gemini.md).

## Cách dạy: bậc thang có lưới đỡ

Mục tiêu: **học sinh trung bình cũng hiểu**. Mỗi ý mới đi ba bậc:

1. **① Cherry làm mẫu** (`mau`, hoặc `dong` có `mau`): em xem từng bước, chỉ bấm "Bước tiếp".
2. **② Làm cùng** (`ghep`, `dong` có `bac: 2`): Cherry làm sẵn một phần, em làm phần còn lại; sai thì Cherry soi giúp.
3. **③ Tự làm** (`chon`, `dong` có `bac: 3`). Sai lần 1 thì có gợi ý. Sai lần 2 thì hiện lời giải, rồi thêm ngay **một câu dễ hơn** (`de`).

Thứ tự trong một trạm:
- **Tình huống**: việc thật, đồ vật quen.
- **Làm quen**: nhiều ví dụ khác loại, có "thứ lạc".
- **Gọi tên**: thẻ kiến thức, lời thường trước, lời SGK sau (trường `sgk`: học sinh chỉ thấy trong Sổ tay, thầy chốt 06/12/2026).
- Các bậc ① ② ③ cho từng ý.
- Nhịp cuối "Tự làm": **đúng 1 câu** `chon` có `chac`, `nhan`, `de` (thầy chốt 06/12/2026: câu lấy sao lo phần luyện còn lại).
- **Thẻ úp** cuối trạm: tự nhớ lại.
- Màn `xong`.

**Hình và lời thường đi trước, kí hiệu đi sau.** Mỗi màn chỉ một việc, đủ gọn để không phải cuộn trên điện thoại 390×844.

## Lượt ngắn (thầy duyệt làm thử 07/12/2026, Toán 6 Bài 1 Trạm 1)

Chia phần học của trạm thành **3–4 lượt, mỗi lượt một ý, 3–5 màn, khoảng 10 lần em trả lời** (thầy chốt 07/12/2026), để em không bỏ app giữa chừng. Một lần trả lời là một lần em chọn, ghép một phần tử, hay điền một chỗ trống; bấm "Bước tiếp" ở màn mẫu không tính. Soát báo khi một lượt dưới 8 hoặc quá 14 lần. Màn mở một lượt có thêm `luot: 'Tên lượt'` (≤ 14 kí tự; màn 1 phải có). Khi trạm có lượt:
- Thanh trên cùng hiện các lượt thay cho nhịp; ô lượt đang học đầy dần theo màn.
- Xong lượt: màn mừng (+5 XP lần đầu xong mỗi lượt), nút "Học lượt N ›" hoặc "Nghỉ đã" (về bản đồ). Lượt cuối mừng chung ở màn `xong`.
- Em bỏ giữa trạm thì lần sau học tiếp từ lượt đang dở (lưu ở `P.btl`); màn `xong` có nút "Học lại" (học lại từ lượt 1).
- Cherry nói ngay (không chờ hiệu ứng gõ chữ). Màn mẫu nên ≤ 3 bước.
- 4 câu lấy sao vẫn ở cuối trạm (lượt lấy sao).

## Kiểu gọn (thầy chốt 08/12/2026, tối giản như Duolingo; làm thử Toán 6 Bài 1 Trạm 2)

Thầy: "Chúng ta cần thật tối giản, như vậy nhân rộng mới khả thi." Trạm viết kiểu gọn thì **không có** `man`, `nhip`, `dai`, `tap`, `can`; chỉ có `gon`:

```js
2: {
  ten: 'Viết tập hợp bằng cách liệt kê',
  xong: 'Xong phần học Trạm 2 rồi! Giờ cậu làm 4 câu lấy sao nhé.',   // không bắt buộc
  gon: [
    { luot: 'Liệt kê', meo: 'Liệt kê là kể **đủ** các phần tử, mỗi phần tử chỉ viết **một lần**.', vd: 'Các chữ số của $2026$: $H = {2; 0; 6}$', cau: [
      ['Tập hợp các chữ số của $55$ là', ['${5}$', '${5; 5}$'], 'Chữ số $5$ chỉ viết một lần.'],
      ['Chạm các chữ số của $1213$', { ten: 'K', xep: ['1', '2', '3'], kho: ['1', '2', '1', '3'] }, 'Chữ số $1$ lặp lại, chỉ viết một lần.'],
      ['Nối mỗi số với số phần tử của tập chữ số', { cap: [['$8888$', '$1$'], ['$5005$', '$2$']] }],
    ] },
    // … 3 lượt
  ],
},
```

- Mỗi lượt: `luot` (tên ≤ 14 kí tự), `meo` (một câu mẹo), `vd` (một ví dụ, không bắt buộc), `cau` (các câu).
- Mỗi câu một dòng: `[câu hỏi, đáp án, lý do]`. Lý do hiện khi em sai.
  - **Chọn:** đáp án là mảng 2–4 phương án, **đúng ghi đầu tiên** (máy tự đảo).
  - **Xếp thẻ:** `{ xep: [đáp án], kho: [các thẻ], ten: 'K' }`. Em chạm thẻ vào ngoặc nhọn; máy so như tập hợp (thứ tự tùy ý). Cần đúng thứ tự thì thêm `thuTu: true`. Thẻ viết chữ trơn, không có `$`.
  - **Nối cặp:** `{ cap: [[trái, phải], …] }`, 2–5 cặp.
- Mỗi lượt khoảng 10 lần trả lời (chọn: 1; xếp: số thẻ trong đáp án; nối: số cặp). Một trạm 3 lượt.

Em thấy: đầu lượt thẻ **Mẹo** (vào Sổ tay), rồi mỗi màn một câu: chọn, bấm **Kiểm tra**, dải đáy xanh "Chuẩn!" hoặc đỏ "Đáp án: …" kèm lý do. **Câu sai quay lại cuối lượt** (tối đa hai lần). Không có lời Cherry ở từng câu, dải giữ mạch, thẻ úp, câu dễ hơn. Xong lượt vẫn có màn mừng, +XP, học tiếp lượt dở như kiểu lượt ngắn.

### Bài chứng minh (hình học lớp 7–9)

Làm thử ở Toán 7 Bài 14 Trạm 2 "Dùng trường hợp c.g.c" (`ly-thuyet/k7-b14.js`). Thầy góp ý lần 2 (08/12/2026): màn ít chữ, câu khó đoán, em tự viết bài, dạy **cách nghĩ** trước cách trình bày. Thầy soạn **một bài chứng minh** cho mỗi lượt, máy tự sinh câu.

```js
{ luot: 'Tìm đường',
  hinh: 'diem=A(0,2.4),B(4,0),C(0,0),D(4,2.4),O(giao:AB,CD); doan=OA,OB,OC,OD,AC,BD; canh=OA:1,OB:1,OC:2,OD:2; goc=AOC:1,BOD:1',
  biet: ['$O$ là trung điểm của $AB$ và của $CD$'], can: '$BD = AC$',   // dải Biết · Cần thay cho đề dài
  tg: ['$△OAC$', '$△OBD$'], tgNhieu: ['$△ABD$ và $△ABC$', '$△OBD$ và $△OAD$'],
  cm: [                                   // mỗi dòng: [khẳng định, lý do, [lý do nhiễu], giải thích khi sai]
    ['$OA = OB$', '$O$ là trung điểm $AB$'],
    ['$∠AOC = ∠BOD$', 'hai góc đối đỉnh'],
    ['$OC = OD$', '$O$ là trung điểm $CD$'],
    ['$△OAC = △OBD$', 'c.g.c'],
    ['$AC = BD$', 'hai cạnh tương ứng'],
  ],
  nhieu: ['$OA = OC$', '$∠OAC = ∠OCA$'],  // điều chưa biết: bẫy khi chọn cặp, khi viết bài
  cau: ['tg', 'cap', 'lydo:1', 'lydo:2', 'thieu:3', 'th', 'lydo:5'] }
```

- `hinh`: tham số hình mẫu `hinh-hoc`, máy vẽ sẵn lúc build. `biet`, `can`: hiện thành dải ngắn **Biết · Cần** trên mọi màn. `de` (đề đầy đủ) chỉ hiện ở màn giải mẫu. `nghi`: một câu Cherry nói cách nghĩ trong màn giải mẫu.
- Góc viết `$∠BAD$` (hiện mũ), tam giác `$△ABC$`. Chữ `c.g.c` để ngoài `$…$`.
- Câu máy tự sinh (k đếm từ 1). **Cách nghĩ:**
  - `'tg'`: "Muốn có $BD = AC$, ta xét hai tam giác nào?" (cần `tg`, `tgNhieu`).
  - `'cap'`: chọn đủ các cặp bằng nhau đã biết (các dòng trước dòng c.g.c) giữa điều chưa biết (`nhieu`) và điều cần chứng minh (bẫy).
  - `'lydo:k'`: "Vì sao …?". Lý do nhiễu lấy từ lý do các dòng khác **cùng bài**, em phải nhìn hình mới loại được. Ghi `[lý do nhiễu]` ở dòng nếu muốn tự chọn.
  - `'th'`: hiện các cặp vừa tìm, hỏi trường hợp nào (c.g.c / c.c.c / g.c.g).
- **Trình bày:**
  - `'mau'`: Cherry giải mẫu, em bấm hiện từng dòng (không tính lần trả lời).
  - `'thieu:k'`: dòng k để trống, chọn khẳng định đúng.
  - `'viet'`: **em tự viết cả bài**: mỗi dòng chọn khẳng định (giữa điều chưa biết, điều cần chứng minh, dòng chưa tới lượt) rồi chọn lý do. Chạm nhầm 2 lần trở lên thì bài quay lại cuối lượt.
  - Còn dùng được: `'sai:k'` (tìm dòng sai), `'xep'` (xếp dòng có sẵn).
- Câu viết tay như kiểu gọn; thêm `{ hinh: true, de: true }` ở cuối nếu cần hiện hình, dải Biết · Cần.
- Nhịp nên dùng: lượt 1 **Xem mẫu** (mau, cap, lydo, th), lượt 2 **Tìm đường** (tg, cap, lydo, th), lượt 3 **Tự viết** (tg, viet). Mỗi lượt vẫn khoảng 10 lần trả lời.

Em thấy: đầu lượt thẻ **Mẹo** (vào Sổ tay), rồi mỗi màn một câu: chọn, bấm **Kiểm tra**, dải đáy xanh "Chuẩn!" hoặc đỏ "Đáp án: …" kèm lý do. **Câu sai quay lại cuối lượt** (tối đa hai lần). Không có lời Cherry ở từng câu, dải giữ mạch, thẻ úp, câu dễ hơn. Xong lượt vẫn có màn mừng, +XP, học tiếp lượt dở như kiểu lượt ngắn.

### Bài chứng minh (hình học lớp 7–9)

Làm thử ở Toán 7 Bài 14 Trạm 2 "Dùng trường hợp c.g.c" (`ly-thuyet/k7-b14.js`). Thầy soạn **một bài chứng minh** cho mỗi lượt, máy tự sinh câu hỏi.

```js
{ luot: 'Làm cùng',
  hinh: 'diem=A(0,2.4),B(4,0),C(0,0),D(4,2.4),O(giao:AB,CD); doan=OA,OB,OC,OD,AC,BD; canh=OA:1,OB:1,OC:2,OD:2; goc=AOC:1,BOD:1',
  de: '$AB$ cắt $CD$ tại $O$, $O$ là trung điểm của $AB$ và của $CD$. Chứng minh $△OAC = △OBD$.',
  cm: [                                   // mỗi dòng: [khẳng định, lý do, [lý do nhiễu], giải thích khi sai]
    ['$OA = OB$', '$O$ là trung điểm $AB$', ['hai góc đối đỉnh', 'cạnh chung']],
    ['$∠AOC = ∠BOD$', 'hai góc đối đỉnh'],
    ['$OC = OD$', '$O$ là trung điểm $CD$'],
    ['$△OAC = △OBD$', 'c.g.c'],
  ],
  nhieu: ['$AC = BD$', '$OA = OC$'],     // khẳng định nhiễu: phương án sai cho "thiếu", dòng thừa khi xếp
  cau: ['lydo:2', 'thieu:3', 'sai:1', 'xep',
    ['Từ $△OAC = △OBD$ suy ra $BD$ bằng', ['$AC$', '$AD$', '$OD$'], 'Hai cạnh tương ứng.', { hinh: true }]] }
```

- `hinh`: tham số hình mẫu `hinh-hoc` (như câu hỏi có hình). Máy vẽ sẵn lúc build. `de`: đề bài.
- Góc viết `$∠BAD$` (hiện mũ trên ba chữ), tam giác `$△ABC$`. Chữ `c.g.c` để ngoài `$…$`.
- Câu chuỗi máy tự sinh (k đếm từ 1):
  - `'mau'`: Cherry giải mẫu, em bấm hiện từng dòng (không tính lần trả lời).
  - `'lydo:k'`: hiện các dòng 1..k, hỏi "Vì sao …?". Phương án: lý do đúng + lý do nhiễu (không ghi thì máy lấy từ c.g.c/c.c.c/g.c.g hay các lý do hay gặp).
  - `'thieu:k'`: dòng k để trống, chọn khẳng định đúng trong khẳng định nhiễu.
  - `'sai:k'`: lý do dòng k bị thay bằng lý do nhiễu, em tìm dòng sai.
  - `'xep'`: xếp cả bài theo thứ tự, có một dòng thừa trong `nhieu`.
- Câu viết tay như kiểu gọn; thêm `{ hinh: true, de: true }` ở cuối nếu cần hiện hình, đề.
- Nhịp nên dùng: lượt 1 **Xem mẫu** (mau, lydo), lượt 2 **Làm cùng** (thieu, sai), lượt 3 **Tự làm** (xep trước, rồi sai, thieu). Mỗi lượt vẫn khoảng 10 lần trả lời.

## Khung file

```js
export default {
  bai: 'k6-b1',          // trùng tên file
  hocsinh: false,        // false: chỉ tài khoản giáo viên thấy bản mới; thầy duyệt xong mới đổi thành true
  trams: {
    1: {                 // số trạm như trên bản đồ (1, 2, 3…)
      ten: 'Nhận ra phần tử của tập hợp',
      nhip: ['Tình huống', 'Làm quen', 'Cách viết', 'Kí hiệu', 'Tự làm'],  // thanh tiến độ trên cùng (3–5 nhịp, chữ ngắn)
      dai: [['g', 'Giỏ A'], ['v', 'Cách viết'], ['k', 'Kí hiệu']],          // dải giữ mạch (không bắt buộc), ô lấp dần
      tap: { A: { ten: 'A', pt: [':tao:', ':dau:', ':cherry:'] } },         // tập hợp để Cherry "soi" từng phần tử
      the: { th: { nhan: 'Tập hợp', tieu: 'Tập hợp, phần tử', loi: ['…'], sgk: '…' } }, // thẻ kiến thức (Sổ tay)
      can: { mo: '**Cụ thể trước, kí hiệu sau** (Fyfe 2014)…' },             // căn cứ khoa học, chỉ thầy thấy
      man: [ /* các màn, màn cuối là { ten, lam: { loai: 'xong' } } */ ],
    },
  },
};
```

## Chữ trong file

Không dùng lệnh LaTeX (không có dấu `\`). Gõ thẳng kí hiệu: `∈ ∉ ℕ ℕ* ≤ ≥ ≠ × · √ π`.

| Viết | Hiện |
|---|---|
| `$A = {1; 3; 5}$` | chữ toán: chữ cái đứng riêng nghiêng (A), số và dấu đứng |
| `:tao:` | biểu tượng quả. Có: `tao dau cherry chuoi cam nho le dua` |
| `**thuộc**` | in đậm |
| `$‾ab‾$`, `$‾abc‾$` | số có chữ số viết bằng chữ, có gạch trên (chữ nghiêng) |
| `[[…]]` | phần vừa thêm, bật lên (dùng trong các bước làm mẫu) |
| `@ten` | tên em (bản thầy xem hiện "An") |

Phân số, căn phức tạp, số mũ chưa có trong bản đầu; cần thì báo Claude thêm.

## Một màn

```js
{ nhip: 2, can: 'mau', ten: 'Xem mẫu: viết giỏ A', soTay: 'viet',
  noi: [['chi-tay', 'Giờ tớ viết giỏ **A** ra giấy. Cậu xem tớ làm từng bước nhé!']],
  lam: { loai: 'mau', buoc: [ … ] },
  dai: { … }, daiSau: { v: '$A={$:tao:;:dau:;:cherry:$}$' } }
```

- `ten`: tên màn. Tên này hiện trong bảng "chỗ vướng" của thầy.
- `nhip`: vị trí nhịp, đếm từ 0.
- `can`: khóa căn cứ.
- `noi`: lời Cherry, mỗi lời một cặp `[nét mặt, lời]`.
  - Nét mặt có: `chao khen y-tuong suy-nghi dong-vien vui ngac-nhien buon-tiec co-len an-mung chi-tay thi-tham doc-sach hoi-hop tam-biet`.
  - Lời ngắn, tối đa khoảng 2 dòng (≤ 110 kí tự).
- `soTay`: thẻ bay vào Sổ tay khi xong màn.
- `dai` / `daiSau`: lấp ô trên dải giữ mạch. `dai` lấp khi vào màn, `daiSau` khi xong màn.

## Các loại màn (`lam.loai`)

| loai | Dùng khi | Trường |
|---|---|---|
| `gio` | Tình huống: nhặt đúng thứ vào giỏ | `ten`, `qua` (mọi quả trên bàn), `dung` (quả phải nhặt), `nhac` {quả nhặt nhầm: lời nhắc}, `nut`, `xong` |
| `lac` | Tìm thứ lạc nhóm | `nhom` [{`tieu`, `pt`, `la` (vị trí thứ lạc, từ 0), `vi`}], `xong` |
| `the` | Thẻ kiến thức | `the` (khóa thẻ), `moi` (nhãn "Thẻ mới"), `hop` (khóa tập: vẽ hộp có nhãn "phần tử") |
| `mau` | ① Cherry làm mẫu | `tap` (nếu cần soi), `buoc` [{`hien`, `loi`} hoặc {`soi`: giá trị, `loi`}] |
| `ghep` | ② Ghép phần tử vào ngoặc | `ten`, `can` (thứ phải chọn, theo thứ tự), `kho` (các ô), `nhac` {ô sai: lời}, `xong` |
| `dong` | Chọn trên từng dòng, chấm ngay | `bac`, `tap`, `dong` [{`trai`, `phai`, `chon`, `dung`, `soi`, `vi`}], `mau` {`v`, `hien`, `loi`} |
| `chon` | Trắc nghiệm | `bac`, `hoi`, `pa` [{`h`, `dung`, `vi`}], `cot2`, `chac`, `giai`, `nhan`, `de` |
| `up` | Thẻ úp cuối trạm | `tieu`, `doan` (chữ và chỗ trống {`chon`, `dung`}), `mat` (thẻ hiện khi lật) |
| `bang` | Bảng hàng – lớp: em xếp chữ số vào bảng, chạm tìm hàng | `so` (dãy chữ số liền, ví dụ `'2036500'`), `xep` (em chạm ô từ phải sang trái để xếp), `tim` [{`o` (vị trí hàng, 0 là hàng đơn vị), `hoi`, `vi`}], `nhac`, `xepXong`, `xong`, `bac` |
| `xong` | Màn cuối | `nut` (mặc định "Làm câu lấy sao ›") |

Chi tiết một số trường:
- **`dong`, `phai`:** có `phai` thì nút chọn đứng giữa `trai` và `phai` (ví dụ `:dau: [∈ | ∉] A`). Không có `phai` thì nút đứng cuối dòng, dùng cho kiểu "Ai nói sai?": An: $4 ∈ C$ [Đúng | Sai].
- **`dong`, `soi`:** khi em chọn sai, Cherry soi từng phần tử của `tap` tới giá trị này.
- **`chon`, `chac`:** thêm bước hỏi em "Chắc chắn / Đoán thôi".
- **`chon`, `vi`:** mỗi phương án sai phải có `vi` nói rõ vì sao sai.
- **`chon`, `de`:** một màn `chon` dễ hơn cùng ý, chỉ chèn vào khi em có lần sai. Câu dễ hơn không có `de` nữa.
- **`bang`:** bảng tự chia lớp (lớp đơn vị, nghìn, triệu, tỉ), mỗi lớp ba cột trăm, chục, đơn vị; ô thừa bên trái lớp ngoài cùng để trống. Có `xep` thì bảng trống, em chạm ô từ phải sang trái, mỗi lần chạm điền chữ số tiếp theo; chạm sai ô thì hiện `nhac`. Có `tim` thì sau đó (hoặc ngay từ đầu nếu không có `xep`) em chạm chữ số ở hàng được hỏi, ví dụ `{ o: 4 }` là hàng chục nghìn.

## Quy tắc soạn

- Bám SGK Kết nối tri thức: đúng bài, đúng phạm vi. Câu chữ của mình, không chép nguyên văn; lời SGK để ở `sgk` của thẻ.
- Mỗi ý mới phải đủ ba bậc trước khi em tự làm. Ý khó thì bậc ② làm hai lượt.
- Mỗi màn `chon` tự làm có `nhan` (tên ý), để màn cuối nhắc em ôn đúng ý còn sai.
- Không đụng câu lấy sao trong `.tex`, trừ khi thầy yêu cầu.
- Thử trên khung 390×844: không màn nào phải cuộn, kể cả khi em chọn sai và hiện lời nhắc.
