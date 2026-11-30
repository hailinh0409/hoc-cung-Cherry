# Tình huống thực tế mở bài (78 bài HK I)

Thầy chốt ngày 30/11/2026. Bước 1: lập bảng, **chưa sửa `.tex`**. Làm trước một bài mẫu (k6-b11) để thầy duyệt giọng và độ dài, sau đó mới lập cho cả 78 bài.

## Quy tắc thầy đã chốt
- **Mỗi bài một tình huống.**
  - Trạm 1 mở bằng tình huống: 1–2 câu `\cherry`, mỗi câu ≤ 12 chữ, kèm hình nếu có, **kết bằng một câu hỏi học sinh chưa trả lời được** (gọi là câu hỏi treo).
  - Trạm cuối có một chỗ **giải lại tình huống**, bằng chat hoặc câu lấy sao.
  - Các trạm giữa chỉ nhắc lại tình huống khi tự nhiên. Trạm tính toán thuần không bắt buộc.
- **Nguồn:**
  - Tình huống mở đầu của SGK Kết nối tri thức hợp với dạng chat thì bám ý đó, nhưng viết lại bằng lời mình và đổi số, không chép nguyên văn.
  - Tình huống trong sách gượng thì tự sáng tác, gần đời sống học sinh Việt Nam.
- **Ràng buộc kĩ thuật:**
  - Mỗi màn chat chỉ có **một** `\cherry` và **một** `\hinhrieng`, gắn vào thẻ, Thử ngay hoặc `\lamhinh` đứng ngay sau.
  - Hai câu Cherry của tình huống phải nằm ở hai màn khác nhau, hoặc gộp thành một câu.
  - Từ nay `kiem-tram` báo lỗi nếu câu Cherry hay hình bị đè.

## Cột của bảng
| Cột | Nội dung |
|---|---|
| Mã bài | kN-bM |
| Nguồn | SGK (bám ý) / tự viết |
| Lời Cherry mở bài | 1–2 câu, mỗi câu ≤ 12 chữ |
| Câu hỏi treo | câu học sinh chưa trả lời được ở đầu bài |
| Giải lại ở trạm cuối | chỗ nào, bằng gì (chat / Thử ngay / câu lấy sao) |
| Hình | hình mẫu sẵn có (`tap-hop`, `bieu-do`, `luoi`, `hinh-hoc`…) hay cần hình mới |

---

## Bài mẫu: k6-b11 Ước chung. Ước chung lớn nhất

**Nguồn:** tự viết, cùng kiểu với tình huống thường gặp ở mở đầu bài ƯCLN trong SGK: chia người hoặc đồ vật đều vào nhiều nhóm nhất. Thầy đối chiếu giúp trang mở đầu Bài 11; nếu sách có tình huống hợp hơn, em sẽ bám theo ý sách và đổi số.

**Vì sao chọn 12 nam, 18 nữ:** trạm 1 đang có sẵn hình hai vòng `Ư(12)`, `Ư(18)`. Tình huống dùng đúng hai số này nên hình cũ trở thành công cụ trả lời câu hỏi treo, không cần đổi hình.

**Mạch qua các trạm**
1. **Trạm 1, mở bài.** Học sinh thử chia 4 tổ và thấy không được. Câu hỏi treo: nhiều nhất chia được mấy tổ? Hình hai vòng cho biết số tổ chia được là 1, 2, 3 hoặc 6.
2. **Trạm 2 (ƯCLN).** Câu mở trạm đang hỏi "Số nào lớn nhất?". Thêm vào đó tình huống: số lớn nhất là 6, tức là 6 tổ.
3. **Trạm 3 (phân số tối giản).** Không nhắc tình huống, vì đây là trạm kỹ năng thuần.
4. **Trạm 4, giải lại.** Thử ngay quay về lớp 6A, hỏi thêm mỗi tổ có mấy nam, mấy nữ, để học sinh dùng kết quả chứ không chỉ đọc lại.

**Bản nháp `.tex`** (chỉ để thầy duyệt; chưa ghi vào file bài)

Trạm 1, thay cho `\cherry{Chào \ten!}` ở dòng 18. Phần hình và thẻ phía sau giữ nguyên, chỉ đổi lệnh `\lamhinh` và câu Cherry sau thẻ:
```latex
\cherry{Chào \ten! Lớp 6A có $12$ bạn nam, $18$ bạn nữ.}
\hinhrieng{\hinhmau{bieu-do}{loai=tranh; ten=Lớp 6A; nhan=Nam,Nữ; so=12,18; k=2; donvi=bạn; bieutuong=nguoi}}
\begin{thu}{Chia đều cả nam lẫn nữ vào $4$ tổ, được không?}
\dung{Không}{$12:4=3$, nhưng $18:4$ còn dư $2$.}
\sai{Được}{Mỗi tổ mấy bạn nữ? $18:4$ có hết không?}
\end{thu}
\cherry{Vậy nhiều nhất chia được mấy tổ?}
\hinhrieng{\hinhmau{tap-hop}{thao=giao; vong=Ư(12),Ư(18); ten=ƯC(12,18); the=1,2,3,4,6,9,12,18; a=1,2,3,4,6,12; b=1,2,3,6,9,18}}
\lamhinh{Số tổ phải là ước của cả $12$ và $18$. Thả số!}{Chuẩn! Phần chung là ƯC.}{Số nào là ước của cả hai?}
% … \nhac giữ nguyên …
\dinhnghia{Ước chung}{…giữ nguyên…}
\cherry{$\text{ƯC}(12,\,18)=\{1;\,2;\,3;\,6\}$: chia được $1$, $2$, $3$ hoặc $6$ tổ.}
% … Thử ngay ƯC(8,12) giữ nguyên …
```

Trạm 2: chỉ sửa chữ của hai câu Cherry đang có, vị trí giữ nguyên.
```latex
% dòng 84, hiện là: ƯC(12,18)={1;2;3;6}. Số nào lớn nhất?
\cherry{Lớp 6A chia được $1$, $2$, $3$ hoặc $6$ tổ. Nhiều nhất?}
% dòng 86, hiện là: ƯCLN(12,18)=6.
\cherry{$\text{ƯCLN}(12,\,18)=6$: nhiều nhất $6$ tổ!}
```

Trạm 4, giải lại tình huống: thêm một Thử ngay sau Thử ngay cam/táo hiện có (trạm 4 sẽ có 2 Thử ngay):
```latex
\cherry{Nhớ lớp 6A không? Giải trọn nhé!}
\begin{thu}{$12$ nam, $18$ nữ chia đều vào nhiều tổ nhất. Mỗi tổ có?}
\dung{$6$ tổ, mỗi tổ $2$ nam, $3$ nữ}{$\text{ƯCLN}(12,\,18)=6$; $12:6=2$, $18:6=3$.}
\sai{$3$ tổ, mỗi tổ $4$ nam, $6$ nữ}{Chia $3$ tổ được, nhưng còn nhiều tổ hơn không?}
\sai{$6$ tổ, mỗi tổ $3$ nam, $2$ nữ}{$12$ bạn nam chia $6$ tổ: mỗi tổ mấy bạn?}
\end{thu}
```

**Ghi chú cho thầy**
- **Độ dài:** câu Cherry dài nhất ("Chào \ten! Lớp 6A có 12 bạn nam, 18 bạn nữ.") có 10 chữ, không kể phần chào. Câu hỏi treo có 7 chữ.
- **Hình tranh dùng biểu đồ tranh có sẵn** (`bieu-do`, `loai=tranh`, biểu tượng người, mỗi hình là 2 bạn), chỉ để xem. Biểu đồ tranh là kiến thức Chương IX, nhưng ở đây chỉ dùng như một bức tranh lớp học. Nếu thầy thấy dễ gây nhầm thì bỏ hình này, giữ chữ.
- **Câu hỏi treo không chấm.** Học sinh chỉ gặp lại nó ở trạm 2 (có câu trả lời) và trạm 4 (tự giải trọn).
- **Không đụng câu lấy sao**, không đổi thứ tự trạm. Trạm 4 thêm 1 Thử ngay, vẫn dưới mức tối đa 3.

## Bảng 78 bài

**Tóm tắt để thầy duyệt nhanh** (30/11/2026; k6-b11 đã ghi vào `.tex`, 77 bài còn lại mới là bảng):
- **Nguồn:** cả 77 bài ghi "Tự viết". Không trợ lý nào chắc nội dung trang mở đầu SGK, nên không bài nào bịa là "SGK".
  - Các bài nên đối chiếu sách, vì có thể sách cùng kiểu tình huống: k6-b5 (xe tham quan), k6-b12 (đèn nháy), k6-b13 (nhiệt độ dưới 0), k6-b18 (tổ ong), k6-b21 (cắt chữ); k7-b6, b14, b16, b18, b19; k8-b6, b11, b15, b16; k9-b1 (gà – chó), b6, b11, b12, b15.
  - Nếu sách có ý hay hơn thì bám ý sách và đổi số.
- **Câu hỏi treo được trả lời ngay ở trạm 1** (không đợi tới trạm 2 như mẫu) ở khoảng 15 bài, vì kỹ năng chính nằm ở trạm 1. Ví dụ k6-b8, b9, b10, b14, b17; k8-b3, b7, b8, b13, b19. Trạm cuối vẫn có chỗ giải lại.
- **Tình huống còn gượng**, thầy xem có muốn thay không: k6-b1 (giỏ quả), k6-b7 (bạn tính sai), k6-b15 (sổ quỹ), k6-b22 (chữ SOS); k7-b11 ("đo nhiều lần chưa phải chứng minh"); k8-b1, b2, b3, b5, b8, b9 (bài đại số thuần); k9-b4, b5, b13.
- **Phải đổi hình hoặc dời câu Cherry đang có** khi đưa tình huống vào. Ví dụ:
  - k7-b3: thay hình $\left(-\frac23\right)^3$ bằng $\left(\frac12\right)^3$.
  - k7-b15: đổi tên đỉnh để khỏi trùng tình huống.
  - k8-b10: chỉnh tọa độ cho khớp nhãn góc.
  - Các câu Cherry đang có bị thay ở k6-b13, b14, b16, b17, b18, b20; k8-b4, b7, b18.

  Bảng từng khối ghi rõ dòng nào và cách xử lí.
- **Trạm cuối lên mức tối đa 3 Thử ngay** ở k6-b5, k7-b4, k7-b10.
- **Câu lấy sao:** không đụng. Mọi chỗ giải lại là Thử ngay mới hoặc câu Cherry.

Sau khi thầy duyệt (hoặc gạch các dòng cần sửa), em sẽ đưa vào `.tex` từng khối. Mỗi file chạy `kiem-tram` cho tới 0 lỗi.

| Mã bài | Nguồn | Lời Cherry mở bài | Câu hỏi treo | Giải lại ở trạm cuối | Hình |
|---|---|---|---|---|---|
| k6-b11 | Tự viết (cùng ý SGK: chia đều nhiều nhóm nhất; thầy đối chiếu) | "Chào \ten! Lớp 6A có 12 bạn nam, 18 bạn nữ." | "Vậy nhiều nhất chia được mấy tổ?" (sau khi thử 4 tổ không được) | Trạm 4: Thử ngay "12 nam, 18 nữ chia đều vào nhiều tổ nhất. Mỗi tổ có?" → 6 tổ, 2 nam, 3 nữ | Sẵn có: `bieu-do` tranh (người) chỉ để xem + hình giao `Ư(12)`, `Ư(18)` đang có |


### Lớp 6

Bám mẫu k6-b11. Đây mới là bảng, chưa sửa `.tex`. Số dòng ghi trong bảng là số dòng hiện tại của file bài. Mỗi `\cherry` không quá 12 chữ (không kể "Chào \ten!"). Hai câu Cherry luôn nằm ở hai màn khác nhau; câu nào ngắn được thì gộp câu mở bài và câu hỏi treo thành một câu.

