const QT='Với ba điểm A, B, C bất kì: **AB − BC ≤ AC ≤ AB + BC**. Dấu bằng xảy ra khi ba điểm thẳng hàng.';
const NOI=[['nhà Minh','trường','thư viện'],['làng Đông','làng Tây','chợ'],['trạm A','trạm B','trạm C'],['bến xe','công viên','bệnh viện']];
const sinhMin=()=>{const [X,Y,Z]=pick(NOI),a=R(5,20),b=R(2,a-1),k=pick([0,1]);return dien([[`${k?'Lớn':'Nhỏ'} nhất = [0] km`]],[k?a+b:a-b],{hoi:`Từ ${X} đến ${Y} là ${a} km, từ ${Y} đến ${Z} là ${b} km. Khoảng cách từ ${X} đến ${Z} **${k?'lớn':'nhỏ'} nhất** có thể là bao nhiêu?`,kiem:kSo(k?a+b:a-b,[[k?a-b:a+b,'Đó là trường hợp ngược lại.']],k?'Ba nơi thẳng hàng, '+Z+' ở xa: lấy tổng.':'Ba nơi thẳng hàng, '+Z+' nằm giữa: lấy hiệu.'),khen:'Đúng!',ly:QT})};
const sinhCo=()=>{const [X,Y,Z]=pick(NOI),a=R(6,20),b=R(2,a-2),t=R(a-b+1,a+b-1);return{loai:'chon',hoi:`${X} cách ${Y} ${a} km, ${Y} cách ${Z} ${b} km, ba nơi **không thẳng hàng**. ${X} có thể cách ${Z} bao nhiêu?`,opts:[`${t} km`,`${a+b+R(1,3)} km`,`${a-b} km`],sai:['','Lớn hơn tổng, vô lí.','Bằng hiệu thì thẳng hàng.'],khen:'Đúng!',ly:QT}};
const sinhPhat=()=>{const r=R(3,8)*5,d=R(2,6)*5,T=d+r+R(1,4)*5;return{loai:'chon',hoi:`Một trạm phát sóng đặt cách nhà An ${d} km, phủ sóng bán kính ${r} km. Một thị trấn cách nhà An ${T} km có chắc chắn **nằm ngoài** vùng phủ sóng không?`,opts:['Có chắc chắn',`Không, còn tùy hướng`,'Không đủ dữ kiện để biết'],sai:['',`Từ trạm tới thị trấn ít nhất ${T} − ${d} = ${T-d} > ${r} km.`,'Dùng bất đẳng thức tam giác là biết.'],khen:'Đúng!',ly:`Trạm cách thị trấn ít nhất ${T} − ${d} = ${T-d} km > ${r} km.`}};
const sinhThang=()=>{const a=R(3,9),b=R(2,9);return{loai:'chon',hoi:`Ba điểm M, N, P có MN = ${a} cm, NP = ${b} cm, MP = ${a+b} cm. Ba điểm này?`,opts:['Thẳng hàng, N nằm giữa M và P','Là ba đỉnh một tam giác','Thẳng hàng, M nằm giữa'],sai:['','MN + NP = MP nên không lập được tam giác.','MP lớn nhất nên N nằm giữa.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: tam giác có hai cạnh 9 cm và 4 cm, cạnh thứ ba x thỏa mãn?',opts:['5 < x < 13','4 < x < 9','x > 13'],sai:['','Dùng hiệu và tổng.','Ngược lại.'],khen:'Đúng!',ly:'9 − 4 < x < 9 + 4.'})},
 {pha:1,f:()=>({loai:'chon',hinh:MH.baNoi(0),hoi:'Nhà Bình cách trường 3 km, trường cách sân bóng 1 km. Nếu ba nơi thẳng hàng và sân bóng nằm **giữa**, nhà cách sân bóng bao nhiêu?',opts:['2 km','4 km','3 km'],sai:['','4 km là khi sân bóng ở phía bên kia.','Chưa đúng.'],khen:'Đúng! 3 − 1 = 2: gần nhất có thể.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:MH.baNoi(1),hoi:'Còn nếu trường nằm giữa nhà và sân bóng?',opts:['4 km','2 km','1 km'],sai:['','Đó là trường hợp trước.','Chưa đúng.'],khen:'Đúng! 3 + 1 = 4: xa nhất có thể.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Khoảng cách xa nhất là tổng, gần nhất là',', khi ba nơi thẳng hàng.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['hiệu','tích','tổng'],sai:['','Không phải.','Xa nhất mới là tổng.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhMin},
 {pha:4,f:sinhCo},
 {pha:4,f:sinhMin},
 {pha:4,f:sinhThang},
 {pha:4,f:sinhPhat},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Biết hai khoảng cách, khoảng cách thứ ba nằm giữa hiệu và',' của chúng.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['tổng','tích','thương'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhMin},{pha:5,f:sinhCo}];
const SAO=[{pha:6,f:sinhMin},{pha:6,f:sinhCo},{pha:6,f:sinhThang},{pha:6,f:sinhMin}];
