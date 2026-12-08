const QT='Diện tích xung quanh hình lăng trụ đứng: **S = C · h** (chu vi đáy nhân chiều cao).';
const sinhTG=()=>{const a=R(3,9),b=R(3,9),c=R(Math.abs(a-b)+1,a+b-1),h=R(4,12),C=a+b+c;return dien([['Chu vi đáy = [0] cm'],['S = [1] cm²']],[C,C*h],{hinh:veLT({so:{h:h+' cm',a:a+' cm',b:b+' cm',c:c+' cm'}}),hoi:`Lăng trụ đứng đáy tam giác có ba cạnh ${a} cm, ${b} cm, ${c} cm, chiều cao ${h} cm. Tính diện tích xung quanh.`,kiem:v=>v[0]!==C?'Cộng ba cạnh đáy.':v[1]!==C*h?'Nhân chu vi đáy với chiều cao.':'',khen:'Đúng!',ly:`(${a} + ${b} + ${c}) · ${h} = ${C*h} cm².`})};
const sinhTu=()=>{const a=R(3,9),b=R(3,9),c=R(3,9),d=R(3,9),h=R(4,10),C=a+b+c+d;return dien([['S = [0] cm²']],[C*h],{hinh:veLT({tu:1}),hoi:`Lăng trụ đứng đáy tứ giác có các cạnh đáy ${a}, ${b}, ${c}, ${d} (cm), chiều cao ${h} cm. Tính diện tích xung quanh.`,kiem:kSo(C*h,[[C,'Còn nhân với chiều cao.']],'Chu vi đáy nhân chiều cao.'),khen:'Đúng!',ly:`${C} · ${h} = ${C*h} cm².`})};
const sinhLeu=()=>{const a=R(2,4),c=R(2,3),h=R(3,6);return dien([['Vải cần = [0] m²']],[2*a*h],{hinh:veLT({so:{h:h+' m'}}),hoi:`Một chiếc lều dạng lăng trụ đứng tam giác, đáy là tam giác cân có hai cạnh bên ${a} m, cạnh đáy ${c} m nằm trên đất. Lều dài ${h} m. Cần bao nhiêu m² vải cho hai mái (không tính hai đầu, không tính nền)?`,kiem:kSo(2*a*h,[[(2*a+c)*h,'Không tính nền.'],[a*h,'Có hai mái.']]),khen:'Đúng!',ly:`2 · ${a} · ${h} = ${2*a*h} m².`})};
const sinhNguoc=()=>{const C=R(10,24),h=R(3,9);return dien([['h = [0] cm']],[h],{hoi:`Lăng trụ đứng có chu vi đáy ${C} cm, diện tích xung quanh ${C*h} cm². Tính chiều cao.`,kiem:kSo(h,[],'h = S : C.'),khen:'Đúng!',ly:`${C*h} : ${C} = ${h} cm.`})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: diện tích xung quanh hình hộp chữ nhật tính bằng?',opts:['Chu vi đáy × chiều cao','Dài × rộng × cao','Dài × rộng'],sai:['','Đó là thể tích.','Đó là diện tích đáy.'],khen:'Đúng!',ly:'Chu vi đáy × chiều cao.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veLT({so:{h:'10 cm',a:'6 cm',b:'5 cm',c:'4 cm'}}),hoi:'Trải ba mặt bên thành một dải hình chữ nhật. Chiều dài dải bằng?',opts:['6 + 5 + 4 = 15 cm','10 cm','6 cm'],sai:['','10 cm là chiều rộng dải.','Còn hai mặt nữa.'],khen:'Đúng! Bằng chu vi đáy.',ly:QT})},
 {pha:1,f:()=>dien([['S = [0] cm²']],[150],{hinh:veLT({so:{h:'10 cm',a:'6 cm',b:'5 cm',c:'4 cm'}}),hoi:'Dải dài 15 cm, rộng 10 cm. Diện tích xung quanh?',kiem:kSo(150,[[25,'Nhân, không cộng.']]),khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Diện tích xung quanh lăng trụ đứng = chu vi',' × chiều cao.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['đáy','mặt bên','cạnh bên'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhTG},
 {pha:4,f:sinhTu},
 {pha:4,f:sinhTG},
 {pha:4,f:sinhNguoc},
 {pha:4,f:sinhLeu},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Diện tích xung quanh chỉ tính các mặt',', không tính hai đáy.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['bên','đáy','chéo'],sai:['','Ngược lại.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhTG},{pha:5,f:sinhTu}];
const SAO=[{pha:6,f:sinhTG},{pha:6,f:sinhNguoc},{pha:6,f:sinhLeu},{pha:6,f:sinhTu}];