| Mã bài | Nguồn | Lời Cherry mở bài | Câu hỏi treo | Giải lại ở trạm cuối | Hình |
|---|---|---|---|---|---|
| k6-b1 | Tự viết | T1, thay dòng 22, gắn hình giỏ quả: "Chào \ten! Giỏ $A$ chỉ đựng quả đỏ. Ghi giỏ $A$ thế nào?" | Nằm luôn trong câu mở bài: "Ghi giỏ $A$ thế nào?" (bằng kí hiệu toán). Thẻ ở T1 dòng 29 trả lời ($A=\{\ldots\}$), T2 dạy quy tắc liệt kê. | T4: thêm `\cherry{Nhớ giỏ quả đỏ không?}` và Thử ngay "Giỏ $A$ có \bt{tao}, \bt{dau}, \bt{cherry}. Viết đúng là?" → $A=\{$\bt{tao}$;$ \bt{dau}$;$ \bt{cherry}$\}$. Phương án sai: viết bằng ngoặc tròn ("Dùng ngoặc nhọn nhé!"); viết lặp \bt{tao} hai lần ("Mỗi phần tử viết một lần!"). | Sẵn có: `tap-hop` giỏ $A$ (thao=xep) ở T1 |
| k6-b2 | Tự viết | T1, thay dòng 22, gắn hình `hang-lop`: "Chào \ten! Tiền điện tháng này của trường: $12\,045\,300$ đồng." | T1, `\cherry` mới đặt trước `\quytac` dòng 26: "Chữ số $4$ ở đây đáng bao nhiêu tiền?" T2 (giá trị theo hàng) trả lời: $40\,000$ đồng. | T4: thêm Thử ngay "Tiền điện $12\,045\,300$ đồng đọc là?" → "Mười hai triệu không trăm bốn mươi lăm nghìn ba trăm đồng". Phương án sai: "Mười hai triệu bốn trăm năm mươi nghìn ba trăm" ("Lớp nghìn là $045$!"). | Sẵn có: `hang-lop` so=12045300 ở T1 |
| k6-b3 | Tự viết | T1, thay dòng 23, gắn hình `tia-so`: "Chào \ten! Vé khu vui chơi: miễn phí khi tuổi $x\le 6$." | T1, `\cherry` mới đặt trước `\dinhnghia` dòng 26: "Bé $6$ tuổi có được miễn vé không?" T4 trả lời: $\le$ lấy cả $6$, nên bé được miễn. | T4: thêm Thử ngay "Bảng đổi thành: miễn vé khi $x<6$. Bé $6$ tuổi?" → Không được miễn ("$<$: bỏ số $6$"). Phương án sai: "Được miễn". | Sẵn có: `tia-so` 0–8 ở T1 (có điểm 6) |
| k6-b4 | Tự viết | T1, thay dòng 22, gộp một câu: "Chào \ten! Sách $46$ nghìn, vở $17$ nghìn, bút $54$ nghìn: hết bao nhiêu?" | Nằm luôn trong câu mở bài: nhẩm nhanh tổng tiền. Hai Thử ngay đã có ở T1 ($46+54$ trước, $=117$) trả lời đúng tình huống này. | T4: thêm Thử ngay "Mang $150$ nghìn, mua hết $46+17+54$ nghìn. Còn lại?" → $33$ nghìn. Phương án sai: $43$ ("Tính lại $46+17+54$"); $267$ ("Mua thì trừ!"). | Không (T1 không có hình) |
| k6-b5 | Tự viết | T1, thay dòng 23, gộp một câu: "Chào \ten! $250$ bạn đi tham quan, xe $45$ chỗ: ít nhất mấy xe?" | Nằm luôn trong câu mở bài. T2 (chia có dư) trả lời: $250=45\cdot 5+25$, cần $6$ xe. | T4: thêm Thử ngay "$250$ bạn, xe $45$ chỗ. Ít nhất mấy xe?" → $6$. Phương án sai: $5$ ("Còn $25$ bạn chưa lên xe!"); $25$ ("Đó là số dư"). Hoặc thay luôn Thử ngay "50 bạn/45 chỗ" đang có bằng câu này để T4 giữ 2 Thử ngay. | Sẵn có: `tia-so` chia 11 cho 3 ở T2 (công cụ hiểu số dư); T1 không có hình |
| k6-b6 | Tự viết | T1, thay dòng 22, gắn hình `luy-thua` $2^3$: "Chào \ten! Vi khuẩn cứ $1$ giờ lại tách đôi." | T1, `\cherry` mới đặt trước `\dinhnghia` dòng 25: "Từ $1$ con, sau $10$ giờ có mấy con?" Đáp án $2^{10}=1\,024$ con; T1 cho cách viết $2^{10}$, T2 cho cách tính giá trị. | T4: thêm Thử ngay "Sau $10$ giờ có $2^{10}$ con, sau $7$ giờ có $2^7$ con. Gấp mấy lần?" → $2^3=8$ lần. Phương án sai: $2^{17}$ ("Chia thì trừ số mũ"); $3$ lần ("$2^3$ bằng mấy?"). | Sẵn có: `luy-thua` co=2; mu=3 ở T1 (đúng là "sau 3 giờ") |
| k6-b7 | Tự viết | T1, thay dòng 22, gộp một câu: "Chào \ten! Bình tính tiền $3$ bút, $2$ vở: $3\cdot 5+2\cdot 8=136$ nghìn. Đúng không?" | Nằm luôn trong câu mở bài. Bình tính từ trái sang phải nên sai; tính đúng là nhân trước, ra $31$ nghìn. T1 dạy thứ tự phép tính, T3 dạy tìm lỗi sai. | T4: dùng hình đã có `tinh-buoc` $3\cdot 5+2\cdot 8$ ("Tính tổng tiền!" → 31 nghìn). Chỉ thêm `\cherry{Nhớ tiền bút, vở của Bình? Tính lại nhé!}` trước `\vidu` dòng 213. Không cần Thử ngay mới. | Sẵn có: `tinh-buoc` ở T1 và `tinh-buoc` bt=3*5+2*8 ở T4 |
| k6-b8 | Tự viết | T1, thay dòng 15, gộp một câu, gắn hình chọn số: "Chào \ten! Túi kẹo nào chia đều cho $3$ bạn, không thừa?" | Nằm luôn trong câu mở bài. Hình chọn số có sẵn và thẻ chia hết ở T1 trả lời: các túi $12$, $15$, $18$, $21$ viên. | T3: thêm Thử ngay "Gộp túi $15$ viên với túi $14$ viên, chia đều cho $3$ bạn được không?" → Không ($15\,\vdots\,3$ nhưng $14\,\not\vdots\,3$). Phương án sai: "Được" ("$14$ có chia hết cho $3$ không?"). | Sẵn có: `tap-hop` chon-so 12…25 ở T1 |
| k6-b9 | Tự viết | T1, thay dòng 16, gộp một câu, gắn hình chọn số: "Chào \ten! $245$ bạn xếp hàng $2$: nhìn qua, biết vừa đủ không?" | Nằm luôn trong câu mở bài. Dấu hiệu chia hết cho 2 ở T1 trả lời: không vừa đủ, vì tận cùng là $5$ (số lẻ). Số $245$ có sẵn trong hình. | T4: thêm Thử ngay "$245$ bạn xếp hàng $5$, hoặc hàng $9$. Cách nào vừa đủ?" → Chỉ hàng $5$ ($2+4+5=11$, không chia hết cho 9). Phương án sai: "Cả hai"; "Chỉ hàng $9$". | Sẵn có: `tap-hop` chon-so có 245 ở T1 |
| k6-b10 | Tự viết | T1, thay dòng 16, gộp một câu: "Chào \ten! $17$ ghế xếp nhiều hàng bằng nhau, mỗi hàng hơn $1$ ghế: được không?" | Nằm luôn trong câu mở bài. T1 trả lời: không được, vì $17$ là số nguyên tố (chỉ có ước $1$ và $17$). Số $17$ có sẵn trong hình. | T3: thêm Thử ngay "Số ghế nào xếp được nhiều hàng bằng nhau, mỗi hàng hơn $1$ ghế?" → $21$ ($3$ hàng $7$ ghế). Phương án sai: $23$, $17$ ("Số nguyên tố mà!"). | Sẵn có: `tap-hop` chon-so 2…27 ở T1 (có 17, 21, 23) |
| k6-b12 | Tự viết (cùng kiểu "lại gặp nhau" thường thấy ở SGK; thầy đối chiếu) | T1, thay dòng 19, gắn hình hai vòng: "Chào \ten! Đèn xanh cứ $2$ giây nháy, đèn đỏ cứ $3$ giây." | T1, `\cherry` mới đặt trước `\dinhnghia` dòng 30: "Vừa cùng nháy. Sau ít nhất mấy giây lại cùng nháy?" T2 trả lời: $\text{BCNN}(2,\,3)=6$ giây. | T4: thêm Thử ngay "Thêm đèn vàng cứ $4$ giây nháy. Cả ba lại cùng nháy sau ít nhất?" → $12$ giây. Phương án sai: $24$ ("Là bội chung, nhưng nhỏ nhất chưa?"); $6$ ("$6$ chia hết cho $4$ không?"). | Sẵn có: `tap-hop` giao B(2), B(3) ở T1 |
| k6-b13 | Tự viết (nhiệt độ dưới $0$ là ý thường gặp ở SGK; thầy đối chiếu) | T1, thay dòng 16, gắn hình hai vùng ℤ, ℕ: "Chào \ten! Sa Pa $3$ độ dưới $0$, Mẫu Sơn $1$ độ dưới $0$." | T1, thay câu "Sâu 20 m…" ở dòng 23, gắn Thử ngay viết $-3^\circ\mathrm{C}$: "Nơi nào lạnh hơn? Trước hết, viết cho gọn đã!" T3 (so sánh) trả lời: $-3<-1$, nên Sa Pa lạnh hơn. | T4: thêm Thử ngay "Sa Pa $-3^\circ\mathrm{C}$, Mẫu Sơn $-1^\circ\mathrm{C}$, Hà Nội $8^\circ\mathrm{C}$. Xếp từ lạnh nhất?" → Sa Pa, Mẫu Sơn, Hà Nội. Phương án sai: Mẫu Sơn, Sa Pa, Hà Nội ("$-3$ và $-1$: số nào bên trái?"). | Sẵn có: `tap-hop` hai-vung ℤ, ℕ ở T1; `truc-so` ở T3, T4 |
| k6-b14 | Tự viết | T1, thay dòng 16, gộp một câu, gắn hình `truc-so`: "Chào \ten! Sáng $-2^\circ\mathrm{C}$, tối giảm thêm $3^\circ\mathrm{C}$: tối mấy độ?" | Nằm luôn trong câu mở bài. Hình có sẵn $(-2)+(-3)$ trả lời: $-5^\circ\mathrm{C}$. | T4: thêm Thử ngay "Tối $-5^\circ\mathrm{C}$, trưa hôm sau $7^\circ\mathrm{C}$. Tăng bao nhiêu độ?" → $12^\circ\mathrm{C}$, vì $7-(-5)$. Phương án sai: $2^\circ\mathrm{C}$ ("Lấy sau trừ trước: $7-(-5)$"); $-12^\circ\mathrm{C}$ ("Tăng mà!"). | Sẵn có: `truc-so` $(-2)+(-3)$ ở T1 |
| k6-b15 | Tự viết | T1, thay dòng 16, gộp một câu: "Chào \ten! Thu $125$, chi $87$, thu $87$, chi $25$: nhẩm nhanh quỹ tăng?" (đơn vị nghìn đồng, ghi ở Thử ngay cuối bài) | Nằm luôn trong câu mở bài. T3 (nhóm số đối) trả lời: $[125+(-25)]+[(-87)+87]=100$ nghìn. | T3: thêm Thử ngay "Sổ quỹ: thu $125$, chi $87$, thu $87$, chi $25$ nghìn. Quỹ tăng?" → $100$ nghìn. Phương án sai: $324$ nghìn ("Chi thì trừ!"); $74$ nghìn ("Cặp $-87$, $+87$ có tổng bằng mấy?"). | Sẵn có: `tinh-buoc` T1 (bỏ ngoặc, không mang số của tình huống); có thể thêm Mới: `tinh-buoc` {bt=[125+(-25)]+[(-87)+87]} ở T3 |
| k6-b16 | Tự viết | T1, thay dòng 16, gộp một câu, gắn hình `truc-so`: "Chào \ten! Tủ đông đang $0^\circ\mathrm{C}$, mỗi giờ giảm $2^\circ\mathrm{C}$. Sau $4$ giờ?" | Nằm luôn trong câu mở bài. Hình có sẵn ("nhảy 4 lần, mỗi lần 2 bước") trả lời: $(-2)\cdot 4=-8^\circ\mathrm{C}$. | T4: thêm Thử ngay "Tủ đông đang $0^\circ\mathrm{C}$, mỗi giờ giảm $3^\circ\mathrm{C}$. Sau $6$ giờ?" → $-18^\circ\mathrm{C}$. Phương án sai: $18^\circ\mathrm{C}$ ("Giảm thì âm hay dương?"); $-9^\circ\mathrm{C}$ ("Nhân, không cộng!"). | Sẵn có: `truc-so` $(-2)\cdot 4$ ở T1 |
| k6-b17 | Tự viết | T1, thay dòng 17, gộp một câu: "Chào \ten! Tủ đông giảm đều $28^\circ\mathrm{C}$ trong $4$ giờ. Mỗi giờ?" | Nằm luôn trong câu mở bài. Thẻ ở T1 trả lời: $(-28):4=-7$, tức mỗi giờ giảm $7^\circ\mathrm{C}$. Câu "$4\cdot(-7)=-28$" đang có nên chuyển vào thẻ hoặc lời khen. | T3: thêm Thử ngay "Tủ giảm đều từ $4^\circ\mathrm{C}$ xuống $-24^\circ\mathrm{C}$ trong $4$ giờ. Mỗi giờ thay đổi?" → $-7^\circ\mathrm{C}$, vì $(-24-4):4$. Phương án sai: $-5^\circ\mathrm{C}$ ("Thay đổi = sau − trước"); $7^\circ\mathrm{C}$ ("Giảm thì âm!"). | Sẵn có: `tinh-buoc` chia ở T1 |
| k6-b18 | Tự viết | T1, thay dòng 19, gắn hình tam giác đều: "Chào \ten! Biển báo, ô gạch, ô tổ ong: ba hình đều!" | T1, `\cherry` mới gắn hình lục giác đều ở dòng 24: "Ô tổ ong cạnh $3$ mm: hai đỉnh đối diện cách bao xa?" T4 trả lời: đường chéo chính bằng 2 lần cạnh, tức $6$ mm. | T4: thêm Thử ngay "Ô tổ ong là lục giác đều cạnh $3$ mm. Đường chéo chính dài?" → $6$ mm. Phương án sai: $3$ mm ("Đó là cạnh"); $18$ mm ("Đó là chu vi"). | Sẵn có: `hinh-hoc` lục giác đều ở T1; hình ghép 6 tam giác ở T4 |
| k6-b19 | Tự viết | T1, thay dòng 17, gắn hình chữ nhật: "Chào \ten! Khung cửa sổ là hình chữ nhật $ABCD$." | T1, `\cherry` mới đặt trước `\tinhchat` dòng 23: "Đo được $AC=144$ cm. Không đo, $BD$ dài bao nhiêu?" Thẻ ở T1 trả lời: hai đường chéo bằng nhau, $BD=144$ cm. | T5: thêm Thử ngay "Vẽ khung cửa hình chữ nhật $ABCD$, $AB=80$ cm, $AD=120$ cm. Trên đường vuông góc tại $B$, lấy $BC$ dài?" → $120$ cm. Phương án sai: $80$ cm ("$BC$ đối diện cạnh nào?"); $144$ cm ("Đó là đường chéo!"). | Sẵn có: `hinh-hoc` hình chữ nhật có hai đường chéo ở T1 |
| k6-b20 | Tự viết | T1, thay dòng 18, gắn hình bình hành: "Chào \ten! Vườn hình bình hành, hai cạnh $8$ m và $5$ m." | T1, `\cherry` mới đặt trước `\congthuc` dòng 20: "Rào kín vườn cần bao nhiêu mét lưới?" Thẻ ở T1 trả lời: $2\cdot(8+5)=26$ m. | T4: thêm Thử ngay "Vườn đó có chiều cao ứng với cạnh $8$ m là $4$ m. Diện tích?" → $32\ \mathrm{m}^2$. Phương án sai: $40\ \mathrm{m}^2$ ("Nhân với chiều cao, không phải cạnh bên"); $26\ \mathrm{m}^2$ ("Đó là chu vi"). | Sẵn có: `hinh-hoc` hình bình hành ở T1 |
| k6-b21 | Tự viết | T1, thay dòng 22, gắn hình gấp tam giác: "Chào \ten! Lớp em cắt chữ dán báo tường." | T1, `\cherry` mới gắn hình hai nửa tô màu ở dòng 27: "Gấp đôi giấy, cắt một lần: chữ nào cắt được?" T3 trả lời: chữ có trục đối xứng (A, H, M, T…). | T3: thêm Thử ngay "Gấp đôi giấy cắt một lần. Chữ nào KHÔNG cắt được?" → N. Phương án sai: H, T ("Gập đôi, hai nửa có khít không?"). | Sẵn có: `hinh-hoc` tam giác gấp theo $AH$ ở T1; `doi-xung` chữ cái ở T3 |
| k6-b22 | Tự viết | T1, thay dòng 20, gắn hình bình hành: "Chào \ten! Chữ SOS lộn ngược vẫn đọc là SOS!" | T1, `\cherry` mới gắn hình `doi-xung` ở dòng 30: "Còn chữ nào quay nửa vòng vẫn y nguyên?" T2 trả lời: chữ có tâm đối xứng (H, I, N, O, S, X, Z). | T3: thêm `\cherry{Nhớ SOS không? Thử chữ khác nhé!}` và Thử ngay "Quay nửa vòng, chữ nào vẫn y nguyên?" → Z. Phương án sai: A ("Quay nửa vòng, A lộn ngược"); T. | Sẵn có: `hinh-hoc` hình bình hành tâm $O$ và `doi-xung` ở T1 |

#### Cần thầy lưu ý

- **Nguồn:** cả 21 bài đều ghi "Tự viết". Em không nhớ chắc tình huống mở đầu từng bài trong SGK KNTT Toán 6 nên không ghi bài nào là SGK. Có mấy bài cùng kiểu tình huống hay gặp ở SGK, thầy nên đối chiếu: k6-b5 (chia xe khi tham quan), k6-b12 (bao lâu nữa lại cùng lúc), k6-b13 (nhiệt độ dưới 0 °C), k6-b18 (tổ ong, biển báo), k6-b21 (cắt chữ gấp đôi). Nếu sách có tình huống hợp hơn thì em bám ý sách và đổi số.
- **Bài khó tìm tình huống tự nhiên:**
  - k6-b1: tình huống chỉ là giỏ quả.
  - k6-b15: hình ở T1 là phép tính có ngoặc $7+(5-9)$, không mang số của sổ quỹ. Câu hỏi treo được trả lời ở T3, không phải T1.
  - k6-b7: tình huống là bạn tính sai, giống chuyện trong lớp hơn chuyện ngoài đời.
  - k6-b22: dựa vào chữ SOS, đúng với kiểu chữ in hoa thông thường.
  - k6-b10: câu Cherry dài đúng 12 chữ, phải có "mỗi hàng hơn 1 ghế" thì mệnh đề mới đủ ý, nếu không thì "17 hàng × 1 ghế" vẫn xếp được.
- **Câu hỏi treo được trả lời ngay ở T1** (khác mẫu k6-b11, nơi câu hỏi treo được trả lời ở T2) ở các bài b1, b4, b8, b9, b10, b14, b16, b17, b19, b20. Nguyên nhân là kỹ năng chính của các bài này nằm ở T1. Ở đó Cherry gộp câu mở bài với câu hỏi treo thành một câu, vì sau câu chào là thẻ hoặc hình trả lời luôn, không còn màn trống để đặt câu thứ hai.
- **Câu Cherry đang có sẽ bị thay** (nội dung của chúng đã có trong thẻ hoặc lời gợi ý):
  - k6-b13 dòng 23 "Sâu 20 m…": mất ví dụ độ cao âm, nhưng tóm tắt vẫn còn.
  - k6-b14 dòng 16 "Cộng số âm: đi sang trái."
  - k6-b16 dòng 16 "$(-2)\cdot 4$ là tổng…": gợi ý của `\lamhinh` vẫn giữ ý này.
  - k6-b17 dòng 17 "$4\cdot(-7)=-28$…": nên chuyển vào lời khen hoặc thẻ.
  - k6-b20 dòng 18 "Chu vi: cộng mọi cạnh."
  - k6-b18 dòng 19.
- **Số Thử ngay ở trạm cuối:** k6-b5 sẽ lên 3, đúng mức tối đa. Có thể thay luôn câu "50 bạn/45 chỗ" bằng câu mới. Các bài khác vẫn dưới 3.
- **Số liệu đã kiểm tay:**
  - $250=45\cdot5+25$, cần 6 xe.
  - $2^{10}=1\,024$; $2^{10}:2^7=2^3$.
  - Trong $12\,045\,300$, chữ số 4 ở hàng chục nghìn.
  - $125-87+87-25=100$.
  - $(-24-4):4=-7$.
  - $2+4+5=11$, nên 245 không chia hết cho 9.
  - $\text{BCNN}(2,3,4)=12$.
  - Khung cửa 80 × 120 cm có đường chéo $\sqrt{20\,800}\approx 144{,}2$ cm. Vì vậy câu Cherry ghi "đo được 144 cm", không ghi là số tính ra.
  - Ô tổ ong cạnh 3 mm là kích thước gần đúng với thực tế.
  - Nhiệt độ Sa Pa, Mẫu Sơn, Hà Nội là số giả định "sáng nay".
- **k6-b21:** chữ có dấu (như Á) mất đối xứng, nên các ví dụ chỉ dùng chữ in hoa không dấu.
- **k6-b3:** ngoài kí hiệu $\le$, câu hỏi treo còn dựa vào việc hiểu chữ "khi tuổi $x\le 6$". Thầy xem học sinh đầu lớp 6 đã đọc được kí hiệu này chưa. Nếu chưa, Cherry có thể đọc giúp ("không quá 6 tuổi") ở trạm 4.

### Lớp 7

Lập theo brief, bám mẫu k6-b11. Chỉ lập bảng, chưa sửa `.tex`. Số chữ tính theo âm tiết, không kể "Chào \ten!"; một biểu thức toán tính là 1 chữ.
Quy ước vị trí: "dòng N" là dòng trong file `ngan-hang/tram/lop7/k7-bM.tex` hiện tại. Nếu không ghi gì thêm, câu treo **gộp chung một `\cherry`** với câu mở, thay cho `\cherry{Chào \ten!}` ở trạm 1. Như vậy không phát sinh màn mới và không bị đè câu Cherry.

