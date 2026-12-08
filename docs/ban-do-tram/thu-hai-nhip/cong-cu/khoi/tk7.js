const QT='Biểu đồ đoạn thẳng: trục ngang là các **mốc** (ngày, tháng, năm), trục đứng là **giá trị**. Mỗi điểm cho giá trị tại một mốc; các đoạn thẳng nối điểm liên tiếp.';
const CHU=[[['T2','T3','T4','T5','T6','T7'],'Nhiệt độ lúc 12 giờ (°C)','°C',[24,35]],[['Th1','Th2','Th3','Th4','Th5','Th6'],'Số sách thư viện cho mượn','quyển',[30,90]],[['2019','2020','2021','2022','2023','2024'],'Số học sinh của trường','HS',[400,700]]];
const sinhDoc=()=>{const C=pick(CHU),[a,b]=C[3],st=b>100?10:b>50?5:1,Y=C[0].map(()=>Math.round(R(a,b)/st)*st),i=R(0,5);return dien([[`Tại ${C[0][i]}: [0] ${C[2]}`]],[Y[i]],{hinh:duong(C[0],Y,{dv:C[2]}),hoi:`${C[1]}. Đọc giá trị tại mốc **${C[0][i]}**.`,kiem:kSo(Y[i],[]),khen:'Đúng!',ly:`Điểm trên mốc ${C[0][i]} ghi ${Y[i]}.`})};
const sinhMax=()=>{const C=pick(CHU),[a,b]=C[3],st=b>100?10:b>50?5:1;let Y;do{Y=C[0].map(()=>Math.round(R(a,b)/st)*st)}while(new Set(Y).size<6);const k=pick([0,1]),v=k?Math.max(...Y):Math.min(...Y),i=Y.indexOf(v);
 return{loai:'chon',hinh:duong(C[0],Y,{dv:C[2]}),hoi:`${C[1]}. Mốc nào có giá trị **${k?'cao':'thấp'} nhất**?`,opts:[C[0][i],...mix(C[0].filter((_,j)=>j!==i)).slice(0,2)],sai:['','Tìm điểm '+(k?'cao':'thấp')+' nhất trên biểu đồ.','Tìm điểm '+(k?'cao':'thấp')+' nhất trên biểu đồ.'],khen:'Đúng!',ly:`${C[0][i]}: ${v}.`}};
const sinhHieu=()=>{const C=CHU[0],Y=C[0].map(()=>R(24,35)),[i,j]=mix([0,1,2,3,4,5]).slice(0,2).sort();return dien([[`Chênh lệch: [0] °C`]],[Math.abs(Y[i]-Y[j])],{hinh:duong(C[0],Y,{dv:'°C'}),hoi:`Nhiệt độ ${C[0][i]} và ${C[0][j]} chênh nhau bao nhiêu độ?`,kiem:kSo(Math.abs(Y[i]-Y[j]),[]),khen:'Đúng!',ly:`|${Y[i]} − ${Y[j]}| = ${Math.abs(Y[i]-Y[j])}.`})};
const Y0=[28,31,30,33,29,26];
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: biểu đồ hình quạt cho biết gì?',opts:['Mỗi phần chiếm bao nhiêu phần trăm','Sự thay đổi theo thời gian','Vị trí trên bản đồ'],sai:['','Đó là việc của biểu đồ đoạn thẳng.','Không phải.'],khen:'Đúng! Hôm nay: biểu đồ cho thấy **thay đổi theo thời gian**.',ly:'Phần trăm.'})},
 {pha:1,f:()=>({loai:'chon',hinh:duong(CHU[0][0],Y0,{dv:'°C'}),hoi:'Biểu đồ nhiệt độ lúc 12 giờ trong tuần. Trục ngang ghi gì?',opts:['Các ngày trong tuần','Nhiệt độ','Giờ trong ngày'],sai:['','Nhiệt độ ở trục đứng.','Đều là 12 giờ.'],khen:'Đúng! Trục đứng là nhiệt độ.',ly:QT})},
 {pha:1,f:()=>dien([['Thứ Năm: [0] °C']],[33],{hinh:duong(CHU[0][0],Y0,{dv:'°C'}),hoi:'Nhìn điểm trên mốc T5. Nhiệt độ thứ Năm?',kiem:kSo(33,[]),khen:'Đúng!',ly:'33 °C.'})},
 {pha:2,f:()=>({loai:'meo',mau:['Mỗi',' trên biểu đồ cho giá trị tại một mốc.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['điểm','đoạn thẳng','màu'],sai:['','Đoạn thẳng nối hai điểm.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hinh:duong(CHU[0][0],Y0,{dv:'°C'}),hoi:'Cherry tìm ngày nóng nhất: tìm điểm cao nhất rồi dóng xuống trục ngang. Ngày nào?',opts:['T5','T3','T7'],sai:['','31 < 33.','T7 thấp nhất.'],khen:'Đúng!',ly:'33 °C, thứ Năm.'})},
 {pha:4,f:sinhDoc},
 {pha:4,f:sinhMax},
 {pha:4,f:sinhHieu},
 {pha:4,f:()=>({loai:'chon',hinh:duong(CHU[0][0],Y0,{dv:'°C'}),hoi:'Minh đọc: "Nhiệt độ thứ Tư là 31 °C". Minh sai ở đâu?',opts:['Đọc nhầm mốc thứ Ba; thứ Tư là 30 °C','Minh đúng','Thứ Tư là 33 °C'],sai:['','Dóng đúng cột T4.','33 °C là thứ Năm.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Đọc biểu đồ: tìm',' trên trục ngang trước, rồi nhìn lên điểm.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['mốc','số lớn nhất','màu'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhDoc},{pha:5,f:sinhMax}];
const SAO=[{pha:6,f:sinhDoc},{pha:6,f:sinhHieu},{pha:6,f:sinhMax},{pha:6,f:sinhDoc}];
