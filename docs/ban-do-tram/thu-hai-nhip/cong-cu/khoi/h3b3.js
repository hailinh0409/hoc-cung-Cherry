const QT='**Khoảng cách** từ điểm A đến đường thẳng d là độ dài đường vuông góc AH kẻ từ A tới d. Nếu A nằm trên d thì khoảng cách bằng 0.';
const sinhKC=()=>{const [A,H,B]=pick([['A','H','B'],['M','K','P'],['S','I','E'],['D','K','F'],['T','H','U']]),h=R(3,9),b=h+R(1,5),tr=pick([0,1]);
 return dien([[`Khoảng cách từ ${A} đến d = [0] cm`]],[h],{hinh:veVX({ax:tr?190:120,ten:{A,H},diem:[[B,tr?60:240]],so:{H:String(h),[B]:String(b)}}),hoi:`${A}${H} ⊥ d, ${A}${H} = ${h} cm, ${A}${B} = ${b} cm. Khoảng cách từ ${A} đến d là?`,kiem:kSo(h,[[b,`${A}${B} là đường xiên, không phải khoảng cách.`]],'Lấy độ dài đường vuông góc.'),khen:'Đúng!',ly:QT})};
const hcn=(x,y)=>svgH(`<path class="ln" d="M50 40H250V165H50Z"/>`+vuong([50,165],0,10)+vuong([250,165],90,10)+vuong([250,40],180,10)+vuong([50,40],270,10)+chu([38,30],'A')+chu([262,30],'B')+chu([262,178],'C')+chu([38,178],'D')+chu([150,28],x+' cm',{cls:'sd'})+chu([272,103],y+' cm',{cls:'sd'}),195);
const sinhHCN=()=>{const x=R(6,12),y=R(3,x-1),k=pick([0,1]),Q=k?['đường thẳng BC',x,'AB ⊥ BC nên lấy AB.',y]:['đường thẳng CD',y,'AD ⊥ CD nên lấy AD.',x];
 return dien([[`Khoảng cách = [0] cm`]],[Q[1]],{hinh:hcn(x,y),hoi:`Hình chữ nhật ABCD có AB = ${x} cm, BC = ${y} cm. Khoảng cách từ A đến ${Q[0]} là?`,kiem:kSo(Q[1],[[Q[3],'Xem lại: cạnh nào vuông góc với '+Q[0]+'?']],Q[2]),khen:'Đúng!',ly:Q[2]})};
const tgv=(x,y)=>svgH(`<path class="ln" d="M60 165L60 40L250 165Z" stroke-linejoin="round"/>`+vuong([60,165],0,11)+chu([46,178],'A')+chu([46,34],'B')+chu([262,176],'C')+chu([42,103],x,{cls:'sd'})+chu([155,180],y,{cls:'sd'}),195);
const sinhTGV=()=>{const x=R(3,8),y=R(4,10),k=pick([0,1]);const Q=k?['B','AC',x,y]:['C','AB',y,x];
 return dien([[`Khoảng cách = [0] cm`]],[Q[2]],{hinh:tgv(x,y),hoi:`ΔABC vuông tại A, AB = ${x} cm, AC = ${y} cm. Khoảng cách từ ${Q[0]} đến đường thẳng ${Q[1]} là?`,kiem:kSo(Q[2],[[Q[3],'Đoạn này nằm trên '+Q[1]+'.']],'Tìm đoạn vuông góc với '+Q[1]+'.'),khen:'Đúng!',ly:`${Q[0]}A ⊥ ${Q[1]} nên khoảng cách là ${Q[0]}A = ${Q[2]} cm.`})};
const sinhChon=()=>{const [A,H,B]=pick([['A','H','B'],['M','K','P'],['S','I','E'],['T','H','U']]);return{loai:'chon',hinh:veVX({ax:130,ten:{A,H},diem:[[B,240]]}),hoi:`Khoảng cách từ ${A} đến d là độ dài đoạn nào?`,opts:[A+H,A+B,H+B],sai:['',A+B+' là đường xiên.',H+B+' nằm trên d.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: trong các đoạn từ A tới d, đoạn nào ngắn nhất?',opts:['Đường vuông góc','Đường xiên','Không có'],sai:['','Đường xiên dài hơn.','Có chứ.'],khen:'Đúng!',ly:'Đường vuông góc ngắn nhất.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veVX({ax:130,diem:[['B',240]],so:{H:'3',B:'5'}}),hoi:'Khoảng cách từ A đến d là độ dài đoạn ngắn nhất từ A tới d. Đó là đoạn nào?',opts:['AH','AB','HB'],sai:['','AB là đường xiên.','HB nằm trên d.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>dien([['Khoảng cách từ A đến d = [0] cm']],[3],{hinh:veVX({ax:130,diem:[['B',240]],so:{H:'3',B:'5'}}),hoi:'Vậy khoảng cách bằng bao nhiêu?',kiem:kSo(3,[[5,'5 cm là AB, đường xiên.']]),khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Khoảng cách từ A tới d là độ dài',' AH.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['đường vuông góc','đường xiên','hình chiếu'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhKC},
 {pha:4,f:sinhChon},
 {pha:4,f:sinhHCN},
 {pha:4,f:sinhTGV},
 {pha:4,f:()=>({loai:'chon',hoi:'Điểm M nằm trên đường thẳng d. Khoảng cách từ M đến d bằng?',opts:['0','1','Không tính được'],sai:['','M nằm ngay trên d.','Tính được.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Tìm khoảng cách: tìm đoạn',' với đường thẳng rồi lấy độ dài.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['vuông góc','song song','xiên'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhKC},{pha:5,f:sinhHCN}];
const SAO=[{pha:6,f:sinhKC},{pha:6,f:sinhTGV},{pha:6,f:sinhHCN},{pha:6,f:sinhKC}];
