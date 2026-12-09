const QT='**Đường trung trực** của một đoạn thẳng là đường thẳng **vuông góc** với đoạn thẳng ấy **tại trung điểm** của nó. Cần đủ cả hai điều: vuông góc và đi qua trung điểm.';
const sinhHinh=()=>{const k=pick([0,1,2]),hinh=k===0?veTT({M:false}):k===1?veTT({M:false,gach:false}):veTT({M:false,vuong:false});
 return{loai:'chon',hinh,hoi:'Đường thẳng d trong hình có phải đường trung trực của AB không?',opts:k===0?['Có: vuông góc tại trung điểm','Không: chưa vuông góc','Không: không qua trung điểm']:k===1?['Chưa chắc: chưa biết I là trung điểm','Có','Không bao giờ']:['Chưa chắc: chưa biết d vuông góc AB','Có','Không bao giờ'],sai:['','Kiểm tra cả hai dấu hiệu: ô vuông và gạch bằng nhau.','Kiểm tra cả hai dấu hiệu: ô vuông và gạch bằng nhau.'],khen:'Đúng!',ly:QT}};
const sinhTinh=()=>{const v=R(3,14)*2,k=pick([0,1]);return k?dien([['IA = [0] cm']],[v/2],{hinh:veTT({M:false}),hoi:`d là đường trung trực của AB, AB = ${v} cm. Tính IA.`,kiem:kSo(v/2,[[v,'I là trung điểm, IA bằng nửa AB.']]),khen:'Đúng!',ly:`IA = ${v} : 2 = ${v/2} cm.`})
 :dien([['góc giữa d và AB = [0]°']],[90],{hinh:veTT({M:false,vuong:false}),hoi:'d là đường trung trực của AB. Góc giữa d và AB bằng bao nhiêu độ?',kiem:kSo(90,[]),khen:'Đúng!',ly:'Trung trực vuông góc với đoạn thẳng.'})};
const sinhChu=()=>{const L=[['Đường thẳng vuông góc với AB tại A','Không qua trung điểm.',0],['Đường thẳng đi qua trung điểm của AB và vuông góc với AB','',1],['Đường thẳng đi qua trung điểm của AB','Chưa biết vuông góc.',0],['Đường thẳng vuông góc với AB tại trung điểm của AB','',1],['Đường thẳng song song với AB','Không vuông góc.',0]],x=pick(L);
 return{loai:'chon',hoi:`"${x[0]}" có phải đường trung trực của AB không?`,opts:x[2]?['Có','Không']:['Không','Có'],sai:['',x[2]?'Đủ hai điều: vuông góc, qua trung điểm.':x[1]],khen:'Đúng!',ly:QT}};
const sinhKhay=()=>{const Y=['Vuông góc với AB tại trung điểm của AB','Đi qua trung điểm của AB và vuông góc với AB'],N=mix(['Vuông góc với AB tại A','Đi qua trung điểm của AB, tạo với AB góc 60°','Song song với AB','Vuông góc với AB tại một điểm gần B'])
 return{loai:'khay',hoi:'Mỗi thẻ mô tả một đường thẳng. Kéo thẻ vào đúng ô.',nhom:['Là trung trực của AB','Không phải'],the:mix([[Y[0],0],[Y[1],0],[N[0],1],[N[1],1]]),meo:'Cần đủ cả hai: vuông góc với AB và đi qua trung điểm AB.',khen:'Đúng hết!',ly:QT}};
const DAY=[
 {pha:0,f:()=>dien([['IA = [0] cm']],[5],{hoi:'Nhớ lại: đoạn AB dài 10 cm, I là trung điểm của AB. IA dài bao nhiêu?',kiem:kSo(5,[[10,'Trung điểm chia đôi đoạn thẳng.']]),khen:'Đúng! Trung điểm nằm giữa và cách đều A, B.',ly:'IA = 10 : 2 = 5 cm.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veTT({M:false,vuong:false,gach:false}),hoi:'Gấp tờ giấy sao cho A trùng B. Nếp gấp d cắt AB tại I. So sánh IA và IB.',opts:['IA = IB','IA > IB','IA < IB'],sai:['','A trùng B nên IA trùng IB.','A trùng B nên IA trùng IB.'],khen:'Đúng! I là **trung điểm** của AB.',ly:'IA = IB.'})},
 {pha:1,f:()=>dien([['Góc giữa d và AB = [0]°']],[90],{hinh:veTT({M:false,vuong:false}),hoi:'Mở giấy ra. Hai góc hai bên nếp gấp bằng nhau, cộng lại 180°. Mỗi góc bao nhiêu độ?',kiem:kSo(90,[[180,'Hai góc bằng nhau, cộng lại mới là 180°.']]),khen:'Đúng! Nếp gấp d **vuông góc** với AB **tại trung điểm** I. Đường thẳng như vậy gọi là **đường trung trực** của AB.',ly:'180° : 2 = 90°.'})},
 {pha:2,f:()=>({loai:'the',tieu:'Định nghĩa',hinh2:veTT({M:false}),hoi:'Đọc kĩ thẻ này nhé.',noi:'**Đường trung trực** của đoạn thẳng AB là đường thẳng **vuông góc** với AB **tại trung điểm** của AB.\nCần đủ **cả hai** điều. Trên hình: ô vuông ở I (vuông góc) và hai gạch bằng nhau (IA = IB).\nMỗi đoạn thẳng có đúng một đường trung trực.'})},
 {pha:2,f:sinhHinh},
 {pha:2,f:sinhKhay},
 {pha:3,f:()=>({loai:'sx',hoi:'Xem mẫu: Cherry vẽ đường trung trực của AB bằng thước và ê ke. Xếp các bước.',the:['Đo AB, đánh dấu trung điểm I','Đặt ê ke: một cạnh góc vuông nằm trên AB, đỉnh góc vuông ở I','Kẻ theo cạnh góc vuông còn lại, được đường thẳng d'],meo:'Muốn vuông góc tại trung điểm thì phải có trung điểm trước.',khen:'Đúng!',ly:'Trung điểm trước, rồi vuông góc tại đó.'})},
 {pha:4,f:sinhTinh},
 {pha:4,f:sinhHinh},
 {pha:4,f:sinhKhay},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh vẽ đường trung trực của AB: kẻ đường thẳng qua trung điểm I, "nghiêng nghiêng cho đẹp". Minh sai ở đâu?',opts:['Phải vuông góc với AB tại I','Minh đúng','Phải đi qua A'],sai:['','Thiếu điều kiện vuông góc.','Trung trực đi qua trung điểm, không qua A.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhTinh},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Vẽ trung trực: đánh dấu trung điểm rồi dùng',' kẻ đường vuông góc.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['ê ke','thước đo góc 45°','compa đo độ dài'],sai:['','Đường trung trực tạo góc 90°, không phải 45°.','Compa không kẻ được đường vuông góc theo cách này.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhKhay},{pha:5,f:sinhTinh}];
const SAO=[{pha:6,f:sinhHinh},{pha:6,f:sinhTinh},{pha:6,f:sinhKhay},{pha:6,f:sinhChu}];