| Mã bài | Nguồn | Lời Cherry mở bài | Câu hỏi treo | Giải lại ở trạm cuối | Hình |
|---|---|---|---|---|---|
| k7-b1 | Tự viết | "Chào \ten! Sa Pa $-0{,}4^\circ$C, Mẫu Sơn $-\dfrac{1}{2}\,^\circ$C." (dòng 22) | "Nơi nào lạnh hơn?" (gộp cùng `\cherry`) | Trạm 4: thêm `\cherry` "Hai thẻ này là nhiệt độ Sa Pa, Mẫu Sơn đấy!" trước hình trục số ở dòng 214. Sau Thử ngay hiện có, thêm Thử ngay "Sa Pa $-0{,}4^\circ$C, Mẫu Sơn $-\dfrac{1}{2}\,^\circ$C. Nơi nào lạnh hơn?" → **Mẫu Sơn** ($-\dfrac12=-0{,}5<-0{,}4$); sai: Sa Pa (nhắc: "Đổi $-\dfrac12$ ra số thập phân rồi so!") | Trạm 1: Không. Trạm 4: sẵn có `truc-so` {tu=-1; den=0; chia=10; the=-1/2\|-0,4}, đúng là hai nhiệt độ của tình huống |
| k7-b2 | Tự viết | "Chào \ten! Thùng có $2{,}5$ kg gạo, mẹ dùng $\dfrac{3}{4}$ kg." (dòng 22) | "Còn lại bao nhiêu ki-lô-gam gạo?" | Trạm 4: Thử ngay "Thùng $2{,}5$ kg gạo. Mẹ dùng $\dfrac34$ kg, rồi dùng $\dfrac17$ số còn lại. Còn?" → **$\dfrac32$ kg** (còn $\dfrac74$; dùng $\dfrac74\cdot\dfrac17=\dfrac14$; còn $\dfrac74-\dfrac14=\dfrac32$); sai: $\dfrac74$ kg ("Còn lần dùng thứ hai!"), $\dfrac{45}{28}$ kg ("$\dfrac17$ số còn lại: nhân, không trừ thẳng $\dfrac17$!") | Không |
| k7-b3 | Tự viết | "Chào \ten! Bóng rơi từ $1$ m, mỗi lần nảy cao bằng $\dfrac{1}{2}$ lần trước." (dòng 22) | "Lần nảy thứ $3$ cao mấy mét?" (làm lệnh `\lamhinh` trên hình mới; lời khen: "Cao $\left(\dfrac12\right)^3=\dfrac18$ m.") | Trạm 4: Thử ngay "Bóng nảy lần $1$ cao $\dfrac12$ m, lần $3$ cao $\left(\dfrac12\right)^3$ m. Lần $3$ bằng mấy phần lần $1$?" → **$\dfrac14$** ($\left(\dfrac12\right)^3:\dfrac12=\left(\dfrac12\right)^2$); sai: $\dfrac18$ ("Đó là độ cao lần $3$. Chia cho lần $1$!"), $\dfrac1{16}$ ("Chia thì trừ số mũ, không cộng!") | Mới: `luy-thua` {co=1/2; mu=3}, thay hình $\left(-\dfrac23\right)^3$ ở dòng 23. Ví dụ $\left(-\dfrac23\right)^3$ vẫn còn trong `\vidu`, phần dấu vẫn có trong `\luuy` |
| k7-b4 | Tự viết | "Chào \ten! Mua $2$ bút như nhau và tẩy $5$ nghìn, hết $23$ nghìn." (dòng 23) | "Mỗi bút giá bao nhiêu?" | Trạm 5: Thử ngay "$2$ bút như nhau và tẩy $5$ nghìn, hết $23$ nghìn. Mỗi bút?" → **$9$ nghìn** ($2x+5=23\Rightarrow 2x=18\Rightarrow x=9$); sai: $14$ nghìn ("Chuyển $5$ sang vế phải phải đổi dấu!"), $18$ nghìn ("Đó là giá $2$ bút. Còn bước chia!"). Trạm 5 lên 3 Thử ngay, đúng mức tối đa | Trạm 1: giữ `tinh-buoc`. Trạm 5 (tùy chọn): mới `dang-thuc` {dong1=2x + 5 = 23; dong2=2x = 23 - 5; dong3=x = 9; mui1=chuyển +5, đổi dấu; mui2=chia hai vế cho 2}, đặt làm lời giải sau Thử ngay |
| k7-b5 | Tự viết | "Chào \ten! Chia đều $2$ lít nước cam vào $5$ cốc." (dòng 16; hình $\dfrac25$ đi kèm) | "Còn chia $3$ cốc thì mỗi cốc mấy lít?" (`\cherry` riêng ở màn sau, đặt trước `\dinhnghia` dòng 21) | Trạm 3: Thử ngay "$2$ lít chia đều $3$ cốc. Mỗi cốc khoảng mấy lít (làm tròn hàng phần mười)?" → **$0{,}7$ lít** ($2:3=0{,}(6)\approx0{,}7$); sai: $0{,}6$ lít ("Chữ số bỏ đi là $6$: lớn hay nhỏ hơn $5$?"), $0{,}67$ lít ("Hàng phần mười: giữ một chữ số sau dấu phẩy.") | Sẵn có: `truc-so` $\dfrac25$, $\dfrac45$ ở trạm 1 ($2:5=0{,}4$). Sẵn có: `truc-so` $0{,}666\ldots\approx0{,}7$ ở trạm 3, chính là đáp số mỗi cốc |
| k7-b6 | Tự viết | "Chào \ten! Vườn hình vuông có diện tích $10\,\text{m}^2$." (dòng 17) | "Cạnh vườn dài bao nhiêu mét?" | Trạm 4: thêm `\cherry` "Nhớ vườn $10\,\text{m}^2$ không? Cạnh là $\sqrt{10}$ m." trước hình ở dòng 216. Thêm Thử ngay "Vườn hình vuông $10\,\text{m}^2$. Cạnh dài khoảng?" → **từ $3$ m đến $4$ m** ($9<10<16$); sai: $5$ m ("$5\cdot5=25$, lớn quá!"), từ $2$ m đến $3$ m ("$3^2=9<10$ rồi!") | Sẵn có: `truc-so` kẹp $\sqrt{10}$ giữa $3$ và $4$ ở trạm 4 |
| k7-b7 | Tự viết | "Chào \ten! Ô gạch vuông cạnh $1$ dm, đường chéo dài $\sqrt{2}$ dm." (dòng 16) | "Làm tròn đến hàng phần mười, dài mấy đề-xi-mét?" | Trạm 4: Thử ngay "Đường chéo ô gạch dài $\sqrt2=1{,}414\ldots$ dm. Làm tròn với độ chính xác $0{,}05$?" → **$1{,}4$ dm**; sai: $1{,}41$ dm ("$0{,}05$: làm tròn đến hàng phần mười."), $1{,}5$ dm ("Chữ số hàng phần trăm là $1<5$.") | Sẵn có: `tap-hop` hai vùng $\mathbb R$, $\mathbb Q$ ở trạm 1, có thẻ $\sqrt2$ (xếp ra ngoài $\mathbb Q$) |
| k7-b8 | Tự viết | "Chào \ten! Mép giấy thẳng $xy$, kẻ tia $Oz$ với $\widehat{xOz}=60^\circ$." (dòng 16, thay câu "góc bẹt") | "Gấp $Oz$ trùng $Oy$, nếp gấp tạo với $Oz$ góc mấy độ?" | Trạm 4: Thử ngay "Mép thẳng $xy$, $\widehat{xOz}=60^\circ$. Gấp cho $Oz$ trùng $Oy$, nếp gấp $Om$. $\widehat{zOm}=\;?$" → **$60^\circ$** ($\widehat{zOy}=180^\circ-60^\circ=120^\circ$; $Om$ là tia phân giác: $120^\circ:2$); sai: $30^\circ$ ("Đó là nửa $\widehat{xOz}$. Nếp gấp chia đôi góc nào?"), $120^\circ$ ("Đó là cả $\widehat{zOy}$. Gấp đôi thì sao?") | Sẵn có: `hinh-hoc` kề bù $60^\circ$, $120^\circ$ ở trạm 1 |
| k7-b9 | Tự viết | "Chào \ten! Kẻ hai vạch sơn $a$, $b$; vạch $c$ cắt cả hai." (dòng 20) | "Đo góc nào để biết $a\parallel b$?" | Trạm 3: Thử ngay "Vạch $c$ cắt hai vạch $a$, $b$. Đo thấy điều gì thì chắc $a\parallel b$?" → **Một cặp góc đồng vị bằng nhau**; sai: "Một cặp góc đồng vị bù nhau" ("Dấu hiệu cần đồng vị bằng nhau!"), "Hai vạch dài bằng nhau" ("Độ dài vạch không nói gì về song song.") | Sẵn có: `hinh-hoc` tám góc ($a$, $b$, $c$) ở trạm 1 |
| k7-b10 | Tự viết | "Chào \ten! Mép đường thẳng $a$, cây $M$ ở bên kia đường." (dòng 18) | "Qua $M$ kẻ được mấy đường song song với $a$?" | Trạm 4: Thử ngay "Qua cây $M$ đã có $b\parallel a$. Bạn kẻ thêm $b'$ qua $M$, $b'\parallel a$. Vậy?" → **$b'$ trùng $b$** (tiên đề Euclid); sai: $b'\parallel b$ ("$b$, $b'$ cùng đi qua $M$ mà!"), $b'\perp b$ ("Cả hai cùng song song với $a$!"). Trạm 4 lên 3 Thử ngay | Sẵn có: `hinh-hoc` ba đường qua $M$ ở trạm 1 |
| k7-b11 | Tự viết | "Chào \ten! Minh vẽ hai góc kề bù và hai tia phân giác." (dòng 17) | "Đo $5$ lần, góc giữa hai tia đều $90^\circ$. Đã chắc luôn đúng chưa?" (`\cherry` riêng, đặt trước `\quytac` dòng 19) | Trạm 3: thêm `\cherry` "Nhớ Minh không? Giờ chứng minh được rồi!" trước `\vidu` $\widehat{mOn}=90^\circ$ (dòng 139, đây chính là lời giải). Thêm Thử ngay "Minh đo $5$ lần đều thấy $90^\circ$. Muốn chắc luôn đúng, cần?" → **Chứng minh: từ giả thiết suy ra kết luận**; sai: "Đo thêm thật nhiều lần" ("Đo mãi cũng không hết mọi hình!") | Trạm 1: Không. Trạm 3: sẵn có `hinh-hoc` $Om$, $On$ phân giác |
| k7-b12 | Tự viết | "Chào \ten! Khung mái tam giác: góc đỉnh $50^\circ$, một góc chân $60^\circ$." (dòng 15) | "Góc chân còn lại bằng bao nhiêu?" | Trạm 3: Thử ngay "Khung mái có góc $50^\circ$ và $60^\circ$. Góc thứ ba và loại tam giác?" → **$70^\circ$, tam giác nhọn**; sai: "$70^\circ$, tam giác tù" ("Góc lớn nhất $70^\circ$ có tù không?"), "$110^\circ$, tam giác tù" ("$110^\circ$ là tổng hai góc đã cho.") | Sẵn có: `hinh-hoc` $\widehat A=50^\circ$ (đỉnh trên), $\widehat B=60^\circ$, chạm $\widehat C=70^\circ$ ở trạm 1 |
| k7-b13 | Tự viết | "Chào \ten! Khung diều có $AB=AD$, $CB=CD$." (dòng 18) | "Thanh $AC$ có chia đôi góc $A$ không?" | Trạm 6: Thử ngay "Khung diều $AB=AD$, $CB=CD$. Vì sao $AC$ chia đôi $\widehat{BAD}$?" → **$\triangle ABC=\triangle ADC$ (c.c.c) nên $\widehat{BAC}=\widehat{DAC}$**; sai: "…(c.c.c) nên $\widehat{BAC}=\widehat{ACD}$" ("Đỉnh của góc tương ứng phải là $A$!"), "Vì $AB=CB$" ("Đề cho $AB=AD$, không cho $AB=CB$.") | Trạm 1: Không. Trạm 6: sẵn có `hinh-hoc` khung $ABCD$ ($AB=AD$, $CB=CD$) |
| k7-b14 | Tự viết | "Chào \ten! Cái ao chắn giữa hai cây $B$ và $C$." (dòng 17) | "Không lội qua ao, đo $BC$ bằng cách nào?" | Trạm 5: Thử ngay "Lấy $D$, $E$ để $A$ là trung điểm của $BD$ và $CE$; đo được $DE=25$ m. $BC=\;?$" → **$25$ m** ($AB=AD$, $\widehat{BAC}=\widehat{DAE}$ đối đỉnh, $AC=AE$: $\triangle ABC=\triangle ADE$ (c.g.c)); sai: $50$ m ("$DE$ tương ứng với cạnh nào?"), "Chưa đủ dữ kiện" ("Góc ở $A$ đối đỉnh, xen giữa hai cặp cạnh!") | Trạm 1: sẵn có tam giác $ABC$. Trạm 5: mới `hinh-hoc` {diem=B(0,0),C(4,0),A(2,2),D(4,4),E(0,4); doan=BC,AB,AC,AD,AE,DE; canh=AB:1,AD:1,AC:2,AE:2; goc=BAC:1,DAE:1}, đặt trước Thử ngay |
| k7-b15 | Tự viết | "Chào \ten! Cột cờ $AH$ thẳng đứng, hai dây néo $AB=AC$." (dòng 17) | "Hai chân dây cách đều chân cột không?" | Trạm 5: Thử ngay "Cột $AH\perp BC$, dây $AB=AC$, $HB=3$ m. $HC=\;?$" → **$3$ m** ($\triangle AHB=\triangle AHC$ (cạnh huyền – cạnh góc vuông)); sai: $6$ m ("$6$ m là $BC$. Hỏi $HC$!"), "Chưa đủ dữ kiện" ("Cạnh huyền $AB=AC$, cạnh góc vuông $AH$ chung!") | Mới, thay hình trạm 1 (dòng 20): `hinh-hoc` {diem=A(2,3),B(0,0),C(4,0),H(2,0); doan=AB,AC,BC,AH; canh=AB:1,AC:1; goc=AHB:v,AHC:v; thao=chon; dung=AB; chon=doan}. Lệnh: "Chạm cạnh huyền của $\triangle AHB$!". Trạm 5: sẵn có đúng hình này |
| k7-b16 | Tự viết | "Chào \ten! Giếng $A$ cách đều hai nhà $B$ và $C$." (dòng 16) | "Còn chỗ nào khác cách đều $B$, $C$?" | Trạm 5: Thử ngay "Giếng $M$ cách đều hai nhà $B$, $C$. $M$ nằm trên?" → **đường trung trực của $BC$**; sai: "đoạn thẳng $BC$" ("Trên $BC$ chỉ trung điểm cách đều!"), "đường vuông góc với $BC$ tại $B$" ("Điểm trên đó luôn gần $B$ hơn $C$!") | Sẵn có: `hinh-hoc` tam giác cân tại $A$ ($AB=AC$) ở trạm 1 |
| k7-b17 | Tự viết | "Chào \ten! Căng tin muốn biết món sáng cả trường thích." (dòng 15) | "Nên hỏi những bạn nào?" (câu cũ "Dữ liệu là số hay là chữ?" dời xuống trước `\hinhrieng` dòng 18) | Trạm 3: thêm `\cherry` "Nhớ căng tin không?" trước Thử ngay có sẵn ở dòng 135 (chỉ hỏi lớp 7A → **Không**). Thêm Thử ngay "Mỗi lớp trong trường chọn ngẫu nhiên $5$ bạn để hỏi. Mẫu có đại diện không?" → **Có** (đủ mọi lớp, mọi khối); sai: Không ("Mẫu có thiếu khối nào không?") | Không |
| k7-b18 | Tự viết | "Chào \ten! Lớp 7A có $40$ bạn." (dòng 19) | "Mấy bạn đi xe đạp?" | Trạm 4: Thử ngay "Lớp 7A $40$ bạn: xe đạp $40\%$, đi bộ $25\%$. Đi xe đạp nhiều hơn mấy bạn?" → **$6$ bạn** ($16-10$, hoặc $15\%$ của $40$); sai: $15$ bạn ("$15\%$ chưa phải số bạn!"), $16$ bạn ("Đó là số bạn đi xe đạp.") | Sẵn có: `bieu-do` quạt "Phương tiện đến trường của lớp 7A" (40, 25, 15, 20) ở trạm 1 |
| k7-b19 | Tự viết | "Chào \ten! Lớp đi dã ngoại, cô ghi nhiệt độ từng giờ." (dòng 17) | "Từ mấy giờ trời bắt đầu mát dần?" | Trạm 3: Thử ngay "Hôm dã ngoại: 6, 9, 12, 15, 18 giờ là $22$, $26$, $31$, $29$, $24^\circ$C. Từ mấy giờ trời mát dần?" → **12 giờ**; sai: 9 giờ ("Đoạn 9 giờ – 12 giờ đi lên!"), 15 giờ ("Đoạn 12 giờ – 15 giờ đã đi xuống rồi.") | Trạm 1: sẵn có `bieu-do` đoạn thẳng nhiệt độ (22, 26, 31, 29, 24). Trạm 3: mới, cùng tham số nhưng bỏ `thao`, đặt trước Thử ngay |

#### Cần thầy lưu ý

1. **Nguồn: cả 19 bài đều ghi "Tự viết".** Em không chắc nội dung trang mở đầu của từng bài trong SGK Toán 7 Kết nối tri thức nên không ghi "SGK", để tránh bịa nội dung sách. Thầy nên đối chiếu những bài sau, vì sách có thể có tình huống cùng kiểu:
   - b6: cạnh của hình vuông khi biết diện tích.
   - b14: đo khoảng cách bị ao, sông ngăn.
   - b16: điểm cách đều hai địa điểm.
   - b18, b19: biểu đồ của một lớp, nhiệt độ trong ngày.

   Nếu sách hợp hơn, em bám theo ý sách và đổi số.
