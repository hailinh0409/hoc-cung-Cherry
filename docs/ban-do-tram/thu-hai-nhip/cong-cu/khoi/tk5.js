const QT='Trong biểu đồ hình quạt tròn, các phần trăm cộng lại bằng **100%**. Phần còn thiếu = 100% − (tổng các phần đã biết). Nếu biết số lượng, phần trăm = số lượng : tổng số × 100.';
const TEN=[['Táo','Cam','Xoài','Nho','Chuối'],['Đỏ','Xanh','Vàng','Tím','Trắng'],['Hát','Múa','Vẽ','Kịch','Đàn']];
const sinhThieu=()=>{const T=pick(TEN),n=pick([3,4]),P=[];let s=0;for(let i=0;i<n-1;i++){const p=R(2,6)*5;P.push(p);s+=p}const x=100-s;if(x<10)return sinhThieu();P.push(x);const k=R(0,n-1),L=T.slice(0,n).map((t,i)=>[t,i===k?'?':P[i]]);
 return dien([[`${T[k]}: [0]%`]],[P[k]],{hinh:quat(L),hoi:'Điền phần trăm còn thiếu (dấu ?) của biểu đồ.',kiem:kSo(P[k],[[100-P[k],'Lấy 100 trừ tổng các phần đã biết.']]),khen:'Đúng!',ly:`100 − ${P.filter((_,i)=>i!==k).join(' − ')} = ${P[k]}.`})};
const sinhTuSo=()=>{const N=pick([20,40,50]),T=pick(TEN),P=[R(3,8)*5,R(2,6)*5];P.push(100-P[0]-P[1]);if(P[2]<10)return sinhTuSo();const S=P.map(p=>N*p/100);if(S.some(v=>v!==Math.round(v)))return sinhTuSo();const k=R(0,2);
 return dien([[`${T[k]}: [0]%`]],[P[k]],{hoi:`Bảng: ${T.slice(0,3).map((t,i)=>t+' '+S[i]+' bạn').join(', ')} (tổng ${N} bạn). Phần ${T[k]} chiếm bao nhiêu phần trăm?`,kiem:kSo(P[k],[[S[k],'Đó là số bạn, cần đổi ra phần trăm.']]),khen:'Đúng!',ly:`${S[k]} : ${N} × 100 = ${P[k]}%.`})};
const DAY=[
 {pha:0,f:()=>dien([['100 − 35 − 40 = [0]']],[25],{hoi:'Nhớ lại: tính.',kiem:kSo(25,[]),khen:'Đúng!',ly:'25.'})},
 {pha:1,f:()=>({loai:'chon',hinh:quat([['Táo',40],['Cam',35],['Xoài','?']]),hoi:'Biểu đồ quả yêu thích bị mất số của phần Xoài. Cả hình tròn là bao nhiêu phần trăm?',opts:['100%','75%','40%'],sai:['','75% là hai phần đã biết.','Đó là phần Táo.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>dien([['Xoài = 100% − 40% − 35% = [0]%']],[25],{hinh:quat([['Táo',40],['Cam',35],['Xoài','?']]),hoi:'Vậy phần Xoài bao nhiêu phần trăm?',kiem:kSo(25,[[75,'Đó là phần Táo và Cam cộng lại.']]),khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Phần còn thiếu = 100% trừ',' các phần đã biết.'],hoi:'Gọi tên cách tính. Điền chỗ trống.',opts:['tổng','tích','hiệu'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>dien([['Hát: 12 : 40 × 100 = [0]%']],[30],{hoi:'Cherry đổi số lượng ra phần trăm: 40 bạn, 12 bạn chọn Hát.',kiem:kSo(30,[]),khen:'Đúng!',ly:'30%.'})},
 {pha:4,f:sinhThieu},
 {pha:4,f:sinhTuSo},
 {pha:4,f:sinhThieu},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh vẽ biểu đồ có ba phần 45%, 35%, 30%. Minh sai ở đâu?',opts:['Tổng là 110%, vượt 100%','Không sai','Phải có bốn phần'],sai:['','Cộng lại thử xem.','Số phần tùy dữ liệu.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Điền xong, cộng lại các phần trăm để',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['kiểm tra bằng 100%','tô màu','đo góc'],sai:['','Không phải.','Không cần đo.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhThieu},{pha:5,f:sinhTuSo}];
const SAO=[{pha:6,f:sinhThieu},{pha:6,f:sinhTuSo},{pha:6,f:sinhThieu},{pha:6,f:sinhTuSo}];
