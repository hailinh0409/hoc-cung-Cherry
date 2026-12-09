const QT='Chia đa thức cho đơn thức: chia **từng hạng tử** của đa thức cho đơn thức rồi cộng các kết quả. (Mỗi hạng tử phải chia hết cho đơn thức.)';
const sinhChia=()=>{const b=pick([2,3,-2,-3]),q=[R(1,4),hs(),hs()],n=1,p=nhanDa(q,[b,0]),s1=q.slice();s1[2]=p[3]/1;return{loai:'chon',hoi:`Tính (${da(p)}) : ${don(b,1)}.`,opts:[da(q),da([q[0],q[1],p[3]].map((v,i)=>i===2?b*q[2]:v)),da(q.map(v=>-v))].filter((x,i,A)=>A.indexOf(x)===i),sai:['','Hạng tử cuối cũng phải chia.','Xem lại dấu khi chia cho '+b+'x.'],khen:'Đúng!',ly:`${da(q)}.`}};
const sinhHS=()=>{const a=R(2,5),b=R(1,6),c=R(1,6);return dien([[`(${a*2}x³ − ${b*2}x² + ${c*2}x) : 2x = ${a}x² − [0]x + [1]`]],[b,c],{hoi:'Điền hệ số của thương.',kiem:v=>v[0]==b&&v[1]==c?'':'Chia từng hạng tử cho 2x.',khen:'Đúng!',ly:QT})};
const sinhGT=()=>{const x=pick([-2,2,3,5]),a=R(1,4),b=R(1,5);return dien([['Giá trị = [0]']],[a*x+b],{hoi:`Tính giá trị của (${a*3}x² + ${b*3}x) : 3x tại x = ${x<0?MINUS+(-x):x}. (Chia trước rồi thay số.)`,kiem:kSo(a*x+b,[]),khen:'Đúng!',ly:`Thương ${a===1?'':a}x + ${b}; thay x = ${x}: ${a*x+b}.`})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: 8x³ : 2x = ?',opts:['4x²','4x³','6x²'],sai:['','Trừ số mũ.','Chia hệ số.'],khen:'Đúng!',ly:'4x².'})},
 {pha:1,f:()=>({loai:'chon',hinh:MH.keoBanh(24,12,6),hoi:'Chia 24 cái kẹo và 12 cái bánh cho 6 bạn: mỗi bạn 4 kẹo, 2 bánh. Tương tự (24x² + 12x) : 6x = ?',opts:['4x + 2','4x² + 2x','4x + 12x'],sai:['','Chia cả phần biến.','Hạng tử 12x cũng phải chia.'],khen:'Đúng! Chia **từng hạng tử**.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'(6x³ − 9x²) : (−3x²) = ?',opts:['−2x + 3','2x − 3','−2x − 3'],sai:['','Chia cho số âm thì đổi dấu.','(−9x²) : (−3x²) = +3.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Chia đa thức cho đơn thức: chia',' hạng tử.'],hoi:'Gọi tên quy tắc. Điền chỗ trống.',opts:['từng','hạng tử đầu','hệ số'],sai:['','Chia hết.','Chia cả phần biến.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhHS},
 {pha:4,f:sinhChia},
 {pha:4,f:sinhGT},
 {pha:4,f:sinhChia},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh tính (10x² + 5x) : 5x = 2x. Minh sai ở đâu?',opts:['Quên chia 5x : 5x = 1: đúng là 2x + 1','Không sai','Bằng 2x + 5x'],sai:['','Mọi hạng tử đều chia.','5x : 5x = 1.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Kiểm tra: nhân thương với đơn thức chia phải được',' bị chia.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['đa thức','số 0','đơn thức'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhChia},{pha:5,f:sinhHS}];
const SAO=[{pha:6,f:sinhChia},{pha:6,f:sinhGT},{pha:6,f:sinhHS},{pha:6,f:sinhChia}];
