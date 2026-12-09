const QT='Biến cố có **nhiều kết quả thuận lợi hơn** (các kết quả có khả năng như nhau) thì **dễ xảy ra hơn**. So sánh khả năng: đếm số kết quả làm mỗi biến cố xảy ra.';
const sinhHop=()=>{let d,x;do{d=R(1,9);x=R(1,9)}while(d===x);const k=pick([0,1]);return{loai:'chon',hoi:`Hộp có ${d} bi đỏ và ${x} bi xanh, cùng cỡ. Rút ngẫu nhiên một bi. Biến cố nào dễ xảy ra hơn?`,opts:(d>x)?['Rút được bi đỏ','Rút được bi xanh','Như nhau']:['Rút được bi xanh','Rút được bi đỏ','Như nhau'],sai:['','So sánh số bi mỗi màu.','Số bi hai màu khác nhau.'],khen:'Đúng!',ly:`${Math.max(d,x)} > ${Math.min(d,x)}.`}};
const BCX=[['số chẵn',3],['số lớn hơn 4',2],['số 6',1],['số nhỏ hơn 6',5],['số lẻ',3],['số chia hết cho 3',2],['số lớn hơn 1',5]];
const sinhXX=()=>{let a,b;do{[a,b]=mix(BCX).slice(0,2)}while(a[1]===b[1]);const [m,n]=a[1]>b[1]?[a,b]:[b,a];return{loai:'chon',hoi:`Gieo xúc xắc. Biến cố nào dễ xảy ra hơn: "được ${a[0]}" hay "được ${b[0]}"?`,opts:[`Được ${m[0]}`,`Được ${n[0]}`,'Như nhau'],sai:['','Đếm số mặt thỏa mỗi biến cố.','Số mặt khác nhau.'],khen:'Đúng!',ly:`${m[1]} mặt so với ${n[1]} mặt.`}};
const sinhVong=()=>({loai:'chon',hoi:'Vòng quay chia 8 ô bằng nhau: 4 ô đỏ, 3 ô xanh, 1 ô vàng. Kim dừng ở màu nào là khó xảy ra nhất?',opts:['Vàng','Đỏ','Xanh'],sai:['','Đỏ nhiều ô nhất.','Xanh có 3 ô.'],khen:'Đúng!',ly:QT});
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: "Rút bi xanh từ hộp có cả bi đỏ và bi xanh" là biến cố gì?',opts:['Ngẫu nhiên','Chắc chắn','Không thể'],sai:['','Có thể rút bi đỏ.','Có thể xảy ra.'],khen:'Đúng!',ly:'Ngẫu nhiên.'})},
 {pha:1,f:()=>({loai:'chon',hinh:MH.hopBi(7,2),hoi:'Hộp có 7 bi đỏ và 2 bi xanh. Rút một bi (không nhìn). Em đoán bi màu gì thì dễ đúng hơn?',opts:['Đỏ','Xanh','Như nhau'],sai:['','Ít bi xanh hơn.','7 nhiều hơn 2.'],khen:'Đúng! Nhiều kết quả thuận lợi hơn thì dễ xảy ra hơn.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'Gieo xúc xắc: "được số chẵn" và "được số lẻ" thì sao?',opts:['Khả năng như nhau (3 mặt mỗi loại)','Chẵn dễ hơn','Lẻ dễ hơn'],sai:['','Đếm: 2, 4, 6 và 1, 3, 5.','Đếm: 2, 4, 6 và 1, 3, 5.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['So sánh khả năng xảy ra: đếm số kết quả',' .'],hoi:'Gọi tên. Điền chỗ trống.',opts:['thuận lợi','không thể','lớn nhất'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhVong},
 {pha:4,f:sinhHop},
 {pha:4,f:sinhXX},
 {pha:4,f:sinhHop},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói: "Gieo được 6 chấm khó hơn gieo được 1 chấm vì 6 lớn hơn". Minh sai ở đâu?',opts:['Mỗi mặt chỉ có 1 kết quả, khả năng như nhau','Minh đúng','6 dễ hơn'],sai:['','Độ lớn của số không quan trọng.','Như nhau.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Biến cố có nhiều kết quả thuận lợi hơn thì',' xảy ra hơn.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['dễ','khó','không'],sai:['','Ngược lại.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhHop},{pha:5,f:sinhXX}];
const SAO=[{pha:6,f:sinhHop},{pha:6,f:sinhXX},{pha:6,f:sinhVong},{pha:6,f:sinhXX}];
