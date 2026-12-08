const QT='Nếu {a/b} = {c/d} thì **a · d = b · c** (tích hai số ở hai đầu bằng tích hai số ở giữa). Dùng tính chất này để kiểm tra hoặc tìm một số chưa biết.';
const sinhTich=()=>{const a=R(2,9),b=R(2,9),k=R(2,4),c=a*k,d=b*k,X=pick(['ad','bc']);return dien([[`${X==='ad'?a+' · '+d:b+' · '+c} = [0]`]],[a*d],{hoi:`Biết {${a}/${b}} = {${c}/${d}}. Tính ${X==='ad'?a+' · '+d:b+' · '+c}.`,kiem:kSo(a*d,[[a*c,'Nhân chéo: số trên trái với số dưới phải.']]),khen:'Đúng!',ly:`${a}·${d} = ${b}·${c} = ${a*d}.`})};
const sinhDang=()=>{const T=pick(['x','y','m']);return{loai:'chon',hoi:`Từ {${T}/5} = {6/10} suy ra đẳng thức nào?`,opts:[`10 · ${T} = 5 · 6`,`5 · ${T} = 6 · 10`,`${T} + 10 = 5 + 6`],sai:['','Nhân chéo: '+T+' với 10, 5 với 6.','Không cộng.'],khen:'Đúng!',ly:QT}};
const sinhX=()=>{const b=R(2,9),d=b*R(2,4),c=R(2,9)*(d/b),x=c*b/d;return dien([[`x = [0]`]],[x],{hoi:`Tìm x: {x/${b}} = {${c}/${d}}.`,kiem:kSo(x,[[c*d/b,'x = '+b+' · '+c+' : '+d+'.']]),khen:'Đúng!',ly:`x · ${d} = ${b} · ${c} nên x = ${b*c} : ${d} = ${x}.`})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: {3/4} = {9/12} có phải tỉ lệ thức không?',opts:['Có','Không'],sai:['','Rút gọn {9/12} = {3/4}.'],khen:'Đúng!',ly:'Có.'})},
 {pha:1,f:()=>dien([['3 · 12 = [0]'],['4 · 9 = [1]']],[36,36],{hoi:'Với {3/4} = {9/12}, tính hai tích.',kiem:v=>v[0]==36&&v[1]==36?'':'Tính lại.',khen:'Đúng! Hai tích bằng nhau.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'Đúng với mọi tỉ lệ thức {a/b} = {c/d}: tích nào bằng nhau?',opts:['a · d = b · c','a · b = c · d','a · c = b · d'],sai:['','Nhân chéo, không nhân cùng một vế.','Nhân chéo.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Trong tỉ lệ thức, tích hai số ở hai đầu bằng tích hai số ở',' .'],hoi:'Gọi tên. Điền chỗ trống.',opts:['giữa','trên','dưới'],sai:['','Không phải.','Không phải.'],khen:'Đúng! a·d = b·c.',ly:QT})},
 {pha:3,f:()=>dien([['x · 10 = 5 · 6 = [0]'],['x = [1]']],[30,3],{hoi:'Cherry tìm x trong {x/5} = {6/10} bằng tích chéo.',kiem:v=>v[0]==30&&v[1]==3?'':'5·6 = 30, rồi chia cho 10.',khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhTich},
 {pha:4,f:sinhDang},
 {pha:4,f:sinhX},
 {pha:4,f:()=>({loai:'chon',hoi:'Từ {x/4} = {3/6}, Minh viết x · 3 = 4 · 6. Minh sai ở đâu?',opts:['Nhân sai cặp: phải là x · 6 = 4 · 3','Không sai','Phải là x = 4 + 3'],sai:['','x đi với 6 (chéo nhau).','Không cộng.'],khen:'Đúng! x = 2.',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Nhân chéo: vẽ dấu',' nối các số chéo nhau.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['×','+','='],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhTich},{pha:5,f:sinhX}];
const SAO=[{pha:6,f:sinhTich},{pha:6,f:sinhDang},{pha:6,f:sinhX},{pha:6,f:sinhX}];
