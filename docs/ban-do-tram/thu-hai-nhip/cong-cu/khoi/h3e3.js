const QT='**Đường cao** của tam giác là đoạn vuông góc kẻ từ một đỉnh tới đường thẳng chứa cạnh đối diện. Ba đường cao cùng đi qua một điểm gọi là **trực tâm**.';
const hinhH=()=>veDB({duong:[['dc','A','D'],['dc','B','E'],['dc','C','F']],diem:[[trucT(TA),'H']],dhuong:292,dr:17});
const sinhGoc=()=>{const {T,ten,con}=tenTG(),h=con[0],x=R(35,75),A=ten.A,B=ten.B;return dien([[`«${B}${A}${h}» = [0]°`]],[90-x],{hinh:veDB({ten,duong:[['dc','A',h]]}),hoi:`${A}${h} là đường cao của Δ${T}, «${B}» = ${x}°. Tính «${B}${A}${h}».`,kiem:kSo(90-x,[[180-x,'Góc '+h+' bằng 90°, không phải 0°.']],`Δ${A}${B}${h} vuông tại ${h}: hai góc nhọn có tổng 90°.`),khen:'Đúng!',ly:`«${B}${A}${h}» = 90° − ${x}° = ${90-x}°.`})};
const sinhNhan=()=>{const {T,ten,con}=tenTG(),[k1,k2]=mix(['A','B','C']).slice(0,2),[h,m]=con,l=pick(['tt','pg']);return{loai:'chon',hinh:veDB({P:pick([TAS[0],TAS[1]]),ten,duong:[['dc',k1,h],[l,k2,m]]}),hoi:`Trên hình Δ${T}, đoạn nào là **đường cao**?`,opts:[ten[k1]+h,ten[k2]+m,ten[k1]+ten[k2]],sai:['',ten[k2]+m+(l==='tt'?' là trung tuyến.':' là phân giác.'),'Đó là một cạnh.'],khen:'Đúng!',ly:QT}};
const sinhVT=()=>{const c=R(0,2),Q=[['nhọn','Nằm bên trong tam giác',['Nằm bên ngoài tam giác','Trùng với một đỉnh']],['vuông tại A','Trùng với đỉnh A',['Nằm bên trong tam giác','Là trung điểm BC']],['tù tại A','Nằm bên ngoài tam giác',['Nằm bên trong tam giác','Trùng với đỉnh A']]][c];
 return{loai:'chon',hoi:`ΔABC ${Q[0]}. Trực tâm của tam giác ở đâu?`,opts:[Q[1],...Q[2]],sai:['','Thử hình dung ba đường cao.','Thử hình dung ba đường cao.'],khen:'Đúng!',ly:'Tam giác nhọn: trực tâm ở trong; vuông: trùng đỉnh góc vuông; tù: ở ngoài.'}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: khoảng cách từ A tới đường thẳng BC là độ dài đoạn nào?',opts:['Đoạn vuông góc từ A tới BC','AB','AC'],sai:['','AB là đường xiên.','AC là đường xiên.'],khen:'Đúng!',ly:'Đoạn vuông góc.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veDB({duong:[['dc','A','D']]}),hoi:'Từ đỉnh A kẻ đoạn AD tới BC. Nhìn kí hiệu tại D: AD và BC thế nào?',opts:['Vuông góc với nhau','Song song','D là trung điểm BC'],sai:['','AD cắt BC.','Không có hai gạch bằng nhau.'],khen:'Đúng! Đoạn vuông góc kẻ từ một đỉnh tới đường thẳng chứa cạnh đối diện gọi là **đường cao** của tam giác.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:hinhH(),hoi:'Vẽ đủ ba đường cao AD, BE, CF. Ba đường này có điểm chung không?',opts:['Có, cùng đi qua một điểm H','Không, cắt nhau tại ba điểm','Chỉ hai đường cắt nhau'],sai:['','Nhìn kĩ hình: cả ba đi qua H.','Nhìn kĩ hình: cả ba đi qua H.'],khen:'Đúng! Điểm H chung của ba đường cao gọi là **trực tâm**.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Giao điểm ba đường cao là',' của tam giác.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['trực tâm','trọng tâm','tâm cách đều ba cạnh'],sai:['','Đó là của trung tuyến.','Đó là của phân giác.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhGoc},
 {pha:4,f:sinhNhan},
 {pha:4,f:sinhVT},
 {pha:4,f:sinhGoc},
 {pha:4,f:sinhNhan},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Đường cao: từ đỉnh, ',' cạnh đối diện.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['vuông góc với','song song với','chia đôi'],sai:['','Không phải.','Đó là trung tuyến.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhNhan},{pha:5,f:sinhGoc}];
const SAO=[{pha:6,f:sinhGoc},{pha:6,f:sinhNhan},{pha:6,f:sinhVT},{pha:6,f:sinhGoc}];
