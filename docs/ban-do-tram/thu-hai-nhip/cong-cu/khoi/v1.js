const QT='Trong tam giác vuông, cạnh **đối diện góc vuông** gọi là **cạnh huyền**; hai cạnh còn lại (hai cạnh tạo nên góc vuông) gọi là **hai cạnh góc vuông**. Cạnh huyền là cạnh dài nhất.';
const tenV=()=>{const T=pick(TENS),i=R(0,2),K=T[i],o=T.replace(K,'');return{T,K,o,ten:K+o}};
const sinhHuyen=()=>{const v=tenV(),h=motV({ten:v.ten});return{loai:'chon',hinh:h.hinh,hoi:`Δ${v.T} vuông tại ${v.K}. Cạnh huyền là?`,opts:[v.o,v.K+v.o[0],v.K+v.o[1]],sai:['',`Cạnh này đi qua đỉnh góc vuông ${v.K}.`,`Cạnh này đi qua đỉnh góc vuông ${v.K}.`],khen:'Đúng!',ly:`Cạnh huyền ${v.o} đối diện góc vuông ${v.K}.`}};
const sinhCGV=()=>{const v=tenV(),h=motV({ten:v.ten});return{loai:'chon',hinh:h.hinh,hoi:`Δ${v.T} vuông tại ${v.K}. Hai cạnh góc vuông là?`,opts:[`${v.K+v.o[0]} và ${v.K+v.o[1]}`,`${v.K+v.o[0]} và ${v.o}`,`${v.o} và ${v.K+v.o[1]}`],sai:['',`${v.o} là cạnh huyền.`,`${v.o} là cạnh huyền.`],khen:'Đúng!',ly:`Hai cạnh đi qua ${v.K}.`}};
const sinhDai=()=>{const a=R(3,9),b=R(3,9),c=Math.ceil(Math.hypot(a,b))+R(0,2);const v=tenV();return{loai:'chon',hoi:`Δ${v.T} vuông tại ${v.K}. Ba cạnh dài ${a} cm, ${b} cm, ${c} cm (chưa biết cạnh nào). Cạnh huyền dài bao nhiêu?`,opts:[`${c} cm`,`${a} cm`,`${b} cm`].filter((x,i,A)=>A.indexOf(x)===i),sai:['','Cạnh huyền là cạnh dài nhất.','Cạnh huyền là cạnh dài nhất.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: tam giác vuông là tam giác có?',opts:['Một góc vuông','Ba góc nhọn','Một góc tù'],sai:['','Đó là tam giác nhọn.','Đó là tam giác tù.'],khen:'Đúng!',ly:'Một góc 90°.'})},
 {pha:1,f:()=>{const h=motV({ten:'ABC',gB:50});return{loai:'chon',hinh:h.hinh,hoi:'ΔABC vuông tại A. Cạnh nào **không** chạm góc vuông?',opts:['BC','AB','AC'],sai:['','AB đi qua A.','AC đi qua A.'],khen:'Đúng! BC đối diện góc vuông: đó là **cạnh huyền**.',ly:QT}}},
 {pha:1,f:()=>{const h=motV({ten:'ABC',gB:50});return{loai:'chon',hinh:h.hinh,hoi:'Tam giác vuông tại A. Góc vuông «A» được tạo bởi hai cạnh nào?',opts:['AB và AC','AB và BC','BC và AC'],sai:['','BC không đi qua A.','BC không đi qua A.'],khen:'Đúng! AB, AC gọi là **hai cạnh góc vuông**.',ly:QT}}},
 {pha:1,f:()=>({loai:'chon',hoi:'Cạnh huyền so với hai cạnh góc vuông thì sao?',opts:['Dài nhất','Ngắn nhất','Bằng một cạnh góc vuông'],sai:['','Đối diện góc lớn nhất là cạnh lớn nhất.','Luôn dài hơn.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Cạnh đối diện góc vuông gọi là cạnh',' .'],hoi:'Gọi tên. Điền chỗ trống.',opts:['huyền','đáy','bên'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hoi:'Cherry: "ΔMNP vuông tại N. Bỏ chữ N khỏi tên, còn lại MP". Vậy cạnh huyền là?',opts:['MP','MN','NP'],sai:['','MN đi qua N.','NP đi qua N.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhHuyen},
 {pha:4,f:sinhCGV},
 {pha:4,f:sinhDai},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói: "ΔDEF vuông tại E nên cạnh huyền là DE". Minh sai ở đâu?',opts:['Cạnh huyền đối diện E, là DF','Minh đúng','Cạnh huyền là EF'],sai:['','DE đi qua E.','EF đi qua E.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Tìm cạnh huyền: bỏ chữ của','khỏi tên tam giác.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['đỉnh góc vuông','đỉnh đầu tiên','đỉnh cuối'],sai:['','Không phải lúc nào cũng là đỉnh đầu.','Không phải lúc nào cũng là đỉnh cuối.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhHuyen},{pha:5,f:sinhCGV}];
const SAO=[{pha:6,f:sinhHuyen},{pha:6,f:sinhDai},{pha:6,f:sinhCGV},{pha:6,f:sinhHuyen}];
