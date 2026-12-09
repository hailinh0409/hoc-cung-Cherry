const QT='Hai tam giác vuông có **cạnh huyền và một cạnh góc vuông** tương ứng bằng nhau thì hai tam giác đó bằng nhau.';
const TH=['Hai cạnh góc vuông','Cạnh góc vuông + góc nhọn kề','Cạnh huyền + góc nhọn','Cạnh huyền + cạnh góc vuông','Chưa đủ'];
const THE=[['AB = DE và AC = DF'],['AB = DE và «B» = «E»','AC = DF và «C» = «F»'],['BC = EF và «B» = «E»','BC = EF và «C» = «F»'],['BC = EF và AB = DE','BC = EF và AC = DF'],['«B» = «E» và «C» = «F»','Chỉ biết AB = DE','Chỉ biết BC = EF']];
const sinhKhayTH=(L)=>{const T=[];L.forEach((k,j)=>{mix(THE[k]).slice(0,L.length>3?1:2).forEach(t=>T.push([t,j]))});
 return{loai:'khay',hoi:'ΔABC vuông tại A, ΔDEF vuông tại D. Mỗi thẻ là điều đã biết. Kéo vào đúng trường hợp bằng nhau.',nhom:L.map(k=>TH[k]),the:mix(T),meo:'Trước hết xem cạnh nào là **cạnh huyền** (BC, EF), cạnh nào là **cạnh góc vuông**.',khen:'Đúng hết!',ly:'Góc vuông đã bằng nhau sẵn; chỉ cần thêm hai điều kiện đúng trường hợp.'}};
const sinhDu=()=>{const k=pick([0,1,2]),o=k===0?{canh:{BC:1,AB:2}}:k===1?{canh:{BC:1,CA:2}}:{canh:{BC:1}},h=haiV(o);
 const opts=k<2?['Có: cạnh huyền – cạnh góc vuông','Chưa đủ: cần thêm góc nhọn','Không: c.g.c không dùng được']:['Chưa đủ: mới có cạnh huyền','Có: cạnh huyền là đủ','Có: theo c.c.c'];
 return{loai:'chon',hinh:h.hinh,hoi:'Hai tam giác vuông, cạnh cùng gạch bằng nhau. Bằng nhau theo trường hợp **cạnh huyền – cạnh góc vuông** không?',opts,sai:['','Đếm: có cạnh huyền chưa, có cạnh góc vuông chưa?','Đếm: có cạnh huyền chưa, có cạnh góc vuông chưa?'],khen:'Đúng!',ly:QT}};
const sinhThieu=()=>{const T=pick(['DEF','MNP','HIK']);return{loai:'chon',hoi:`ΔABC vuông tại A, Δ${T} vuông tại ${T[0]}, AC = ${T[0]+T[2]}. Thêm điều kiện nào để hai tam giác bằng nhau theo cạnh huyền – cạnh góc vuông?`,opts:[`BC = ${T[1]+T[2]}`,`«A» = «${T[0]}»`,`«C» = «${T[2]}»`],sai:['','Góc vuông đã bằng nhau sẵn.','Đó là trường hợp khác (cạnh góc vuông – góc nhọn kề).'],khen:'Đúng!',ly:QT}};
const sinhTinh=()=>{const k=pick([0,1]);if(k){const v=R(3,9)*2;return dien([['HB = [0] cm']],[v/2],{hinh:veCanH(),hoi:`AB = AC (gạch), AH ⊥ BC, BC = ${v} cm. Tính HB.`,kiem:kSo(v/2,[[v,'H là trung điểm BC, HB bằng nửa BC.']]),khen:'Đúng! Đường vuông góc từ A chia đôi BC.',ly:`ΔAHB = ΔAHC (cạnh huyền – cạnh góc vuông AH chung) nên HB = HC = ${v/2} cm.`})}
 const g=R(25,40);return dien([['«CAH» = [0]°']],[g],{hinh:veCanH(),hoi:`AB = AC, AH ⊥ BC, «BAH» = ${g}°. Tính «CAH».`,kiem:kSo(g,[[90-g,'Hai tam giác bằng nhau nên hai góc ở A bằng nhau.']]),khen:'Đúng!',ly:`ΔAHB = ΔAHC nên «CAH» = «BAH» = ${g}°.`})};
const DONG=['AB = AC (giả thiết), AH chung','«AHB» = «AHC» = 90°','Nên ΔAHB = ΔAHC (cạnh huyền – cạnh góc vuông), suy ra HB = HC'];
const sinhSai=()=>{const L=DONG.slice(),i=R(0,2),S=['AB = AH (giả thiết), AC chung','«AHB» = «AHC» = 45°','Nên ΔAHB = ΔAHC (hai cạnh góc vuông), suy ra HB = HC'];L[i]=S[i];
 return{loai:'chu',hinh:veCanH(),chu:L,dung:i,sai:L.map((x,j)=>j===i?'':'Dòng này đúng. Tìm dòng sai.'),hoi:'AB = AC, AH ⊥ BC. Chứng minh HB = HC. Chạm vào dòng sai.',khen:'Đúng!',ly:DONG.join('; ')+'.'}};
