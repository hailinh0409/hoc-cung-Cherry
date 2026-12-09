const QT='Điểm nằm trên đường trung trực của một đoạn thẳng thì **cách đều hai đầu mút** của đoạn thẳng đó. Ngược lại, điểm cách đều hai đầu mút thì nằm trên đường trung trực.';
const sinhTinh=()=>{const v=R(4,15),k=pick([0,1]);return dien([[`M${k?'A':'B'} = [0] cm`]],[v],{hinh:veTT(),hoi:`M nằm trên đường trung trực d của AB, M${k?'B':'A'} = ${v} cm. Tính M${k?'A':'B'}.`,kiem:kSo(v,[],'Điểm trên trung trực cách đều A và B.'),khen:'Đúng!',ly:`MA = MB = ${v} cm.`})};
const sinhChuVi=()=>{const a=R(5,12),b=R(4,a+a-2);return dien([['Chu vi ΔMAB = [0] cm']],[2*a+b],{hinh:veTT(),hoi:`M nằm trên đường trung trực của AB, MA = ${a} cm, AB = ${b} cm. Tính chu vi ΔMAB.`,kiem:kSo(2*a+b,[[a+b,'MB = MA, cộng cả MB.']]),khen:'Đúng!',ly:`MA + MB + AB = ${a} + ${a} + ${b} = ${2*a+b} cm.`})};
const sinhNguoc=()=>{const k=pick([0,1]),a=R(4,10),b=k?a:a+R(1,3);return{loai:'chon',hinh:veTT({lech:!k}),hoi:`Điểm M có MA = ${a} cm, MB = ${b} cm. M có nằm trên đường trung trực của AB không?`,opts:k?['Có: M cách đều A và B','Không','Chưa biết']:['Không: MA ≠ MB','Có','Chưa biết'],sai:['','So sánh MA với MB.','So sánh MA với MB là đủ.'],khen:'Đúng!',ly:QT}};
const DONG=['IA = IB, «MIA» = «MIB» = 90°, MI chung','Nên ΔMIA = ΔMIB (c.g.c)','Suy ra MA = MB'];
const sinhSai=()=>{const L=DONG.slice(),i=R(0,2),S=['IA = MI, «MIA» = «MIB» = 90°, MB chung','Nên ΔMIA = ΔMIB (c.c.c)','Suy ra MA = AB'];L[i]=S[i];
 return{loai:'chu',hinh:veTT(),chu:L,dung:i,sai:L.map((x,j)=>j===i?'':'Dòng này đúng. Tìm dòng sai.'),hoi:'M trên đường trung trực d của AB (d cắt AB tại I). Chứng minh MA = MB. Chạm vào dòng sai.',khen:'Đúng!',ly:DONG.join('; ')+'.'}};
const sinhKhay=()=>{const T=[];const a=R(4,9),b=R(5,10);T.push([`MA = ${a} cm, MB = ${a} cm`,0]);T.push([`NA = ${b} cm, NB = ${b} cm`,0]);T.push([`PA = ${a} cm, PB = ${a+R(1,3)} cm`,1]);T.push([`QA = ${b+2} cm, QB = ${b} cm`,1]);
 return{loai:'khay',hoi:'Mỗi thẻ cho khoảng cách từ một điểm tới A và B. Kéo thẻ vào đúng ô.',nhom:['Nằm trên trung trực d','Không nằm trên d'],the:mix(T),meo:'Điểm nằm trên trung trực khi và chỉ khi nó cách đều A và B.',khen:'Đúng hết!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hinh:veTT({M:false}),hoi:'Nhớ lại: đường trung trực d của AB là đường thẳng thế nào?',opts:['Vuông góc với AB tại trung điểm','Đi qua A và vuông góc với AB','Song song với AB'],sai:['','Đường trung trực đi qua trung điểm, không qua A.','Đường trung trực cắt AB.'],khen:'Đúng!',ly:'Vuông góc tại trung điểm.'})},
 {pha:1,f:()=>dien([['Giếng cách mỗi nhà [0] m']],[40],{hinh:MH.haiNha({kc:'80 m'}),hoi:'Hai nhà cách nhau 80 m, cần đào giếng cách đều hai nhà. Đặt ở chính giữa thì cách mỗi nhà mấy mét?',kiem:kSo(40,[[80,'Giếng ở chính giữa, chia đôi 80 m.']]),khen:'Đúng! Nhưng chỗ chính giữa là ruộng. Còn chỗ nào khác cũng cách đều hai nhà không? Ta sẽ trả lời ở cuối trạm.',ly:'80 : 2 = 40 m.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veTT(),hoi:'Lấy điểm M trên d. Gấp giấy theo d thì A trùng B. Đoạn MA trùng với đoạn nào?',opts:['MB','AB','MI'],sai:['','AB nằm ngang, không trùng MA.','MI nằm trên nếp gấp.'],khen:'Đúng! Hai đoạn trùng nhau nên **MA = MB**.',ly:'MA trùng MB.'})},
 {pha:1,f:()=>dien([['MB = [0] cm']],[7],{hinh:veTT(),hoi:'Đo được MA = 7 cm. Theo điều vừa thấy, MB dài bao nhiêu?',kiem:kSo(7,[]),khen:'Đúng! Điểm trên đường trung trực **cách đều** hai đầu mút A, B.',ly:'MB = MA = 7 cm.'})},
 {pha:2,f:()=>({loai:'the',tieu:'Tính chất',hinh2:veTT(),hoi:'Đọc kĩ thẻ này nhé.',noi:'• Điểm nằm trên đường trung trực của AB thì **cách đều** A và B: M ∈ d thì MA = MB.\n• Ngược lại, điểm **cách đều** A và B thì nằm trên đường trung trực của AB.'})},
 {pha:2,f:sinhNguoc},
 {pha:2,f:sinhKhay},
 {pha:3,f:()=>({loai:'sx',hinh:veTT().replace('<svg','<svg style="max-height:160px"'),hoi:'Xem mẫu: vì sao MA = MB? (d cắt AB tại I). Xếp các bước.',the:DONG,meo:'Nêu đủ ba điều kiện, rồi mới kết luận hai tam giác bằng nhau.',khen:'Đúng! Đó là lí do điểm trên trung trực cách đều A, B.',ly:DONG.join('; ')+'.'})},
 {pha:4,f:sinhTinh},
 {pha:4,f:sinhNguoc},
 {pha:4,f:sinhKhay},
 {pha:4,f:sinhSai},
 {pha:4,f:sinhChuVi},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Thấy điểm M trên trung trực của AB: viết ngay MA =',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['MB','AB','MI'],sai:['','AB là đoạn thẳng gốc.','MI là khoảng cách từ M đến AB.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:()=>({loai:'chon',hinh:MH.haiNha({tt:1,gy:60,noi:1}),hoi:'Trở lại hai nhà A, B: đặt giếng ở đâu thì cách đều hai nhà?',opts:['Bất kì điểm nào trên đường trung trực d của AB','Chỉ tại trung điểm của AB','Trên đường thẳng AB, ngoài đoạn AB'],sai:['','Mọi điểm trên d đều cách đều A, B, không chỉ trung điểm.','Ngoài đoạn AB thì gần một nhà hơn.'],khen:'Đúng! Có thể đặt giếng ở bất kì đâu trên d, tránh được ruộng.',ly:QT})},{pha:5,f:sinhTinh}];
const SAO=[{pha:6,f:sinhTinh},{pha:6,f:sinhChuVi},{pha:6,f:sinhKhay},{pha:6,f:sinhSai}];
