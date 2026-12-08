const QT='Viết biểu thức từ lời: gọi số chưa biết bằng chữ, rồi dịch từng cụm: "tổng" là +, "hiệu" là −, "tích" là ·, "thương" là :, "gấp k lần" là nhân k, "bình phương" là mũ 2. Nhớ dùng **ngoặc** khi cả một tổng (hiệu) được nhân, chia.';
const L=[['Tổng của x và 5','x + 5',['5x','x − 5']],['Hiệu của a và 3','a − 3',['3 − a','a + 3']],['Gấp đôi tổng của x và y','2(x + y)',['2x + y','x + 2y']],['Bình phương của tổng a và b','(a + b)²','a² + b²'.split('|').concat(['a + b²'])],['Tổng các bình phương của a và b','a² + b²',['(a + b)²','2(a + b)']],['Tích của x với hiệu của x và 1','x(x − 1)',['x · x − 1','x − 1']],['Chu vi hình chữ nhật dài a, rộng b','2(a + b)',['a · b','a + b']],['Diện tích hình vuông cạnh x','x²',['4x','2x']],['Số tiền mua x quyển vở, mỗi quyển 8 nghìn đồng','8x',['x + 8','{x/8}']],['Quãng đường đi trong t giờ với vận tốc 40 km/h','40t',['{40/t}','40 + t']]];
const sinhViet=()=>{const x=pick(L);return{loai:'chon',hoi:`Viết biểu thức: **${x[0]}**.`,opts:[x[1],...x[2]],sai:['','Đọc kĩ từng cụm từ, chú ý ngoặc.','Đọc kĩ từng cụm từ, chú ý ngoặc.'],khen:'Đúng!',ly:`${x[0]}: ${x[1]}.`}};
const sinhDoc=()=>{const x=pick(L.slice(0,7)),k=mix(L.slice(0,7).filter(y=>y!==x)).slice(0,2);return{loai:'chon',hoi:`Biểu thức ${x[1]} diễn tả điều gì?`,opts:[x[0],...k.map(y=>y[0])],sai:['','Dịch ngược từng phép tính.','Dịch ngược từng phép tính.'],khen:'Đúng!',ly:QT}};
const sinhTien=()=>{const a=R(5,9),b=R(10,20);return{loai:'chon',hoi:`Mua x cái bút giá ${a} nghìn đồng một cái và một hộp màu giá ${b} nghìn đồng. Tổng số tiền (nghìn đồng)?`,opts:[`${a}x + ${b}`,`${a}(x + ${b})`,`${a+b}x`],sai:['','Hộp màu chỉ mua một hộp, không nhân x.','Chỉ bút mới nhân x.'],khen:'Đúng!',ly:`${a}x + ${b}.`}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: biến trong biểu thức 3a + 1 là?',opts:['a','3','1'],sai:['','3 là số.','1 là số.'],khen:'Đúng!',ly:'a.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'"Một số cộng thêm 7". Gọi số đó là x. Viết?',opts:['x + 7','7x','x − 7'],sai:['','Đó là nhân.','Đó là trừ.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'"Ba lần tổng của x và 2". Viết?',opts:['3(x + 2)','3x + 2','x + 3 · 2'],sai:['','Ba lần **tổng**: cả tổng phải nhân 3, cần ngoặc.','Không phải.'],khen:'Đúng! Có chữ "tổng" bị nhân thì cần **ngoặc**.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Cả một tổng được nhân thì phải đặt trong',' .'],hoi:'Gọi tên. Điền chỗ trống.',opts:['ngoặc','phân số','căn'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hoi:'Cherry dịch "hiệu của bình phương x và 4": bình phương x là x², hiệu với 4 là trừ 4. Kết quả?',opts:['x² − 4','(x − 4)²','4 − x²'],sai:['','Đó là bình phương của hiệu.','Thứ tự ngược.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhViet},
 {pha:4,f:sinhDoc},
 {pha:4,f:sinhTien},
 {pha:4,f:()=>({loai:'chon',hoi:'"Gấp đôi tổng của a và 5". Minh viết 2a + 5. Minh sai ở đâu?',opts:['Thiếu ngoặc: phải là 2(a + 5)','Không sai','Phải là a + 10'],sai:['','Cả tổng phải nhân 2.','Thiếu nhân với a.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Viết xong, thay một số thử để',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['kiểm tra','tô màu','vẽ hình'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhViet},{pha:5,f:sinhTien}];
const SAO=[{pha:6,f:sinhViet},{pha:6,f:sinhDoc},{pha:6,f:sinhTien},{pha:6,f:sinhViet}];
