them=r"""const sinhGhepK=()=>{const k=R(2,9),X=mix([1,2,3,4,5,6,7,8,10]).slice(0,3),B=mix(X.map(x=>String(k*x)));
 return{loai:'khay',ghep:1,hoi:`y tỉ lệ thuận với x theo hệ số ${k}: y = ${k}x. Kéo mỗi giá trị x tới y đúng.`,nhom:B,the:X.map(x=>['x = '+x,B.indexOf(String(k*x))]),meo:`Nhân x với ${k}.`,khen:'Đúng hết!',ly:QT}};
const sinhSxK=()=>({loai:'sx',hoi:'y tỉ lệ thuận với x; x = 5 thì y = 30. Tính y khi x = 7. Sắp xếp các bước đúng thứ tự.',the:['Tìm hệ số: k = 30 : 5 = 6','Viết công thức: y = 6x','Thay x = 7: y = 6 · 7','Kết quả: y = 42'],meo:'Tìm k trước, rồi mới tính y.',khen:'Đúng thứ tự!',ly:QT});
"""
re0="{pha:0,f:()=>({loai:'meo',mau:['1 kg táo giá 40 nghìn. Mua 3 kg giá ',' .'],hoi:'Nhớ lại. Chọn để điền chỗ trống.',opts:['120 nghìn','43 nghìn','80 nghìn'],sai:['','Không cộng thêm 3, mà nhân 3.','Đó là giá 2 kg.'],khen:'Đúng!',ly:'40 × 3 = 120 nghìn.'})}"
the="{pha:2,f:()=>({loai:'the',tieu:'Tỉ lệ thuận',hoi:'Đọc kĩ thẻ này nhé.',noi:'• y tỉ lệ thuận với x: **y = k · x** (k là hệ số tỉ lệ).\\n• Biết một cặp x, y: **k = y : x**.\\n• Biết k: y = k · x; x = y : k.\\n• x gấp đôi thì y gấp đôi; **không** cộng thêm.'})}"
lam('tl7',them,[re0,1,2,3,the,4,'{pha:3,f:sinhGhepK}',5,6,'{pha:4,f:sinhSxK}',7,8,9],'{pha:5,f:sinhY},{pha:5,f:sinhGhepK}','{pha:6,f:sinhY},{pha:6,f:sinhGhepK},{pha:6,f:sinhX},{pha:6,f:sinhSxK}')
