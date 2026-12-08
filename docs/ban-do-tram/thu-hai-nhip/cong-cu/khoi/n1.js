const QT='**Tam giác cân** là tam giác có hai cạnh bằng nhau. Hai cạnh bằng nhau gọi là **cạnh bên**, cạnh còn lại là **cạnh đáy**; góc tạo bởi hai cạnh bên là **góc ở đỉnh**, hai góc kề cạnh đáy là **góc ở đáy**. Tam giác có ba cạnh bằng nhau là **tam giác đều**.';
const sinhDinh=()=>{const h=motCan(),[D,E,F]=[h.ten.A,h.ten.B,h.ten.C];const k=pick([0,1,2]);
 if(k===0)return{loai:'chon',hinh:h.hinh,hoi:`Tam giác cân trong hình (hai cạnh cùng gạch) cân tại đỉnh nào?`,opts:[D,E,F],sai:['','Đỉnh cân là đỉnh chung của hai cạnh bằng nhau.','Đỉnh cân là đỉnh chung của hai cạnh bằng nhau.'],khen:'Đúng!',ly:`${D}${E} = ${D}${F} nên cân tại ${D}.`};
 if(k===1)return{loai:'chon',hinh:h.hinh,hoi:'Cạnh đáy của tam giác cân trong hình là?',opts:[E+F,D+E,D+F],sai:['','Đây là cạnh bên (có gạch).','Đây là cạnh bên (có gạch).'],khen:'Đúng!',ly:`Cạnh đáy ${E}${F} là cạnh không có gạch.`};
 return{loai:'chon',hinh:h.hinh,hoi:'Hai góc ở đáy của tam giác cân trong hình là?',opts:[`«${E}» và «${F}»`,`«${D}» và «${E}»`,`«${D}» và «${F}»`],sai:['',`«${D}» là góc ở đỉnh.`,`«${D}» là góc ở đỉnh.`],khen:'Đúng!',ly:`Hai góc kề cạnh đáy ${E}${F}.`}};
const sinhSo=()=>{const k=pick([0,1,2]),a=R(3,9),b=R(3,9)+(k===2?0:1);const L=k===0?[a,a,a+R(1,3)]:k===1?[a,b===a?a+1:b,a+2+R(0,2)]:[a,a,a];const ten=pick(TENS);
 return{loai:'chon',hoi:`Δ${ten} có ba cạnh dài ${mix(L).join(' cm, ')} cm. Đó là tam giác gì?`,opts:k===0?['Tam giác cân','Tam giác đều','Không cân']:k===1?['Không cân','Tam giác cân','Tam giác đều']:['Tam giác đều','Chỉ là tam giác cân, không đều','Không cân'],sai:['','Đếm số cạnh bằng nhau: 2 là cân, 3 là đều.','Đếm số cạnh bằng nhau: 2 là cân, 3 là đều.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: kí hiệu hai gạch giống nhau trên hai đoạn thẳng nghĩa là gì?',opts:['Hai đoạn bằng nhau','Hai đoạn song song','Hai đoạn vuông góc'],sai:['','Song song dùng mũi tên hoặc kí hiệu ∥.','Vuông góc dùng ô vuông nhỏ.'],khen:'Đúng!',ly:'Bằng nhau.'})},
 {pha:1,f:()=>{const h=motCan({ten:'ABC',g:62});return{loai:'chon',hinh:h.hinh,hoi:'Mái nhà nhìn từ phía trước như hình: AB = AC. Tam giác có hai cạnh bằng nhau gọi là?',opts:['Tam giác cân','Tam giác vuông','Tam giác tù'],sai:['','Không có góc vuông.','Không có góc tù.'],khen:'Đúng! ΔABC **cân tại A**.',ly:QT}}},
 {pha:1,f:()=>{const h=motCan({ten:'ABC',g:62,goc:{B:{mau:'lam'},C:{mau:'lam'}}});return{loai:'chon',hinh:h.hinh,hoi:'Gọi tên các phần: AB, AC là cạnh bên; BC là cạnh đáy. Hai góc xanh «B», «C» là?',opts:['Hai góc ở đáy','Hai góc ở đỉnh','Hai góc vuông'],sai:['','Chỉ có một góc ở đỉnh là «A».','Không phải.'],khen:'Đúng! «A» là góc ở đỉnh.',ly:QT}}},
 {pha:1,f:()=>({loai:'chon',hoi:'Tam giác có cả ba cạnh bằng nhau thì có phải tam giác cân không?',opts:['Có, và gọi là tam giác đều','Không','Chỉ khi có góc vuông'],sai:['','Có hai cạnh bằng nhau thì đã cân.','Không liên quan góc vuông.'],khen:'Đúng! Tam giác đều cân tại cả ba đỉnh.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Tam giác có hai cạnh bằng nhau gọi là tam giác',' .'],hoi:'Gọi tên. Điền chỗ trống.',opts:['cân','đều','vuông'],sai:['','Đều cần ba cạnh bằng nhau.','Vuông cần một góc vuông.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hoi:'Cherry: "ΔMNP có MN = NP". Đỉnh chung của hai cạnh bằng nhau là N. Vậy ΔMNP cân tại?',opts:['N','M','P'],sai:['','M chỉ nằm trên MN.','P chỉ nằm trên NP.'],khen:'Đúng! Cạnh đáy là MP.',ly:QT})},
 {pha:4,f:sinhDinh},
 {pha:4,f:sinhSo},
 {pha:4,f:sinhDinh},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói: "ΔDEF có DE = EF nên cân tại D". Minh sai ở đâu?',opts:['Đỉnh chung của DE, EF là E: cân tại E','Minh đúng','Phải cân tại F'],sai:['','D chỉ nằm trên DE.','F chỉ nằm trên EF.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Tam giác cân tại đỉnh nào: tìm chữ',' của hai cạnh bằng nhau.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['chung','đầu','cuối'],sai:['','Không phải lúc nào cũng chữ đầu.','Không phải lúc nào cũng chữ cuối.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhDinh},{pha:5,f:sinhSo}];
const SAO=[{pha:6,f:sinhDinh},{pha:6,f:sinhSo},{pha:6,f:sinhDinh},{pha:6,f:sinhSo}];
