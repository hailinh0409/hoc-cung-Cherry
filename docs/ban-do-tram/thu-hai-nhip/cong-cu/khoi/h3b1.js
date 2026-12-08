const QT='Từ A ngoài d kẻ AH ⊥ d: **AH là đường vuông góc**, H là **chân đường vuông góc** (hình chiếu của A trên d). Nối A với điểm B ≠ H trên d: **AB là đường xiên**, HB là **hình chiếu** của AB trên d.';
const TEN4=[['A','H','B','C'],['M','K','P','Q'],['S','I','E','F'],['O','H','M','N'],['D','K','E','F'],['T','H','U','V'],['P','I','Q','R'],['N','H','X','Y']];
const hinhNg=()=>{const [A,H,B,C]=pick(TEN4),ax=R(100,170),xb=R(ax+60,265),xc=R(25,ax-55);return{A,H,B,C,hinh:veVX({ax,ten:{A,H},diem:[[B,xb],[C,xc]]})}};
const sinhGoi=()=>{const t=hinhNg(),{A,H,B,C}=t,k=R(0,3);
 const Q=[[`Đường vuông góc kẻ từ ${A} đến d là?`,[A+H,A+B,H+B]],[`Đoạn nào là một đường xiên?`,[A+C,A+H,H+C]],[`Chân đường vuông góc kẻ từ ${A} là điểm?`,[H,B,C]],[`Hình chiếu của đường xiên ${A}${B} trên d là?`,[H+B,A+H,B+C]]][k];
 return{loai:'chon',hinh:t.hinh,hoi:`${A}${H} ⊥ d tại ${H}. `+Q[0],opts:Q[1],sai:['','Xem lại tên gọi.','Xem lại tên gọi.'],khen:'Đúng!',ly:QT}};
const sinhDS=()=>{const t=hinhNg(),{A,H,B,C}=t,L=[[`${A}${H} là đường vuông góc`,1],[`${A}${B} là đường xiên`,1],[`${H}${C} là hình chiếu của ${A}${C}`,1],[`${A}${B} là đường vuông góc`,0],[`${H}${B} là đường xiên`,0],[`${B}${C} là hình chiếu của ${A}${B}`,0]],k=pick([0,1]),D=mix(L.filter(x=>x[1]===k)),S=mix(L.filter(x=>x[1]!==k));
 return{loai:'chon',hinh:t.hinh,hoi:`${A}${H} ⊥ d tại ${H}. Câu nào **${k?'đúng':'sai'}**?`,opts:[D[0][0],S[0][0],S[1][0]],sai:['',`Câu này ${k?'sai':'đúng'}.`,`Câu này ${k?'sai':'đúng'}.`],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: hai đường thẳng vuông góc tạo thành góc bao nhiêu độ?',opts:['90°','180°','45°'],sai:['','180° là góc bẹt.','Chưa đúng.'],khen:'Đúng!',ly:'Góc vuông 90°.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veVX({ax:120,diem:[['B',230]]}),hoi:'Từ điểm A kẻ AH vuông góc với d. Đoạn AH gọi là gì?',opts:['Đường vuông góc','Đường xiên','Hình chiếu'],sai:['','AH vuông góc với d.','Hình chiếu nằm trên d.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:veVX({ax:120,diem:[['B',230]]}),hoi:'Còn AB (không vuông góc với d) gọi là gì?',opts:['Đường xiên','Đường vuông góc','Đường trung trực'],sai:['','AB không vuông góc với d.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Đoạn HB nằm trên d gọi là',' của đường xiên AB.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['hình chiếu','đường vuông góc','khoảng cách'],sai:['','AH mới là đường vuông góc.','Chưa đúng.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhGoi},
 {pha:4,f:sinhGoi},
 {pha:4,f:sinhDS},
 {pha:4,f:sinhGoi},
 {pha:4,f:()=>({loai:'chon',hinh:veVX({ax:150,diem:[['B',250],['C',50]]}),hoi:'Từ A có thể kẻ bao nhiêu đường vuông góc tới d?',opts:['Đúng một','Hai','Vô số'],sai:['','Chỉ một.','Đường xiên mới có vô số.'],khen:'Đúng! Còn đường xiên thì vô số.',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Đoạn từ A tới d mà vuông góc với d là đường',', mọi đoạn khác là đường xiên.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['vuông góc','xiên','chéo'],sai:['','Ngược lại.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhGoi},{pha:5,f:sinhDS}];
const SAO=[{pha:6,f:sinhGoi},{pha:6,f:sinhDS},{pha:6,f:sinhGoi},{pha:6,f:sinhDS}];
