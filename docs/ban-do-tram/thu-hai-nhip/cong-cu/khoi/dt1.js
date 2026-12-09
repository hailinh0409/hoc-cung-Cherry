const QT='**Biểu thức số** chỉ gồm các số nối bởi phép tính (và ngoặc). **Biểu thức đại số** có thêm **chữ** (biến) đại diện cho số chưa biết hoặc số tùy ý, ví dụ 2x + 3, a·b. Chữ trong biểu thức đại số gọi là **biến**.';
const BS=['5 + 3 · 2','(12 − 4) : 2','7² − 10','3,5 · 4 + 1','{3/4} + 2'];
const BD=[['2x + 7','x'],['a · b − 3','a, b'],['3y² − y','y'],['5(m + 2)','m'],['{t/2} + 1','t'],['x + y + 1','x, y']];
const sinhLoai=()=>{const k=pick([0,1]),s=k?pick(BD)[0]:pick(BS);return{loai:'chon',hoi:`"${s}" là biểu thức gì?`,opts:k?['Biểu thức đại số','Biểu thức số']:['Biểu thức số','Biểu thức đại số'],sai:['',k?'Có chữ (biến) trong biểu thức.':'Chỉ có số, không có chữ.'],khen:'Đúng!',ly:QT}};
const sinhBien=()=>{const b=pick(BD),khac=['x, y','a','m, n','t, x','y'].filter(z=>z!==b[1]);return{loai:'chon',hoi:`Biến trong biểu thức ${b[0]} là?`,opts:[b[1],...mix(khac).slice(0,2)],sai:['','Tìm các chữ trong biểu thức.','Tìm các chữ trong biểu thức.'],khen:'Đúng!',ly:`Biến: ${b[1]}.`}};
const sinhTim=()=>{const L=[...mix(BS).slice(0,2).map(x=>[x,0]),[pick(BD)[0],1]];return{loai:'chon',hoi:'Biểu thức nào là biểu thức **đại số**?',opts:[L[2][0],L[0][0],L[1][0]],sai:['','Toàn số.','Toàn số.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>dien([['5 + 3 · 2 = [0]']],[11],{hoi:'Nhớ lại: tính đúng thứ tự.',kiem:kSo(11,[[16,'Nhân trước, cộng sau.']]),khen:'Đúng!',ly:'11.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Chu vi hình chữ nhật dài 5 cm, rộng 3 cm là 2 · (5 + 3). Nếu chiều rộng chưa biết, gọi là a, thì chu vi viết thế nào?',opts:['2 · (5 + a)','2 · (5 + 3)','5 + a'],sai:['','Chiều rộng đã đổi thành a.','Thiếu nhân 2.'],khen:'Đúng! Biểu thức có chữ a gọi là **biểu thức đại số**; a là **biến**.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'Biểu thức 2 · (5 + 3) có chứa chữ nào không, hay chỉ có số và phép tính?',opts:['Chỉ có số và phép tính','Có chứa chữ'],sai:['','Nhìn lại: không có chữ nào.'],khen:'Đúng! Biểu thức chỉ gồm số và phép tính gọi là **biểu thức số**. Biểu thức có chứa chữ (như 2 · (5 + a)) gọi là **biểu thức đại số**.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Chữ trong biểu thức đại số gọi là',' .'],hoi:'Gọi tên. Điền chỗ trống.',opts:['biến','hằng số','hệ số'],sai:['','Hằng số là số cố định.','Hệ số là số đứng trước biến.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hoi:'Cherry đọc biểu thức 3y² − y + 4: "Có chữ y không? Có." Vậy?',opts:['Biểu thức đại số, biến y','Biểu thức số','Biểu thức đại số, biến 3'],sai:['','Có chữ y.','3 là số.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhLoai},
 {pha:4,f:sinhBien},
 {pha:4,f:sinhTim},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói: "{3/4} + 2 là biểu thức đại số vì có phân số". Minh sai ở đâu?',opts:['Phân số vẫn là số; không có chữ nên là biểu thức số','Minh đúng','Đó không phải biểu thức'],sai:['','Không có biến.','Vẫn là biểu thức.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Có',' trong biểu thức thì đó là biểu thức đại số.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['chữ','ngoặc','phân số'],sai:['','Biểu thức số cũng có ngoặc.','Biểu thức số cũng có phân số.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhLoai},{pha:5,f:sinhBien}];
const SAO=[{pha:6,f:sinhLoai},{pha:6,f:sinhTim},{pha:6,f:sinhBien},{pha:6,f:sinhLoai}];
