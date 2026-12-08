const QT='Trừ đa thức: P − Q = P + (−Q). Bỏ ngoặc có dấu trừ đằng trước thì **đổi dấu mọi hạng tử** trong ngoặc, rồi thu gọn các hạng tử cùng bậc.';
const sinhTru=()=>{const p=[R(1,5),hs(),hs()],q=[R(1,5),hs(),hs()],r=truDa(p,q),s1=congDa(p,q),s2=[p[0]-q[0],p[1]+q[1],p[2]-q[2]];return{loai:'chon',hoi:`Tính (${da(p)}) − (${da(q)}).`,opts:[da(gonDa(r)),da(gonDa(s1)),da(gonDa(s2))].filter((x,i,A)=>A.indexOf(x)===i),sai:['','Đổi dấu **mọi** hạng tử của đa thức trừ.','Đổi dấu **mọi** hạng tử của đa thức trừ.'],khen:'Đúng!',ly:`${da(gonDa(r))}.`}};
const sinhBo=()=>{const q=[R(2,5),hs(),hs()];return{loai:'chon',hoi:`Bỏ ngoặc: −(${da(q)}) = ?`,opts:[da(q.map(a=>-a)),da([-q[0],q[1],q[2]]),da(q)],sai:['','Chỉ đổi dấu hạng tử đầu là chưa đủ.','Chưa đổi dấu.'],khen:'Đúng!',ly:QT}};
const sinhHS=()=>{const a=R(2,9),b=R(-6,6);return dien([[`(${a}x + 1) − (${b<0?MINUS+(-b):b}x − 3) = [0]x + [1]`]],[a-b,4],{hoi:'Điền hệ số sau khi trừ.',kiem:v=>v[0]==a-b&&v[1]==4?'':`Hệ số x: ${a} − ${ngS(b)}; số: 1 − (−3).`,khen:'Đúng!',ly:`${a-b}x + 4.`})};
const DAY=[
 {pha:0,f:()=>dien([['7 − (−3) = [0]']],[10],{hoi:'Nhớ lại: tính.',kiem:kSo(10,[[4,'Trừ số âm là cộng.']]),khen:'Đúng!',ly:'10.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'−(2x − 5) bỏ ngoặc thành gì?',opts:['−2x + 5','−2x − 5','2x − 5'],sai:['','Đổi dấu cả −5 thành +5.','Chưa đổi dấu.'],khen:'Đúng! Dấu trừ trước ngoặc đổi dấu **mọi** hạng tử.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'(3x + 4) − (2x − 5) = 3x + 4 − 2x + 5. Thu gọn?',opts:['x + 9','x − 1','5x + 9'],sai:['','4 + 5 = 9.','3x − 2x = x.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Bỏ ngoặc có dấu trừ đằng trước: đổi dấu',' hạng tử trong ngoặc.'],hoi:'Gọi tên quy tắc. Điền chỗ trống.',opts:['mọi','hạng tử đầu','hạng tử cuối'],sai:['','Đổi hết.','Đổi hết.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhHS},
 {pha:4,f:sinhTru},
 {pha:4,f:sinhBo},
 {pha:4,f:sinhTru},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh tính (x² + 2x) − (x² − 3x) = 2x − 3x = −x. Minh sai ở đâu?',opts:['Quên đổi dấu −3x thành +3x: đúng là 5x','Không sai','Bằng 2x²'],sai:['','−(−3x) = +3x.','x² − x² = 0.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Trừ đa thức: viết lại đa thức trừ với',' đã đổi rồi cộng.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['mọi dấu','một dấu','hệ số'],sai:['','Đổi hết.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhTru},{pha:5,f:sinhBo}];
const SAO=[{pha:6,f:sinhTru},{pha:6,f:sinhHS},{pha:6,f:sinhBo},{pha:6,f:sinhTru}];
