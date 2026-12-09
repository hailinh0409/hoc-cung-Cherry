const QT='**Xác suất** của một biến cố là một số từ **0 đến 1** đo khả năng xảy ra của nó. Biến cố **không thể** có xác suất **0**; biến cố **chắc chắn** có xác suất **1**. Khi các kết quả có khả năng như nhau: xác suất = số kết quả thuận lợi : số kết quả có thể.';
const sinhGan=()=>{const b=pick([['Gieo xúc xắc được số 7',0],['Gieo xúc xắc được số nhỏ hơn 10',1],['Rút bi đỏ từ hộp chỉ có bi đỏ',1],['Tháng có 35 ngày',0]]);return{loai:'chon',hoi:`Xác suất của biến cố "${b[0]}" là?`,opts:b[1]?['1','0','{1/2}']:['0','1','{1/2}'],sai:['',b[1]?'Biến cố này chắc chắn.':'Biến cố này không thể.','Đây không phải biến cố ngẫu nhiên.'],khen:'Đúng!',ly:QT}};
const sinhPS=()=>{const n=pick([4,5,6,8,10]),k=R(1,n-1);return dien([[`Xác suất = {[0]/[1]}`]],[k,n],{hoi:`Hộp có ${n} thẻ giống nhau, trong đó ${k} thẻ ghi chữ A. Rút ngẫu nhiên một thẻ. Xác suất rút được thẻ chữ A? (Viết dạng phân số, không cần rút gọn.)`,kiem:v=>v[1]&&v[0]*n===k*v[1]?'':'Số thẻ A : tổng số thẻ.',khen:'Đúng!',ly:`{${k}/${n}}.`})};
const sinhKhoang=()=>{const v=pick(['1,5','−0,2','{7/5}','0,4','{2/3}','0']),ok=['0,4','{2/3}','0'].includes(v);return{loai:'chon',hoi:`Một bạn nói xác suất của một biến cố là ${v}. Có thể đúng không?`,opts:ok?['Có thể','Không thể']:['Không thể: xác suất phải từ 0 đến 1','Có thể'],sai:['',ok?'Số này nằm trong đoạn từ 0 đến 1.':'Xác suất không nhỏ hơn 0, không lớn hơn 1.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: "Gieo xúc xắc được số 0" là biến cố gì?',opts:['Không thể','Chắc chắn','Ngẫu nhiên'],sai:['','Không có mặt 0.','Không có mặt 0.'],khen:'Đúng!',ly:'Không thể.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Ta đo khả năng xảy ra bằng một số. Biến cố không bao giờ xảy ra nên ứng với số nào?',opts:['0','1','100'],sai:['','1 là chắc chắn.','Thang đo từ 0 đến 1.'],khen:'Đúng! Xác suất **0**.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:MH.dongXu(),hoi:'Tung đồng xu cân đối: hai mặt khả năng như nhau. Xác suất ra mặt ngửa?',opts:['{1/2}','1','0'],sai:['','Không chắc chắn.','Có thể xảy ra.'],khen:'Đúng! Một trong hai kết quả.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Xác suất là một số từ 0 đến',' .'],hoi:'Gọi tên. Điền chỗ trống.',opts:['1','10','100'],sai:['','Không phải.','Phần trăm thì đến 100%, nhưng số là 1.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>dien([['Xác suất = {[0]/[1]}']],[1,6],{hoi:'Cherry: gieo xúc xắc, có 6 kết quả như nhau, chỉ 1 kết quả là mặt 4. Xác suất được mặt 4?',kiem:v=>v[0]==1&&v[1]==6?'':'1 kết quả thuận lợi trên 6.',khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhGan},
 {pha:4,f:sinhKhoang},
 {pha:4,f:sinhPS},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói: "Xác suất trời mưa ngày mai là 2 vì trời đang rất âm u". Minh sai ở đâu?',opts:['Xác suất không lớn hơn 1','Minh đúng','Phải là 0'],sai:['','Thang đo từ 0 đến 1.','Có thể mưa.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Không thể → 0; chắc chắn →',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['1','{1/2}','10'],sai:['','Đó là "như nhau" của hai kết quả.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhGan},{pha:5,f:sinhKhoang}];
const SAO=[{pha:6,f:sinhGan},{pha:6,f:sinhPS},{pha:6,f:sinhKhoang},{pha:6,f:sinhGan}];
