// Lý thuyết Toán 7 · Bài 14 (KNTT): Trường hợp bằng nhau thứ hai và thứ ba của tam giác.
// Kiểu gọn cho bài chứng minh (thầy duyệt làm thử 08/12/2026, chỉ Trạm 2 "Dùng trường hợp c.g.c"; các trạm khác vẫn học kiểu cũ từ .tex).
// Mỗi lượt một bài chứng minh: hinh (tham số hình mẫu hinh-hoc), de, cm [[khẳng định, lý do, [lý do nhiễu], giải thích khi sai]].
// Câu chuỗi ('mau', 'lydo:k', 'thieu:k', 'sai:k', 'xep') máy tự sinh từ cm. Cú pháp: docs/ly-thuyet-bac-thang/cu-phap.md mục "Bài chứng minh".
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
          cm: [
            ['$AB = AC$', 'giả thiết', ['cạnh chung', 'hai góc đối đỉnh'], 'Đề bài cho sẵn $AB = AC$.'],
            ['$∠BAD = ∠CAD$', '$AD$ là tia phân giác', ['hai góc đối đỉnh', 'hai góc tương ứng'], 'Tia phân giác chia góc $A$ thành hai góc bằng nhau.'],
            ['$AD$ là cạnh chung', '', null, 'Cặp cạnh thứ hai: $AD$ nằm trong cả hai tam giác.'],
            ['$△ABD = △ACD$', 'c.g.c', null, 'Hai cạnh $AB$, $AD$ và góc xen giữa $∠BAD$.'],
          ],
          nhieu: ['$BD = CD$', '$∠B = ∠C$'],
          cau: [
            'mau', 'lydo:1', 'lydo:2', 'lydo:4',
            ['Muốn dùng c.g.c, cặp góc bằng nhau phải là', ['góc xen giữa hai cặp cạnh', 'một góc bất kì', 'góc đối diện một cạnh'], 'c.g.c cần góc **xen giữa** hai cạnh đã bằng nhau.'],
            ['$AB = DE$, $AC = DF$. Thêm điều kiện nào để có c.g.c?', ['$∠A = ∠D$', '$∠B = ∠E$', '$∠C = ∠F$'], 'Góc xen giữa $AB$ và $AC$ là $∠A$; giữa $DE$ và $DF$ là $∠D$.'],
            'thieu:3', 'xep',
          ] },
        { luot: 'Làm cùng',
          hinh: 'diem=A(0,2.4),B(4,0),C(0,0),D(4,2.4),O(giao:AB,CD); doan=OA,OB,OC,OD,AC,BD; canh=OA:1,OB:1,OC:2,OD:2; goc=AOC:1,BOD:1',
          de: '$AB$ cắt $CD$ tại $O$, $O$ là trung điểm của $AB$ và của $CD$. Chứng minh $△OAC = △OBD$.',
          cm: [
            ['$OA = OB$', '$O$ là trung điểm $AB$', ['hai góc đối đỉnh', 'cạnh chung']],
            ['$∠AOC = ∠BOD$', 'hai góc đối đỉnh', ['$O$ là trung điểm $AB$', 'cạnh chung'], 'Hai góc có cạnh này là tia đối của cạnh kia: đối đỉnh.'],
            ['$OC = OD$', '$O$ là trung điểm $CD$', ['hai góc đối đỉnh', 'cạnh chung'], 'Cặp cạnh thứ hai kề góc $O$: $OC = OD$ vì $O$ là trung điểm $CD$.'],
            ['$△OAC = △OBD$', 'c.g.c', null, 'Hai cạnh $OA$, $OC$ và góc xen giữa $∠AOC$.'],
          ],
          nhieu: ['$AC = BD$', '$OA = OC$'],
          cau: [
            'lydo:2', 'thieu:3', 'sai:1', 'lydo:4',
            ['Từ $△OAC = △OBD$ suy ra $BD$ bằng', ['$AC$', '$AD$', '$OD$'], '$BD$ và $AC$ là hai cạnh tương ứng.', { hinh: true }],
            ['Biết $AC = 5$ cm. Vậy $BD$ bằng', ['$5$ cm', '$10$ cm', '$2,5$ cm'], '$BD = AC = 5$ cm (hai cạnh tương ứng).', { hinh: true }],
            'xep',
          ] },
        { luot: 'Tự làm',
          hinh: 'diem=O(0,0),x(5,2),y(5,-2),z(5,0),A(3,1.2),B(3,-1.2),M(4,0); tia=Ox,Oy,Oz; doan=AM,BM; canh=OA:1,OB:1; goc=xOz:1,zOy:1',
          de: 'Tia $Oz$ là tia phân giác của góc $xOy$. Lấy $A$ thuộc $Ox$, $B$ thuộc $Oy$ sao cho $OA = OB$, lấy $M$ thuộc $Oz$. Chứng minh $MA = MB$.',
          cm: [
            ['$OA = OB$', 'giả thiết', ['cạnh chung', 'hai góc đối đỉnh']],
            ['$∠AOM = ∠BOM$', '$Oz$ là tia phân giác', ['hai góc đối đỉnh', 'hai góc tương ứng'], 'Tia phân giác $Oz$ chia góc $xOy$ thành hai góc bằng nhau.'],
            ['$OM$ là cạnh chung', ''],
            ['$△OAM = △OBM$', 'c.g.c', null, 'Hai cạnh $OA$, $OM$ và góc xen giữa $∠AOM$.'],
            ['$MA = MB$', 'hai cạnh tương ứng', ['hai góc tương ứng', 'cạnh chung'], 'Hai tam giác bằng nhau thì các cạnh tương ứng bằng nhau.'],
          ],
          nhieu: ['$MA = OA$', '$∠OAM = ∠AMO$'],
          cau: [
            'xep', 'sai:5', 'thieu:2', 'lydo:4',
            ['Bạn Hà nói: “$△OAM = △OBM$ theo c.c.c.” Hà đúng không?', ['Chưa đúng: chưa biết $MA = MB$', 'Đúng', 'Chưa đúng: phải là g.c.g'], 'Muốn dùng c.c.c phải biết trước $MA = MB$, mà đó lại là điều cần chứng minh.', { hinh: true }],
          ] },
      ],
    },
  },
};
