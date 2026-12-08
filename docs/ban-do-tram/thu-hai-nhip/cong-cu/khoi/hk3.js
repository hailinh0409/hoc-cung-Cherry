const QT='Diện tích xung quanh hình hộp chữ nhật: **S = 2(a + b) · h** (chu vi đáy nhân chiều cao). Hình lập phương cạnh a: **S = 4a²**. Diện tích toàn phần = diện tích xung quanh + 2 lần diện tích đáy.';
const sinhSxq=()=>{const a=R(3,12),b=R(2,a),h=R(2,10);return dien([[`Chu vi đáy = [0] cm`],[`S = [1] cm²`]],[2*(a+b),2*(a+b)*h],{hinh:veHop({so:{dai:a+' cm',rong:b+' cm',cao:h+' cm'}}),hoi:`Hình hộp chữ nhật dài ${a} cm, rộng ${b} cm, cao ${h} cm. Tính diện tích xung quanh.`,kiem:v=>v[0]!==2*(a+b)?'Chu vi đáy = 2 · (dài + rộng).':v[1]!==2*(a+b)*h?(v[1]===a*b*h?'Đó là thể tích.':'Nhân chu vi đáy với chiều cao.'):'',khen:'Đúng!',ly:`2 · (${a} + ${b}) · ${h} = ${2*(a+b)*h} cm².`})};
const sinhLP=()=>{const a=R(2,12);return dien([[`S = [0] cm²`]],[4*a*a],{hinh:veHop({lp:1}),hoi:`Hình lập phương cạnh ${a} cm. Tính diện tích xung quanh.`,kiem:kSo(4*a*a,[[6*a*a,'Đó là diện tích toàn phần (6 mặt).'],[4*a,'Mỗi mặt có diện tích a².']]),khen:'Đúng!',ly:`4 · ${a}² = ${4*a*a} cm².`})};
const sinhTP=()=>{const a=R(3,10),b=R(2,a),h=R(2,8),x=2*(a+b)*h;return dien([[`S toàn phần = [0] cm²`]],[x+2*a*b],{hinh:veHop({so:{dai:a+' cm',rong:b+' cm',cao:h+' cm'}}),hoi:`Một hộp quà dài ${a} cm, rộng ${b} cm, cao ${h} cm. Cần bao nhiêu cm² giấy để bọc kín cả hộp (không tính mép dán)?`,kiem:kSo(x+2*a*b,[[x,'Còn hai mặt đáy.'],[x+a*b,'Có hai mặt đáy.']]),khen:'Đúng!',ly:`${x} + 2 · ${a} · ${b} = ${x+2*a*b} cm².`})};
const sinhSon=()=>{const a=R(4,8),b=R(3,6),h=3;return dien([[`Diện tích sơn = [0] m²`]],[2*(a+b)*h],{hoi:`Một căn phòng dài ${a} m, rộng ${b} m, cao ${h} m. Sơn bốn bức tường (bỏ qua cửa). Diện tích cần sơn là?`,kiem:kSo(2*(a+b)*h,[[a*b*h,'Đó là thể tích.'],[(a+b)*h,'Có bốn bức tường: nhân 2.']]),khen:'Đúng!',ly:`2 · (${a} + ${b}) · ${h} = ${2*(a+b)*h} m².`})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: chu vi hình chữ nhật dài 5 cm, rộng 3 cm là?',opts:['16 cm','15 cm','8 cm'],sai:['','15 là diện tích.','Phải nhân 2.'],khen:'Đúng!',ly:'2 · (5 + 3) = 16 cm.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veHop({so:{dai:'5 cm',rong:'3 cm',cao:'4 cm'}}),hoi:'Trải bốn mặt bên thành một hình chữ nhật dài. Chiều dài của nó bằng gì?',opts:['Chu vi đáy: 16 cm','Chiều dài hộp: 5 cm','Chiều cao: 4 cm'],sai:['','Bốn mặt nối tiếp: 5 + 3 + 5 + 3.','Đó là chiều rộng dải.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>dien([['S = [0] cm²']],[64],{hinh:veHop({so:{dai:'5 cm',rong:'3 cm',cao:'4 cm'}}),hoi:'Dải đó dài 16 cm, rộng 4 cm. Diện tích xung quanh?',kiem:kSo(64,[[20,'Nhân, không cộng.']]),khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Diện tích xung quanh = chu vi đáy ×','.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['chiều cao','diện tích đáy','chiều dài'],sai:['','Đó là cách tính thể tích.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhSxq},
 {pha:4,f:sinhLP},
 {pha:4,f:sinhSxq},
 {pha:4,f:sinhTP},
 {pha:4,f:sinhSon},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Bọc kín cả hộp thì cộng thêm',' mặt đáy.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['hai','một','bốn'],sai:['','Có đáy trên và đáy dưới.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhSxq},{pha:5,f:sinhLP}];
const SAO=[{pha:6,f:sinhSxq},{pha:6,f:sinhTP},{pha:6,f:sinhLP},{pha:6,f:sinhSon}];
