const QT='**Đường trung trực của tam giác** là đường trung trực của mỗi cạnh: vuông góc với cạnh đó tại **trung điểm**. Mỗi tam giác có ba đường trung trực; chúng không nhất thiết đi qua đỉnh.';
const sinhDK=()=>{const {T,ten}=tenTG(),c=ten.B+ten.C;return{loai:'chon',hinh:veDB({P:pick(TAS),ten,duong:[['trt','A']]}),hoi:`Đường thẳng d là trung trực của cạnh ${c} trong Δ${T} khi nào?`,opts:[`d ⊥ ${c} tại trung điểm của ${c}`,`d đi qua ${ten.A} và vuông góc ${c}`,`d đi qua ${ten.A} và trung điểm ${c}`],sai:['','Đó là đường cao.','Đó là trung tuyến.'],khen:'Đúng!',ly:QT}};
const sinhTinh=()=>{const {T,ten,con}=tenTG(),m=con[0],o=con.filter(x=>x!==m)[1],a=R(3,12),x=R(4,15),k=pick([0,1]),B=ten.B,C=ten.C;
 return dien([[k?`${o}${C} = [0] cm`:`${B}${m} = [0] cm`]],[k?x:a],{hinh:veDB({P:TAS[pick([0,1])],ten,duong:[['trt','A',m]]}),hoi:k?`Điểm ${o} nằm trên trung trực của cạnh ${B}${C} của Δ${T}, ${o}${B} = ${x} cm. Tính ${o}${C}.`:`Trung trực của cạnh ${B}${C} cắt ${B}${C} tại ${m}, ${B}${C} = ${2*a} cm. Tính ${B}${m}.`,kiem:kSo(k?x:a,k?[]:[[2*a,'Chỉ lấy nửa cạnh.']],k?'Điểm trên trung trực cách đều hai đầu đoạn thẳng.':m+' là trung điểm.'),khen:'Đúng!',ly:k?`${o}${C} = ${o}${B} = ${x} cm.`:`${B}${m} = ${2*a} : 2 = ${a} cm.`})};
const sinhDS=()=>{const k=pick([0,1]);return{loai:'chon',hoi:`Câu nào ${k?'**đúng**':'**sai**'} về đường trung trực của tam giác?`,opts:k?['Mỗi tam giác có ba đường trung trực','Trung trực luôn đi qua một đỉnh','Trung trực của BC đi qua trung điểm AB']:['Trung trực luôn đi qua một đỉnh','Mỗi tam giác có ba đường trung trực','Trung trực của BC vuông góc với BC'],sai:k?['','Không nhất thiết.','Không phải.']:['','Câu này đúng.','Câu này đúng.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: đường trung trực của đoạn thẳng AB là đường thẳng?',opts:['Vuông góc với AB tại trung điểm','Đi qua A','Song song với AB'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:'Vuông góc tại trung điểm.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veDB({duong:[['trt','A','M']]}),hoi:'Đường thẳng vuông góc với BC tại trung điểm M của BC. Nó là?',opts:['Đường trung trực của cạnh BC','Đường cao từ A','Trung tuyến từ A'],sai:['','Nó không đi qua A.','Nó không đi qua A.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:veDB({duong:[['trt','A'],['trt','B'],['trt','C']],O:tamNg(TA)}),hoi:'Mỗi cạnh có một trung trực. Tam giác có mấy đường trung trực?',opts:['3','6','1'],sai:['','Mỗi cạnh một.','Có ba cạnh.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Trung trực của một cạnh',' qua đỉnh đối diện.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['không nhất thiết đi','luôn đi','không bao giờ đi'],sai:['','Nhìn hình: không qua A.','Có lúc vẫn qua (tam giác cân).'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhTinh},
 {pha:4,f:sinhDK},
 {pha:4,f:sinhTinh},
 {pha:4,f:sinhDS},
 {pha:4,f:sinhTinh},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Trung trực: vuông góc +',' của cạnh.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['trung điểm','đỉnh','đường chéo'],sai:['','Không cần qua đỉnh.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhDK},{pha:5,f:sinhTinh}];
const SAO=[{pha:6,f:sinhTinh},{pha:6,f:sinhDK},{pha:6,f:sinhDS},{pha:6,f:sinhTinh}];
