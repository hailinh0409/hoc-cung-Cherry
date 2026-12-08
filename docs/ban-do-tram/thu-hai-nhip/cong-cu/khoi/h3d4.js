const QT='Ba đường phân giác của tam giác cùng đi qua một điểm I. **I cách đều ba cạnh** của tam giác.';
const hinhI=()=>{const P=TA,I=tamNoi(P),E=r1(chanVG(I,P.A,P.B)),F=r1(chanVG(I,P.A,P.C)),K=r1(chanVG(I,P.B,P.C));
 const v=(H,Q)=>{const d1=huong(H,I),d2=huong(H,Q),x=(d2-d1+360)%360;return vuong(H,x<180?d1:d2,7)};
 return veDB({P,diem:[[I,'I']],dhuong:308,them:['A','B','C'].map(X=>`<path class="ln" d="M${P[X]}L${I}"/>`).join('')+[E,F,K].map(H=>`<path class="ln" d="M${I}L${H}" stroke-dasharray="4 3"/>`).join('')+v(E,P.A)+v(F,P.C)+v(K,P.C)+chuO(E,13,150,'E')+chuO(F,13,30,'F')+chuO(K,13,270,'K')})};
const sinhDeu=()=>{const x=R(2,9),c=pick([['IK','IE'],['IE','IF'],['IF','IK']]);return dien([[`${c[1]} = [0] cm`]],[x],{hinh:hinhI(),hoi:`I là giao ba phân giác ΔABC; E, F, K là chân đường vuông góc từ I. Biết ${c[0]} = ${x} cm. Tính ${c[1]}.`,kiem:kSo(x,[]),khen:'Đúng!',ly:QT})};
const sinhGoc=()=>{let b,c;do{b=R(20,40)*2;c=R(15,40)*2}while(b+c>150);const k=pick([0,1]);const v=k?b/2:180-(b+c)/2;
 return dien([[k?'«IBC» = [0]°':'«BIC» = [0]°']],[v],{hinh:veDB({duong:[['pg','B'],['pg','C']],diem:[[tamNoi(TA),'I']],dhuong:90}),hoi:`ΔABC có «B» = ${b}°, «C» = ${c}°. I là giao hai phân giác của góc B và C. Tính ${k?'«IBC»':'«BIC»'}.`,kiem:kSo(v,[[180-b-c,'Đó là «A».']],k?'BI chia đôi «B».':`Tính «IBC» = ${b/2}°, «ICB» = ${c/2}° rồi dùng tổng ba góc ΔIBC.`),khen:'Đúng!',ly:k?`«IBC» = ${b}° : 2 = ${b/2}°.`:`«BIC» = 180° − ${b/2}° − ${c/2}° = ${v}°.`})};
const sinhChon=()=>{const k=pick([0,1]);return{loai:'chon',hoi:k?'Muốn tìm điểm bên trong tam giác **cách đều ba cạnh**, ta vẽ giao của ba đường nào?':'Giao điểm I của ba đường phân giác có tính chất gì?',opts:k?['Ba đường phân giác','Ba đường trung tuyến','Ba đường cao']:['Cách đều ba cạnh','Cách đều ba đỉnh','Là trung điểm một cạnh'],sai:['','Giao trung tuyến là trọng tâm.','Giao ba đường cao là trực tâm.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: điểm nằm trên tia phân giác của một góc thì?',opts:['Cách đều hai cạnh của góc','Cách đều hai đầu mút','Nằm ngoài góc'],sai:['','Đó là trung trực.','Không phải.'],khen:'Đúng!',ly:'Cách đều hai cạnh của góc.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veDB({duong:[['pg','A'],['pg','B'],['pg','C']],diem:[[tamNoi(TA),'I']],dhuong:300}),hoi:'Vẽ đủ ba phân giác: chúng có cùng đi qua một điểm không?',opts:['Có, cùng đi qua I','Không bao giờ','Chỉ với tam giác đều'],sai:['','Nhìn hình.','Mọi tam giác đều vậy.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:hinhI(),hoi:'I nằm trên phân giác góc B nên IE = IK; nằm trên phân giác góc C nên IK = IF. Vậy?',opts:['IE = IF = IK','IE > IK','IA = IB = IC'],sai:['','Bằng nhau.','Đó là chuyện khác.'],khen:'Đúng! I cách đều ba cạnh.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Giao ba đường phân giác cách đều ba',' của tam giác.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['cạnh','đỉnh','trung điểm'],sai:['','Cách đều ba đỉnh là giao ba trung trực.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhDeu},
 {pha:4,f:sinhChon},
 {pha:4,f:sinhGoc},
 {pha:4,f:sinhDeu},
 {pha:4,f:sinhGoc},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Phân giác cho điểm cách đều',', trung trực cho điểm cách đều đỉnh.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['cạnh','đỉnh','tâm'],sai:['','Ngược lại.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhDeu},{pha:5,f:sinhGoc}];
const SAO=[{pha:6,f:sinhGoc},{pha:6,f:sinhDeu},{pha:6,f:sinhChon},{pha:6,f:sinhGoc}];
