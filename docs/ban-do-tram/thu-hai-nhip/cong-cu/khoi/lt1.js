const QT='Hình lăng trụ đứng có **hai mặt đáy** song song, bằng nhau (tam giác, tứ giác…), các **mặt bên là hình chữ nhật**. Cạnh bên vuông góc với đáy; độ dài cạnh bên là **chiều cao**. Lăng trụ tam giác: 6 đỉnh, 9 cạnh, 5 mặt.';
const sinhDem=()=>{const tu=pick([0,1]),c=R(0,2),N=tu?[8,12,6]:[6,9,5],Q=[['đỉnh',N[0]],['cạnh',N[1]],['mặt',N[2]]][c];
 return dien([[`Số ${Q[0]} = [0]`]],[Q[1]],{hinh:veLT({tu,dinh:1}),hoi:`Lăng trụ đứng ${tu?'tứ giác':'tam giác'} có bao nhiêu ${Q[0]}?`,kiem:kSo(Q[1],[],'Đếm cả phần bị khuất.'),khen:'Đúng!',ly:tu?'Lăng trụ tứ giác: 8 đỉnh, 12 cạnh, 6 mặt.':'Lăng trụ tam giác: 6 đỉnh, 9 cạnh, 5 mặt.'})};
const sinhTen=()=>{const c=R(0,3),Q=[["ABB'A' là?",'Một mặt bên',['Một mặt đáy','Một cạnh bên']],["ABC và A'B'C' là?",'Hai mặt đáy',['Hai mặt bên','Hai cạnh bên']],["CC' là?",'Một cạnh bên',['Một cạnh đáy','Một mặt bên']],["Mặt bên ABB'A' là hình gì?",'Hình chữ nhật',['Hình tam giác','Hình thang']]][c];
 return{loai:'chon',hinh:veLT({dinh:1}),hoi:`Lăng trụ đứng ABC.A'B'C'. `+Q[0],opts:[Q[1],...Q[2]],sai:['','Xem lại tên gọi.','Xem lại tên gọi.'],khen:'Đúng!',ly:QT}};
const sinhCao=()=>{const h=R(4,15),a=R(3,9);return dien([['Chiều cao = [0] cm']],[h],{hinh:veLT({dinh:1,so:{h:h+' cm',a:a+' cm'}}),hoi:`Lăng trụ đứng ABC.A'B'C' có AB = ${a} cm, AA' = ${h} cm. Chiều cao lăng trụ là?`,kiem:kSo(h,[[a,'AB là cạnh đáy.']],'Chiều cao là độ dài cạnh bên.'),khen:'Đúng!',ly:`Chiều cao = AA' = ${h} cm.`})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: hình hộp chữ nhật có các mặt là hình gì?',opts:['Hình chữ nhật','Hình tam giác','Hình tròn'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:'Hình chữ nhật.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veLT({dinh:1,toDay:1}),hoi:"Một miếng phô mai có dạng như hình. Hai mặt tô vàng ABC và A'B'C' là hình gì?",opts:['Tam giác','Hình chữ nhật','Hình vuông'],sai:['','Đếm số đỉnh.','Đếm số đỉnh.'],khen:'Đúng! Đó là hai mặt đáy. Hình này là lăng trụ đứng tam giác.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:veLT({dinh:1,toBen:1}),hoi:"Mặt tô xanh ABB'A' là hình gì?",opts:['Hình chữ nhật','Tam giác','Hình thang'],sai:['','Có bốn góc vuông.','Có bốn góc vuông.'],khen:'Đúng! Đó là một mặt bên.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Các mặt bên của lăng trụ đứng là hình','.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['chữ nhật','tam giác','tròn'],sai:['','Đáy mới là tam giác.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhCao},
 {pha:4,f:sinhTen},
 {pha:4,f:sinhDem},
 {pha:4,f:sinhTen},
 {pha:4,f:sinhDem},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Đáy có n cạnh thì lăng trụ có',' mặt bên.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['n','2n','n + 2'],sai:['','2n là số đỉnh.','n + 2 là tổng số mặt.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhDem},{pha:5,f:sinhTen}];
const SAO=[{pha:6,f:sinhDem},{pha:6,f:sinhTen},{pha:6,f:sinhCao},{pha:6,f:sinhDem}];
