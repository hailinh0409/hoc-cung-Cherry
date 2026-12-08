const QT='Tính giá trị biểu thức đại số: **thay** mỗi biến bằng số đã cho (số âm thì đặt trong **ngoặc**), rồi tính đúng thứ tự: lũy thừa → nhân, chia → cộng, trừ.';
const sinh1=()=>{const a=R(2,5),b=pick([-5,-3,-1,1,2,4,7]),x=pick([-3,-2,-1,2,3,4]),v=a*x+b;return dien([[`Giá trị = [0]`]],[v],{hoi:`Tính giá trị của ${a}x ${b<0?'− '+(-b):'+ '+b} khi x = ${x<0?MINUS+(-x):x}.`,kiem:kSo(v,[[a*Math.abs(x)+b,'Xem lại dấu của x.']]),khen:'Đúng!',ly:`${a} · ${ngS(x)} ${b<0?'− '+(-b):'+ '+b} = ${v}.`})};
const sinh2=()=>{const x=pick([-3,-2,-1,2,3]),b=R(1,5),c=R(-4,6),v=x*x-b*x+c;return dien([['Giá trị = [0]']],[v],{hoi:`Tính x² − ${b}x ${c<0?'− '+(-c):'+ '+c} khi x = ${x<0?MINUS+(-x):x}.`,kiem:kSo(v,[[-x*x-b*x+c,'(−a)² là số dương.']]),khen:'Đúng!',ly:`${ngS(x)}² − ${b} · ${ngS(x)} ${c<0?'− '+(-c):'+ '+c} = ${v}.`})};
const sinh3=()=>{const x=R(-3,4),y=R(-3,4),v=2*x*y-y;return dien([['Giá trị = [0]']],[v],{hoi:`Tính 2xy − y khi x = ${x<0?MINUS+(-x):x}, y = ${y<0?MINUS+(-y):y}.`,kiem:kSo(v,[]),khen:'Đúng!',ly:`2 · ${ngS(x)} · ${ngS(y)} − ${ngS(y)} = ${v}.`})};
const DAY=[
 {pha:0,f:()=>dien([['(−3)² = [0]']],[9],{hoi:'Nhớ lại: tính (−3)².',kiem:kSo(9,[[-9,'(−3)·(−3) là số dương.']]),khen:'Đúng!',ly:'9.'})},
 {pha:1,f:()=>dien([['2 · 7 + 3 = [0]']],[17],{hoi:'Biểu thức 2x + 3. Thay x = 7 được 2 · 7 + 3. Tính.',kiem:kSo(17,[]),khen:'Đúng! Đó là **giá trị** của biểu thức khi x = 7.',ly:QT})},
 {pha:1,f:()=>dien([['2 · (−4) + 3 = [0]']],[-5],{hoi:'Thay x = −4 vào 2x + 3. Số âm đặt trong ngoặc.',kiem:kSo(-5,[[11,'2·(−4) = −8.']]),khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Thay số âm vào biểu thức, nhớ đặt trong',' .'],hoi:'Gọi tên. Điền chỗ trống.',opts:['ngoặc','phân số','căn'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>dien([['(−2)² − 3 · (−2) + 1 = [0]']],[11],{hoi:'Cherry tính x² − 3x + 1 tại x = −2: lũy thừa trước, rồi nhân, rồi cộng trừ.',kiem:kSo(11,[[-1,'(−2)² = 4; −3·(−2) = +6.']]),khen:'Đúng!',ly:'4 + 6 + 1 = 11.'})},
 {pha:4,f:sinh1},
 {pha:4,f:sinh2},
 {pha:4,f:sinh3},
 {pha:4,f:()=>({loai:'chon',hoi:'Tính x² khi x = −5. Minh viết −5² = −25. Minh sai ở đâu?',opts:['Thiếu ngoặc: (−5)² = 25','Không sai','Bằng 10'],sai:['','Bình phương số âm ra số dương.','Không phải nhân 2.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Thứ tự tính: lũy thừa → nhân, chia →',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['cộng, trừ','ngoặc','lũy thừa'],sai:['','Ngoặc làm trước tiên.','Đã làm đầu tiên.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinh1},{pha:5,f:sinh2}];
const SAO=[{pha:6,f:sinh1},{pha:6,f:sinh2},{pha:6,f:sinh3},{pha:6,f:sinh2}];