2. **Bài khó có tình huống tự nhiên:**
   - **b3 (lũy thừa):** hình $\left(-\dfrac23\right)^3$ không gắn được với đời sống, nên em đề nghị đổi sang hình $\left(\dfrac12\right)^3$ (bóng nảy). Câu treo đặt làm lệnh `\lamhinh`, nên trạm 1 đã cho đáp số; trạm cuối giải lại bằng phép chia lũy thừa.
   - **b11 (định lí):** tình huống là chuyện "đo nhiều lần chưa phải là chứng minh". Câu treo không có đáp số bằng số.
   - **b13, b14:** tình huống (khung diều, cái ao) chỉ có chữ ở trạm 1. Hình của trạm 1 vẫn là hình dạy kĩ năng, chưa phải hình tình huống. Hình đúng tình huống nằm ở trạm cuối (b13 có sẵn, b14 cần hình mới).
3. **Đổi hình hay đổi chữ ở trạm 1:**
   - **b3:** thay hình `luy-thua`.
   - **b15:** thay hình tam giác vuông tại $A$ bằng hình cột – dây (vuông tại $H$), để khỏi trùng tên đỉnh với tình huống. Thử ngay $\triangle MNP$ giữ nguyên.
   - **b8:** câu "góc bẹt $180^\circ$" thay bằng "mép giấy thẳng $xy$". Hình có thêm tia nhiễu $Ot$, học sinh có thể tưởng $Ot$ là nếp gấp, nên trong lời giải ở trạm cuối em dùng tên $Om$.
   - **b13:** câu "Lật $\triangle MNP$ lên: $A$ trùng $M$…" ở dòng 18 phải dời vào lệnh `\lamhinh`, để dòng 18 nhường chỗ cho tình huống.
   - **b17:** câu "Dữ liệu là số hay là chữ?" dời xuống trước hình ở dòng 18.
4. **Hai bài mà trạm cuối lên đúng 3 Thử ngay** (mức tối đa): b4, b10. Các bài khác vẫn dưới mức này.
5. **b5, b11 cần hai `\cherry` ở hai màn khác nhau** (vị trí đã ghi trong bảng). Các bài còn lại gộp câu mở và câu treo vào một `\cherry`, mỗi câu không quá 12 chữ.
6. **Không bài nào giải lại bằng câu lấy sao.** Các bài đều giải lại bằng Thử ngay mới; b17 còn có thêm Thử ngay có sẵn. Em chưa đối chiếu từng câu `ex` ở trạm cuối, nên nếu có câu lấy sao trùng ý với Thử ngay mới thì thầy chọn giữ một.

### Lớp 8

Bám mẫu k6-b11. Chỉ lập bảng, chưa sửa `.tex`. Số dòng ghi theo file hiện tại trong `hoc-cung-cherry/ngan-hang/tram/lop8/`.
Mỗi bài dùng một câu `\cherry` (thay `\cherry{Chào \ten!…}` đầu trạm 1), gộp cả tình huống và câu hỏi treo. Câu nào cũng ≤ 12 chữ, không kể "Chào \ten!", nên không phải tách sang hai màn.

| Mã bài | Nguồn | Lời Cherry mở bài | Câu hỏi treo | Giải lại ở trạm cuối | Hình |
|---|---|---|---|---|---|
| k8-b1 | Tự viết | "Chào \ten! Hộp dài $3x$, rộng $x$, cao $y$. Thể tích viết gọn?" (thay dòng 22) | Thể tích hộp $3x\cdot x\cdot y$ viết gọn thành đơn thức nào? Trạm 2 (thu gọn) trả lời: $3x^2y$. | Trạm 4, thêm Thử ngay sau hình $3x^2y+5x^2y=8x^2y$: "Hai hộp: $3x\cdot x\cdot y$ và $5x^2y$. Tổng thể tích?" → $8x^2y$. Sai: $8x^4y^2$ {Cộng đồng dạng: phần biến có đổi không?}; $15x^2y$ {Cộng hay nhân hệ số?} | Không mới. Trạm 4 có sẵn `dang-thuc` $3x^2y+5x^2y=8x^2y$, đúng phép cộng hai thể tích. |
| k8-b2 | Tự viết | "Chào \ten! $3$ vở giá $x$, $2$ bút giá $y$: $3x+2y$ gọi là gì?" (thay dòng 22) | $3x+2y$ không phải đơn thức, vậy gọi là gì? Thẻ "Đa thức" ngay sau trả lời: đa thức có $2$ hạng tử. | Trạm 4, thêm Thử ngay: "Mua $3$ vở, $2$ bút, rồi $1$ vở, $4$ bút. $x=8$, $y=5$ (nghìn). Tất cả?" → $62$ nghìn ($4x+6y$). Sai: $34$ {Còn lần mua thứ hai!}; $68$ {$x$ là giá vở: nhân với số vở!}. Câu lấy sao dòng 257 (Lan, Minh mua vở, bút) cũng giải đúng dạng này. | Không. Giữ hình $P=x^2y-3xy+5$ đang có. |
| k8-b3 | Tự viết | "Chào \ten! Hai luống có diện tích $A$, $B$ (m$^2$). Cả vườn bao nhiêu?" (thay dòng 22) | Diện tích cả vườn là $A+B$, bằng bao nhiêu? Hình $A+B$ đang có trả lời: $4x^2+xy$. | Trạm 3 (tìm $M$), thêm Thử ngay: "Cả vườn $4x^2+xy$, luống $A=x^2+2xy$. Luống còn lại?" → $3x^2-xy$. Sai: $5x^2+3xy$ {$M$ = tổng $-A$ hay tổng $+A$?}; $3x^2+3xy$ {Trừ đa thức: đổi dấu cả $2xy$!} | Sẵn có: `dang-thuc` $A+B=(x^2+2xy)+(3x^2-xy)$ ở trạm 1 thành công cụ trả lời. |
| k8-b4 | Tự viết | "Chào \ten! Vườn dài $x+3$, rộng $x+2$ (m). Diện tích là đa thức nào?" (thay dòng 23; câu "Như với số: $a(b+c)=ab+ac$" chuyển xuống màn thẻ quy tắc) | Diện tích $(x+3)(x+2)$ viết thành đa thức nào? Trạm 2 (nhân đa thức với đa thức) trả lời: $x^2+5x+6$. | Trạm 4, thêm Thử ngay: "Vườn dài $x+3$, rộng $x+2$ (m). Diện tích?" → $x^2+5x+6$. Sai: $x^2+6$ {Còn hai mảnh $3x$ và $2x$!}; $4x+10$ {Đó là chu vi!} | Mới: `dien-tich` {kieu=chu-nhat; doc=x,2; ngang=x,3; thao=xem}, chỉ để xem (bốn ô $x^2$, $3x$, $2x$, $6$). |
| k8-b5 | Tự viết | "Chào \ten! Thảm rộng $2x$ m, diện tích $4x^2+6x$ m$^2$. Dài bao nhiêu?" (thay dòng 22) | Chiều dài là $(4x^2+6x):2x$. Trạm 2 (chia đa thức cho đơn thức) trả lời: $2x+3$ (m). | Trạm 3 (rút gọn), thêm Thử ngay: "Thảm rộng $2x$, diện tích $4x^2+6x$. Dài hơn rộng mấy mét?" → $3$ m, vì $(4x^2+6x):2x-2x=3$. Sai: $2x+3$ {Đó là chiều dài, còn trừ chiều rộng!}; $3x$ {$6x:2x$ bằng mấy?} | Không. |
| k8-b6 | Tự viết | "Chào \ten! Nam nhẩm $21\cdot 19=399$ trong ba giây. Bí quyết gì?" (thay dòng 18) | Nhẩm $21\cdot 19$ thế nào? Trạm 5 (tính nhanh) trả lời. | Trạm 5, thêm `\cherry` trước hình dòng 263: "Bí quyết của Nam: $21\cdot 19=(20+1)(20-1)$." Hình $21\cdot 19=20^2-1^2=399$ và Thử $31\cdot 29$ đang có giải trọn. | Sẵn có: `dang-thuc` $21\cdot 19$ ở trạm 5. Trạm 1 giữ hình $x(x+2)$. |
| k8-b7 | Tự viết | "Chào \ten! Khối gỗ lập phương cạnh $x$ cm, mỗi cạnh thêm $2$ cm." (thay dòng 17; hình dòng 18 đã cho thấy $(A+B)^3=(A+B)^2(A+B)$) | Treo ở màn hình dòng 20 (màn này chưa có `\cherry`): "Thể tích mới $(x+2)^3$ là đa thức nào?" (8 chữ). Hình $(x+2)^3=x^3+6x^2+12x+8$ ngay đó trả lời. | Trạm 3, thêm Thử ngay: "Khối gỗ cạnh $x$ thành cạnh $x+2$. Thể tích tăng thêm?" → $6x^2+12x+8$. Sai: $8$ {$(x+2)^3$ khác $x^3+2^3$!}; $6x^2+12x$ {Còn $2^3$ nữa!} | Sẵn có: `dang-thuc` $(x+2)^3$ ở trạm 1, `dang-thuc` $x^3+6x^2+12x+8=(x+2)^3$ ở trạm 3. |
| k8-b8 | Tự viết | "Chào \ten! Bình viết $x^3+8=(x+2)^3$. Đúng không?" (thay dòng 16) | Bình đúng không, và $x^3+8$ bằng tích nào? Hình dòng 17 trả lời: sai, $x^3+8=(x+2)(x^2-2x+4)$. Thử $x=1$ thì $9\ne 27$. | Trạm 3, thêm Thử ngay: "$x^3+8$ và $(x+2)^3$ lần lượt là dạng nào?" → Tổng hai lập phương; lập phương của một tổng. Sai: đảo ngược hai tên {Đếm số hạng tử: $(x+2)^3$ có mấy hạng tử?}; Hai dạng giống nhau {Thử $x=1$: $9$ và $27$!} | Sẵn có: `dang-thuc` $x^3+8=(x+2)(x^2-2x+4)$ ở trạm 1. |
| k8-b9 | Tự viết | "Chào \ten! Số nào có bình phương bằng ba lần nó? Tìm hết!" (thay dòng 19) | Tìm mọi $x$ có $x^2=3x$. Học sinh thường chỉ đoán ra $3$, quên mất $0$. Trạm 5 trả lời: $x=0$ hoặc $x=3$. | Trạm 5, thêm `\cherry` trước hình dòng 269: "Bình phương bằng ba lần nó: $x^2-3x=0$." Hình phân tích $x(x-3)=0$ và Thử "$x(x-3)=0$ thì?" (→ $x=0$ hoặc $x=3$) đang có giải trọn. | Sẵn có: `dang-thuc` $x^2-3x=0$ ở trạm 5. |
| k8-b10 | Tự viết | "Chào \ten! Vườn có ba góc $105^\circ$, $100^\circ$, $80^\circ$. Góc thứ tư?" (thay dòng 16) | Góc thứ tư của vườn tứ giác bằng bao nhiêu? Trạm 2 (tổng $360^\circ$) trả lời: $75^\circ$. | Trạm 3, thêm Thử ngay: "Vườn tứ giác có ba góc $105^\circ$, $100^\circ$, $80^\circ$. Góc còn lại?" → $75^\circ$. Sai: $95^\circ$ {Cộng lại: $105+100+80$ bằng mấy?}; $105^\circ$ {Tổng bốn góc là $360^\circ$!} | Mới: `hinh-hoc` dùng lại toạ độ tứ giác trạm 1 {diem=A(0.6,3.2),B(4.4,3.6),C(5.2,0.2),D(0,0); doan=AB,BC,CD,DA; goc=DAB:0:105,ABC:0:100,BCD:0:80,CDA:0}. Góc thật trên hình khoảng $107^\circ$, $97^\circ$, $79^\circ$, $77^\circ$, đủ gần với nhãn. |
| k8-b11 | Tự viết | "Chào \ten! Khung hình thang có hai đường chéo bằng nhau. Có cân không?" (thay dòng 16) | Khung hình thang có hai đường chéo bằng nhau thì có phải hình thang cân? Trạm 3 (dấu hiệu) trả lời: có. | Trạm 3, sửa chữ Thử dòng 148: "Khung hình thang $ABCD$ ($AB\parallel CD$), thợ đo được $AC=BD$. Kết luận?" → Hình thang cân. Giữ nguyên các lựa chọn. | Sẵn có: hình thang cân dòng 24 và hình hai đường chéo dòng 138. |
| k8-b12 | Tự viết | "Chào \ten! Cắt hai góc tấm gỗ hình bình hành, còn lại hình gì?" (thay dòng 16) | Phần còn lại $EBFD$ (cắt bỏ hai tam giác $AED$, $CFB$, với $AE=CF$) có là hình bình hành không? Trạm 4 trả lời: có. | Trạm 4, thêm Thử ngay: "Tấm gỗ $ABCD$ cắt bỏ hai tam giác $AED$, $CFB$, $AE=CF$. $EBFD$ là?" → Hình bình hành. Sai: Chưa biết được {$EB\parallel DF$ và $EB=DF$: dấu hiệu nào?}; Hình thang cân {Cặp cạnh đối $EB$, $DF$ thế nào?} | Mới: `hinh-hoc` lấy lại hình dòng 196, bỏ `thao=chon`, chỉ để xem {diem=A(0,0),E(1.6,0),B(5,0),C(6.2,2.8),F(4.6,2.8),D(1.2,2.8); doan=AE,EB,BC,CF,FD,DA,ED,BF; canh=AE:1,CF:1; to=EBFD}. |
| k8-b13 | Tự viết | "Chào \ten! Cột cờ giữa sân chữ nhật. Góc sân nào gần nhất?" (thay dòng 16) | Bốn góc sân, góc nào gần cột cờ (giao hai đường chéo) nhất? Hình $OA=OB=OC=OD$ ở trạm 1 trả lời: cả bốn góc cách đều. | Trạm 3, thêm Thử ngay: "Nửa sân là tam giác $ABC$ vuông tại $A$, $BC=30$ m, cột cờ ở trung điểm $BC$. $A$ cách cột cờ?" → $15$ m. Sai: $30$ m {Bằng cả cạnh huyền hay một nửa?}; Chưa đủ dữ kiện {Trung tuyến ứng với cạnh huyền có gì đặc biệt?} | Sẵn có: hình chữ nhật có $O$ (dòng 20) và hình tam giác vuông là nửa hình chữ nhật (dòng 134). |
| k8-b14 | Tự viết | "Chào \ten! Diều hình thoi, hai thanh chéo bằng nhau. Là hình gì?" (thay dòng 16) | Hình thoi có hai đường chéo bằng nhau là hình gì? Trạm 4 (nhận biết hình vuông) trả lời: hình vuông. | Trạm 4, thêm Thử ngay: "Khung diều hình thoi có hai thanh chéo bằng nhau. Khung là hình gì?" → Hình vuông. Sai: Hình chữ nhật {Bốn cạnh vẫn bằng nhau chứ!}; Vẫn chỉ là hình thoi {Hình thoi có hai đường chéo bằng nhau là hình gì?} | Sẵn có: hình thoi ở trạm 1, `phan-loai` (ô "Hình thoi: $AC=BD$") ở trạm 4. |
| k8-b15 | Tự viết | "Chào \ten! $B$ ở bờ bên kia. Không qua sông, tính $AB$ thế nào?" (thay dòng 16) | Tính bề rộng sông $AB$ khi không qua được sông. Trạm 5 trả lời bằng định lí Thalès. | Sẵn có: Thử dòng 316 ($CA=15$, $CF=10$, $FE=12$ m → $AB=18$ m) đã giải trọn. Chỉ thêm mấy chữ "Con sông đầu bài:" vào đầu câu hỏi. | Mới ở trạm 1: `hinh-hoc` lấy lại hình sông dòng 309, bỏ `thao=chon`, chỉ để xem {diem=C(0,0),A(0.8,1.8),B(2,4.5),F(2.2,0.6),E(5.5,1.5); doan=CA,AB,CF,FE,AF,BE; songsong=AF:1,BE:1}. |
| k8-b16 | Tự viết | "Chào \ten! Hồ nước chắn giữa $B$ và $C$. Đo $BC$ cách nào?" (thay dòng 15) | Đo $BC$ khi không đi thẳng qua hồ được. Trạm 3 trả lời: đo đường trung bình $MN$, rồi $BC=2\cdot MN$. | Trạm 3, sửa `\cherry` dòng 137 thành "Nhớ hồ chắn $B$, $C$ ở đầu bài? Giải nào!". `\lamhinh` dòng 140 và ví dụ dòng 143 ($MN=25$ m → $BC=50$ m) đang có giải trọn. | Sẵn có: tam giác có trung điểm ở trạm 1, hình hồ dòng 139 ở trạm 3. |
| k8-b17 | Tự viết | "Chào \ten! Rào vườn tam giác theo phân giác góc $A$: hai phần bằng nhau?" (thay dòng 16) | Rào theo phân giác thì hai phần vườn có bằng nhau không? `\cherry` dòng 19 trả lời một phần ("không chia đôi $BC$"). Trạm 3 trả lời trọn: tỉ số diện tích bằng $\dfrac{AB}{AC}$. | Trạm 3, thêm Thử ngay: "Vườn $AB=30$ m, $AC=50$ m, rào theo phân giác $AD$. $\dfrac{S_{ABD}}{S_{ACD}}=?$" → $\dfrac{3}{5}$. Sai: $\dfrac{9}{25}$ {Chung đường cao: tỉ số hai đáy!}; $1$ {Phân giác không chia đôi $BC$!} | Sẵn có: hình phân giác trạm 1 (toạ độ đúng $AB=3$, $AC=5$, khớp $30$, $50$ m). Hình chung đường cao ở trạm 3. |
| k8-b18 | Tự viết | "Chào \ten! Phiếu lớp trưởng thu về, số liệu tin được không?" (thay dòng 16) | Số liệu thu về có đáng tin không? Trạm 3 trả lời: kiểm tra giá trị vô lí và tính đại diện. | Trạm 3, sửa `\cherry` dòng 130 thành "Phiếu lớp trưởng đây. Số nào vô lí?". `\lamhinh` dòng 132 (chạm $15$ cm) và Thử về tính đại diện đang có giải trọn. | Sẵn có: `chon-chu` phiếu hỏi (dòng 19), `chon-chu` chiều cao năm bạn (dòng 131). |
| k8-b19 | Tự viết | "Chào \ten! Muốn thấy tỉ lệ cách đến trường, vẽ biểu đồ nào?" (thay dòng 16) | Muốn thấy tỉ lệ thì vẽ biểu đồ nào? Hình quạt dòng 20 ở trạm 1 trả lời: biểu đồ hình quạt tròn. | Trạm 3, thêm `\cherry` trước hình dòng 138: "Đây, cách đến trường của $200$ bạn!". `\lamhinh` (xe buýt $70$ bạn) và Thử "đi bộ" (→ $50$ bạn) đang có giải trọn. | Sẵn có: `bieu-do` quạt ở trạm 1 và quạt "Cách đến trường của 200 bạn" ở trạm 3. |
| k8-b20 | Tự viết | "Chào \ten! Biểu đồ quảng cáo: khách tăng vọt. Tin được không?" (thay dòng 16) | Số khách có thật tăng vọt không? Trạm 3 trả lời: trục đứng bắt đầu từ $100$, khách chỉ tăng từ $100$ lên $110$. | Trạm 3, thêm Thử ngay: "Biểu đồ đầu bài: khách từ $100$ lên $110$. Thật ra tăng thế nào?" → Tăng ít, chỉ $10$ khách. Sai: Tăng gấp nhiều lần {Trục đứng bắt đầu từ $100$, không từ $0$!}; Tăng $110$ khách {$110$ là số khách năm cuối.} | Mới ở trạm 1: `bieu-do` {loai=doan-thang; ten=Số khách; truc=Năm; trucso=Khách; nhan=2020,2021,2022,2023; so=100,102,105,110; tu=100}, chỉ để xem (đúng hình thứ hai dòng 157). |

