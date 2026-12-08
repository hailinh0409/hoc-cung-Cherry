const QT='**Tỉ lệ thuận:** cùng gấp lên (hoặc cùng giảm) như nhau, **thương** không đổi. **Tỉ lệ nghịch:** cái này gấp lên thì cái kia giảm đi bấy nhiêu lần, **tích** không đổi. Cùng tăng hoặc ngược chiều mà không theo "bấy nhiêu lần" thì không tỉ lệ.';
const TH=[['Số kg gạo mua và số tiền phải trả',0],['Số người làm và số ngày làm xong cùng một công việc',1],['Quãng đường đi được và thời gian (vận tốc không đổi)',0],['Vận tốc và thời gian đi hết quãng đường 120 km',1],['Số trang sách đọc mỗi ngày và số ngày đọc hết cuốn sách',1],['Số cạnh của đa giác đều cạnh 3 cm và chu vi của nó',0],['Số vòi nước (giống nhau) và thời gian bơm đầy bể',1],['Số bánh xe và số chiếc xe đạp',0]];
const sinhChon=()=>{const t=pick(TH);return{loai:'chon',hoi:`"${t[0]}" là hai đại lượng?`,opts:t[1]?['Tỉ lệ nghịch','Tỉ lệ thuận','Không tỉ lệ']:['Tỉ lệ thuận','Tỉ lệ nghịch','Không tỉ lệ'],sai:['','Hỏi: một cái gấp đôi thì cái kia gấp đôi hay giảm một nửa?','Có tỉ lệ.'],khen:'Đúng!',ly:QT}};
const sinhBang=()=>{const k=pick([0,1]),X=[2,4,6];const Y=k?X.map(x=>72/x):X.map(x=>5*x);return{loai:'chon',hoi:`x = ${X.join('; ')} thì y = ${Y.join('; ')}. x và y là?`,opts:k?['Tỉ lệ nghịch (x · y = 72)','Tỉ lệ thuận','Không tỉ lệ']:['Tỉ lệ thuận (y = 5x)','Tỉ lệ nghịch','Không tỉ lệ'],sai:['','Xem tích hay thương không đổi.','Có tỉ lệ.'],khen:'Đúng!',ly:QT}};
const sinhKhong=()=>({loai:'chon',hoi:'Bảng tuổi và chiều cao: 8 tuổi 125 cm; 10 tuổi 138 cm; 12 tuổi 149 cm. Hai đại lượng là?',opts:['Không tỉ lệ','Tỉ lệ thuận','Tỉ lệ nghịch'],sai:['','Thương 125 : 8, 138 : 10 khác nhau.','Chiều cao không giảm.'],khen:'Đúng!',ly:QT});
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: tỉ lệ nghịch thì cái gì không đổi?',opts:['Tích','Thương','Tổng'],sai:['','Thương không đổi là tỉ lệ thuận.','Không phải.'],khen:'Đúng!',ly:'Tích.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Đặt câu hỏi thử: "Gấp đôi số người làm thì số ngày làm xong thế nào?"',opts:['Giảm một nửa: tỉ lệ nghịch','Gấp đôi: tỉ lệ thuận','Không đổi'],sai:['','Đông người thì làm nhanh hơn.','Có đổi.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'"Gấp đôi số vở mua thì số tiền thế nào?"',opts:['Gấp đôi: tỉ lệ thuận','Giảm một nửa','Không đổi'],sai:['','Mua nhiều trả nhiều.','Có đổi.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Phân biệt bằng câu hỏi: "x',' thì y thế nào?"'],hoi:'Gọi tên câu hỏi thử. Điền chỗ trống.',opts:['gấp đôi','bằng 0','âm'],sai:['','Không giúp phân biệt.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhBang},
 {pha:4,f:sinhChon},
 {pha:4,f:sinhKhong},
 {pha:4,f:sinhChon},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói: "Số học sinh trong lớp và số bàn ghế cần là tỉ lệ nghịch vì càng nhiều học sinh thì càng nhiều bàn". Minh sai ở đâu?',opts:['Cùng tăng thì không thể là tỉ lệ nghịch; đây là tỉ lệ thuận','Minh đúng','Không liên quan'],sai:['','Nghịch là một tăng một giảm.','Có liên quan.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Thuận: thương không đổi. Nghịch:',' không đổi.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['tích','tổng','hiệu'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhChon},{pha:5,f:sinhBang}];
const SAO=[{pha:6,f:sinhChon},{pha:6,f:sinhBang},{pha:6,f:sinhChon},{pha:6,f:sinhKhong}];
