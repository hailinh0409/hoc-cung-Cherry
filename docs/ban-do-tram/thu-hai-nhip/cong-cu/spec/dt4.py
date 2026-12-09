them=r"""const sinhKhayDon=()=>{const D=[['5',0],['x',0],['−3x²',0],['{1/2}x³',0],['7x',0],['{3/x}',1],['x + 1',1],['2x − 5',1],['x² + x',1]];
 return{loai:'khay',hoi:'Biểu thức nào là **đơn thức**? Kéo vào đúng ô.',nhom:['Đơn thức','Không phải đơn thức'],the:mix(mix(D.slice(0,5)).slice(0,3).concat(mix(D.slice(5)).slice(0,2))),meo:'Đơn thức: một số, một biến, hoặc tích số với lũy thừa của biến. Không có phép cộng, trừ, không chia cho biến.',khen:'Đúng hết!',ly:QT}};
const sinhGhepHT=()=>{const P=[['5x − 1',2],['4x² − x + 9',3],['2x³ − 5x + x² + 1',4]],B=mix(['2','3','4']);
 return{loai:'khay',ghep:1,hoi:'Mỗi đa thức có mấy hạng tử? Kéo tới số đúng.',nhom:B,the:mix(P.map(x=>[x[0],B.indexOf(String(x[1]))])),meo:'Tách tại các dấu + và −, mỗi phần là một hạng tử.',khen:'Đúng hết!',ly:QT}};
"""
re0="{pha:0,f:()=>({loai:'meo',mau:['x³ nghĩa là',' .'],hoi:'Nhớ lại. Điền chỗ trống.',opts:['x · x · x','3 · x','x + x + x'],sai:['','Đó là 3x.','Đó cũng là 3x.'],khen:'Đúng!',ly:'x³ = x · x · x.'})}"
the="{pha:2,f:()=>({loai:'the',tieu:'Đơn thức, đa thức',hoi:'Đọc kĩ thẻ này nhé.',noi:'• **Đơn thức một biến**: số, biến, hoặc tích của số với lũy thừa của biến. Chẳng hạn: 5, x, −3x², {1/2}x³.\\n• **Đa thức**: tổng các đơn thức. Mỗi đơn thức là một **hạng tử**.\\n• {3/x} **không** là đơn thức (chia cho biến).'})}"
lam('dt4',them,[re0,1,2,3,the,4,'{pha:4,f:sinhKhayDon}',5,6,'{pha:4,f:sinhGhepHT}',7,8,9],'{pha:5,f:sinhKhayDon},{pha:5,f:sinhHT}','{pha:6,f:sinhDon},{pha:6,f:sinhKhayDon},{pha:6,f:sinhHT},{pha:6,f:sinhGhepHT}')