#### Kiểm số
- b1: $3x\cdot x\cdot y=3x^2y$; $3x^2y+5x^2y=8x^2y$.
- b2: $3x+2y+x+4y=4x+6y$; $4\cdot 8+6\cdot 5=62$; $3\cdot 8+2\cdot 5=34$; $4\cdot 5+6\cdot 8=68$.
- b3: $(4x^2+xy)-(x^2+2xy)=3x^2-xy$.
- b4: $(x+3)(x+2)=x^2+5x+6$; chu vi $4x+10$.
- b5: $(4x^2+6x):2x=2x+3$; $2x+3-2x=3$.
- b6: $21\cdot 19=400-1=399$.
- b7: $(x+2)^3-x^3=6x^2+12x+8$.
- b8: tại $x=1$, $x^3+8=9$, còn $(x+2)^3=27$.
- b9: $x^2=3x\Leftrightarrow x(x-3)=0$.
- b10: $360-(105+100+80)=75$.
- b13: $30:2=15$.
- b15: $\dfrac{15}{AB}=\dfrac{10}{12}$ nên $AB=18$.
- b16: $2\cdot 25=50$.
- b17: $\dfrac{30}{50}=\dfrac{3}{5}$.

#### Cần thầy lưu ý
- **Nguồn:** cả 20 bài ghi "Tự viết". Em không chắc nội dung tình huống mở đầu của từng bài trong SGK KNTT Toán 8, nên không bám sách. Thầy nên đối chiếu 4 bài: b6 (tính nhẩm), b15 (đo bề rộng sông), b16 (đo khoảng cách qua chướng ngại), b11 (khung hình thang). Đây là những kiểu tình huống sách hay dùng; nếu sách có ý hợp hơn, em sẽ bám ý sách và đổi số.
- **Khó tìm tình huống tự nhiên:**
  - b8 (tổng, hiệu hai lập phương): dùng tình huống "bạn viết sai $x^3+8=(x+2)^3$", không phải đời sống.
  - b9: dùng câu đố số.
  - b1, b3, b5: vườn, hộp, thảm có số đo là biểu thức chữ, hơi "toán hóa".
  - b2: câu hỏi treo nhẹ, chủ yếu đặt tên "đa thức".
- **Câu hỏi treo được trả lời ngay trong trạm 1:** ở b3, b7, b8, b13, b19, hình có sẵn ở trạm 1 trả lời luôn (giống mẫu, hình cũ thành công cụ). Trạm cuối vẫn có chỗ giải lại.
- **Giải lại không trùng kĩ năng trạm cuối:**
  - b7: trạm 3 là "viết thành lập phương", nhưng Thử ngay hỏi phần thể tích tăng thêm.
  - b10: trạm 3 là "góc theo tỉ lệ", nhưng Thử ngay dùng tổng $360^\circ$.
  - Nếu thầy muốn khớp kĩ năng: b7 đổi sang Thử ngay "Thể tích $x^3+6x^2+12x+8$. Cạnh?" → $x+2$; b10 chuyển chỗ giải lại sang trạm 2.
- **Câu Cherry cũ bị thay:**
  - b4: câu "Như với số: $a(b+c)=ab+ac$" cần chuyển xuống màn thẻ quy tắc.
  - b7: mất câu "Nhân ra nhé!". Hình dòng 18 đã thể hiện ý này.
  - b18: mất câu "Dữ liệu là số hay là chữ?". Thẻ và hình phiếu ngay sau đã nói ý này.
- **Hình:**
  - b6: câu tình huống nằm cùng màn với hình $x(x+2)$, không liên quan trực tiếp. Có thể bỏ hình khỏi màn mở bài.
  - b10: cần kiểm `\hinhmau{hinh-hoc}` có nhận nhãn số đo dạng `goc=DAB:0:105` không. Mẫu trong cu-phap.md có `goc=PAB:1:50`.
- **Số Thử ngay ở trạm cuối:** các bài thêm Thử ngay đều vẫn ≤ 3 Thử mỗi trạm. Không đụng câu lấy sao.

### Lớp 9

Bám mẫu k6-b11. Hai câu Cherry đặt ở hai màn khác nhau (câu 1 + hình/thẻ, câu 2 là câu hỏi treo). Số đếm chữ không kể "Chào \ten!". Tất cả số liệu đã kiểm tay.

| Mã bài | Nguồn | Lời Cherry mở bài | Câu hỏi treo | Giải lại ở trạm cuối | Hình |
|---|---|---|---|---|---|
| k9-b1 | Tự viết (kiểu bài gà – chó quen thuộc, đã đổi số) | "Chào \ten! Sân có gà và chó: $20$ con, $56$ chân." | "Gọi $x$ con gà, $y$ con chó. Viết hai điều đó thế nào?" | Trạm 4: Thử ngay "$20$ con, $56$ chân ($x$ gà, $y$ chó). Hệ nào đúng?" → $\begin{cases}x+y=20\\2x+4y=56\end{cases}$ (sai: $\begin{cases}x+y=56\\2x+4y=20\end{cases}$; $\begin{cases}x+y=20\\4x+2y=56\end{cases}$); tiếp \cherry "Thử $(12;8)$: đúng cả hai, sân có $12$ gà, $8$ chó!" | Không (số $20$, $56$ không vừa lưới `toa-do`) |
| k9-b2 | Tự viết | "Chào \ten! $2$ bánh mì, $1$ hộp sữa: $32$ nghìn." | "$1$ bánh mì, $1$ hộp sữa: $22$ nghìn. Giá mỗi thứ?" | Trạm 4 (máy tính): Thử ngay "Bấm máy $\begin{cases}2x+y=32\\x+y=22\end{cases}$. Bánh mì giá?" → $10$ nghìn (sai: $12$ nghìn — "Đó là $y$, giá sữa!") | Mới: `dang-thuc` {dong1=2x + y = 32; dong2=x + y = 22; muiten=khong} ở màn câu hỏi treo |
| k9-b3 | Tự viết (giữ bài toán đang có ở trạm 1) | "Chào \ten! Lớp có $40$ bạn, nam nhiều hơn nữ $4$ bạn." | "Mấy nam, mấy nữ? Cần hai ẩn!" (thay câu Cherry hiện có, tách thành màn riêng) | Trạm 4: \cherry "Nhớ lớp $40$ bạn không?" + Thử ngay "$x+y=40$, $x-y=4$. Lớp có?" → $22$ nam, $18$ nữ (sai: $18$ nam, $22$ nữ — "Nam nhiều hơn mà!"; $20$ nam, $20$ nữ — "Còn hơn kém $4$ bạn?"). Trạm 3 đang dừng ở "$2x=44$". | Sẵn có: `chon-chu` "Lớp có\|40 bạn…" ở trạm 2 |
| k9-b4 | Tự viết | "Chào \ten! Cùng thời gian, xe máy đi $90$ km, ô tô $120$ km." | "Ô tô nhanh hơn $10$ km/h. Xe máy đi bao nhanh?" | Trạm 4: Thử ngay "$\dfrac{90}{x}=\dfrac{120}{x+10}$ ($x$: vận tốc xe máy). $x=\;?$" → $30$ km/h (sai: $40$ km/h — "Đó là ô tô!"; $10$ km/h — "Thay lại: hai thời gian có bằng nhau?") | Mới (trạm 4): `dang-thuc` {dong1=\frac{90}{x} = \frac{120}{x + 10}; dong2=90(x + 10) = 120x; dong3=x = 30; mui1=khử mẫu, x ≠ 0, x ≠ -10; mui2=chuyển vế} |
| k9-b5 | Tự viết | "Chào \ten! Đêm qua Sa Pa $-2^\circ$C, Mẫu Sơn $-3^\circ$C." | "$2<3$. Vậy $-2$ và $-3$, số nào lớn hơn?" | Trạm 4: sửa \cherry đang có "$2<3$. Còn $-2$ và $-3$?" thành "Nhớ Sa Pa $-2^\circ$C, Mẫu Sơn $-3^\circ$C?"; câu sau sửa thành \cherry "Nhân $2<3$ với $-1$: $-2>-3$. Mẫu Sơn lạnh hơn!" | Sẵn có: `truc-so` thẻ $2,3,-2,-3$ ở trạm 4 |
| k9-b6 | Tự viết (dùng đúng số trạm 4 đang có) | "Chào \ten! Em có $100$ nghìn, vở $8$ nghìn một quyển." | "Mua được nhiều nhất mấy quyển?" | Trạm 4: đã có sẵn \cherry "$100$ nghìn, vở $8$ nghìn…" + `\lamhinh` chạm $12$ ($8\cdot 12=96$). Chỉ đổi \cherry thành "Nhớ $100$ nghìn mua vở không? Giải nhé!" | Sẵn có: `truc-so` {tu=8; den=14; dung=12} ở trạm 4 |
| k9-b7 | Tự viết | "Chào \ten! Sân hình vuông có diện tích $50$ m²." | "Cạnh sân dài bao nhiêu mét?" | Trạm 4: Thử ngay "Sân vuông $50$ m². Cạnh?" → $\sqrt{50}\approx 7{,}07$ m (sai: $\pm 7{,}07$ m — "Độ dài âm được không?"; $25$ m — "Căn bậc hai không phải chia đôi!") | Sẵn có: `luy-thua` $(-6)^2$ ở trạm 1 (giải thích vì sao bỏ số âm) |
| k9-b8 | Tự viết | "Chào \ten! Vườn hình chữ nhật $16$ m × $25$ m." | "Đổi thành vườn vuông cùng diện tích: cạnh bao nhiêu?" | Trạm 4: Thử ngay "Vườn $16$ m × $25$ m đổi thành vườn vuông. Cạnh?" → $20$ m (sai: $400$ m — "Đã khai căn chưa?"; $41$ m — "Căn của tích: nhân hay cộng?") | Sẵn có: `dang-thuc` $\sqrt{16\cdot 25}=4\cdot 5=20$ ở trạm 1 |
| k9-b9 | Tự viết | "Chào \ten! Hai ô đất vuông: $18$ m² và $8$ m²." | "Đặt sát nhau, hai cạnh cộng lại dài bao nhiêu?" | Trạm 4: \cherry "Nhớ hai ô đất không? Cộng hai cạnh nhé!" đặt trước hình $\sqrt{18}+\sqrt{8}=5\sqrt2$ đang có; tiếp Thử ngay "Lấy $\sqrt2\approx 1{,}41$. Tổng hai cạnh?" → $7{,}05$ m (sai: $5{,}10$ m — "Đó là $\sqrt{26}$: không cộng số dưới căn!"; $14{,}1$ m — "$5\sqrt2$ là $5\cdot 1{,}41$") | Sẵn có: `dang-thuc` $\sqrt{18}+\sqrt{8}=5\sqrt2$ ở trạm 4 |
| k9-b10 | Tự viết | "Chào \ten! Bể nước lập phương chứa đầy $216$ lít." | "Cạnh bể dài bao nhiêu đề-xi-mét?" | Trạm 3: Thử ngay "Bể lập phương $216$ lít ($216$ dm³). Cạnh?" → $6$ dm (sai: $72$ dm — "Căn bậc ba không phải chia ba!"; $\sqrt{216}$ dm — "Thể tích: căn bậc hai hay bậc ba?") | Sẵn có: `luy-thua` $(-2)^3$ ở trạm 1 (không phục vụ trực tiếp) |
| k9-b11 | Tự viết | "Chào \ten! Dốc lên cao $3$ m trên quãng ngang $4$ m." | "Mặt dốc nghiêng với mặt đất bao nhiêu độ?" | Trạm 5: Thử ngay "Dốc cao $3$ m, ngang $4$ m: $\tan B=0{,}75$. Góc $B$ (làm tròn đến độ)?" → $37^\circ$ (sai: $53^\circ$ — "Đó là góc $C$!"; $49^\circ$ — "Bấm nhầm SHIFT sin: đối/kề là tan!") | Sẵn có: `hinh-hoc` A(0,0), B(4,0), C(0,3) ở trạm 1 — $AC=3$ là độ cao, $AB=4$ là quãng ngang, góc $B$ là góc dốc |
| k9-b12 | Tự viết | "Chào \ten! Đứng cách gốc cây $10$ m, nhìn ngọn dưới góc $35^\circ$." | "Không trèo lên, cây cao bao nhiêu?" | Trạm 4: Thử ngay "$MH=10$ m, góc nâng $35^\circ$. Cây cao (làm tròn đến m)?" → $7$ m (sai: $6$ m — "Dùng sin rồi: đối/kề là tan!"; $8$ m — "Dùng côsin rồi!") | Mới (trạm 1, chỉ xem): `hinh-hoc` {diem=M(0,0),H(5,0),T(5,3.5); doan=MH,HT,MT; goc=MHT:v,TMH:1:35} |
| k9-b13 | Tự viết | "Chào \ten! Gấp đôi tấm bìa tròn cho hai nửa trùng khít." | "Có bao nhiêu cách gấp như vậy?" | Trạm 3: sửa Thử ngay đang có "Đường tròn có bao nhiêu trục đối xứng?" thành "Gấp bìa tròn trùng khít: có mấy cách?" → Vô số (giữ lời giải: mỗi nếp gấp qua tâm là một trục); thêm \cherry "Gấp hai lần, hai nếp cắt nhau ở tâm!" | Mới (trạm 1, chỉ xem): `hinh-hoc` {diem=O(0,0),P(-3,0),Q(3,0); tron=O,3; doan=PQ:dut} |
| k9-b14 | Tự viết | "Chào \ten! Kim phút chạy từ số $12$ đến số $2$." | "Đầu kim vạch nên cung bao nhiêu độ?" | Trạm 4: Thử ngay "Kim phút từ số $12$ đến số $2$. Cung nhỏ?" → $60^\circ$ (sai: $2^\circ$ — "Mỗi khoảng số là $360^\circ:12$!"; $300^\circ$ — "Đó là cung lớn!") | Mới (trạm 1, chỉ xem): `hinh-hoc` {diem=O(0,0),A(0,3),B(2.5981,1.5); tron=O,3; doan=OA,OB; goc=AOB:1} |
| k9-b15 | Tự viết | "Chào \ten! Khúc cua sân chạy là cung $60^\circ$, bán kính $30$ m." | "Chạy hết khúc cua dài bao nhiêu mét?" | Trạm 4: Thử ngay "Cung $60^\circ$, bán kính $30$ m. Dài? ($\pi\approx 3{,}14$)" → $31{,}4$ m (sai: $94{,}2$ m — "Đó là nửa đường tròn!"; $62{,}8$ m — "Đó là cung $120^\circ$!") | Sẵn có: `hinh-hoc` cung $60^\circ$ ở trạm 1 |
| k9-b16 | Tự viết | "Chào \ten! Bồn hoa tròn bán kính $3$ m, em đứng cách tâm $5$ m." | "Đi thẳng tới chỗ chạm sát mép bồn: bao xa?" | Trạm 4: \cherry "Bồn hoa: $MA=\sqrt{5^2-3^2}=4$ m!" ngay sau hình `dang-thuc` $MO=5$, $R=3$ đang có (đã ra $MA=4$) | Mới (trạm 1, chỉ xem): `hinh-hoc` {diem=O(0,0),A(1.8,2.4),M(5,0); tron=O,3; doan=OM,MA:dut} (đã kiểm $OA\perp MA$, $MA=4$) |
| k9-b17 | Tự viết | "Chào \ten! Hai đĩa tròn bán kính $5$ cm, $2$ cm đặt chạm nhau." | "Hai tâm cách nhau bao xa?" | Trạm 3: sửa Thử ngay đang có "$R=5$, $r=2$, tiếp xúc ngoài. $OO'=?$" thành "Hai đĩa $5$ cm, $2$ cm chạm ngoài. Hai tâm cách?" → $7$ cm; thêm Thử ngay "Đĩa nhỏ nằm trong, chạm đĩa lớn. Hai tâm cách?" → $3$ cm (sai: $7$ cm — "Đó là chạm ngoài!") | Sẵn có: hình tiếp xúc ngoài, tiếp xúc trong ở trạm 1 và trạm 3 |

