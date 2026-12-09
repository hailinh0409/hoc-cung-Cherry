const QT='**Đường trung tuyến** của tam giác là đoạn nối một đỉnh với **trung điểm** cạnh đối diện. Mỗi tam giác có **ba** đường trung tuyến.';
const LOAI={tt:'đường trung tuyến',pg:'đường phân giác',dc:'đường cao'};
const sinhNhan=()=>{const {T,ten,con}=tenTG(),P=pick(TAS),[k1,k2]=mix(['A','B','C']).slice(0,2),[m,h]=con,l2=pick(['pg','dc']);
 const n1=ten[k1]+m,n2=ten[k2]+h;return{loai:'chon',hinh:veDB({P,ten,duong:[['tt',k1,m],[l2,k2,h]]}),hoi:`Trên hình Δ${T}, đoạn nào là **đường trung tuyến**?`,opts:[n1,n2,ten[k1]+ten[k2]],sai:['',`${n2} là ${LOAI[l2]}.`,'Đó là một cạnh.'],khen:'Đúng!',ly:`${m} là trung điểm cạnh đối diện ${ten[k1]}.`}};
const sinhTD=()=>{const {T,ten,con}=tenTG(),k=pick(['A','B','C']),[X,Y]=['A','B','C'].filter(z=>z!==k),m=con[0],a=R(3,12)*2;
 return dien([[`${ten[X]}${m} = [0] cm`]],[a/2],{hinh:veDB({P:pick(TAS),ten,duong:[['tt',k,m]]}),hoi:`${ten[k]}${m} là đường trung tuyến của Δ${T}, ${ten[X]}${ten[Y]} = ${a} cm. Tính ${ten[X]}${m}.`,kiem:kSo(a/2,[[a,'Chỉ lấy một nửa cạnh.']],`${m} là trung điểm của ${ten[X]}${ten[Y]}.`),khen:'Đúng!',ly:`${ten[X]}${m} = ${a} : 2 = ${a/2} cm.`})};
const sinhDS=()=>{const {T,ten,con}=tenTG(),m=con[0],k=pick([0,1]);const D=[`${ten.A}${m} nối ${ten.A} với trung điểm ${m} của ${ten.B}${ten.C}`,`${ten.B}${m} = ${ten.C}${m}`],S=[`${ten.A}${m} vuông góc với ${ten.B}${ten.C}`,`${ten.A}${m} chia đôi góc ${ten.A}`];
 return{loai:'chon',hinh:veDB({P:TAS[2],ten,duong:[['tt','A',m]]}),hoi:`${ten.A}${m} là trung tuyến của Δ${T}. Điều nào **luôn đúng**?`,opts:[pick(D),...S],sai:['','Không phải lúc nào cũng đúng (nhìn hình).','Không phải lúc nào cũng đúng (nhìn hình).'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: M là trung điểm của đoạn BC dài 10 cm. BM dài bao nhiêu?',opts:['5 cm','10 cm','20 cm'],sai:['','Trung điểm chia đôi.','Chưa đúng.'],khen:'Đúng!',ly:'BM = MC = 5 cm.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veDB({duong:[['tt','A','M']]}),hoi:'Nhìn kí hiệu trên BC: điểm M ở vị trí nào?',opts:['Trung điểm của BC','Gần B hơn','Chân đường vuông góc từ A'],sai:['','BM và MC có cùng kí hiệu gạch.','Không có kí hiệu góc vuông.'],khen:'Đúng! Đoạn AM nối đỉnh A với trung điểm cạnh đối diện gọi là **đường trung tuyến**.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:veDB({duong:[['tt','A','M'],['tt','B','N'],['tt','C','P']]}),hoi:'Một tam giác có bao nhiêu đường trung tuyến?',opts:['3','1','6'],sai:['','Mỗi đỉnh có một.','Mỗi đỉnh chỉ một.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Đường trung tuyến nối một đỉnh với',' của cạnh đối diện.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['trung điểm','chân đường vuông góc','một điểm bất kì'],sai:['','Đó là đường cao.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhTD},
 {pha:4,f:sinhNhan},
 {pha:4,f:sinhTD},
 {pha:4,f:sinhDS},
 {pha:4,f:sinhNhan},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Thấy trung điểm cạnh nối với',' đối diện là thấy trung tuyến.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['đỉnh','cạnh','góc ngoài'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhNhan},{pha:5,f:sinhTD}];
const SAO=[{pha:6,f:sinhNhan},{pha:6,f:sinhTD},{pha:6,f:sinhDS},{pha:6,f:sinhNhan}];
