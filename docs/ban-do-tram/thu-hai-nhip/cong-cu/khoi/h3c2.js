const QT='Tam giác có hai cạnh a và b (a ≥ b) thì cạnh thứ ba x thỏa mãn **a − b < x < a + b**.';
const hai=()=>{const a=R(4,12),b=R(2,a-1);return[a,b]};
const sinhKhoang=()=>{const [a,b]=hai();return dien([['[0] < x < [1]']],[a-b,a+b],{hoi:`Tam giác có hai cạnh ${a} cm và ${b} cm. Cạnh thứ ba x (cm) nằm trong khoảng nào?`,kiem:v=>v[0]===a-b&&v[1]===a+b?'':v[0]===a-b?'Số bên phải là **tổng** hai cạnh.':v[1]===a+b?'Số bên trái là **hiệu** hai cạnh.':'Hiệu < x < tổng.',khen:'Đúng!',ly:`${a} − ${b} < x < ${a} + ${b}.`})};
const sinhLon=()=>{const [a,b]=hai(),k=pick([0,1]),v=k?a+b-1:a-b+1;return dien([[`x = [0]`]],[v],{hoi:`Tam giác có hai cạnh ${a} cm, ${b} cm; cạnh thứ ba x là số nguyên (cm). Giá trị **${k?'lớn':'nhỏ'} nhất** của x là?`,kiem:kSo(v,[[k?a+b:a-b,`x phải **${k?'nhỏ':'lớn'} hơn** ${k?a+b:a-b}, không được bằng.`]],`${a-b} < x < ${a+b}.`),khen:'Đúng!',ly:`${a-b} < x < ${a+b} nên x ${k?'lớn':'nhỏ'} nhất là ${v}.`})};
const sinhChon=()=>{const [a,b]=hai(),t=R(a-b+1,a+b-1);return{loai:'chon',hoi:`Tam giác có hai cạnh ${a} cm và ${b} cm. Cạnh thứ ba có thể dài bao nhiêu?`,opts:[`${t} cm`,`${a+b} cm`,`${a-b} cm`],sai:['',`${a+b} = tổng, không được bằng.`,`${a-b} = hiệu, không được bằng.`],khen:'Đúng!',ly:`${a-b} < x < ${a+b}.`}};
const sinhCan=()=>{const b=R(2,6),a=R(2*b+1,2*b+8);return dien([['Cạnh thứ ba = [0] cm']],[a],{hoi:`Tam giác cân có hai cạnh ${a} cm và ${b} cm. Cạnh thứ ba dài bao nhiêu?`,kiem:kSo(a,[[b,`${b} + ${b} < ${a}: không lập được tam giác.`]]),khen:'Đúng!',ly:`Nếu cạnh thứ ba là ${b} thì ${b} + ${b} < ${a}, vô lí. Vậy cạnh thứ ba là ${a} cm.`})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: ba đoạn lập được tam giác khi nào?',opts:['Tổng hai đoạn nhỏ lớn hơn đoạn lớn nhất','Ba đoạn bằng nhau','Đoạn lớn nhất lớn hơn tổng hai đoạn kia'],sai:['','Không bắt buộc.','Ngược lại.'],khen:'Đúng!',ly:'Tổng hai đoạn nhỏ > đoạn lớn nhất.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Tam giác có hai cạnh 7 cm và 3 cm. Cạnh thứ ba x phải **nhỏ hơn** bao nhiêu?',opts:['10 cm (7 + 3)','4 cm','7 cm'],sai:['','4 là hiệu.','Chưa đúng.'],khen:'Đúng! x < 7 + 3.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'Và x phải **lớn hơn** bao nhiêu? (để 3 + x > 7)',opts:['4 cm (7 − 3)','10 cm','3 cm'],sai:['','10 là tổng.','Chưa đúng.'],khen:'Đúng! 4 < x < 10.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Hiệu hai cạnh < cạnh thứ ba <',' hai cạnh.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['tổng','tích','hiệu'],sai:['','Không phải.','Bên trái mới là hiệu.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhKhoang},
 {pha:4,f:sinhChon},
 {pha:4,f:sinhLon},
 {pha:4,f:sinhKhoang},
 {pha:4,f:sinhCan},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Cạnh thứ ba nằm giữa hiệu và tổng, nhưng',' hai số đó.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['không bằng','bằng','gấp đôi'],sai:['','Bằng thì thẳng hàng.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhLon},{pha:5,f:sinhChon}];
const SAO=[{pha:6,f:sinhKhoang},{pha:6,f:sinhLon},{pha:6,f:sinhCan},{pha:6,f:sinhChon}];
