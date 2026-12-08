// Lý thuyết Toán 7 · Bài 14 (KNTT): Trường hợp bằng nhau thứ hai và thứ ba của tam giác.
// Kiểu gọn cho bài chứng minh (thầy duyệt làm thử 08/12/2026, chỉ Trạm 2 "Dùng trường hợp c.g.c"; các trạm khác vẫn học kiểu cũ từ .tex).
// Thầy duyệt lần 2 (08/12/2026): màn ít chữ, câu khó đoán, em tự viết bài, dạy cách nghĩ (cần gì → xét hai tam giác nào → 3 cặp nào → trường hợp nào).
// Mỗi lượt một bài chứng minh: hinh, biet, can, tg, cm [[khẳng định, lý do, [lý do nhiễu], giải thích khi sai]], nhieu (điều chưa biết).
// Câu chuỗi ('mau', 'tg', 'cap', 'lydo:k', 'th', 'thieu:k', 'viet') máy tự sinh. Cú pháp: docs/ly-thuyet-bac-thang/cu-phap.md mục "Bài chứng minh".
// Câu lấy sao Trạm 2 (ngan-hang/tram/lop7/k7-b14.tex): thêm điều kiện để có c.g.c; bạn Phong dùng nhầm góc; AB, CD cắt nhau tại trung điểm O, tính BD;
// tia phân giác Oz, OA = OB, M ∈ Oz. Lượt 2, 3 dùng đúng hai hình đó.
export default {
  bai: 'k7-b14',
  hocsinh: false,
  trams: {
    2: {
      ten: 'Dùng trường hợp c.g.c',
      xong: 'Xong phần học Trạm 2 rồi! Giờ cậu làm câu lấy sao nhé.',
      gon: [
        { luot: 'Xem mẫu',
          meo: 'Hai tam giác có **hai cạnh** và **góc xen giữa** lần lượt bằng nhau thì bằng nhau: trường hợp **c.g.c**.',
          vd: '$AB = DE$, $∠A = ∠D$, $AC = DF$ thì $△ABC = △DEF$ (c.g.c)',
          hinh: 'diem=A(2,3.2),B(0,0),C(4,0),D(trung:BC); doan=AB,AC,BC,AD; canh=AB:1,AC:1; goc=BAD:1,CAD:1',
          de: 'Tam giác $ABC$ có $AB = AC$, $AD$ là tia phân giác của góc $A$ ($D$ thuộc $BC$). Chứng minh $△ABD = △ACD$.',
          biet: ['$AB = AC$', '$AD$ phân giác $∠BAC$'], can: '$△ABD = △ACD$',
          nghi: 'Hai tam giác có chung cạnh $AD$. Tìm thêm **một cặp cạnh** và **cặp góc xen giữa**.',
          cm: [
            ['$AB = AC$', 'giả thiết', null, 'Đề bài cho sẵn $AB = AC$.'],
            ['$∠BAD = ∠CAD$', '$AD$ là tia phân giác', null, 'Tia phân giác chia góc $A$ thành hai góc bằng nhau.'],
            ['$AD$ là cạnh chung', ''],
            ['$△ABD = △ACD$', 'c.g.c', null, 'Có hai cạnh $AB$, $AD$ và góc xen giữa $∠BAD$: c.g.c.'],
          ],
          nhieu: ['$BD = CD$', '$∠B = ∠C$'],
          cau: [
            'mau', 'cap', 'lydo:1', 'lydo:2',
            ['Trong $△ABD$, góc $∠BAD$ xen giữa hai cạnh nào?', ['$AB$ và $AD$', '$AB$ và $BD$', '$AD$ và $BD$'], 'Góc $∠BAD$ có đỉnh $A$, hai cạnh là $AB$ và $AD$.', { hinh: true }],
            'th',
            ['$AB = DE$, $AC = DF$. Thêm điều kiện nào để có c.g.c?', ['$∠A = ∠D$', '$∠B = ∠E$', '$∠C = ∠F$'], 'Góc xen giữa $AB$ và $AC$ là $∠A$; giữa $DE$ và $DF$ là $∠D$.'],
            'thieu:3',
          ] },
        { luot: 'Tìm đường',
          hinh: 'diem=A(0,2.4),B(4,0),C(0,0),D(4,2.4),O(giao:AB,CD); doan=OA,OB,OC,OD,AC,BD; canh=OA:1,OB:1,OC:2,OD:2; goc=AOC:1,BOD:1',
          biet: ['$O$ là trung điểm của $AB$ và của $CD$'], can: '$BD = AC$',
          tg: ['$△OAC$', '$△OBD$'], tgNhieu: ['$△ABD$ và $△ABC$', '$△OBD$ và $△OAD$'],
          tgVi: '$AC$ nằm trong $△OAC$, $BD$ nằm trong $△OBD$; hai tam giác này có đủ cặp bằng nhau quanh $O$.',
          cm: [
            ['$OA = OB$', '$O$ là trung điểm $AB$'],
            ['$∠AOC = ∠BOD$', 'hai góc đối đỉnh', null, 'Hai góc có cạnh này là tia đối của cạnh kia: đối đỉnh.'],
            ['$OC = OD$', '$O$ là trung điểm $CD$'],
            ['$△OAC = △OBD$', 'c.g.c', null, 'Hai cạnh $OA$, $OC$ và góc xen giữa $∠AOC$: c.g.c.'],
            ['$AC = BD$', 'hai cạnh tương ứng', ['hai góc tương ứng', '$O$ là trung điểm $AB$'], 'Hai tam giác bằng nhau thì các cạnh tương ứng bằng nhau.'],
          ],
          nhieu: ['$OA = OC$', '$∠OAC = ∠OCA$'],
          cau: [
            'tg', 'cap', 'lydo:1', 'lydo:2', 'thieu:3', 'th', 'lydo:5',
            ['Biết $AC = 5$ cm. Vậy $BD$ bằng', ['$5$ cm', '$10$ cm', '$2,5$ cm'], '$BD = AC = 5$ cm (hai cạnh tương ứng).', { hinh: true }],
          ] },
        { luot: 'Tự viết',
          hinh: 'diem=O(0,0),x(5,2),y(5,-2),z(5,0),A(3,1.2),B(3,-1.2),M(4,0); tia=Ox,Oy,Oz; doan=AM,BM; canh=OA:1,OB:1; goc=xOz:1,zOy:1',
          biet: ['$Oz$ phân giác $∠xOy$', '$OA = OB$', '$M$ thuộc $Oz$'], can: '$MA = MB$',
          tg: ['$△OAM$', '$△OBM$'], tgNhieu: ['$△OAM$ và $△OAB$', '$△MAB$ và $△OAB$'],
          cm: [
            ['$OA = OB$', 'giả thiết'],
            ['$∠AOM = ∠BOM$', '$Oz$ là tia phân giác'],
            ['$OM$ là cạnh chung', ''],
            ['$△OAM = △OBM$', 'c.g.c'],
            ['$MA = MB$', 'hai cạnh tương ứng', ['hai góc tương ứng', 'cạnh chung']],
          ],
          nhieu: ['$MA = OA$', '$OA = OM$'],
          cau: [
            'tg', 'viet',
            ['Bạn Hà nói: “$△OAM = △OBM$ theo c.c.c.” Hà đúng không?', ['Chưa đúng: chưa biết $MA = MB$', 'Đúng', 'Chưa đúng: phải là g.c.g'], 'Muốn dùng c.c.c phải biết trước $MA = MB$, mà đó lại là điều cần chứng minh.', { hinh: true }],
          ] },
      ],
    },
  },
};
