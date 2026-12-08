const QT='Nhân đa thức với đa thức: nhân **mỗi hạng tử** của đa thức này với **từng hạng tử** của đa thức kia, rồi cộng các tích và **thu gọn**. (a + b)(c + d) = ac + ad + bc + bd.';
const sinhNhan=()=>{const a=pick([1,1,2,3]),b=hs(),c=pick([1,1,2]),d=hs(),r=nhanDa([a,b],[c,d]),s1=[a*c,0,b*d],s2=[a*c,a*d+b*c,-b*d];return{loai:'chon',hoi:`Tính (${da([a,b])})(${da([c,d])}).`,opts:[da(r),da(s1),da(s2)].filter((x,i,A)=>A.indexOf(x)===i),sai:['','Thiếu hai tích chéo (ngoài, trong).','Xem lại dấu của tích hai số hạng tự do.'],khen:'Đúng!',ly:`${da(r)}.`}};
const sinhHS=()=>{const b=R(1,6),d=R(1,6);return dien([[`(x + ${b})(x + ${d}) = x² + [0]x + [1]`]],[b+d,b*d],{hoi:'Điền hệ số.',kiem:v=>v[0]==b+d&&v[1]==b*d?'':`Hai tích chéo: ${d}x + ${b}x; tích cuối ${b}·${d}.`,khen:'Đúng!',ly:`x² + ${b+d}x + ${b*d}.`})};
const sinhBa=()=>{const b=hs(),c=hs(),r=nhanDa([1,b],[1,0,c]);return{loai:'chon',hoi:`Tính (${da([1,b])})(${da([1,0,c])}).`,opts:[da(r),da([1,b,0,c]),da([1,-b,c,-b*c])],sai:['','Phải nhân x với '+c+' và '+b+' với x².','Xem lại từng tích.'],khen:'Đúng!',ly:`${da(r)}.`}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: 3x(x − 2) = ?',opts:['3x² − 6x','3x² − 2','3x − 6'],sai:['','Nhân cả −2.','3x·x = 3x².'],khen:'Đúng!',ly:'3x² − 6x.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Hình chữ nhật dài (x + 3), rộng (x + 2) chia thành 4 ô: x·x, x·2, 3·x, 3·2. Diện tích cả hình?',opts:['x² + 5x + 6','x² + 6','x² + 5x + 5'],sai:['','Thiếu hai ô 2x và 3x.','3 · 2 = 6.'],khen:'Đúng! Mỗi hạng tử nhân với từng hạng tử.',ly:QT})},
 {pha:1,f:()=>dien([['Số tích: [0]']],[4],{hoi:'Nhân (a + b)(c + d) cần bao nhiêu tích nhỏ?',kiem:kSo(4,[[2,'Mỗi hạng tử bên trái nhân với cả hai hạng tử bên phải.']]),khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Nhân hai đa thức: nhân mỗi hạng tử của đa thức này với',' hạng tử của đa thức kia.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['từng','một','hai'],sai:['','Nhân hết.','Nhân hết.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhHS},
 {pha:4,f:sinhNhan},
 {pha:4,f:sinhBa},
 {pha:4,f:sinhNhan},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh tính (x + 4)(x − 4) = x² + 16. Minh sai ở đâu?',opts:['4 · (−4) = −16, và hai tích chéo triệt tiêu: x² − 16','Không sai','Bằng x² − 8x − 16'],sai:['','Xem dấu.','−4x + 4x = 0.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Nhân xong nhớ',' các hạng tử cùng bậc.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['thu gọn','xóa','nhân đôi'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhNhan},{pha:5,f:sinhHS}];
const SAO=[{pha:6,f:sinhNhan},{pha:6,f:sinhBa},{pha:6,f:sinhHS},{pha:6,f:sinhNhan}];
