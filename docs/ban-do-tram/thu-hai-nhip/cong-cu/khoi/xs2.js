const QT='**Biến cố chắc chắn**: luôn xảy ra. **Biến cố không thể**: không bao giờ xảy ra. **Biến cố ngẫu nhiên**: có thể xảy ra, có thể không, tùy kết quả.';
const BC=[['Gieo xúc xắc được số nhỏ hơn 7',0],['Gieo xúc xắc được số 0',1],['Gieo xúc xắc được số 5',2],['Rút một bi từ hộp chỉ có bi đỏ, được bi đỏ',0],['Rút một bi từ hộp chỉ có bi đỏ, được bi xanh',1],['Rút một bi từ hộp có bi đỏ và bi xanh, được bi xanh',2],['Tung đồng xu được mặt ngửa',2],['Tháng 2 năm sau có 32 ngày',1],['Mặt trời mọc ở phía đông',0],['Rút thẻ từ các thẻ ghi 2, 4, 6, 8 được số chẵn',0],['Rút thẻ từ các thẻ ghi 2, 4, 6, 8 được số 5',1],['Rút thẻ từ các thẻ ghi 2, 4, 6, 8 được số lớn hơn 5',2]];
const TEN=['Chắc chắn','Không thể','Ngẫu nhiên'];
const sinhLoai=()=>{const b=pick(BC);return{loai:'chon',hoi:`"${b[0]}" là biến cố gì?`,opts:[TEN[b[1]],...TEN.filter((_,i)=>i!==b[1])],sai:['','Hỏi: luôn xảy ra, không bao giờ, hay tùy lúc?','Hỏi: luôn xảy ra, không bao giờ, hay tùy lúc?'],khen:'Đúng!',ly:QT}};
const sinhTim=()=>{const k=R(0,2),d=pick(BC.filter(b=>b[1]===k)),s=mix(BC.filter(b=>b[1]!==k)).slice(0,2);return{loai:'chon',hoi:`Biến cố nào là biến cố **${TEN[k].toLowerCase()}**?`,opts:[d[0],...s.map(b=>b[0])],sai:['','Biến cố này loại khác.','Biến cố này loại khác.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: "gieo được số chẵn" là gì của phép thử gieo xúc xắc?',opts:['Biến cố','Phép thử'],sai:['','Phép thử là việc gieo.'],khen:'Đúng!',ly:'Biến cố.'})},
 {pha:1,f:()=>({loai:'chon',hinh:MH.xucXac(),hoi:'Gieo xúc xắc. "Được số từ 1 đến 6" có lúc nào không xảy ra?',opts:['Không: luôn xảy ra','Có'],sai:['','Mặt nào cũng từ 1 đến 6.'],khen:'Đúng! Gọi là biến cố **chắc chắn**.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'"Gieo được 8 chấm" thì sao?',opts:['Không bao giờ xảy ra','Luôn xảy ra','Tùy lúc'],sai:['','Không có mặt 8.','Không có mặt 8.'],khen:'Đúng! Biến cố **không thể**. Còn "được 4 chấm" là **ngẫu nhiên**.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Biến cố có thể xảy ra, có thể không gọi là biến cố',' .'],hoi:'Gọi tên. Điền chỗ trống.',opts:['ngẫu nhiên','chắc chắn','không thể'],sai:['','Chắc chắn là luôn xảy ra.','Không thể là không bao giờ.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hoi:'Cherry hỏi ba câu: "Có kết quả nào làm nó xảy ra không? Có kết quả nào làm nó không xảy ra không?" Với "Rút thẻ từ 1 đến 5 được số nhỏ hơn 10": mọi thẻ đều nhỏ hơn 10. Vậy?',opts:['Chắc chắn','Ngẫu nhiên','Không thể'],sai:['','Không có thẻ nào làm nó sai.','Mọi thẻ đều thỏa.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhLoai},
 {pha:4,f:sinhTim},
 {pha:4,f:sinhLoai},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói: "Tung đồng xu được mặt ngửa là chắc chắn vì lần trước mình tung được ngửa". Minh sai ở đâu?',opts:['Có thể ra sấp nên là ngẫu nhiên','Minh đúng','Là không thể'],sai:['','Một lần chưa nói được gì.','Có thể xảy ra.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Tìm một kết quả làm biến cố xảy ra và một kết quả làm nó',' xảy ra: có cả hai là ngẫu nhiên.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['không','luôn','chắc chắn'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhLoai},{pha:5,f:sinhTim}];
const SAO=[{pha:6,f:sinhLoai},{pha:6,f:sinhTim},{pha:6,f:sinhLoai},{pha:6,f:sinhTim}];
