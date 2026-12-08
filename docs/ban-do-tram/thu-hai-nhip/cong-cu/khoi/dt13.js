const QT='Chia đơn thức cho đơn thức (cùng biến, số mũ của đơn thức bị chia không nhỏ hơn): **chia hệ số cho hệ số**, **trừ số mũ**: xᵐ : xⁿ = xᵐ⁻ⁿ (m ≥ n); x⁰ = 1.';
const sinhChia=()=>{const b=pick([2,3,-2,4,5,-3]),q=pick([2,3,-4,5,6]),m=R(3,7),n=R(1,m),a=b*q;return dien([[`${don(a,m)} : ${don(b,n)} = [0]x mũ [1]`]],[q,m-n],{hoi:'Chia hai đơn thức. (Số mũ 0 thì ghi 0.)',kiem:v=>v[0]==q&&v[1]==m-n?'':v[1]==m+n?'Chia thì **trừ** số mũ.':v[0]==-q?'Xem lại dấu.':'Chia hệ số, trừ số mũ.',khen:'Đúng!',ly:`${q}x${m-n>1?SUP(m-n):m-n===1?'':'⁰ = '+q}.`})};
const sinhCo=()=>{const m=R(1,4),n=R(1,6),co=m>=n;return{loai:'chon',hoi:`Đơn thức 6x${MU(m)} có chia hết cho 2x${MU(n)} không (thương là đơn thức)?`,opts:co?['Có','Không']:['Không','Có'],sai:['',co?`Số mũ ${m} ≥ ${n}.`:`Số mũ ${m} < ${n}: thương sẽ có biến ở mẫu.`],khen:'Đúng!',ly:QT}};
const sinhChon=()=>{const a=R(2,6)*3,m=R(4,7),n=R(1,3);return{loai:'chon',hoi:`${a}x${SUP(m)} : 3x${MU(n)} = ?`,opts:[`${a/3}x${MU(m-n)}`,`${a/3}x${SUP(m+n)}`,`${a-3}x${MU(m-n)}`],sai:['','Chia thì trừ số mũ.','Chia hệ số, không trừ.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: x⁵ : x² = ?',opts:['x³','x⁷','x^(5/2)'],sai:['','Trừ số mũ.','Không chia số mũ.'],khen:'Đúng!',ly:'x³.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'12x⁵ : 4x² : hệ số 12 : 4 = 3; phần biến x⁵ : x² = x³. Kết quả?',opts:['3x³','8x³','3x⁷'],sai:['','Chia 12 : 4.','Trừ số mũ.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'5x³ : x³ = ?',opts:['5','5x','0'],sai:['','x³ : x³ = x⁰ = 1.','Bằng 5 · 1.'],khen:'Đúng! x⁰ = 1.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Chia đơn thức: chia hệ số,',' số mũ.'],hoi:'Gọi tên quy tắc. Điền chỗ trống.',opts:['trừ','cộng','nhân'],sai:['','Cộng là khi nhân.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>dien([['−18x⁶ : 6x⁴ = [0]x mũ [1]']],[-3,2],{hoi:'Cherry chia: hệ số −18 : 6, số mũ 6 − 4.',kiem:v=>v[0]==-3&&v[1]==2?'':'−18 : 6 = −3; 6 − 4 = 2.',khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhChia},
 {pha:4,f:sinhCo},
 {pha:4,f:sinhChon},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh tính 10x⁴ : 2x = 5x⁴. Minh sai ở đâu?',opts:['Quên trừ số mũ: 5x³','Không sai','Bằng 8x³'],sai:['','x = x¹, trừ 1.','Chia, không trừ hệ số.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Biến không ghi số mũ thì số mũ là',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['1','0','2'],sai:['','x⁰ = 1, không phải x.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhChia},{pha:5,f:sinhChon}];
const SAO=[{pha:6,f:sinhChia},{pha:6,f:sinhCo},{pha:6,f:sinhChon},{pha:6,f:sinhChia}];
