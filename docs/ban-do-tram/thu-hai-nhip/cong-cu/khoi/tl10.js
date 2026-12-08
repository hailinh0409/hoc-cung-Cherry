const QT='x và y tỉ lệ nghịch với hệ số a thì **x · y = a**: biết x tính y = a : x; biết y tính x = a : y. Biết một cặp (x₀, y₀) thì a = x₀ · y₀.';
const sinhY=()=>{const a=pick([24,30,36,40,48,60,72,84,90,120]),D=[];for(let i=2;i<=a/2;i++)if(a%i===0)D.push(i);const [x0,x]=mix(D).slice(0,2);return dien([['y = [0]']],[a/x],{hoi:`x và y tỉ lệ nghịch; khi x = ${x0} thì y = ${a/x0}. Tính y khi x = ${x}.`,kiem:kSo(a/x,[[a/x0*x/x0,'Đó là cách tính tỉ lệ thuận.']],`Hệ số a = ${x0} · ${a/x0} = ${a}.`),khen:'Đúng!',ly:`a = ${a}; y = ${a} : ${x} = ${a/x}.`})};
const sinhX=()=>{const a=pick([36,48,60,72]),y=pick([3,4,6,12]);return dien([['x = [0]']],[a/y],{hoi:`x · y = ${a}. Tìm x khi y = ${y}.`,kiem:kSo(a/y,[[a*y,'Chia, không nhân.']]),khen:'Đúng!',ly:`x = ${a} : ${y} = ${a/y}.`})};
const sinhBang=()=>{const a=pick([60,72,120]),X=[2,3,4,5,6].filter(v=>a%v===0).slice(0,4),i=R(1,X.length-1);return dien([[`x: ${X.join(' | ')}`],[`y: ${X.map((v,j)=>j===i?'[0]':j===0?a/v:'…').join(' | ')}`]],[a/X[i]],{hoi:'Bảng giá trị của hai đại lượng tỉ lệ nghịch. Điền ô trống.',kiem:kSo(a/X[i],[],`Hệ số a = ${X[0]} · ${a/X[0]} = ${a}.`),khen:'Đúng!',ly:`y = ${a} : ${X[i]}.`})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: x, y tỉ lệ nghịch thì cái gì không đổi?',opts:['Tích x · y','Thương y : x','Tổng x + y'],sai:['','Đó là tỉ lệ thuận.','Không phải.'],khen:'Đúng!',ly:'Tích.'})},
 {pha:1,f:()=>dien([['a = 4 · 15 = [0]']],[60],{hoi:'x, y tỉ lệ nghịch; x = 4 thì y = 15. Tìm hệ số a.',kiem:kSo(60,[]),khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>dien([['y = 60 : 10 = [0]']],[6],{hoi:'Với a = 60, khi x = 10 thì y bằng?',kiem:kSo(6,[[600,'Chia, không nhân.']]),khen:'Đúng! x gấp 2,5 lần thì y giảm 2,5 lần (15 → 6).',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Tỉ lệ nghịch: y = a',' x.'],hoi:'Gọi tên phép tính. Điền chỗ trống.',opts:[':','×','+'],sai:['','Nhân là tỉ lệ thuận.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>dien([['a = [0]'],['y = [1]']],[36,4],{hoi:'Cherry: x = 3 thì y = 12. Tìm a rồi tính y khi x = 9.',kiem:v=>v[0]==36&&v[1]==4?'':'a = 3·12; y = a : 9.',khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhY},
 {pha:4,f:sinhX},
 {pha:4,f:sinhBang},
 {pha:4,f:()=>({loai:'chon',hoi:'x, y tỉ lệ nghịch, x = 2 thì y = 30. Minh tính x = 6 thì y = 90. Minh sai ở đâu?',opts:['Làm như tỉ lệ thuận; đúng là y = 60 : 6 = 10','Không sai','y = 34'],sai:['','x gấp 3 thì y giảm 3 lần.','Không cộng.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Tỉ lệ nghịch: tìm',' a trước, rồi chia.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['hệ số','tổng','hiệu'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhY},{pha:5,f:sinhX}];
const SAO=[{pha:6,f:sinhY},{pha:6,f:sinhBang},{pha:6,f:sinhX},{pha:6,f:sinhY}];