#### Cần thầy lưu ý
- **Nguồn:** cả 17 bài em ghi "Tự viết", vì em không chắc nội dung trang mở đầu SGK KNTT Toán 9. Thầy đối chiếu giúp mấy bài có thể trùng ý sách: **k9-b1** (sách có thể dùng bài gà – chó, em đã đổi số thành 20 con, 56 chân), **k9-b6** (mua vở, tiền), **k9-b11/b12** (độ dốc, đo chiều cao cây), **k9-b15** (đường chạy, bánh xe). Nếu sách có tình huống hợp hơn, em sẽ bám ý sách và đổi số.
- **Giải lại không nằm ở trạm cuối:** k9-b10 (trạm 3 là trạm cuối, đúng), k9-b13, k9-b17 (trạm 3 là trạm cuối, đúng). Riêng **k9-b3**: tình huống được giải tự nhiên nhất ở trạm 3 ("Giải và trả lời", đang dừng ở $2x=44$). Em đề xuất thêm Thử ngay ở trạm 4 như trong bảng; nếu thầy thấy gượng thì chuyển Thử ngay đó lên trạm 3, ngay sau thẻ "$2x=44$".
- **Khó tìm tình huống tự nhiên:**
  - **k9-b4**: phương trình tích khó có tình huống đời sống, nên em lấy tình huống cho phần phương trình chứa ẩn ở mẫu (xe máy, ô tô). Vì vậy hình $(x-2)(x+3)=0$ ở trạm 1 không phục vụ câu hỏi treo.
  - **k9-b5**: học sinh lớp 7 đã so sánh được $-2>-3$. Câu hỏi treo nhắm vào câu "vì sao $2<3$ mà $-2>-3$" (nhân với $-1$ thì đổi chiều), nên hơi yếu.
  - **k9-b13**: câu trả lời "vô số" có thể đoán được. Giá trị của tình huống nằm ở câu "gấp hai lần tìm ra tâm".
  - **k9-b16**: câu "chỗ chạm sát mép bồn" cần hình đi kèm mới rõ ý, nên em đề xuất hình mới.
- **k9-b6:** học sinh có thể nhẩm $100:8$ ngay từ đầu. Câu hỏi treo vẫn giữ, vì trạm 4 dạy cách lập $8x\le 100$ và chọn $12$.
- **Hình mới** chỉ dùng `hinh-hoc` và `dang-thuc` trong cu-phap.md, đều là hình chỉ để xem (không chấm), nên không thêm `\lamhinh`. Mỗi màn chỉ có một `\cherry` và một `\hinhrieng`.
- **k9-b2:** câu hỏi treo dài 11 chữ ("$1$ bánh mì, $1$ hộp sữa: $22$ nghìn. Giá mỗi thứ?"), vẫn trong giới hạn 12 chữ. Nếu thầy muốn ngắn hơn: "Còn $1$ bánh mì, $1$ sữa: $22$ nghìn. Giá mỗi thứ?" (hai lần mua riêng, không cộng dồn).

---

## Đã đưa vào .tex (30/11/2026)

Thầy duyệt cả bảng ("Dùng luôn bản tự viết"; "Nếu quá gượng thì đề xuất câu hỏi tò mò"). Cả 78 bài đã có tình huống. kiem-tram 0 lỗi, kiem-mat Tổng 0 trên toàn bộ 78 file. Câu lấy sao không đổi (riêng k6-b5 T4 thay một Thử ngay cũ bằng câu 250 bạn / xe 45 chỗ, như bảng cho phép).

**Lựa chọn cho 14 bài từng ghi "gượng":** giữ tình huống: k6-b1, b7, b15, b22; k7-b11; k8-b1, b2, b3, b5, b8, b9; k9-b4. Thay bằng câu hỏi tò mò: k9-b5, k9-b9, k9-b13 (xem nhật ký lớp 9 dưới đây).

### Nhật ký lớp 6

k6-b11 không sửa (đã xong). 21 bài đã đưa vào. Mọi file: kiem-tram 0 lỗi (chỉ còn cảnh báo "chỉ có chữ", "dòng riêng", "tham số"; không có cảnh báo lời Cherry dài), kiem-mat Tổng 0.

- k6-b1 · đã đưa vào: T1 câu mở bài kiêm câu treo "Giỏ $A$ chỉ đựng quả đỏ. Ghi giỏ $A$ thế nào?" (thay \cherry{Chào \ten!}, gắn hình giỏ A); T4 thêm \cherry "Nhớ giỏ quả đỏ không?" + Thử ngay viết $A=\{…\}$ (sai: ngoặc tròn; lặp \bt{tao}) · (bài gượng) GIỮ: câu "Ghi giỏ A thế nào?" đã là câu học sinh chưa trả lời được, hình giỏ quả có sẵn, chuyển thẳng sang kí hiệu tập hợp · kiem-tram 0 lỗi
- k6-b2 · đã đưa vào: T1 "Tiền điện tháng này của trường: $12\,045\,300$ đồng." (gắn hang-lop); \cherry treo "Chữ số $4$ ở đây đáng bao nhiêu tiền?" trước \quytac Tách lớp; T4 thêm \cherry "Nhớ tiền điện của trường không?" + Thử ngay đọc số (T4 lên 3 Thử ngay) · KHÁC BẢNG: thêm \cherry ở T2 (trước \luuy) "Tiền điện: chữ số $4$ ở hàng chục nghìn, đáng $40\,000$ đồng!" để câu treo được trả lời thật bằng chữ · kiem-tram 0 lỗi
- k6-b3 · đã đưa vào: T1 "Vé khu vui chơi: miễn phí khi tuổi $x\le 6$." + \cherry treo "Bé $6$ tuổi có được miễn vé không?" trước \dinhnghia; T4: \cherry trả lời "Nhớ vé: $x\le 6$ lấy cả $6$, bé $6$ tuổi được miễn!" (gắn hình tia số $x\ge7$, $x<9$) + Thử ngay "miễn vé khi $x<6$" → Không được miễn · KHÁC BẢNG: thêm câu Cherry trả lời ở T4 (bảng chỉ ghi "T4 trả lời") · kiem-tram 0 lỗi
- k6-b4 · đã đưa vào: T1 gộp một câu "Sách $46$ nghìn, vở $17$ nghìn, bút $54$ nghìn: hết bao nhiêu?"; T4 \cherry "Nhớ tiền sách, vở, bút không?" + Thử ngay còn lại $33$ nghìn (sai $43$, $267$) · kiem-tram 0 lỗi
- k6-b5 · đã đưa vào: T1 gộp "$250$ bạn đi tham quan, xe $45$ chỗ: ít nhất mấy xe?"; T4 THAY Thử ngay "50 bạn/45 chỗ" bằng "$250$ bạn, xe $45$ chỗ" → $6$ (sai $5$, $25$), lời giải giữ ý "còn dư cần thêm 1 xe"; trước đó \cherry "Nhớ chuyến tham quan không? Giải trọn nhé!" (T4 giữ 2 Thử ngay) · KHÁC BẢNG: T2 thêm \cherry (trước \luuy) "Tham quan: $250=45\cdot 5+25$. Còn $25$ bạn thì sao?" — nêu phép chia nhưng để kết luận 6 xe cho T4 · kiem-tram 0 lỗi
- k6-b6 · đã đưa vào: T1 "Vi khuẩn cứ $1$ giờ lại tách đôi." (gắn hình $2^3$) + \cherry treo "Từ $1$ con, sau $10$ giờ có mấy con?" trước \dinhnghia; T4 \cherry "Nhớ vi khuẩn tách đôi không?" + Thử ngay $2^{10}:2^7=2^3=8$ lần (T4 lên 3 Thử ngay) · KHÁC BẢNG: T2 thêm \cherry trả lời "Vi khuẩn sau $10$ giờ: $2^{10}=1\,024$ con!" (trước \quytac Lũy thừa của 10) · kiem-tram 0 lỗi
- k6-b7 · đã đưa vào: T1 gộp "Bình tính tiền $3$ bút, $2$ vở: $3\cdot 5+2\cdot 8=136$ nghìn. Đúng không?" (136 = tính trái sang phải); T4 \cherry "Nhớ tiền bút, vở của Bình? Tính lại nhé!" trước \vidu, dùng hình tinh-buoc có sẵn (→ 31 nghìn), không thêm Thử ngay · (bài gượng) GIỮ: lỗi tính trái sang phải là lỗi thật của học sinh, tình huống mua bút vở gần gũi, trạm 4 có sẵn đúng biểu thức để giải lại · kiem-tram 0 lỗi
- k6-b8 · đã đưa vào: T1 gộp "Túi kẹo nào chia đều cho $3$ bạn, không thừa?" (gắn hình chọn số); T3 \cherry "Nhớ túi kẹo chia $3$ bạn không?" + Thử ngay gộp túi $15$ + $14$ → Không · kiem-tram 0 lỗi
- k6-b9 · đã đưa vào: T1 gộp "$245$ bạn xếp hàng $2$: nhìn qua, biết vừa đủ không?"; T4 \cherry "Nhớ $245$ bạn xếp hàng không?" + Thử ngay hàng $5$ / hàng $9$ → Chỉ hàng $5$ (sai: Cả hai; Chỉ hàng 9) · kiem-tram 0 lỗi
- k6-b10 · đã đưa vào: T1 "$17$ ghế xếp được nhiều hàng bằng nhau, mỗi hàng $\ge 2$ ghế?"; T1 \cherry trả lời trước \luuy "$17$ là số nguyên tố: $17$ ghế không xếp được thế!"; T3 \cherry "Nhớ $17$ chiếc ghế không?" + Thử ngay → $21$ (sai $23$, $17$) · KHÁC BẢNG: câu trong bảng ("…mỗi hàng hơn $1$ ghế: được không?") thật ra 14 chữ theo cách đếm của kiem-tram, nên viết lại 12 chữ, giữ đủ hai điều kiện (nhiều hàng; mỗi hàng $\ge 2$ ghế); Thử ngay T3 cũng dùng "$\ge 2$" cho đồng bộ; thêm câu trả lời ở T1 · kiem-tram 0 lỗi
- k6-b12 · đã đưa vào: T1 "Đèn xanh cứ $2$ giây nháy, đèn đỏ cứ $3$ giây." (gắn hình B(2), B(3)) + \cherry treo "Vừa cùng nháy. Sau ít nhất mấy giây lại cùng nháy?" trước \dinhnghia Bội chung; T4 \cherry "Nhớ đèn xanh, đèn đỏ không? Thêm đèn vàng!" + Thử ngay BCNN(2,3,4)=12 giây · KHÁC BẢNG: T2 thêm \cherry trước \dinhnghia BCNN "Hai đèn lại cùng nháy sau $6$, $12$, … giây. Ít nhất?" (thẻ BCNN(2,3)=6 trả lời ngay sau) · kiem-tram 0 lỗi
- k6-b13 · đã đưa vào: T1 thay "-1;-2;-3… là số nguyên âm; ℤ là…" bằng "Sa Pa $3$ độ dưới $0$, Mẫu Sơn $1$ độ dưới $0$."; thay "Sâu $20$ m…" bằng "Nơi nào lạnh hơn? Trước hết, viết cho gọn đã!" (gắn Thử ngay $-3^\circ$C); T3 thêm \cherry trước \luuy "Sa Pa $-3^\circ\mathrm{C}<-1^\circ\mathrm{C}$: Sa Pa lạnh hơn!"; T4 \cherry "Nhớ Sa Pa, Mẫu Sơn không?" + Thử ngay xếp từ lạnh nhất · KHÁC BẢNG (giữ ý dạy): ý "−1; −2; −3… là số nguyên âm; ℤ là tập hợp các số nguyên" chuyển vào lệnh \lamhinh hai vùng; ý "sâu 20 m là độ cao −20 m" thành \luuy mới sau \vidu nợ · kiem-tram 0 lỗi
- k6-b14 · đã đưa vào: T1 thay "Cộng số âm: đi sang trái." bằng "Sáng $-2^\circ\mathrm{C}$, tối giảm thêm $3^\circ\mathrm{C}$: tối mấy độ?" (ý "đi sang trái" vẫn có trong lệnh, gợi ý, \nhac của hình); T4 \cherry "Nhớ tối hôm đó $-5^\circ\mathrm{C}$ không?" + Thử ngay $7-(-5)=12$ (T4 lên 2) · kiem-tram 0 lỗi
- k6-b15 · đã đưa vào: T1 "Quỹ lớp: thu $125$, chi $87$, thu $87$, chi $25$. Tăng bao nhiêu?"; T3 \cherry "Nhớ quỹ lớp không? Nhẩm nhanh nhé!" + Thử ngay sổ quỹ → $100$ nghìn (sai $324$ "Chi thì trừ!"; $150$ "Chi $25$ nghìn thì cộng hay trừ?") · (bài gượng) GIỮ: sổ quỹ lớp là việc thật của lớp 6; câu treo chỉ được giải ở trạm cuối (nhóm số đối) đúng tinh thần câu treo · KHÁC BẢNG: câu mở bài thêm "Quỹ lớp" và "Tăng bao nhiêu?" cho rõ (12 chữ); phương án sai $74$ (không ra từ lỗi nào hợp lí) đổi thành $150$ (chi 25 mà cộng); không thêm hình tinh-buoc mới ở T3 (sẽ lộ đáp án Thử ngay) · kiem-tram 0 lỗi
- k6-b16 · đã đưa vào: T1 thay "$(-2)\cdot 4$ là tổng của $4$ số $-2$." bằng "Tủ đông đang $0^\circ\mathrm{C}$, mỗi giờ giảm $2^\circ\mathrm{C}$. Sau $4$ giờ?"; ý cũ chuyển vào lời khen \lamhinh ("$(-2)\cdot 4$ là tổng của $4$ số $-2$, bằng $-8$: sau $4$ giờ là $-8^\circ$C"); T4 \cherry "Nhớ tủ đông không? Thử số khác nhé!" + Thử ngay $(-3)\cdot 6=-18$ · kiem-tram 0 lỗi
- k6-b17 · đã đưa vào: T1 thay "$4\cdot(-7)=-28$ nên $(-28):4=-7$." bằng "Tủ đông giảm đều $28^\circ\mathrm{C}$ trong $4$ giờ. Mỗi giờ?"; ý cũ thành \vidu mới sau \dinhnghia ("Tủ đông giảm đều $28^\circ$C trong $4$ giờ" → $4\cdot(-7)=-28$ nên $(-28):4=-7$, mỗi giờ giảm $7^\circ$C); T3 \cherry "Nhớ tủ đông không? Lần này khó hơn!" + Thử ngay $(-24-4):4=-7$ · kiem-tram 0 lỗi
- k6-b18 · đã đưa vào: T1 "Biển báo, ô gạch, ô tổ ong: ba hình đều!" (thay "Ba hình đều đây!", gắn tam giác đều); \cherry treo gắn hình lục giác đều "Ô tổ ong cạnh $3$ mm: hai đỉnh đối diện cách bao xa?"; T4 \cherry "Nhớ ô tổ ong không? Giờ trả lời được rồi!" + Thử ngay → $6$ mm · kiem-tram 0 lỗi
- k6-b19 · đã đưa vào: T1 "Khung cửa sổ là hình chữ nhật $ABCD$." + \cherry treo trước \tinhchat "Đo được $AC=144$ cm. Không đo, $BD$ dài bao nhiêu?"; T5 \cherry "Nhớ khung cửa sổ $ABCD$ không? Vẽ thử nhé!" + Thử ngay $BC=120$ cm (80 × 120 có chéo ≈ 144,2 nên ghi "đo được") · kiem-tram 0 lỗi
- k6-b20 · đã đưa vào: T1 thay "Chu vi: cộng mọi cạnh." bằng "Vườn hình bình hành, hai cạnh $8$ m và $5$ m." (gắn hình bình hành); \cherry treo "Rào kín vườn cần bao nhiêu mét lưới?" trước \congthuc; \cherry trả lời gắn Thử ngay T1 "Vườn: $2\cdot(8+5)=26$ m lưới. Giờ thử nhé!"; T4 \cherry "Nhớ vườn hình bình hành không? Giờ lát nền!" + Thử ngay $8\cdot 4=32\ \mathrm{m}^2$ · KHÁC BẢNG: câu mở bài, hình và \congthuc vốn cùng một màn, đặt thêm câu treo ngay trước \congthuc sẽ thành hai \cherry một màn → thêm \luuy mới "Chu vi của một hình là tổng độ dài các cạnh của hình đó: cộng mọi cạnh." làm màn đệm (đồng thời giữ ý câu Cherry bị thay); thêm câu trả lời 26 m ở T1 · kiem-tram 0 lỗi
- k6-b21 · đã đưa vào: T1 thay "Gấp đôi: hai phần khít nhau?" bằng "Lớp em cắt chữ dán báo tường." (ý gấp khít vẫn ở lệnh \lamhinh); \cherry treo gắn hình hai nửa tô màu "Gấp đôi giấy, cắt một lần: chữ nào cắt được?"; T3 \cherry "Nhớ cắt chữ dán báo tường không?" + Thử ngay chữ KHÔNG cắt được → N (sai H, T) · kiem-tram 0 lỗi
- k6-b22 · đã đưa vào: T1 thay "Quay nửa vòng: vẫn khít?" bằng "Chữ SOS quay nửa vòng vẫn đọc là SOS!" (ý quay nửa vòng vẫn ở lệnh \lamhinh); \cherry treo gắn hình doi-xung "Còn chữ nào quay nửa vòng vẫn y nguyên?"; T3 \cherry "Nhớ SOS không? Thử chữ khác nhé!" + Thử ngay → Z (sai A, T) · (bài gượng) GIỮ: SOS quay nửa vòng vẫn là SOS là sự thật dễ kiểm, gắn đúng tâm đối xứng · KHÁC BẢNG: "lộn ngược" đổi thành "quay nửa vòng" cho đúng toán (lộn ngược có thể hiểu là lật/đối xứng trục) · kiem-tram 0 lỗi

