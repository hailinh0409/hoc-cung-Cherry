const QT='**Đường phân giác** của tam giác là đoạn thẳng từ một đỉnh, chia đôi góc ở đỉnh đó, tới cạnh đối diện. Mỗi tam giác có **ba** đường phân giác.';
const sinhNua=()=>{const {T,ten,con}=tenTG(),d=con[0],x=R(20,55),k=pick([0,1]),A=ten.A,B=ten.B,C=ten.C;
 return dien([[k?`«${B}${A}${d}» = [0]°`:`«${B}${A}${C}» = [0]°`]],[k?x:2*x],{hinh:veDB({P:pick(TAS),ten,duong:[['pg','A',d]]}),hoi:k?`${A}${d} là phân giác của Δ${T}, «${B}${A}${C}» = ${2*x}°. Tính «${B}${A}${d}».`:`${A}${d} là phân giác của Δ${T}, «${B}${A}${d}» = ${x}°. Tính «${B}${A}${C}».`,kiem:kSo(k?x:2*x,[[k?2*x:x,k?'Phải chia đôi.':'Phải nhân đôi.']]),khen:'Đúng!',ly:k?`${2*x}° : 2 = ${x}°.`:`2 · ${x}° = ${2*x}°.`})};
const sinhBa=()=>{let b,c;do{b=R(35,80);c=R(30,80)}while((180-b-c)%2||180-b-c<30);const a=180-b-c;
 return dien([['«A» = [0]°'],['«BAD» = [1]°']],[a,a/2],{hinh:veDB({duong:[['pg','A','D']]}),hoi:`ΔABC có «B» = ${b}°, «C» = ${c}°, AD là phân giác. Tính «A» rồi «BAD».`,kiem:v=>v[0]!==a?'Tính «A» = 180° − «B» − «C» trước.':v[1]!==a/2?'«BAD» bằng nửa «A».':'',khen:'Đúng!',ly:`«A» = 180° − ${b}° − ${c}° = ${a}°, «BAD» = ${a/2}°.`})};
const sinhNhan=()=>{const {T,ten,con}=tenTG(),[k1,k2]=mix(['A','B','C']).slice(0,2),[d,m]=con;return{loai:'chon',hinh:veDB({P:pick(TAS),ten,duong:[['pg',k1,d],['tt',k2,m]]}),hoi:`Trên hình Δ${T}, đoạn nào là **đường phân giác**?`,opts:[ten[k1]+d,ten[k2]+m,ten[k1]+ten[k2]],sai:['',ten[k2]+m+' là trung tuyến.','Đó là một cạnh.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: tia Ot là phân giác của «xOy» = 80°. «xOt» bằng?',opts:['40°','80°','160°'],sai:['','Phải chia đôi.','Chưa đúng.'],khen:'Đúng!',ly:'Chia đôi góc.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veDB({duong:[['pg','A','D']]}),hoi:'Nhìn hai cung đánh dấu ở đỉnh A. Hai góc «BAD» và «DAC» thế nào?',opts:['Bằng nhau','«BAD» lớn hơn','«DAC» lớn hơn'],sai:['','Hai cung có cùng kí hiệu.','Hai cung có cùng kí hiệu.'],khen:'Đúng! AD chia đôi góc A và cắt BC tại D. Đoạn AD gọi là **đường phân giác** của tam giác.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:veDB({duong:[['pg','A'],['pg','B'],['pg','C']]}),hoi:'Mỗi góc của tam giác có một phân giác. Tam giác có mấy đường phân giác?',opts:['3','2','6'],sai:['','Có ba góc.','Mỗi góc một.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Đường phân giác',' góc ở đỉnh của tam giác.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['chia đôi','vuông góc với','gấp đôi'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhNua},
 {pha:4,f:sinhNhan},
 {pha:4,f:sinhNua},
 {pha:4,f:sinhBa},
 {pha:4,f:sinhNhan},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Hai góc nhỏ hai bên đường phân giác luôn',' nhau.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['bằng','bù','phụ'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhNua},{pha:5,f:sinhNhan}];
const SAO=[{pha:6,f:sinhNua},{pha:6,f:sinhBa},{pha:6,f:sinhNhan},{pha:6,f:sinhNua}];
