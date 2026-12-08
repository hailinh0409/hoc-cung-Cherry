const QT='Rút gọn biểu thức có phép nhân: thực hiện các phép nhân (bỏ ngoặc), rồi **thu gọn** các hạng tử cùng bậc. Muốn tính giá trị, nên **rút gọn trước** rồi mới thay số: đỡ tính hơn, ít sai hơn.';
const sinhRG=()=>{const a=R(1,4),b=hs(),c=R(1,4),r=congDa(nhanDa([1,a],[1,-a]),[0,-c,c*b]);/* (x+a)(x−a) − c(x − b) */return{loai:'chon',hoi:`Rút gọn (x + ${a})(x − ${a}) − ${c}(x ${b<0?'+ '+(-b):'− '+b}).`,opts:[da(r),da(congDa([1,0,-a*a],[0,-c,-c*b])),da(congDa([1,0,a*a],[0,-c,c*b]))].filter((x,i,A)=>A.indexOf(x)===i),sai:['','Dấu trừ trước '+c+'(…) đổi dấu cả hai hạng tử.',`${a}·(−${a}) = −${a*a}.`],khen:'Đúng!',ly:`${da(r)}.`}};
const sinhTinh=()=>{const a=R(1,5),x=pick([-3,-2,-1,2,3,10]),v=x*x+2*a*x-(x*x-a*a)-a*a;return dien([['Giá trị = [0]']],[2*a*x],{hoi:`Rút gọn rồi tính giá trị: (x + ${a})² − (x − ${a})(x + ${a}) − ${a*a+a*a} khi x = ${x<0?MINUS+(-x):x}. (Gợi ý: (x + ${a})² = (x + ${a})(x + ${a}))`,kiem:kSo(2*a*x,[]),khen:'Đúng!',ly:`Rút gọn được ${2*a}x; thay x = ${x}: ${2*a*x}.`})};
const sinhTrc=()=>({loai:'chon',hoi:'Tính giá trị x(x + 2) − x² tại x = 50. Cách nào nhanh nhất?',opts:['Rút gọn được 2x rồi thay: 100','Thay ngay: 50 · 52 − 2500','Đoán'],sai:['','Được, nhưng dài hơn.','Không phải.'],khen:'Đúng!',ly:QT});
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: (x + 1)(x + 2) = ?',opts:['x² + 3x + 2','x² + 2','x² + 2x + 3'],sai:['','Thiếu tích chéo.','Xem lại.'],khen:'Đúng!',ly:'x² + 3x + 2.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Rút gọn x(x + 3) − x² = x² + 3x − x². Kết quả?',opts:['3x','2x² + 3x','3x − 2x²'],sai:['','x² − x² = 0.','x² − x² = 0.'],khen:'Đúng! Chỉ còn 3x.',ly:QT})},
 {pha:1,f:()=>dien([['3 · 7 = [0]']],[21],{hoi:'Tính x(x + 3) − x² tại x = 7: dùng dạng rút gọn 3x.',kiem:kSo(21,[]),khen:'Đúng! Nhanh hơn thay trực tiếp.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Tính giá trị biểu thức dài: nên',' trước rồi mới thay số.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['rút gọn','vẽ hình','đoán'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhTrc},
 {pha:4,f:sinhRG},
 {pha:4,f:sinhTinh},
 {pha:4,f:sinhRG},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh rút gọn 2(x − 3) − (x − 6) = 2x − 6 − x − 6 = x − 12. Minh sai ở đâu?',opts:['−(x − 6) = −x + 6: kết quả là x','Không sai','Bằng 3x'],sai:['','Dấu trừ đổi dấu −6.','Xem lại.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Kết quả rút gọn không còn chứa x nghĩa là giá trị biểu thức',' x.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['không phụ thuộc','bằng','gấp đôi'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhRG},{pha:5,f:sinhTinh}];
const SAO=[{pha:6,f:sinhRG},{pha:6,f:sinhTinh},{pha:6,f:sinhTrc},{pha:6,f:sinhRG}];