### Nhật ký lớp 7

File: hoc-cung-cherry/ngan-hang/tram/lop7/k7-b1..b19.tex. Mỗi `\cherry` mới ≤ 12 chữ (đếm theo token, một công thức = 1, không kể "Chào \ten!"). Mỗi trạm ≤ 3 Thử ngay. Không đụng thẻ đã duyệt, câu lấy sao, thứ tự trạm.

**Làm khác bảng chung:** bảng ghi câu mở và câu treo "gộp một `\cherry`", nhưng gộp nguyên văn thì nhiều bài vượt 12 chữ. Vì vậy em rút gọn chữ, giữ đủ điều kiện toán. Những chỗ rút gọn được ghi ở từng dòng bên dưới.

- k7-b1 · đã đưa vào: trạm 1 "Sa Pa $-0{,}4^\circ$C, Mẫu Sơn $-\frac12\,^\circ$C. Nơi nào lạnh hơn?"; trạm 4 `\cherry` "Hai thẻ này là nhiệt độ Sa Pa, Mẫu Sơn đấy!" trước trục số, thêm Thử ngay → Mẫu Sơn (trạm 4: 3 Thử ngay) · kiem-tram 0 lỗi
- k7-b2 · đã đưa vào: trạm 1 "Thùng có $2{,}5$ kg gạo, mẹ dùng $\frac34$ kg. Còn mấy kg?" (rút từ "Còn lại bao nhiêu ki-lô-gam gạo?" cho ≤ 12 chữ); trạm 4 `\cherry` "Nhớ thùng gạo không? Giải trọn nhé!" + Thử ngay → $\frac32$ kg · 0 lỗi
- k7-b3 · đã đưa vào: trạm 1 "Bóng thả từ $1$ m; mỗi lần nảy cao $\frac12$ lần trước." (đổi "rơi… bằng" → "thả… cao" cho đủ 12 chữ); thay hình $(-\frac23)^3$ bằng `luy-thua` co=1/2; mu=3; `\lamhinh` "Lần nảy thứ $3$ cao mấy mét? Chạm để bung!", khen "Cao $(\frac12)^3=\frac18$ m."; trạm 4 `\cherry` "Nhớ quả bóng nảy không?" + Thử ngay → $\frac14$ · 0 lỗi
- k7-b4 · đã đưa vào: trạm 1 "Hai bút cùng giá, tẩy $5$ nghìn: hết $23$ nghìn. Mỗi bút?" (rút gọn, giữ "cùng giá"); trạm 5 `\cherry` "Nhớ hai cây bút không?" + Thử ngay → 9 nghìn (trạm 5: 3 Thử ngay). **Khác bảng:** không thêm hình `dang-thuc` (bảng ghi tùy chọn). Hình đặt sau Thử ngay không có lệnh màn để gắn, còn đặt trước thì lộ đáp số · 0 lỗi
- k7-b5 · đã đưa vào: trạm 1 "Chia đều $2$ lít nước cam vào $5$ cốc." (kèm hình $\frac25$); `\cherry` riêng "Còn chia $3$ cốc thì mỗi cốc mấy lít?" trước `\dinhnghia`; trạm 3 `\cherry` "Nhớ $2$ lít nước cam không?" + Thử ngay → $0{,}7$ lít (đặt sau `\luuy` số âm) · 0 lỗi
- k7-b6 · đã đưa vào: trạm 1 "Vườn vuông diện tích $10\,\text{m}^2$. Cạnh dài bao nhiêu mét?" (rút gọn); trạm 4 `\cherry` "Nhớ vườn $10\,\text{m}^2$ không? Cạnh là $\sqrt{10}$ m." trước trục số, thêm Thử ngay → giữa 3 m và 4 m · 0 lỗi
- k7-b7 · đã đưa vào: trạm 1 "Gạch vuông cạnh $1$ dm, đường chéo $\sqrt2$ dm. Khoảng mấy dm?". **Khác bảng:** câu treo rút từ "Làm tròn đến hàng phần mười, dài mấy dm?" thành "Khoảng mấy dm?" cho ≤ 12 chữ; Thử ngay ở trạm 4 vẫn hỏi làm tròn với độ chính xác $0{,}05$. Trạm 4 thêm `\cherry` "Nhớ đường chéo ô gạch không?" + Thử ngay → 1,4 dm · 0 lỗi
- k7-b8 · đã đưa vào: trạm 1 "Mép giấy thẳng $xy$, kẻ tia $Oz$ với $\widehat{xOz}=60^\circ$." (thay câu góc bẹt); câu treo "Gấp $Oz$ trùng $Oy$: nếp gấp tạo với $Oz$ góc mấy độ?" là `\cherry` riêng trước `\dinhnghia` (gộp thì quá 12 chữ). Ý dạy "$\widehat{xOy}$ là góc bẹt" của câu Cherry cũ chuyển vào lời giải `\dung` của Thử ngay trạm 1. Trạm 4: `\cherry` "Nhớ tờ giấy gấp không? Giải nào!" + Thử ngay (nếp gấp $Om$) → 60° · 0 lỗi
- k7-b9 · đã đưa vào: trạm 1 "Vạch sơn $c$ cắt $a$, $b$. Đo góc nào để biết $a\parallel b$?" (rút gọn); trạm 3 `\cherry` "Nhớ ba vạch sơn không?" + Thử ngay → một cặp góc đồng vị bằng nhau · 0 lỗi
- k7-b10 · đã đưa vào: trạm 1 "Cây $M$ ngoài mép đường $a$. Qua $M$ có mấy đường $\parallel a$?" (rút gọn, dùng kí hiệu $\parallel$ cho đủ 12 chữ); trạm 4 `\cherry` "Nhớ cây $M$ bên đường không?" + Thử ngay → $b'$ trùng $b$ (trạm 4: 3 Thử ngay) · 0 lỗi
- k7-b11 · (bài gượng) **giữ** tình huống. Lí do: "đo nhiều lần chưa phải là chứng minh" chính là ý của bài, và trạm 3 có sẵn lời chứng minh $\widehat{mOn}=90^\circ$ để giải lại · đã đưa vào: trạm 1 "Minh vẽ hai góc kề bù, kẻ hai tia phân giác."; `\cherry` riêng "Đo $5$ lần, góc giữa hai tia đều $90^\circ$. Luôn đúng không?" trước `\quytac` (rút gọn). Trạm 3 thêm `\cherry` "Nhớ Minh không? Giờ chứng minh được rồi!" trước `\vidu`, và Thử ngay → "Chứng minh: từ giả thiết suy ra kết luận" (thêm một phương án sai "Vẽ hình thật to rồi đo kĩ") · 0 lỗi
- k7-b12 · đã đưa vào: trạm 1 "Khung mái tam giác có góc $50^\circ$ và $60^\circ$. Góc thứ ba?" (rút gọn, bỏ "góc đỉnh/góc chân"; hình đã có $\widehat A=50^\circ$ ở đỉnh); trạm 3 `\cherry` "Nhớ khung mái không?" + Thử ngay → 70°, tam giác nhọn · 0 lỗi
- k7-b13 · đã đưa vào: trạm 1 "Khung diều có $AB=AD$, $CB=CD$. Thanh $AC$ chia đôi góc $A$ không?"; câu cũ "Lật $\triangle MNP$ lên: $A$ trùng $M$…" dời vào lệnh `\lamhinh`; trạm 6 `\cherry` "Nhớ khung diều không? Giải nào!" + Thử ngay (c.c.c) · 0 lỗi
- k7-b14 · đã đưa vào: trạm 1 "Ao chắn giữa cây $B$, $C$. Không lội, đo $BC$ thế nào?" (rút gọn). Trạm 5 thêm `\cherry` "Nhớ cái ao không? Đo thế này!" và hình mới `hinh-hoc` B(0,0), C(4,0), A(2,2), D(4,4), E(0,4), đã kiểm tay: $A$ là trung điểm của $BD$ và $CE$, $DE=BC=4$. Sau đó là Thử ngay → 25 m · 0 lỗi
- k7-b15 · đã đưa vào: trạm 1 "Cột $AH$ thẳng đứng, dây $AB=AC$. Chân dây cách đều chân cột?" (rút gọn). Hình trạm 1 đổi sang cột – dây: A(2,3), B(0,0), C(4,0), H(2,0), vuông tại H, chạm cạnh huyền $AB$ của $\triangle AHB$. Các `\nhac` viết lại cho AH, BC, AC. Thử ngay $\triangle MNP$ giữ nguyên. Trạm 5 thêm `\cherry` "Nhớ cột cờ không? Giải nào!" + Thử ngay → 3 m · 0 lỗi
- k7-b16 · đã đưa vào: trạm 1 "Giếng $A$ cách đều nhà $B$, $C$. Chỗ nào khác cũng thế?" (rút gọn); trạm 5 `\cherry` "Nhớ cái giếng không?" + Thử ngay → đường trung trực của $BC$ · 0 lỗi
- k7-b17 · đã đưa vào: trạm 1 "Căng tin tìm món sáng cả trường thích. Nên hỏi ai?" (rút gọn); câu cũ "Dữ liệu là số hay là chữ?" dời xuống trước hình `chon-chu`; trạm 3 `\cherry` "Nhớ căng tin không?" trước Thử ngay có sẵn (lớp 7A), thêm Thử ngay "mỗi lớp 5 bạn" → Có · 0 lỗi
- k7-b18 · đã đưa vào: trạm 1 "Lớp 7A có $40$ bạn. Mấy bạn đi xe đạp?"; trạm 4 `\cherry` "Nhớ lớp 7A $40$ bạn không?" + Thử ngay → 6 bạn · 0 lỗi
- k7-b19 · đã đưa vào: trạm 1 "Dã ngoại, cô ghi nhiệt độ. Từ mấy giờ trời mát dần?" (rút gọn); trạm 3 thêm `\cherry` "Nhớ hôm dã ngoại không?" và hình mới `bieu-do` đoạn thẳng (cùng số liệu, bỏ `thao`), sau đó là Thử ngay → 12 giờ · 0 lỗi

**Kiểm:** kiem-tram 19 file, 0 lỗi. Cảnh báo chỉ thuộc các loại "dòng riêng" và "chỉ có chữ", cộng các cảnh báo cũ có từ trước: lời Cherry dài ở k7-b10 trạm 2 và k7-b13 trạm 2, số 571428 ở k7-b5. kiem-mat: Tổng 0.

### Nhật ký lớp 8

File: hoc-cung-cherry/ngan-hang/tram/lop8/k8-b1..k8-b20.tex. Mọi file: kiem-tram 0 lỗi (chỉ còn cảnh báo "chỉ có chữ"/"dòng riêng"), kiem-mat Tổng 0. Mọi \cherry mới ≤ 12 chữ (không kể "Chào \ten!"), mọi trạm ≤ 3 Thử ngay. Không đụng câu lấy sao.

- k8-b1 · đã đưa vào: \cherry mở bài (hộp $3x$, $x$, $y$) ở trạm 1; Thử ngay "Hai hộp…Tổng thể tích?" → $8x^2y$ ở trạm 4 (trạm 4 lên 3 Thử) · (bài gượng) giữ: hộp có kích thước là biểu thức chữ đủ tự nhiên, câu hỏi treo dẫn thẳng vào thu gọn đơn thức · kiem-tram 0 lỗi
- k8-b2 · đã đưa vào: \cherry mở bài (3 vở, 2 bút: $3x+2y$ gọi là gì?); Thử ngay mua hai lần → $62$ nghìn ở trạm 4 · (bài gượng) giữ: tiền mua vở bút gần gũi, câu treo dẫn đúng vào thẻ "Đa thức" · kiem-tram 0 lỗi
- k8-b3 · đã đưa vào: \cherry mở bài (hai luống $A$, $B$) cùng màn với hình $A+B$ đang có; Thử ngay "Cả vườn $4x^2+xy$…Luống còn lại?" → $3x^2-xy$ ở trạm 3 (lên 3 Thử) · (bài gượng) giữ: hình $A+B$ đang có trả lời ngay, trạm cuối có chỗ dùng lại (tìm $M$ = luống còn lại) · kiem-tram 0 lỗi
- k8-b4 · đã đưa vào: \cherry mở bài (vườn $x+3$, $x+2$) + hình mới `dien-tich` {doc=x,2; ngang=x,3; thao=xem} với \lamhinh xem; câu cũ "Như với số: $a(b+c)=ab+ac$" chuyển xuống màn thẻ quy tắc (thành \cherry trước \quytac); Thử ngay diện tích vườn → $x^2+5x+6$ ở trạm 4 (lên 3 Thử) · kiem-tram 0 lỗi
- k8-b5 · đã đưa vào: \cherry mở bài (thảm rộng $2x$, diện tích $4x^2+6x$); Thử ngay "Dài hơn rộng mấy mét?" → $3$ m ở trạm 3 · (bài gượng) giữ: bài toán ngược diện tích tự nhiên, đúng kĩ năng chia đa thức cho đơn thức · kiem-tram 0 lỗi
- k8-b6 · đã đưa vào: \cherry mở bài (Nam nhẩm $21\cdot 19$) cùng màn hình $x(x+2)$ đang có; \cherry "Bí quyết của Nam: $21\cdot 19=(20+1)(20-1)$." trước hình trạm 5 · kiem-tram 0 lỗi
- k8-b7 · đã đưa vào: \cherry mở bài (khối gỗ cạnh $x$, thêm $2$ cm) thay câu "$(A+B)^3=(A+B)^2(A+B)$. Nhân ra nhé!" (ý này hình dòng 18 đã thể hiện); \cherry treo "Thể tích mới $(x+2)^3$ là đa thức nào?" trước hình $(x+2)^3$; Thử ngay thể tích tăng thêm → $6x^2+12x+8$ ở trạm 3 · kiem-tram 0 lỗi
- k8-b8 · đã đưa vào: \cherry mở bài "Bình viết $x^3+8=(x+2)^3$. Đúng không?" cùng màn hình $x^3+8=(x+2)(x^2-2x+4)$; Thử ngay phân biệt hai dạng ở trạm 3 (lên 3 Thử) · (bài gượng) giữ: lỗi sai thường gặp, học sinh tò mò thật; đã là một câu hỏi gợi tò mò · kiem-tram 0 lỗi
- k8-b9 · đã đưa vào: \cherry mở bài "Số nào có bình phương bằng ba lần nó? Tìm hết!"; \cherry "Bình phương bằng ba lần nó: $x^2=3x$, tức $x^2-3x=0$." trước hình trạm 5 · (bài gượng) giữ: bản thân đã là câu đố gợi tò mò (≤ 12 chữ, học sinh hay quên nghiệm $0$) · kiem-tram 0 lỗi
- k8-b10 · đã đưa vào: \cherry mở bài (vườn ba góc $105^\circ$, $100^\circ$, $80^\circ$) + hình mới `hinh-hoc` ở trạm 1; Thử ngay góc còn lại → $75^\circ$ ở trạm 3 · kiem-tram 0 lỗi
  - KHÁC BẢNG: tọa độ chỉnh lại để góc vẽ khớp nhãn: A(0.91,3.4), B(4.8,3.4), C(5.4,0), D(0,0). Kiểm tay: $\widehat{A}=104{,}98^\circ$, $\widehat{B}=100{,}01^\circ$, $\widehat{C}=79{,}99^\circ$, $\widehat{D}=75{,}02^\circ$. (Vì $105+75=180$ nên $AB\parallel DC$ bắt buộc; hình là hình thang, đúng toán.) Góc $D$ (chưa biết) vẽ 1 cung, không nhãn.
- k8-b11 · đã đưa vào: \cherry mở bài (khung hình thang, hai đường chéo bằng nhau); sửa chữ Thử trạm 3 thành "Khung hình thang $ABCD$ ($AB\parallel CD$), thợ đo được $AC=BD$. Kết luận?" · kiem-tram 0 lỗi
- k8-b12 · đã đưa vào: \cherry mở bài (cắt hai góc tấm gỗ) + hình mới (hình dòng 196 bỏ thao=chon) ở trạm 1; Thử ngay $EBFD$ là? → hình bình hành ở trạm 4 · kiem-tram 0 lỗi
  - KHÁC BẢNG: câu Thử ghi đủ "Tấm gỗ hình bình hành $ABCD$ … ($E\in AB$, $F\in CD$, $AE=CF$)" (bảng thiếu "hình bình hành" và vị trí $E$, $F$: mệnh đề phải đủ điều kiện).
- k8-b13 · đã đưa vào: \cherry mở bài (cột cờ giữa sân chữ nhật); Thử ngay $A$ cách cột cờ → $15$ m ở trạm 3 · kiem-tram 0 lỗi
- k8-b14 · đã đưa vào: \cherry mở bài (diều hình thoi, hai thanh chéo bằng nhau); Thử ngay khung là hình gì → hình vuông ở trạm 4 · kiem-tram 0 lỗi
  - KHÁC BẢNG: bỏ lựa chọn sai "Hình chữ nhật" (hình vuông cũng là hình chữ nhật, nên chọn nó không sai về toán); chỉ giữ một lựa chọn sai "Hình thoi không có góc vuông" {Hình thoi có hai đường chéo bằng nhau là hình gì?}.