const BUOC=['ΔAHB, ΔAHC vuông tại H','Cạnh huyền AB = AC, AH chung','Nên ΔAHB = ΔAHC (cạnh huyền – cạnh góc vuông)','Suy ra HB = HC'];
const TH4=()=>sinhKhayTH([0,1,2,3]);
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: ΔABC vuông tại A thì cạnh huyền là?',opts:['BC','AB','AC'],sai:['','AB đi qua A.','AC đi qua A.'],khen:'Đúng!',ly:'BC.'})},
 {pha:1,f:()=>dien([['Thang phải: [0] m']],[4],{hinh:MH.haiThang({thang:'5 m',chan:'3 m',cao:'4 m',d:66,h:88},{thang:'5 m',chan:'3 m',cao:'?',d:66,h:88}),hoi:'Hai chiếc thang cùng dài 5 m, chân cùng cách tường 3 m. Thang trái tựa cao 4 m. Thang phải tựa cao bao nhiêu mét?',kiem:kSo(4,[[5,'5 m là chiều dài thang.'],[3,'3 m là khoảng cách chân thang.']]),khen:'Đúng! Thang là **cạnh huyền**, khoảng cách chân thang là **cạnh góc vuông**.',ly:QT})},
 {pha:1,f:()=>{const h=haiV({canh:{BC:1,AB:2},t2:'MNP'});return{loai:'chon',hinh:h.hinh,hoi:'Hai tam giác vuông có cạnh huyền bằng nhau (1 gạch) và một cạnh góc vuông bằng nhau (2 gạch). Cạnh còn lại thì sao?',opts:['Cũng bằng nhau','Có thể khác nhau','Không biết được'],sai:['','Giống hai chiếc thang vừa rồi.','Giống hai chiếc thang vừa rồi.'],khen:'Đúng! Hai tam giác vuông này bằng nhau.',ly:QT}}},
 {pha:2,f:()=>({loai:'the',tieu:'Cạnh huyền – cạnh góc vuông',hoi:'Đọc kĩ thẻ này nhé.',hinh2:haiV({canh:{BC:1,AB:2},t2:'DEF',giu:1}).hinh,noi:'ΔABC vuông tại A, ΔDEF vuông tại D.\nNếu **BC = EF** (cạnh huyền)\nvà **AB = DE** (một cạnh góc vuông)\nthì **ΔABC = ΔDEF**.\nTam giác vuông có **4 trường hợp** bằng nhau: hai cạnh góc vuông; cạnh góc vuông + góc nhọn kề; cạnh huyền + góc nhọn; cạnh huyền + cạnh góc vuông.'})},
 {pha:2,f:()=>({loai:'chon',hoi:'Đọc lại thẻ: cạnh huyền – cạnh góc vuông có phải c.g.c không?',opts:['Không: góc vuông không nằm xen giữa hai cạnh đó','Có','Là c.c.c'],sai:['','Góc vuông nằm giữa hai cạnh góc vuông, không giữa cạnh huyền.','Mới có hai cặp cạnh.'],khen:'Đúng! Đây là trường hợp riêng của tam giác vuông.',ly:QT})},
 {pha:2,f:TH4},
 {pha:3,f:()=>({loai:'chon',hinh:veCanH(),hoi:'Xem hình: AB = AC, AH ⊥ BC. Cạnh góc vuông chung của ΔAHB và ΔAHC là?',opts:['AH','HB','BC'],sai:['','Chưa biết HB = HC, đó là điều cần chứng minh.','BC không phải cạnh của hai tam giác này.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'sx',hoi:'Xem mẫu (hình vừa rồi): chứng minh HB = HC. Xếp các bước.',the:BUOC,meo:'Trước hết nói hai tam giác vuông, rồi kể cạnh huyền và cạnh góc vuông.',khen:'Đúng! Đường vuông góc hạ từ đỉnh tam giác cân chia đôi cạnh đáy.',ly:BUOC.join('; ')+'.'})},
 {pha:4,f:sinhTinh},
 {pha:4,f:sinhDu},
 {pha:4,f:sinhThieu},
 {pha:4,f:TH4},
 {pha:4,f:sinhSai},
 {pha:4,f:sinhTinh},
 {pha:4,f:()=>({loai:'chon',hoi:'Bạn Minh: "Hai tam giác vuông, cạnh huyền bằng nhau, cạnh góc vuông bằng nhau, đây là c.g.c". Minh sai ở đâu?',opts:['Góc vuông không xen giữa cạnh huyền và cạnh góc vuông','Minh đúng','Đây là c.c.c'],sai:['','Góc xen giữa là góc nhọn, chưa biết.','Chỉ có hai cặp cạnh.'],khen:'Đúng! Đây là trường hợp riêng của tam giác vuông.',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Tam giác vuông có',' trường hợp bằng nhau: hai cạnh góc vuông; cạnh góc vuông – góc nhọn kề; cạnh huyền – góc nhọn; cạnh huyền – cạnh góc vuông.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['4','3','2'],sai:['','Đếm lại các trường hợp.','Đếm lại các trường hợp.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:()=>({loai:'chon',hinh:MH.haiThang({thang:'5 m',chan:'3 m',d:66,h:88},{thang:'5 m',chan:'3 m',d:66,h:88}),hoi:'Quay lại hai chiếc thang. Vì sao chúng tựa cao bằng nhau?',opts:['Hai tam giác vuông bằng nhau (cạnh huyền – cạnh góc vuông)','Vì cùng màu','Vì cùng một bức tường'],sai:['','Màu không quyết định độ cao.','Cùng tường chưa đủ.'],khen:'Đúng!',ly:QT})},{pha:5,f:TH4}];
const SAO=[{pha:6,f:sinhDu},{pha:6,f:sinhTinh},{pha:6,f:TH4},{pha:6,f:sinhSai}];
