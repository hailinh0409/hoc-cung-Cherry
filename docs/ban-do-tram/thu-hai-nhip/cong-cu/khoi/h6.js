const QT='Vẽ đường thẳng b đi qua M và song song với a bằng ê ke: (1) đặt một cạnh góc vuông của ê ke trùng a, trượt ê ke tới khi cạnh góc vuông kia đi qua M, vẽ đường thẳng c vuông góc a; (2) đặt ê ke để một cạnh góc vuông trùng c, cạnh kia đi qua M, vẽ đường thẳng b. Khi đó b ∥ a vì a, b tạo với c hai góc đồng vị bằng 90°.';
const M=[150,60];
const veMa=(o={})=>{let s=dt([150,150],0,135)+chu([288,138],'a')+cham(M)+chu([M[0]-16,M[1]-14],'M');if(o.c)s+=dt([150,105],90,95)+chu([162,18],'c')+vuong([150,150],0)+'';if(o.b)s+=dt(M,0,135)+chu([288,48],'b')+vuong(M,0);return svgH(s,190)};
const B=['Đặt cạnh góc vuông của ê ke trùng a, trượt tới M, vẽ c ⊥ a','Đặt cạnh góc vuông của ê ke trùng c, cạnh kia qua M, vẽ b','Kết luận b ∥ a'];
const sinhBuoc=()=>{const k=R(0,2);return{loai:'chon',hinh:veMa({c:k>0,b:k>1}),hoi:k?`Đã làm: ${B.slice(0,k).join('; ')}. Bước tiếp theo?`:'Bước đầu tiên để vẽ b qua M song song với a?',opts:[B[k],B[(k+1)%3],'Nối M với một điểm bất kì trên a'],sai:['','Làm theo thứ tự: vuông góc với a trước, rồi vuông góc với c.','Đường nối đó thường cắt a, không song song.'],khen:'Đúng!',ly:QT}};
const sinhChu=()=>{const k=pick([0,1]),L=B.slice();L[k]=k===0?'Đặt thước thẳng qua M, vẽ một đường bất kì cắt a':'Đặt ê ke vẽ b qua M vuông góc với a';
 return{loai:'chu',hinh:veMa({c:1}),chu:L,dung:k,sai:L.map((x,i)=>i===k?'':'Dòng này đúng. Tìm dòng sai khác.'),hoi:'Bạn Minh ghi các bước vẽ b qua M song song a. Chạm vào **dòng sai**.',khen:'Đúng! '+(k===0?'Đường c phải **vuông góc** với a.':'b phải vuông góc với **c**, không phải với a.'),ly:B.join('; ')+'.'}};
const sinhGoc=()=>dien([['Góc tạo bởi b và c tại M: [0]°']],[90],{hinh:veMa({c:1,b:1}),hoi:'Vẽ xong, b và c tạo với nhau góc bao nhiêu độ?',kiem:kSo(90,[[180,'b ⊥ c nên là góc vuông.']]),khen:'Đúng! a và b cùng tạo với c góc 90° ở vị trí đồng vị.',ly:'90°.'});
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: hai đường thẳng song song là hai đường thẳng',opts:['không có điểm chung','cắt nhau tại một điểm','vuông góc với nhau'],sai:['','Cắt nhau thì có điểm chung.','Vuông góc thì cắt nhau.'],khen:'Đúng! Và có dấu hiệu: hai góc đồng vị bằng nhau thì song song.',ly:'Không có điểm chung.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veMa(),hoi:'Muốn vẽ b qua M song song với a. Ê ke có một **góc vuông**. Ta dùng góc vuông đó vẽ gì trước?',opts:['Đường thẳng c qua M vuông góc với a','Đường thẳng b ngay','Đường thẳng qua M cắt a tùy ý'],sai:['','Chưa có gì để so góc với a.','Góc tùy ý thì khó làm hai góc đồng vị bằng nhau.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:veMa({c:1}),hoi:'Đã có c ⊥ a. Giờ vẽ b qua M thế nào?',opts:['Vuông góc với c','Vuông góc với a','Trùng với c'],sai:['','Qua M chỉ vẽ được c vuông góc a; b phải khác c.','b phải khác c.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:sinhGoc},
 {pha:2,f:()=>({loai:'meo',mau:['a và b cùng vuông góc với c nên tạo với c hai góc',' bằng 90°, do đó a ∥ b.'],hoi:'Gọi tên lí do. Điền chỗ trống.',opts:['đồng vị','kề bù','đối đỉnh'],sai:['','Kề bù ở cùng một đỉnh.','Đối đỉnh ở cùng một đỉnh.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hinh:veMa({c:1,b:1}),hoi:'Cherry đã vẽ xong b. Kết luận nào đúng?',opts:['b ∥ a','b ⊥ a','b cắt a'],sai:['','b ⊥ c, không vuông góc a.','Hai góc đồng vị bằng nhau nên không cắt.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhBuoc},
 {pha:4,f:sinhChu},
 {pha:4,f:()=>({loai:'chon',hoi:'Bạn Minh vẽ b qua M "trông có vẻ song song" bằng thước thẳng, không dùng ê ke. Cách đó sai ở đâu?',opts:['Không chắc b ∥ a, vì không tạo được góc bằng nhau','Không sai gì','Phải vẽ b đi qua a'],sai:['','Nhìn bằng mắt dễ lệch.','b song song a thì không đi qua a.'],khen:'Đúng! Ê ke giúp tạo hai góc đồng vị bằng 90°.',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Vẽ song song bằng ê ke: vuông góc',' lần.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['hai','một','ba'],sai:['','Một lần chỉ được đường c.','Hai lần là đủ.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhBuoc},{pha:5,f:sinhChu}];
const SAO=[{pha:6,f:sinhBuoc},{pha:6,f:sinhChu},{pha:6,f:sinhGoc},{pha:6,f:sinhBuoc}];