- k8-b15 · đã đưa vào: \cherry mở bài ($B$ ở bờ bên kia) + hình sông mới (hình dòng 309 bỏ thao=chon) ở trạm 1; thêm "Con sông đầu bài:" vào đầu Thử trạm 5 · kiem-tram 0 lỗi
  - KHÁC BẢNG: hình tĩnh cần một màn để gắn, nên thẻ \dinhnghia{Tỉ số của hai đoạn thẳng} dời lên ngay sau câu mở bài (trước \lamhinh chia $AB$ thành 5 phần). Nội dung thẻ, \lamhinh giữ nguyên chữ.
- k8-b16 · đã đưa vào: \cherry mở bài (hồ chắn $B$, $C$); sửa \cherry trạm 3 thành "Nhớ hồ chắn $B$, $C$ ở đầu bài? Giải nào!" · kiem-tram 0 lỗi
- k8-b17 · đã đưa vào: \cherry mở bài (rào theo phân giác); Thử ngay tỉ số diện tích → $\dfrac35$ ở trạm 3 · kiem-tram 0 lỗi (câu Thử ghi "Vườn tam giác $ABC$, …" cho đủ đối tượng)
- k8-b18 · đã đưa vào: \cherry mở bài (phiếu lớp trưởng) thay "Dữ liệu là số hay là chữ?" (thẻ định nghĩa ngay sau đã nói ý này); sửa \cherry trạm 3 thành "Phiếu lớp trưởng đây. Số nào vô lí?" · kiem-tram 0 lỗi
- k8-b19 · đã đưa vào: \cherry mở bài (tỉ lệ cách đến trường, vẽ biểu đồ nào?) thay "Muốn thấy gì thì chọn biểu đồ đó!" (thẻ "Chọn biểu đồ" ngay sau nói đủ); \cherry "Đây, cách đến trường của $200$ bạn!" trước hình quạt trạm 3 · kiem-tram 0 lỗi
- k8-b20 · đã đưa vào: \cherry mở bài (biểu đồ quảng cáo) + hình mới `bieu-do` đoạn thẳng tu=100 ở trạm 1, thay "Cột cao nhất là số liệu lớn nhất!" (thẻ "Đọc và so sánh" ngay sau nói đủ); Thử ngay "Thật ra tăng thế nào?" → tăng ít, $10$ khách ở trạm 3 · kiem-tram 0 lỗi

Không bài gượng nào thay bằng câu tò mò: b8, b9 vốn đã là câu hỏi gợi tò mò; b1, b2, b3, b5 tình huống đủ tự nhiên và có chỗ dùng lại ở trạm cuối.

### Nhật ký lớp 9

File: hoc-cung-cherry/ngan-hang/tram/lop9/k9-b1 … k9-b17.tex. Mỗi \cherry mới ≤ 12 chữ (không kể "Chào \ten!"); mỗi trạm ≤ 3 Thử ngay; không đụng câu lấy sao, thẻ đã duyệt, thứ tự trạm. kiem-tram 0 lỗi và kiem-mat Tổng 0 cho cả 17 file.

Cách gắn chung: bảng muốn hai câu Cherry ở hai màn. Khi trạm 1 không có lệnh màn nào giữa hai câu, em thêm một "màn đỡ" ngắn có nội dung thật (Thử ngay dẫn vào tình huống, hoặc \luuy). Trạm 1 đã đủ 3 Thử ngay thì dùng \luuy.

- k9-b1 · đã đưa vào: T1 "Chào \ten! Sân có gà và chó: $20$ con, $56$ chân." + \luuy mới (chuyển ý câu cũ "Lớp 8 có ax+b=0, một ẩn…": một ẩn ở lớp 8, hai đại lượng chưa biết thì dùng hai ẩn) + câu treo "Gọi $x$ gà, $y$ chó. Viết hai điều đó thế nào?" (gắn với thẻ định nghĩa); T4: \cherry "Nhớ sân gà, chó không? …" + Thử ngay "Hệ nào đúng?" + Thử ngay "$(12;8)$ có là nghiệm?" (trạm 4 lên 3 Thử ngay) · kiem-tram 0 lỗi. Khác bảng: câu treo rút còn 11 chữ (bản bảng 13 chữ, quá giới hạn); câu "Thử $(12;8)$… $12$ gà, $8$ chó!" thành lời khen của Thử ngay thứ hai (không có lệnh màn nào sau để gắn \cherry trước câu lấy sao).
- k9-b2 · đã đưa vào: T1 "Chào \ten! $2$ bánh mì, $1$ hộp sữa: $32$ nghìn." + \luuy mới (đặt ẩn $x$, $y$, ra $2x+y=32$) + câu treo "$1$ bánh mì, $1$ hộp sữa: $22$ nghìn. Giá mỗi thứ?" kèm hình mới `dang-thuc` {2x + y = 32; x + y = 22; muiten=khong}, gắn với thẻ Phương pháp thế; T4: \cherry "Nhớ bánh mì, hộp sữa không? Bấm máy nhé!" + Thử ngay bấm máy → $10$ nghìn (sai $12$ nghìn: "Đó là $y$, giá sữa!") · kiem-tram 0 lỗi. Khác bảng: thêm \luuy làm màn đỡ (trạm 1 đã đủ 3 Thử ngay).
- k9-b3 · đã đưa vào: T1 tách câu cũ thành "Chào \ten! Lớp có $40$ bạn, nam nhiều hơn nữ $4$ bạn." (gắn thẻ Đặt ẩn) và "Mấy nam, mấy nữ? Cần hai ẩn!" (gắn Thử ngay điều kiện của $x$); T4: \cherry "Nhớ lớp $40$ bạn không? Giải trọn nhé!" + Thử ngay → $22$ nam, $18$ nữ · kiem-tram 0 lỗi. Giải lại ở trạm 4 như bảng (trạm 3 đã đủ 3 Thử ngay nên không chuyển lên được).
- k9-b4 · (bài gượng) GIỮ tình huống xe máy – ô tô: số đúng, là bài toán thật của phần ẩn ở mẫu. Đã đưa vào: T1 "Chào \ten! Cùng thời gian, xe máy đi $90$ km, ô tô $120$ km." + Thử ngay mới "Xe máy $x$ km/h, đi $90$ km mất bao lâu?" → $\frac{90}{x}$ giờ + câu treo "Ô tô nhanh hơn $10$ km/h. Xe máy đi bao nhanh?" (gắn hình $(x-2)(x+3)=0$ đang có); T4: \cherry "Nhớ xe máy, ô tô không? Thời gian bằng nhau!" + hình mới `dang-thuc` {90/x = 120/(x+10); 90(x+10) = 120x; mui1=khử mẫu (x khác 0 và -10)} + Thử ngay → $30$ km/h (sai $40$, $10$) · kiem-tram 0 lỗi. Khác bảng: hình trạm 4 chỉ 2 dòng, bỏ dòng "x = 30" để không lộ đáp án của Thử ngay ngay dưới; ghi "x khác 0 và -10" thay kí hiệu ≠ (kiem-tram cảnh báo ≠ ngoài $…$); thêm Thử ngay $\frac{90}{x}$ làm màn đỡ ở trạm 1. Hình $(x-2)(x+3)=0$ vẫn không phục vụ câu treo (như bảng đã ghi).
- k9-b5 · (bài gượng) THAY câu tò mò "Chào \ten! Nhân cả hai vế với cùng một số, dấu $<$ có giữ?" (gắn hình trục số trạm 1). Lí do: học sinh đã biết $-2>-3$ từ lớp 6–7, câu nhiệt độ không treo được gì. Giải lại ở T4: sửa \cherry "$2<3$. Còn $-2$ và $-3$?" thành "Nhớ câu hỏi đầu bài? Xem $2<3$ và $-2$, $-3$!"; giữ \cherry "Nhân hai vế $2<3$ với $-1$: được $-2>-3$, đổi chiều!" và thẻ tính chất (số dương giữ chiều, số âm đổi chiều) · kiem-tram 0 lỗi.
- k9-b6 · đã đưa vào: T1 "Chào \ten! Em có $100$ nghìn, vở $8$ nghìn một quyển." (gắn thẻ BPT) + "Mua được nhiều nhất mấy quyển?" (gắn thẻ Nghiệm); T4: đổi \cherry thành "Nhớ $100$ nghìn mua vở không? Giải nhé!" (giữ \vidu $8x\le 100$ và hình chạm $12$) · kiem-tram 0 lỗi.
- k9-b7 · đã đưa vào: T1 "Chào \ten! Sân hình vuông có diện tích $50\text{ m}^2$." (gắn hình $(-6)^2$) + "Cạnh sân dài bao nhiêu mét?" (gắn thẻ Căn bậc hai); T4: \cherry "Nhớ sân vuông $50\text{ m}^2$ không? Tính cạnh nhé!" + Thử ngay → $\sqrt{50}\approx 7{,}07$ m (sai $\pm 7{,}07$ m; $25$ m), đặt sau thẻ So sánh căn · kiem-tram 0 lỗi. Khác bảng: thêm "làm tròn đến hàng phần trăm" vào câu Thử ngay cho đủ ý.
- k9-b8 · (bài gượng) GIỮ: tình huống khớp đúng hình $\sqrt{16\cdot 25}=4\cdot 5=20$ đang có. Đã đưa vào: T1 "Chào \ten! Vườn hình chữ nhật dài $25$ m, rộng $16$ m." + Thử ngay mới "Diện tích vườn?" → $400\text{ m}^2$ (màn đỡ) + câu treo "Đổi thành vườn vuông cùng diện tích: cạnh bao nhiêu?" (gắn hình đang có); T4: \cherry "Nhớ vườn $25$ m, $16$ m không? Giải trọn nhé!" + Thử ngay → $20$ m · kiem-tram 0 lỗi. Khác bảng: viết "dài $25$ m, rộng $16$ m" thay "$16$ m × $25$ m" (tránh × ngoài công thức); phương án sai "$41$ m" đổi thành "$9$ m" ($\sqrt{16}+\sqrt{25}$) cho khớp lời nhắc "Căn của tích: nhân hay cộng?".
- k9-b9 · (bài gượng) THAY câu tò mò "Chào \ten! $\sqrt{18}+\sqrt{8}$ có bằng $\sqrt{26}$ không?" (gắn hình trạm 1). Lí do: "hai ô đất đặt sát nhau, cộng hai cạnh" khó hình dung, còn sai lầm cộng số dưới căn là điều học sinh thật sự hay mắc. Giải lại ở T4: \cherry "Nhớ câu hỏi đầu bài? Tính $\sqrt{18}+\sqrt{8}$ nhé!" trước hình $\sqrt{18}+\sqrt{8}=5\sqrt2$ đang có + Thử ngay "Vậy … có bằng $\sqrt{26}$ không?" → Không ($5\sqrt2\approx 7{,}07$, $\sqrt{26}\approx 5{,}10$) · kiem-tram 0 lỗi (cảnh báo 18 chữ ở trạm 2 là câu cũ, không phải câu mới).
- k9-b10 · đã đưa vào: T1 "Chào \ten! Bể nước lập phương chứa đầy $216$ lít." (gắn hình $(-2)^3$) + "Cạnh bể dài bao nhiêu đề-xi-mét?" (gắn thẻ Căn bậc ba); T3 (trạm cuối): \cherry "Nhớ bể nước $216$ lít không? Tính cạnh nhé!" + Thử ngay → $6$ dm (sai $72$ dm; $\sqrt{216}$ dm) · kiem-tram 0 lỗi.
- k9-b11 · đã đưa vào: T1 "Chào \ten! Dốc lên cao $3$ m trên quãng ngang $4$ m." (gắn thẻ cạnh đối/kề/huyền) + "Mặt dốc nghiêng với mặt đất bao nhiêu độ?" (gắn hình A(0,0), B(4,0), C(0,3) đang có); T5: \cherry "Nhớ con dốc cao $3$ m, ngang $4$ m không?" + Thử ngay $\tan B=0{,}75$ → $37^\circ$ (sai $53^\circ$: góc ở đỉnh dốc; $49^\circ$: bấm SHIFT sin) · kiem-tram 0 lỗi. Khác bảng: lời nhắc $53^\circ$ viết "góc còn lại, ở đỉnh dốc" thay "góc $C$" (trạm 5 không có hình tên $C$).
- k9-b12 · đã đưa vào: T1 "Chào \ten! Đứng cách gốc cây $10$ m, nhìn ngọn dưới góc $35^\circ$." + hình mới chỉ xem `hinh-hoc` {M(0,0), H(5,0), T(5,3.5); goc=MHT:v, TMH:1:35} (đã kiểm $\arctan 0{,}7\approx 35{,}0^\circ$) + Thử ngay mới "Chiều cao cây là cạnh nào của tam giác vuông $MHT$?" → $HT$ (màn đỡ) + câu treo "Không trèo lên, cây cao bao nhiêu?" (gắn hình đang có); T4: \cherry "Nhớ cái cây ở trạm đầu không? Đo nhé!" + Thử ngay → $7$ m (sai $6$ m: sin; $8$ m: côsin; đã kiểm $10\tan35^\circ=7{,}00$, $10\sin35^\circ=5{,}74$, $10\cos35^\circ=8{,}19$) · kiem-tram 0 lỗi.
- k9-b13 · (bài gượng) THAY câu tò mò "Chào \ten! Không có thước, làm sao tìm tâm tấm bìa tròn?" (gắn thẻ Đường tròn). Lí do: câu "có mấy cách gấp" đoán ngay được "vô số"; giá trị thật nằm ở "gấp hai lần tìm ra tâm" (bảng cũng ghi vậy). Giải lại ở T3 (trạm cuối): giữ Thử ngay "bao nhiêu trục đối xứng", thêm \cherry "Nhớ câu hỏi đầu bài? Tìm tâm bằng gấp giấy!" + Thử ngay "Gấp hai lần theo hai nếp khác nhau. Tâm ở đâu?" → chỗ hai nếp cắt nhau · kiem-tram 0 lỗi. Khác bảng: không thêm hình mới đường tròn có nếp gấp qua $O$ (hình đó lộ luôn câu trả lời); không sửa chữ Thử ngay trục đối xứng đang có.
- k9-b14 · đã đưa vào: T1 "Chào \ten! Kim phút chạy từ số $12$ đến số $2$." + hình mới chỉ xem `hinh-hoc` {O(0,0), A(0,3), B(2.5981,1.5); goc=AOB:1} (đã kiểm $B=(3\sin60^\circ;3\cos60^\circ)$) + Thử ngay mới "Đầu kim phút đi trên đường nào?" → đường tròn tâm $O$ (màn đỡ) + câu treo "Đầu kim vạch nên cung bao nhiêu độ?" (gắn thẻ Dây, đường kính, cung); T4: \cherry "Nhớ kim phút ở trạm đầu không?" + Thử ngay → $60^\circ$ (sai $2^\circ$, $300^\circ$) · kiem-tram 0 lỗi.
- k9-b15 · đã đưa vào: T1 thay \cherry cũ bằng "Chào \ten! Khúc cua sân chạy là cung $60^\circ$, bán kính $30$ m." (gắn hình cung $60^\circ$); ý dạy của câu cũ "Cung $60^\circ$ là $\frac{60}{360}$ đường tròn" chuyển thành Thử ngay mới "Cung $60^\circ$ là mấy phần của đường tròn?" → $\frac16$ (cũng là màn đỡ); câu treo "Chạy hết khúc cua dài bao nhiêu mét?" gắn thẻ công thức; T4: \cherry "Nhớ khúc cua sân chạy không? Tính nhé!" + Thử ngay → $31{,}4$ m (sai $94{,}2$; $62{,}8$) · kiem-tram 0 lỗi.
- k9-b16 · đã đưa vào: T1 "Chào \ten! Bồn hoa tròn bán kính $3$ m, em đứng cách tâm $5$ m." + hình mới chỉ xem `hinh-hoc` {O(0,0), A(1.8,2.4), M(5,0); tron=O,3; doan=OM, MA:dut} (đã kiểm $OA\perp MA$, $MA=4$) + Thử ngay mới "$M$ nằm trong hay ngoài bồn hoa?" → ngoài (màn đỡ) + câu treo "Đi thẳng tới chỗ chạm sát mép bồn: bao xa?" (gắn hình ba đường thẳng $a$, $b$, $c$ đang có); T4: \cherry "Nhớ bồn hoa không? $MA=\sqrt{5^2-3^2}=4$ m!" trước hình `dang-thuc` $MO=5$, $R=3$ đang có · kiem-tram 0 lỗi.
- k9-b17 · đã đưa vào: T1 "Chào \ten! Hai đĩa tròn bán kính $5$ cm và $2$ cm." (gắn hình hai đường tròn cắt nhau) + câu treo "Đặt hai đĩa chạm sát nhau: hai tâm cách bao xa?" thay \cherry "Vì sao cắt nhau thì $R-r<d<R+r$?" (ý này đã nằm đủ trong \luuy ngay sau); T3 (trạm cuối): \cherry "Nhớ hai đĩa $5$ cm, $2$ cm không?" + sửa Thử ngay đang có thành "Hai đĩa bán kính $5$ cm, $2$ cm chạm ngoài. Hai tâm cách?" → $7$ cm + Thử ngay mới "Đĩa nhỏ nằm trong, chạm đĩa lớn…" → $3$ cm (sai $7$ cm) · kiem-tram 0 lỗi. Khác bảng: chữ "đặt chạm nhau" dời từ câu 1 sang câu treo, vì hình ở màn câu 1 là hai đường tròn cắt nhau; trạm 1 đã đủ 3 Thử ngay nên câu treo thay câu Cherry dẫn vào \luuy.
