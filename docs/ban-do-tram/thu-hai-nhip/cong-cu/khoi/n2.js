const QT='Trong tam giác cân, **hai góc ở đáy bằng nhau**. Biết góc ở đỉnh x thì mỗi góc ở đáy bằng (180° − x) : 2; biết góc ở đáy y thì góc ở đỉnh bằng 180° − 2y. Tam giác đều có mỗi góc 60°.';
const sinhDay=()=>{const h=motCan(),x=R(10,60)*2;const D=h.ten.A,E=h.ten.B;return dien([[`«${E}» = [0]°`]],[(180-x)/2],{hinh:h.hinh,hoi:`Tam giác cân tại ${D}, «${D}» = ${x}°. Tính «${E}».`,kiem:kSo((180-x)/2,[[180-x,'Chia đôi: hai góc ở đáy bằng nhau.'],[x,'Đó là góc ở đỉnh.']]),khen:'Đúng!',ly:`«${E}» = (180° − ${x}°) : 2 = ${(180-x)/2}°.`})};
const sinhDinh=()=>{const h=motCan(),y=R(35,80);const D=h.ten.A,F=h.ten.C;return dien([[`«${D}» = [0]°`]],[180-2*y],{hinh:h.hinh,hoi:`Tam giác cân tại ${D}, «${F}» = ${y}°. Tính «${D}».`,kiem:kSo(180-2*y,[[180-y,'Có **hai** góc ở đáy bằng nhau, trừ cả hai.'],[y,'Đó là góc ở đáy.']]),khen:'Đúng!',ly:`«${D}» = 180° − 2 · ${y}° = ${180-2*y}°.`})};
const sinhChon=()=>{let x=R(20,70)*2;if(x===60)x=80;const T=pick(TENS);return{loai:'chon',hoi:`Δ${T} cân tại ${T[0]} có «${T[0]}» = ${x}°. Câu nào đúng?`,opts:[`«${T[1]}» = «${T[2]}» = ${(180-x)/2}°`,`«${T[1]}» = «${T[2]}» = ${x}°`,`«${T[1]}» = ${180-x}°`],sai:['','Góc ở đáy khác góc ở đỉnh (trừ tam giác đều).','Còn phải chia đôi.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: tổng ba góc của một tam giác bằng?',opts:['180°','90°','360°'],sai:['','90° là tổng hai góc nhọn tam giác vuông.','360° là của tứ giác.'],khen:'Đúng!',ly:'180°.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veCan({goc:{B:{mau:'lam'}},goc2:{B:{mau:'lam'}}}),hoi:'ΔABC có AB = AC, M là trung điểm BC. ΔABM = ΔACM (c.c.c). Suy ra «B» và «C» thế nào?',opts:['Bằng nhau','«B» lớn hơn','Chưa biết'],sai:['','Hai góc tương ứng thì bằng nhau.','Hai tam giác bằng nhau đã cho biết.'],khen:'Đúng! Tam giác cân có **hai góc ở đáy bằng nhau**.',ly:QT})},
 {pha:1,f:()=>{const h=motCan({ten:'ABC',g:65});return dien([['«B» = «C» = [0]°']],[65],{hinh:h.hinh,hoi:'ΔABC cân tại A, «A» = 50°. Hai góc ở đáy chia nhau 180° − 50° = 130°. Mỗi góc bao nhiêu?',kiem:kSo(65,[[130,'Chia đôi 130°.']]),khen:'Đúng!',ly:'130° : 2 = 65°.'})}},
 {pha:1,f:()=>({loai:'chon',hoi:'Tam giác đều cân tại mọi đỉnh, nên ba góc bằng nhau. Mỗi góc bao nhiêu?',opts:['60°','90°','45°'],sai:['','180° : 3 = 60°.','180° : 3 = 60°.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Trong tam giác cân, hai góc ở',' bằng nhau.'],hoi:'Gọi tên tính chất. Điền chỗ trống.',opts:['đáy','đỉnh','ngoài'],sai:['','Chỉ có một góc ở đỉnh.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>{const h=motCan({ten:'DEF',g:70});return dien([['«D» = 180° − 2 · 70° = [0]°']],[40],{hinh:h.hinh,hoi:'Cherry: "ΔDEF cân tại D, «E» = 70°, nên «F» = 70°". Tính «D».',kiem:kSo(40,[[110,'Trừ **hai** góc 70°.']]),khen:'Đúng!',ly:'40°.'})}},
 {pha:4,f:sinhDay},
 {pha:4,f:sinhDinh},
 {pha:4,f:sinhChon},
 {pha:4,f:()=>({loai:'chon',hoi:'ΔABC cân tại A, «B» = 50°. Minh tính «A» = 180° − 50° = 130°. Minh sai ở đâu?',opts:['Quên «C» cũng bằng 50°: «A» = 80°','Minh đúng','«A» = 50°'],sai:['','Hai góc ở đáy đều 50°.','«A» là góc ở đỉnh, không bằng góc ở đáy.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Biết góc ở đỉnh: lấy 180° trừ đi rồi',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['chia 2','nhân 2','chia 3'],sai:['','Hai góc ở đáy chia đều phần còn lại.','Chia 3 chỉ cho tam giác đều.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhDay},{pha:5,f:sinhDinh}];
const SAO=[{pha:6,f:sinhDay},{pha:6,f:sinhDinh},{pha:6,f:sinhChon},{pha:6,f:sinhDay}];
