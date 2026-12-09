const QT='Giải bài toán tỉ lệ nghịch: xác định hai đại lượng tỉ lệ nghịch (năng suất – thời gian, vận tốc – thời gian, số người – số ngày), dùng **tích không đổi**: x₁ · y₁ = x₂ · y₂, rồi tìm số chưa biết.';
const sinhNguoi=()=>{const a=pick([4,6,8,10,12]),d=pick([6,9,12,15]),T=a*d,D=[];for(let i=2;i<=T;i++)if(T%i===0&&i!==a&&T/i<=60&&i<=30)D.push(i);const b=pick(D);return dien([['Số ngày: [0]']],[T/b],{hoi:`${a} người làm xong một công việc trong ${d} ngày. ${b} người (cùng năng suất) làm xong trong bao nhiêu ngày?`,kiem:kSo(T/b,[[d*b/a,'Đó là cách tính tỉ lệ thuận; nhiều người thì ít ngày hơn.']]),khen:'Đúng!',ly:`${a} · ${d} = ${b} · x nên x = ${T} : ${b} = ${T/b}.`})};
const sinhVT=()=>{const v1=pick([30,40,45,60]),t1=pick([2,3,4]),S=v1*t1,v2=pick([20,24,36,40,48,50,60,72,80,90].filter(v=>v!==v1&&S%v===0));if(!v2)return sinhVT();return dien([['Thời gian: [0] giờ']],[S/v2],{hoi:`Đi từ A đến B với vận tốc ${v1} km/h hết ${t1} giờ. Nếu đi với vận tốc ${v2} km/h thì hết bao nhiêu giờ?`,kiem:kSo(S/v2,[]),khen:'Đúng!',ly:`${v1} · ${t1} = ${v2} · t nên t = ${S} : ${v2} = ${S/v2}.`})};
const sinhVoi=()=>{const n=pick([2,3,4]),t=pick([6,12,18]),m=pick([1,2,3,4,6].filter(x=>x!==n&&(n*t)%x===0));return dien([['Thời gian: [0] giờ']],[n*t/m],{hoi:`${n} vòi nước giống nhau bơm đầy bể trong ${t} giờ. ${m} vòi như thế bơm đầy bể trong bao nhiêu giờ?`,kiem:kSo(n*t/m,[]),khen:'Đúng!',ly:`${n} · ${t} = ${m} · x.`})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: số người làm và số ngày làm xong một việc là?',opts:['Tỉ lệ nghịch','Tỉ lệ thuận'],sai:['','Nhiều người thì ít ngày.'],khen:'Đúng!',ly:'Tỉ lệ nghịch.'})},
 {pha:1,f:()=>dien([['Tích: 6 · 10 = [0]']],[60],{hinh:MH.sanTruong(6),hoi:'6 bạn dọn sân trường hết 10 phút. Tính tích số bạn × số phút.',kiem:kSo(60,[]),khen:'Đúng! Tích này không đổi dù số bạn thay đổi.',ly:QT})},
 {pha:1,f:()=>dien([['Số phút: 60 : 12 = [0]']],[5],{hoi:'Nếu có 12 bạn (cùng sức) thì dọn hết bao nhiêu phút?',kiem:kSo(5,[[20,'Nhiều bạn hơn thì nhanh hơn.']]),khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Bài toán tỉ lệ nghịch: x₁ · y₁ =',' .'],hoi:'Gọi tên đẳng thức. Điền chỗ trống.',opts:['x₂ · y₂','x₂ : y₂','x₂ + y₂'],sai:['','Thương là tỉ lệ thuận.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhVT},
 {pha:4,f:sinhNguoi},
 {pha:4,f:sinhVoi},
 {pha:4,f:sinhVT},
 {pha:4,f:()=>({loai:'chon',hoi:'4 máy cày cày xong cánh đồng trong 6 ngày. Minh tính 8 máy cày cần 12 ngày. Minh sai ở đâu?',opts:['Nhiều máy thì ít ngày: 4 · 6 : 8 = 3 ngày','Không sai','Cần 10 ngày'],sai:['','Đây là tỉ lệ nghịch.','Không cộng.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Giải xong, kiểm tra: nhiều người (hoặc nhanh hơn) thì thời gian phải',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['ít hơn','nhiều hơn','như cũ'],sai:['','Ngược lại.','Có thay đổi.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhNguoi},{pha:5,f:sinhVT}];
const SAO=[{pha:6,f:sinhNguoi},{pha:6,f:sinhVoi},{pha:6,f:sinhVT},{pha:6,f:sinhNguoi}];
