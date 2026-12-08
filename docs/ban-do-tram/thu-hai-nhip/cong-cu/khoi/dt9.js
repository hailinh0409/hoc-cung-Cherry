const QT='Cộng, trừ theo **cột dọc**: sắp xếp hai đa thức theo lũy thừa giảm dần, viết các hạng tử **cùng bậc thẳng cột** (bậc nào thiếu thì để trống hoặc ghi 0), rồi cộng (trừ) từng cột.';
const sinhCot=()=>{const p=[R(1,5),hs(),0,hs()],q=[0,hs(),hs(),hs()],tr=pick([0,1]),r=tr?truDa(p,q):congDa(p,q),k=R(1,3);return dien([[`P(x) = ${da(p)}`],[`Q(x) = ${da(q)}`],[`Hệ số của ${['x³','x²','x','số'][k]} trong P ${tr?'−':'+'} Q: [0]`]],[r[k]],{hoi:`Đặt theo cột dọc rồi tính P(x) ${tr?'−':'+'} Q(x). Điền hệ số của cột ${['x³','x²','x','hệ số tự do'][k]}.`,kiem:kSo(r[k],[],`Cột này: ${p[k]} ${tr?'−':'+'} ${ngS(q[k])}.`),khen:'Đúng!',ly:`P ${tr?'−':'+'} Q = ${da(gonDa(r))}.`})};
const sinhThang=()=>({loai:'chon',hoi:'Đặt P(x) = 2x³ + 5x − 1 và Q(x) = x² − 3x + 4 theo cột. Ô nào nằm cùng cột với 5x?',opts:['−3x','x²','4'],sai:['','Cột x, không phải cột x².','Cột hệ số tự do.'],khen:'Đúng!',ly:QT});
const sinhKQ=()=>{const p=[R(1,4),hs(),hs()],q=[R(1,4),hs(),hs()],r=congDa(p,q);return{loai:'chon',hoi:`Cộng theo cột: (${da(p)}) + (${da(q)}) = ?`,opts:[da(gonDa(r)),da(gonDa(truDa(p,q))),da(gonDa([r[0],r[1],p[2]]))].filter((x,i,A)=>A.indexOf(x)===i),sai:['','Đây là phép trừ.','Quên cộng cột cuối.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: sắp xếp 4 + x³ − 2x theo lũy thừa giảm dần.',opts:['x³ − 2x + 4','4 − 2x + x³','−2x + 4 + x³'],sai:['','Đó là tăng dần.','Chưa đúng.'],khen:'Đúng!',ly:'x³ − 2x + 4.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Cộng 345 + 52 theo cột: hàng đơn vị thẳng hàng đơn vị. Cộng đa thức theo cột cũng vậy: hạng tử nào thẳng hàng nhau?',opts:['Các hạng tử cùng bậc','Các hạng tử cùng dấu','Các hạng tử cùng hệ số'],sai:['','Dấu không quan trọng.','Hệ số không quan trọng.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'P(x) = 3x³ + 2x − 1 thiếu bậc 2. Khi đặt cột thì sao?',opts:['Để trống cột x² (hoặc ghi 0x²)','Dồn 2x sang cột x²','Bỏ đa thức đó'],sai:['','Sai cột.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Đặt cột dọc: hạng tử cùng bậc đặt',' cột.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['thẳng','lệch','khác'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhThang},
 {pha:4,f:sinhCot},
 {pha:4,f:sinhKQ},
 {pha:4,f:sinhCot},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh đặt 2x³ + 5 và x² + 3x thẳng từ trái sang: 2x³ thẳng x², 5 thẳng 3x. Minh sai ở đâu?',opts:['Phải đặt theo bậc, không theo vị trí','Không sai','Phải đặt từ phải sang'],sai:['','Cùng bậc mới thẳng cột.','Vẫn phải theo bậc.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Trừ theo cột: đổi dấu hàng dưới rồi',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['cộng','nhân','chia'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhCot},{pha:5,f:sinhKQ}];
const SAO=[{pha:6,f:sinhCot},{pha:6,f:sinhKQ},{pha:6,f:sinhThang},{pha:6,f:sinhCot}];
