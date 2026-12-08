const QT='Chứng minh định lí là dùng lập luận để từ **giả thiết** suy ra **kết luận**. Mỗi bước phải có **căn cứ**: giả thiết, định nghĩa, tính chất đã biết. Các bước sắp theo thứ tự: điều suy ra ở bước trước được dùng ở bước sau.';
const C=[150,100];
const veCat=p=>svgH(dt(C,p,88)+dt(C,0,130)+chu([22,C[1]+16],'x')+chu([278,C[1]+16],'y')+chuO(C,94,p,'z')+chuO(C,94,p+180,'t')+cham(C)+chuO(C,18,p/2+270+(p>90?-40:40),'O')+cung(C,p,180,{mau:'do',t:'1',r:24})+cung(C,p+180,360,{mau:'lam',t:'2',r:24})+cung(C,0,p,{mau:'vang',t:'3',r:18}),200);
const CM=[['«O1» + «O3» = 180° (kề bù)','«O2» + «O3» = 180° (kề bù)','Suy ra «O1» = «O2»'],
 ['a ⊥ c nên góc đồng vị tại a bằng 90°','b ⊥ c nên góc đồng vị tại b bằng 90°','Hai góc đồng vị bằng nhau nên a ∥ b']];
const sinhSai=()=>{const k=pick([0,1]),L=CM[k].slice(),i=R(0,2),SAI=k===0?['«O1» + «O3» = 90° (kề bù)','«O2» = «O3» (đối đỉnh)','Suy ra «O1» = «O3»']:['a ⊥ c nên a ∥ c','b ⊥ c nên góc đồng vị tại b bằng 180°','Hai góc đồng vị bằng nhau nên a ⊥ b'];L[i]=SAI[i];
 return{loai:'chu',hinh:k===0?veCat(R(55,75)):svgH(dt([150,60],0,130)+dt([150,140],0,130)+dt([150,100],90,90)+vuong([150,60],270)+vuong([150,140],0)+chu([288,48],'a')+chu([288,128],'b')+chu([162,14],'c'),190),chu:L,dung:i,sai:L.map((x,j)=>j===i?'':'Dòng này đúng. Tìm dòng sai.'),hoi:k===0?'Chứng minh hai góc đối đỉnh O1, O2 bằng nhau. Bạn Minh viết sai một dòng. Chạm vào dòng sai.':'Chứng minh a ∥ b khi a ⊥ c, b ⊥ c. Chạm vào dòng sai.',khen:'Đúng!',ly:CM[k].join('; ')+'.'}};
const sinhThuTu=()=>{const k=pick([0,1]),L=CM[k];return{loai:'chon',hinh:k===0?veCat(R(55,75)):'',hoi:'Sắp đúng thứ tự các bước chứng minh:',opts:[L.join(' → '),[L[2],L[0],L[1]].join(' → '),[L[1],L[2],L[0]].join(' → ')],sai:['','Kết luận phải ở **cuối**.','Bước "suy ra" cần cả hai bước kia đứng trước.'],khen:'Đúng!',ly:QT}};
const sinhCanCu=()=>{const t=pick([['«O1» + «O3» = 180°','Hai góc kề bù'],['«O1» = «O2»','Hai góc đối đỉnh'],['a ∥ b','Hai góc đồng vị bằng nhau (dấu hiệu)'],['Góc so le trong bằng nhau','a ∥ b (tính chất)']]),khac=['Hai góc kề bù','Hai góc đối đỉnh','Hai góc đồng vị bằng nhau (dấu hiệu)','a ∥ b (tính chất)'].filter(x=>x!==t[1]);
 return{loai:'chon',hoi:`Bước "${t[0]}" có căn cứ là gì?`,opts:[t[1],...mix(khac).slice(0,2)],sai:['','Không khớp với bước này.','Không khớp với bước này.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: trong "Nếu hai góc đối đỉnh thì chúng bằng nhau", đâu là kết luận?',opts:['Chúng bằng nhau','Hai góc đối đỉnh'],sai:['','Đó là giả thiết.'],khen:'Đúng! Hôm nay ta **chứng minh** kết luận đó.',ly:QT})},
 {pha:1,f:()=>dien([['«O1» + «O3» = [0]°']],[180],{hinh:veCat(65),hoi:'O1 và O3 có chung cạnh Oz, hai cạnh kia là tia đối. Tổng hai góc?',kiem:kSo(180,[[90,'Kề bù: 180°.']]),khen:'Đúng! Căn cứ: hai góc kề bù.',ly:'180°.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veCat(65),hoi:'Tương tự, «O2» + «O3» = 180°. Từ hai đẳng thức, suy ra gì?',opts:['«O1» = «O2»','«O1» = «O3»','«O2» = 90°'],sai:['','Cùng cộng với «O3» ra 180°, nên «O1» và «O2» bằng nhau.','Không có góc vuông.'],khen:'Đúng! Ta vừa chứng minh xong.',ly:'«O1» = 180° − «O3» = «O2».'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Mỗi bước chứng minh cần gì đi kèm?',opts:['Căn cứ: giả thiết hoặc tính chất đã biết','Hình thật đẹp','Đo bằng thước đo góc'],sai:['','Hình chỉ giúp nhìn.','Đo chỉ cho kết quả gần đúng, không phải chứng minh.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Chứng minh là dùng',' để từ giả thiết suy ra kết luận.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['lập luận','thước đo góc','hình vẽ'],sai:['','Đo không phải chứng minh.','Hình chỉ minh họa.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhThuTu},
 {pha:4,f:sinhSai},
 {pha:4,f:sinhCanCu},
 {pha:4,f:()=>({loai:'chon',hoi:'Bạn Minh "chứng minh" hai góc đối đỉnh bằng nhau bằng cách đo được cả hai góc là 65°. Minh sai ở đâu?',opts:['Đo một hình chỉ là kiểm tra, không phải chứng minh cho mọi trường hợp','Minh đúng','Phải đo ba lần'],sai:['','Đo không thay được lập luận.','Đo bao nhiêu lần vẫn không phải chứng minh.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Viết chứng minh: mỗi dòng một điều, kèm căn cứ trong',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['ngoặc','hình','đề bài'],sai:['','Ghi ngay bên cạnh, trong ngoặc.','Ghi ngay bên cạnh, trong ngoặc.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhSai},{pha:5,f:sinhCanCu}];
const SAO=[{pha:6,f:sinhSai},{pha:6,f:sinhCanCu},{pha:6,f:sinhThuTu},{pha:6,f:sinhSai}];
