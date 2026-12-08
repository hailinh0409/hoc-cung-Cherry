const QT='Hai tam giác vuông có **cạnh huyền và một cạnh góc vuông** tương ứng bằng nhau thì hai tam giác đó bằng nhau.';
const sinhDu=()=>{const k=pick([0,1,2]),o=k===0?{canh:{BC:1,AB:2}}:k===1?{canh:{BC:1,CA:2}}:{canh:{BC:1}},h=haiV(o);
 const opts=k<2?['Có: cạnh huyền – cạnh góc vuông','Chưa đủ: cần thêm góc nhọn','Không: c.g.c không dùng được']:['Chưa đủ: mới có cạnh huyền','Có: cạnh huyền là đủ','Có: theo c.c.c'];
 return{loai:'chon',hinh:h.hinh,hoi:'Hai tam giác vuông, cạnh cùng gạch bằng nhau. Bằng nhau theo trường hợp **cạnh huyền – cạnh góc vuông** không?',opts,sai:['','Đếm: có cạnh huyền chưa, có cạnh góc vuông chưa?','Đếm: có cạnh huyền chưa, có cạnh góc vuông chưa?'],khen:'Đúng!',ly:QT}};
const sinhThieu=()=>{const T=pick(['DEF','MNP','HIK']);return{loai:'chon',hoi:`ΔABC vuông tại A, Δ${T} vuông tại ${T[0]}, AC = ${T[0]+T[2]}. Thêm điều kiện nào để hai tam giác bằng nhau theo cạnh huyền – cạnh góc vuông?`,opts:[`BC = ${T[1]+T[2]}`,`«A» = «${T[0]}»`,`«C» = «${T[2]}»`],sai:['','Góc vuông đã bằng nhau sẵn.','Đó là trường hợp khác (cạnh góc vuông – góc nhọn kề).'],khen:'Đúng!',ly:QT}};
const sinhTinh=()=>{const k=pick([0,1]);if(k){const v=R(3,9)*2;return dien([['HB = [0] cm']],[v/2],{hinh:veCanH(),hoi:`AB = AC (gạch), AH ⊥ BC, BC = ${v} cm. Tính HB.`,kiem:kSo(v/2,[[v,'H là trung điểm BC, HB bằng nửa BC.']]),khen:'Đúng! Đường vuông góc từ A chia đôi BC.',ly:`ΔAHB = ΔAHC (cạnh huyền – cạnh góc vuông AH chung) nên HB = HC = ${v/2} cm.`})}
 const g=R(25,40);return dien([['«CAH» = [0]°']],[g],{hinh:veCanH(),hoi:`AB = AC, AH ⊥ BC, «BAH» = ${g}°. Tính «CAH».`,kiem:kSo(g,[[90-g,'Hai tam giác bằng nhau nên hai góc ở A bằng nhau.']]),khen:'Đúng!',ly:`ΔAHB = ΔAHC nên «CAH» = «BAH» = ${g}°.`})};
const DONG=['AB = AC (giả thiết), AH chung','«AHB» = «AHC» = 90°','Nên ΔAHB = ΔAHC (cạnh huyền – cạnh góc vuông), suy ra HB = HC'];
const sinhSai=()=>{const L=DONG.slice(),i=R(0,2),S=['AB = AH (giả thiết), AC chung','«AHB» = «AHC» = 45°','Nên ΔAHB = ΔAHC (hai cạnh góc vuông), suy ra HB = HC'];L[i]=S[i];
 return{loai:'chu',hinh:veCanH(),chu:L,dung:i,sai:L.map((x,j)=>j===i?'':'Dòng này đúng. Tìm dòng sai.'),hoi:'AB = AC, AH ⊥ BC. Chứng minh HB = HC. Chạm vào dòng sai.',khen:'Đúng!',ly:DONG.join('; ')+'.'}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: ΔABC vuông tại A thì cạnh huyền là?',opts:['BC','AB','AC'],sai:['','AB đi qua A.','AC đi qua A.'],khen:'Đúng!',ly:'BC.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Hai bạn cùng vẽ tam giác vuông có cạnh góc vuông 3 cm và cạnh huyền 5 cm. Cạnh góc vuông còn lại của hai bạn thế nào?',opts:['Bằng nhau (đều 4 cm)','Có thể khác nhau','Không vẽ được'],sai:['','Vẽ góc vuông, đặt cạnh 3 cm, quay compa 5 cm: chỉ cắt ở một điểm.','Vẽ được.'],khen:'Đúng! Nên hai tam giác bằng nhau.',ly:QT})},
 {pha:1,f:()=>{const h=haiV({canh:{BC:1,AB:2},t2:'MNP'});return{loai:'chon',hinh:h.hinh,hoi:'Hai tam giác vuông có cạnh huyền bằng nhau (1 gạch) và một cạnh góc vuông bằng nhau (2 gạch). Kết luận?',opts:['Hai tam giác bằng nhau','Chưa chắc','Cần thêm góc nhọn'],sai:['','Trường hợp này là đủ.','Không cần.'],khen:'Đúng!',ly:QT}}},
 {pha:2,f:()=>({loai:'meo',mau:['Cạnh huyền và một cạnh',' bằng nhau thì hai tam giác vuông bằng nhau.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['góc vuông','huyền','đáy'],sai:['','Chỉ có một cạnh huyền.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hinh:veCanH(),hoi:'AB = AC, AH ⊥ BC. Cherry xét ΔAHB, ΔAHC: cạnh huyền AB = AC, cạnh góc vuông chung là?',opts:['AH','HB','BC'],sai:['','Chưa biết HB = HC, đó là điều cần chứng minh.','BC không phải cạnh của hai tam giác này.'],khen:'Đúng! Vậy ΔAHB = ΔAHC.',ly:QT})},
 {pha:4,f:sinhDu},
 {pha:4,f:sinhThieu},
 {pha:4,f:sinhSai},
 {pha:4,f:sinhTinh},
 {pha:4,f:()=>({loai:'chon',hoi:'Bạn Minh: "Hai tam giác vuông, cạnh huyền bằng nhau, cạnh góc vuông bằng nhau, đây là c.g.c". Minh sai ở đâu?',opts:['Góc vuông không xen giữa cạnh huyền và cạnh góc vuông','Minh đúng','Đây là c.c.c'],sai:['','Góc xen giữa là góc nhọn, chưa biết.','Chỉ có hai cặp cạnh.'],khen:'Đúng! Đây là trường hợp riêng của tam giác vuông.',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Tam giác vuông có',' trường hợp bằng nhau: hai cạnh góc vuông; cạnh góc vuông – góc nhọn kề; cạnh huyền – góc nhọn; cạnh huyền – cạnh góc vuông.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['4','3','2'],sai:['','Đếm lại.','Đếm lại.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhDu},{pha:5,f:sinhSai}];
const SAO=[{pha:6,f:sinhDu},{pha:6,f:sinhTinh},{pha:6,f:sinhSai},{pha:6,f:sinhThieu}];
