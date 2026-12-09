const QT='Số a là **nghiệm** của đa thức P(x) nếu **P(a) = 0**. Kiểm tra: thay x = a vào đa thức rồi tính; kết quả bằng 0 thì a là nghiệm.';
const sinhKT=()=>{const r=pick([-3,-2,-1,1,2,3,4]),s=pick([-2,-1,1,2,3,5].filter(z=>z!==r)),c=nhanDa([1,-r],[1,-s]),a=pick([r,s,r+1,-r]),co=a===r||a===s;if(a===0)return sinhKT();
 return{loai:'chon',hoi:`x = ${a<0?MINUS+(-a):a} có phải nghiệm của P(x) = ${da(c)} không?`,opts:co?['Có','Không']:['Không','Có'],sai:['',`P(${a}) = ${giaTri(c,a)}.`],khen:'Đúng!',ly:`P(${a}) = ${giaTri(c,a)}.`}};
const sinhGT=()=>{const c=[1,hs(),hs()],x=pick([-2,-1,1,2,3]);return dien([[`P(${x}) = [0]`]],[giaTri(c,x)],{hoi:`Cho P(x) = ${da(c)}. Tính P(${x<0?MINUS+(-x):x}).`,kiem:kSo(giaTri(c,x),[]),khen:'Đúng!',ly:QT})};
const sinhTim=()=>{const r=pick([-4,-3,-2,2,3,4,5]),a=pick([1,2,3]),b=-a*r;return dien([['Nghiệm x = [0]']],[r],{hoi:`Tìm nghiệm của ${da([a,b])}.`,kiem:kSo(r,[[-r,'Xem lại dấu: '+a+'x = '+(-b)+'.']]),khen:'Đúng!',ly:`${da([a,b])} = 0 nên x = ${r}.`})};
const DAY=[
 {pha:0,f:()=>dien([['2 · 3 − 6 = [0]']],[0],{hoi:'Nhớ lại: tính giá trị của 2x − 6 khi x = 3.',kiem:kSo(0,[]),khen:'Đúng! Giá trị bằng 0.',ly:'0.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'P(x) = 2x − 6. Tính P(3): giá trị bằng bao nhiêu?',opts:['0','3','−6'],sai:['','Tính 2 · 3 − 6.','Tính 2 · 3 − 6.'],khen:'Đúng! P(3) = 0. Số làm cho đa thức có giá trị 0 gọi là một **nghiệm** của đa thức: 3 là nghiệm của P(x).',ly:QT})},
 {pha:1,f:()=>dien([['P(1) = [0]']],[-4],{hoi:'Với P(x) = 2x − 6, thay x = 1. 1 có phải nghiệm không?',kiem:kSo(-4,[]),khen:'Đúng! P(1) = −4 ≠ 0 nên 1 không phải nghiệm.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['a là nghiệm của P(x) khi P(a) =',' .'],hoi:'Gọi tên điều kiện. Điền chỗ trống.',opts:['0','1','a'],sai:['','Phải bằng 0.','Phải bằng 0.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hoi:'Cherry kiểm tra x = −1 với P(x) = x² − 1: (−1)² − 1 = 0. Kết luận?',opts:['−1 là nghiệm','−1 không là nghiệm','Chưa biết'],sai:['','P(−1) = 0.','Đã tính xong.'],khen:'Đúng! (1 cũng là nghiệm.)',ly:QT})},
 {pha:4,f:sinhKT},
 {pha:4,f:sinhGT},
 {pha:4,f:sinhTim},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói: "Đa thức x² + 1 có nghiệm x = −1 vì (−1)² + 1 = 0". Minh sai ở đâu?',opts:['(−1)² + 1 = 2, không bằng 0','Minh đúng','Phải thử x = 0'],sai:['','Tính lại.','Thử x = 0 cũng ra 1.'],khen:'Đúng! x² + 1 không có nghiệm.',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Thay số âm vào đa thức, nhớ đặt trong',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['ngoặc','phân số','căn'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhKT},{pha:5,f:sinhTim}];
const SAO=[{pha:6,f:sinhKT},{pha:6,f:sinhGT},{pha:6,f:sinhTim},{pha:6,f:sinhKT}];
