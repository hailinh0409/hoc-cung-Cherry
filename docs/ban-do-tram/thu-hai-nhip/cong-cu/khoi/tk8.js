const QT='Vẽ biểu đồ đoạn thẳng từ bảng số liệu: (1) vẽ hai trục, trục ngang ghi các mốc, trục đứng chia đều các giá trị; (2) đánh dấu mỗi điểm theo cặp (mốc, giá trị); (3) nối các điểm liên tiếp bằng đoạn thẳng; (4) ghi tên biểu đồ, đơn vị.';
const BUOC=['Vẽ hai trục, ghi mốc và chia giá trị','Đánh dấu các điểm theo bảng','Nối các điểm liên tiếp','Ghi tên biểu đồ và đơn vị'];
const X=['Th1','Th2','Th3','Th4','Th5'];
const sinhThuTu=()=>{const sai1=[BUOC[1],BUOC[0],BUOC[2],BUOC[3]],sai2=[BUOC[0],BUOC[2],BUOC[1],BUOC[3]];return{loai:'chon',hoi:'Chọn thứ tự đúng các bước vẽ biểu đồ đoạn thẳng.',opts:[BUOC.join(' → '),sai1.join(' → '),sai2.join(' → ')],sai:['','Chưa có trục thì chưa đánh dấu điểm được.','Phải có điểm rồi mới nối.'],khen:'Đúng!',ly:QT}};
const sinhDiem=()=>{const Y=X.map(()=>R(2,9)*5),i=R(1,4),Y2=Y.map((v,j)=>j===i?null:v);const opts=[`(${X[i]}; ${Y[i]})`,`(${X[i]}; ${Y[i-1]})`,`(${X[i-1]}; ${Y[i]})`].filter((x,k,A)=>A.indexOf(x)===k);
 return{loai:'chon',hinh:duong(X,Y2,{max:50,buoc:10}),hoi:`Bảng: ${X.map((x,j)=>x+': '+Y[j]).join(', ')}. Bạn còn thiếu một điểm. Điểm cần đánh dấu là?`,opts,sai:['','Ghép đúng mốc với giá trị của mốc đó.','Ghép đúng mốc với giá trị của mốc đó.'],khen:'Đúng!',ly:`Mốc ${X[i]} có giá trị ${Y[i]}.`}};
const sinhChia=()=>{const k=pick([[45,'0, 10, 20, 30, 40, 50'],[180,'0, 50, 100, 150, 200'],[9,'0, 2, 4, 6, 8, 10']]);return{loai:'chon',hoi:`Giá trị lớn nhất trong bảng là ${k[0]}. Chia trục đứng thế nào cho hợp lí?`,opts:[k[1],'0, 1, 2, 3 (dừng ở 3)','Chia không đều, tùy ý'],sai:['','Trục không chứa hết các giá trị.','Trục phải chia đều.'],khen:'Đúng!',ly:'Chia đều, vượt giá trị lớn nhất một chút.'}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: trong biểu đồ đoạn thẳng, trục ngang ghi gì?',opts:['Các mốc (thời gian)','Các giá trị','Tên biểu đồ'],sai:['','Giá trị ở trục đứng.','Tên ghi ở trên.'],khen:'Đúng!',ly:'Mốc.'})},
 {pha:1,f:()=>({loai:'chon',hinh:duong(X,[null,null,null,null,null],{max:50,buoc:10}),hoi:'Bảng số cây trồng được: Th1: 20, Th2: 35, Th3: 30, Th4: 45, Th5: 40. Đã có hai trục. Bước tiếp theo?',opts:['Đánh dấu các điểm theo bảng','Nối các đoạn thẳng','Tô màu'],sai:['','Chưa có điểm để nối.','Không cần.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:duong(X,[20,35,30,45,40],{max:50,buoc:10}),hoi:'Đã đánh dấu và nối các điểm. Còn thiếu gì?',opts:['Tên biểu đồ và đơn vị','Không thiếu gì','Thêm một trục'],sai:['','Người xem cần biết biểu đồ nói về gì.','Hai trục là đủ.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Trục đứng phải chia',' .'],hoi:'Gọi tên yêu cầu. Điền chỗ trống.',opts:['đều','ngẫu nhiên','theo màu'],sai:['','Chia ngẫu nhiên làm sai hình.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhThuTu},
 {pha:4,f:sinhDiem},
 {pha:4,f:sinhChia},
 {pha:4,f:sinhDiem},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh vẽ trục đứng ghi 0, 10, 15, 30, 50 với các vạch cách đều nhau. Minh sai ở đâu?',opts:['Các khoảng giá trị không đều (10, 5, 15, 20)','Không sai','Phải bắt đầu từ 10'],sai:['','Vạch cách đều thì giá trị cũng phải cách đều.','Thường bắt đầu từ 0.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Vẽ xong, kiểm tra từng điểm với',' số liệu.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['bảng','trí nhớ','bạn bên cạnh'],sai:['','Dễ sai.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhThuTu},{pha:5,f:sinhDiem}];
const SAO=[{pha:6,f:sinhDiem},{pha:6,f:sinhChia},{pha:6,f:sinhThuTu},{pha:6,f:sinhDiem}];
