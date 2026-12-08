const QT='Thể tích hình lăng trụ đứng: **V = S · h** (diện tích đáy nhân chiều cao). Đáy tam giác vuông hai cạnh góc vuông a, b: S = a · b : 2.';
const sinhVuong=()=>{let a,b;do{a=R(3,10);b=R(3,10)}while(a*b%2);const h=R(4,12),S=a*b/2;return dien([['S đáy = [0] cm²'],['V = [1] cm³']],[S,S*h],{hinh:veLT({so:{h:h+' cm',a:a+' cm',b:b+' cm'}}),hoi:`Lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông ${a} cm và ${b} cm, chiều cao ${h} cm. Tính thể tích.`,kiem:v=>v[0]!==S?(v[0]===a*b?'Tam giác: nhớ chia 2.':'S = a · b : 2.'):v[1]!==S*h?'V = S đáy · h.':'',khen:'Đúng!',ly:`S = ${a} · ${b} : 2 = ${S} cm², V = ${S} · ${h} = ${S*h} cm³.`})};
const sinhCho=()=>{const S=R(6,30),h=R(3,12);return dien([['V = [0] cm³']],[S*h],{hinh:veLT({tu:pick([0,1]),toDay:1,so:{h:h+' cm'}}),hoi:`Lăng trụ đứng có diện tích đáy ${S} cm², chiều cao ${h} cm. Tính thể tích.`,kiem:kSo(S*h,[[S+h,'Nhân, không cộng.']]),khen:'Đúng!',ly:`${S} · ${h} = ${S*h} cm³.`})};
const sinhThang=()=>{const a=R(3,8),b=a+R(2,6),d=R(2,6),h=R(4,10);if((a+b)*d%2)return sinhThang();const S=(a+b)*d/2;return dien([['V = [0] cm³']],[S*h],{hinh:veLT({tu:1,so:{h:h+' cm'}}),hoi:`Một khúc gỗ dạng lăng trụ đứng, đáy là hình thang có hai đáy ${a} cm, ${b} cm, chiều cao hình thang ${d} cm. Khúc gỗ dài ${h} cm. Tính thể tích.`,kiem:kSo(S*h,[[(a+b)*d*h,'Diện tích hình thang: chia 2.']],`S đáy = (${a} + ${b}) · ${d} : 2.`),khen:'Đúng!',ly:`S = ${S} cm², V = ${S} · ${h} = ${S*h} cm³.`})};
const sinhNguoc=()=>{const S=R(5,20),h=R(3,9);return dien([['h = [0] cm']],[h],{hoi:`Lăng trụ đứng có thể tích ${S*h} cm³, diện tích đáy ${S} cm². Tính chiều cao.`,kiem:kSo(h,[],'h = V : S.'),khen:'Đúng!',ly:`${S*h} : ${S} = ${h} cm.`})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: tam giác vuông có hai cạnh góc vuông 6 cm và 4 cm có diện tích?',opts:['12 cm²','24 cm²','10 cm²'],sai:['','Nhớ chia 2.','Nhân, không cộng.'],khen:'Đúng!',ly:'6 · 4 : 2 = 12 cm².'})},
 {pha:1,f:()=>({loai:'chon',hinh:veLT({toDay:1,so:{h:'5 cm'}}),hoi:'Chồng 5 lớp tam giác, mỗi lớp dày 1 cm và có diện tích 12 cm². Thể tích khối là?',opts:['60 cm³','17 cm³','12 cm³'],sai:['','Nhân, không cộng.','Có 5 lớp.'],khen:'Đúng! V = S đáy × chiều cao.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'Hình hộp chữ nhật là lăng trụ đứng tứ giác. Công thức dài × rộng × cao có khớp với S đáy × h không?',opts:['Khớp: dài × rộng chính là S đáy','Không khớp','Chỉ khớp với hình lập phương'],sai:['','Thử lại.','Khớp với mọi hình hộp.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Thể tích lăng trụ đứng = diện tích',' × chiều cao.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['đáy','xung quanh','mặt bên'],sai:['','Đó là chuyện khác.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhVuong},
 {pha:4,f:sinhCho},
 {pha:4,f:sinhVuong},
 {pha:4,f:sinhThang},
 {pha:4,f:sinhNguoc},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Đáy là tam giác thì tính diện tích đáy nhớ',' cho 2.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['chia','nhân','cộng'],sai:['','Ngược lại.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhVuong},{pha:5,f:sinhCho}];
const SAO=[{pha:6,f:sinhVuong},{pha:6,f:sinhThang},{pha:6,f:sinhNguoc},{pha:6,f:sinhVuong}];
