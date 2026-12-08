const QT='Điểm nằm trên đường trung trực của một đoạn thẳng thì **cách đều hai đầu mút** của đoạn thẳng đó. Ngược lại, điểm cách đều hai đầu mút thì nằm trên đường trung trực.';
const sinhTinh=()=>{const v=R(4,15),k=pick([0,1]);return dien([[`M${k?'A':'B'} = [0] cm`]],[v],{hinh:veTT(),hoi:`M nằm trên đường trung trực d của AB, M${k?'B':'A'} = ${v} cm. Tính M${k?'A':'B'}.`,kiem:kSo(v,[],'Điểm trên trung trực cách đều A và B.'),khen:'Đúng!',ly:`MA = MB = ${v} cm.`})};
const sinhChuVi=()=>{const a=R(5,12),b=R(4,a+a-2);return dien([['Chu vi ΔMAB = [0] cm']],[2*a+b],{hinh:veTT(),hoi:`M nằm trên đường trung trực của AB, MA = ${a} cm, AB = ${b} cm. Tính chu vi ΔMAB.`,kiem:kSo(2*a+b,[[a+b,'MB = MA, cộng cả MB.']]),khen:'Đúng!',ly:`MA + MB + AB = ${a} + ${a} + ${b} = ${2*a+b} cm.`})};
const sinhNguoc=()=>{const k=pick([0,1]),a=R(4,10),b=k?a:a+R(1,3);return{loai:'chon',hinh:veTT({lech:!k}),hoi:`Điểm M có MA = ${a} cm, MB = ${b} cm. M có nằm trên đường trung trực của AB không?`,opts:k?['Có: M cách đều A và B','Không','Chưa biết']:['Không: MA ≠ MB','Có','Chưa biết'],sai:['','So sánh MA với MB.','So sánh MA với MB là đủ.'],khen:'Đúng!',ly:QT}};
const DONG=['IA = IB, «MIA» = «MIB» = 90°, MI chung','Nên ΔMIA = ΔMIB (c.g.c)','Suy ra MA = MB'];
const sinhSai=()=>{const L=DONG.slice(),i=R(0,2),S=['IA = MI, «MIA» = «MIB» = 90°, MB chung','Nên ΔMIA = ΔMIB (c.c.c)','Suy ra MA = AB'];L[i]=S[i];
 return{loai:'chu',hinh:veTT(),chu:L,dung:i,sai:L.map((x,j)=>j===i?'':'Dòng này đúng. Tìm dòng sai.'),hoi:'M trên đường trung trực d của AB (d cắt AB tại I). Chứng minh MA = MB. Chạm vào dòng sai.',khen:'Đúng!',ly:DONG.join('; ')+'.'}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hinh:veTT({M:false}),hoi:'Nhớ lại: đường trung trực của AB là đường thẳng thế nào?',opts:['Vuông góc với AB tại trung điểm','Đi qua A','Song song với AB'],sai:['','Không qua A.','Nó cắt AB.'],khen:'Đúng!',ly:'Vuông góc tại trung điểm.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veTT(),hoi:'Lấy M trên d. Gấp giấy theo d thì A trùng B. Đoạn MA trùng với đoạn nào?',opts:['MB','AB','MI'],sai:['','AB nằm ngang, không trùng MA.','MI nằm trên nếp gấp.'],khen:'Đúng! Vậy MA = MB.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:veTT(),hoi:'Không cần gấp giấy: ΔMIA và ΔMIB có IA = IB, góc ở I đều vuông, MI chung. Hai tam giác bằng nhau theo trường hợp nào?',opts:['c.g.c (hai cạnh góc vuông)','c.c.c','g.c.g'],sai:['','Chưa biết MA = MB.','Chỉ có một cặp góc.'],khen:'Đúng! Nên MA = MB.',ly:QT})},
 {pha:1,f:()=>dien([['MB = [0] cm']],[7],{hinh:veTT(),hoi:'M trên trung trực d của AB, MA = 7 cm. MB bằng?',kiem:kSo(7,[]),khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Điểm trên đường trung trực của một đoạn thẳng thì',' hai đầu mút.'],hoi:'Gọi tên tính chất. Điền chỗ trống.',opts:['cách đều','vuông góc với','song song với'],sai:['','Điểm không vuông góc với điểm.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hinh:veTT(),hoi:'Cherry chứng minh MA = MB theo ba bước. Chọn thứ tự đúng.',opts:[DONG.join(' → '),[DONG[1],DONG[0],DONG[2]].join(' → '),[DONG[2],DONG[1],DONG[0]].join(' → ')],sai:['','Nêu điều kiện trước khi kết luận tam giác bằng nhau.','Kết luận để cuối.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhTinh},
 {pha:4,f:sinhNguoc},
 {pha:4,f:sinhChuVi},
 {pha:4,f:sinhSai},
 {pha:4,f:()=>({loai:'chon',hoi:'Ba nhà A, B, C. Cần đặt giếng nước cách đều A và B. Đặt ở đâu?',opts:['Trên đường trung trực của AB','Tại trung điểm của AC','Trên đường thẳng AB, ngoài đoạn AB'],sai:['','Không chắc cách đều A và B.','Ngoài đoạn AB thì gần một nhà hơn.'],khen:'Đúng! Mọi điểm trên trung trực đều được.',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Thấy điểm trên trung trực: viết ngay MA =',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['MB','AB','MI'],sai:['','AB là đoạn thẳng gốc.','MI là khoảng cách đến AB.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhTinh},{pha:5,f:sinhNguoc}];
const SAO=[{pha:6,f:sinhTinh},{pha:6,f:sinhChuVi},{pha:6,f:sinhNguoc},{pha:6,f:sinhSai}];
