const QT='Ba đường trung tuyến cùng đi qua một điểm G gọi là **trọng tâm**. G cách mỗi đỉnh một đoạn bằng **hai phần ba** trung tuyến đi qua đỉnh đó: AG = 2·GM, AM = 3·GM.';
const hinhG=(ten,P=TA,m='M')=>veDB({P,ten,duong:[['tt','A',m],['tt','B'],['tt','C']],diem:[[trongT(P),'G']],dhuong:237});
const sinhAG=()=>{const {T,ten,con}=tenTG(),M=con.filter(x=>x!=='G')[0],k=R(2,8),c=R(0,3),A=ten.A;const Q=[[`${A}${M} = ${3*k} cm. Tính ${A}G.`,`${A}G = [0] cm`,2*k,[[k,'Đó là G'+M+'.']]],[`${A}${M} = ${3*k} cm. Tính G${M}.`,`G${M} = [0] cm`,k,[[2*k,'Đó là '+A+'G.']]],[`${A}G = ${2*k} cm. Tính ${A}${M}.`,`${A}${M} = [0] cm`,3*k,[[k,'Đó là G'+M+'.']]],[`G${M} = ${k} cm. Tính ${A}G.`,`${A}G = [0] cm`,2*k,[[3*k,'Đó là '+A+M+'.']]]][c];
 return dien([[Q[1]]],[Q[2]],{hinh:hinhG(ten,pick(TAS),M),hoi:`G là trọng tâm Δ${T}, ${A}${M} là trung tuyến. `+Q[0],kiem:kSo(Q[2],Q[3],`${A}G = 2·G${M}, ${A}${M} = 3·G${M}.`),khen:'Đúng!',ly:`G${M} = ${k}, ${A}G = ${2*k}, ${A}${M} = ${3*k} (cm).`})};
const sinhTiSo=()=>{const c=R(0,2),Q=[['AG : AM','2 : 3',['1 : 3','2 : 1']],['GM : AM','1 : 3',['2 : 3','1 : 2']],['AG : GM','2 : 1',['1 : 2','3 : 1']]][c];
 return{loai:'chon',hinh:hinhG({A:'A',B:'B',C:'C'}),hoi:`G là trọng tâm ΔABC, AM là trung tuyến. Tỉ số ${Q[0]} bằng?`,opts:[Q[1],...Q[2]],sai:['','Chia AM thành 3 phần: AG chiếm 2, GM chiếm 1.','Chia AM thành 3 phần: AG chiếm 2, GM chiếm 1.'],khen:'Đúng!',ly:QT}};
const sinhGoi=()=>({loai:'chon',hoi:pick(['Giao điểm của ba đường trung tuyến gọi là?','Ba đường trung tuyến của tam giác cắt nhau tại điểm gọi là?']),opts:['Trọng tâm','Trực tâm','Trung điểm'],sai:['','Trực tâm là giao ba đường cao.','Trung điểm là của một đoạn.'],khen:'Đúng!',ly:QT});
const DAY=[
 {pha:0,f:()=>({loai:'chon',hinh:veDB({duong:[['tt','A','M']]}),hoi:'Nhớ lại: AM là đường gì của ΔABC?',opts:['Trung tuyến','Đường cao','Phân giác'],sai:['','Không vuông góc.','Không chia đôi góc.'],khen:'Đúng!',ly:'M là trung điểm BC.'})},
 {pha:1,f:()=>({loai:'chon',hinh:hinhG({A:'A',B:'B',C:'C'}),hoi:'Vẽ đủ ba trung tuyến của ΔABC. Ba đường này có điểm chung không?',opts:['Có, cùng đi qua một điểm G','Không, cắt nhau tại ba điểm','Chỉ hai đường cắt nhau'],sai:['','Nhìn kĩ hình: cả ba đi qua G.','Nhìn kĩ hình: cả ba đi qua G.'],khen:'Đúng! Điểm G chung của ba trung tuyến gọi là **trọng tâm**.',ly:QT})},
 {pha:1,f:()=>dien([['AG = [0] cm']],[6],{hinh:hinhG({A:'A',B:'B',C:'C'}),hoi:'Đo được AM = 9 cm. Chia AM thành 3 phần bằng nhau, AG chiếm 2 phần. AG = ?',kiem:kSo(6,[[3,'Đó là GM (1 phần).']]),khen:'Đúng! GM = 3 cm.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Trọng tâm cách mỗi đỉnh',' độ dài trung tuyến qua đỉnh đó.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['hai phần ba','một phần ba','một nửa'],sai:['','Đó là GM.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhAG},
 {pha:4,f:sinhTiSo},
 {pha:4,f:sinhAG},
 {pha:4,f:sinhGoi},
 {pha:4,f:sinhAG},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['AG gấp',' lần GM.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['2','3','1,5'],sai:['','AM mới gấp 3 lần GM.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhAG},{pha:5,f:sinhTiSo}];
const SAO=[{pha:6,f:sinhAG},{pha:6,f:sinhTiSo},{pha:6,f:sinhAG},{pha:6,f:sinhAG}];
