const QT='Hai đại lượng **tỉ lệ thuận**: y = k · x (k là hệ số tỉ lệ, k ≠ 0). Biết một cặp (x, y) thì k = y : x; biết k thì tính được y khi biết x, và x = y : k.';
const sinhY=()=>{const k=R(2,9),x0=R(2,9),x=R(2,12);if(x===x0)return sinhY();return dien([['y = [0]']],[k*x],{hoi:`y tỉ lệ thuận với x; khi x = ${x0} thì y = ${k*x0}. Tính y khi x = ${x}.`,kiem:kSo(k*x,[[k*x0,'Đó là y khi x = '+x0+'.']],`Hệ số k = ${k*x0} : ${x0} = ${k}.`),khen:'Đúng!',ly:`k = ${k}; y = ${k} · ${x} = ${k*x}.`})};
const sinhX=()=>{const k=R(2,8),x=R(2,10);return dien([['x = [0]']],[x],{hoi:`y = ${k}x. Tìm x khi y = ${k*x}.`,kiem:kSo(x,[[k*k*x,'Chia, không nhân.']]),khen:'Đúng!',ly:`x = ${k*x} : ${k} = ${x}.`})};
const sinhBang=()=>{const k=R(2,6),X=[1,2,3,4,5].map(i=>i*R(1,2)).filter((v,i,A)=>A.indexOf(v)===i).slice(0,4),i=R(1,X.length-1);return dien([[`x: ${X.join(' | ')}`],[`y: ${X.map((v,j)=>j===i?'[0]':j===0?k*v:'…').join(' | ')}`]],[k*X[i]],{hoi:'Bảng giá trị của hai đại lượng tỉ lệ thuận. Điền ô trống.',kiem:kSo(k*X[i],[],`Hệ số k = ${k*X[0]} : ${X[0]} = ${k}.`),khen:'Đúng!',ly:`y = ${k} · ${X[i]}.`})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hinh:MH.gioTao('40 nghìn'),hoi:'Nhớ lại: mua 1 kg táo giá 40 nghìn. Mua 3 kg giá?',opts:['120 nghìn','43 nghìn','40 nghìn'],sai:['','Nhân, không cộng.','Mua nhiều thì trả nhiều hơn.'],khen:'Đúng!',ly:'40 × 3.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Số tiền y (nghìn đồng) khi mua x kg táo: y = 40x. Khi x gấp 2 lần thì y?',opts:['Gấp 2 lần','Giảm 2 lần','Không đổi'],sai:['','Mua nhiều tiền nhiều.','Có đổi.'],khen:'Đúng! y và x **tỉ lệ thuận**, hệ số 40.',ly:QT})},
 {pha:1,f:()=>dien([['k = 36 : 4 = [0]']],[9],{hoi:'y tỉ lệ thuận với x, x = 4 thì y = 36. Tính hệ số tỉ lệ k = y : x.',kiem:kSo(9,[]),khen:'Đúng! Vậy y = 9x.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Tỉ lệ thuận: y = k ·',' .'],hoi:'Gọi tên công thức. Điền chỗ trống.',opts:['x','{1/x}','(x + 1)'],sai:['','Đó là tỉ lệ nghịch.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>dien([['k = [0]'],['y = [1]']],[6,42],{hoi:'Cherry: x = 5 thì y = 30. Tìm k rồi tính y khi x = 7.',kiem:v=>v[0]==6&&v[1]==42?'':'k = 30 : 5; y = k · 7.',khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhY},
 {pha:4,f:sinhX},
 {pha:4,f:sinhBang},
 {pha:4,f:()=>({loai:'chon',hoi:'y tỉ lệ thuận với x, x = 2 thì y = 10. Minh tính "x = 6 thì y = 14" (cộng thêm 4). Minh sai ở đâu?',opts:['Tỉ lệ thuận là nhân: k = 5, y = 30','Không sai','y = 12'],sai:['','x gấp 3 thì y gấp 3.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Tỉ lệ thuận: x gấp bao nhiêu lần thì y',' bấy nhiêu lần.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['gấp','giảm','cộng'],sai:['','Đó là tỉ lệ nghịch.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhY},{pha:5,f:sinhX}];
const SAO=[{pha:6,f:sinhY},{pha:6,f:sinhBang},{pha:6,f:sinhX},{pha:6,f:sinhY}];
