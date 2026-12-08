const QT='Nhân đơn thức với đa thức: nhân đơn thức với **từng hạng tử** của đa thức rồi cộng các tích. Nhân hai lũy thừa cùng biến thì **cộng số mũ**: xᵐ · xⁿ = xᵐ⁺ⁿ.';
const sinhNhan=()=>{const a=pick([2,3,-2,-3,4,5]),m=R(1,2),q=[R(1,4),hs(),hs()],r=q.map(b=>a*b).concat(Array(m).fill(0)),M=[a,...Array(m).fill(0)],s1=q.map(b=>a*b).concat(Array(m).fill(0));s1[s1.length-1]=a*q[2];const s2=q.map((b,i)=>i===0?a*b:b).concat(Array(m).fill(0));
 return{loai:'chon',hoi:`Tính ${don(a,m)}(${da(q)}).`,opts:[da(r),da(q.map(b=>a*b)),da(s2)].filter((x,i,A)=>A.indexOf(x)===i),sai:['','Quên nhân thêm '+('x'+MU(m))+' vào từng hạng tử (cộng số mũ).','Phải nhân với **mọi** hạng tử.'],khen:'Đúng!',ly:`${da(r)}.`}};
const sinhMu=()=>{const m=R(1,4),n=R(1,4),a=R(2,5),b=R(2,5);return dien([[`${a}x${MU(m)} · ${b}x${MU(n)} = [0]x mũ [1]`]],[a*b,m+n],{hoi:'Nhân hai đơn thức.',kiem:v=>v[0]==a*b&&v[1]==m+n?'':v[1]==m*n?'Cộng số mũ, không nhân.':'Nhân hệ số, cộng số mũ.',khen:'Đúng!',ly:`${a*b}x${SUP(m+n)}.`})};
const sinhHS=()=>{const a=R(2,5),b=R(1,6),c=R(1,6);return dien([[`${a}x(x² − ${b}x + ${c}) = ${a}x³ − [0]x² + [1]x`]],[a*b,a*c],{hoi:'Điền hệ số còn thiếu.',kiem:v=>v[0]==a*b&&v[1]==a*c?'':`${a}x · ${b}x = ${a*b}x²; ${a}x · ${c} = ${a*c}x.`,khen:'Đúng!',ly:QT})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: x² · x³ = ?',opts:['x⁵','x⁶','2x⁵'],sai:['','Cộng số mũ, không nhân.','Không có hệ số 2.'],khen:'Đúng!',ly:'x⁵.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Nhớ: 3 · (10 + 2) = 3 · 10 + 3 · 2. Tương tự 2x(x + 5) = ?',opts:['2x² + 10x','2x² + 5','2x + 10x'],sai:['','Nhân cả 5 với 2x.','2x · x = 2x².'],khen:'Đúng! Nhân với **từng hạng tử**.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'−3x(x² − 4) = ?',opts:['−3x³ + 12x','−3x³ − 12x','3x³ + 12x'],sai:['','(−3x)·(−4) = +12x.','(−3x)·x² = −3x³.'],khen:'Đúng! Nhớ quy tắc dấu.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Nhân đơn thức với đa thức: nhân với',' hạng tử.'],hoi:'Gọi tên quy tắc. Điền chỗ trống.',opts:['từng','hạng tử đầu','hạng tử cuối'],sai:['','Nhân hết.','Nhân hết.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhHS},
 {pha:4,f:sinhNhan},
 {pha:4,f:sinhMu},
 {pha:4,f:sinhNhan},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh tính 4x(x − 2) = 4x² − 2. Minh sai ở đâu?',opts:['Quên nhân −2 với 4x: đúng là 4x² − 8x','Không sai','Bằng 4x − 8'],sai:['','Phải nhân mọi hạng tử.','4x · x = 4x².'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Vẽ',' từ đơn thức tới từng hạng tử để không sót.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['mũi tên','hình tròn','ngôi sao'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhNhan},{pha:5,f:sinhMu}];
const SAO=[{pha:6,f:sinhNhan},{pha:6,f:sinhHS},{pha:6,f:sinhMu},{pha:6,f:sinhNhan}];
