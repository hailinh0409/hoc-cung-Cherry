them=r"""const sinhKhay=()=>{const [X,Y,Z]=pick(NOI),a=R(6,15),b=R(2,a-2),In=[a-b,a+b,a-b+1,a+b-1,a],Out=[a-b-1,a+b+1,a+b+R(2,5)].filter(x=>x>0);
 const T=[...mix([...new Set(In)]).slice(0,3).map(x=>[x+' km',0]),...mix(Out).slice(0,3).map(x=>[x+' km',1])];
 return{loai:'khay',hoi:`${X[0].toUpperCase()+X.slice(1)} cách ${Y} ${a} km, ${Y} cách ${Z} ${b} km. ${X} có thể cách ${Z} bao nhiêu? Kéo vào đúng ô.`,nhom:['Có thể','Không thể'],the:mix(T),meo:`Gần nhất ${a} − ${b}, xa nhất ${a} + ${b} (khi thẳng hàng).`,khen:'Đúng hết!',ly:QT}};
"""
re0="{pha:0,f:()=>({loai:'meo',mau:['Tam giác có hai cạnh 9 cm và 4 cm thì cạnh thứ ba x thỏa mãn',' .'],hoi:'Nhớ lại. Điền chỗ trống.',opts:['5 < x < 13','4 < x < 9','x > 13'],sai:['','Lấy hiệu và tổng: 9 − 4, 9 + 4.','Lấy hiệu và tổng: 9 − 4, 9 + 4.'],khen:'Đúng!',ly:'9 − 4 < x < 9 + 4.'})}"
the="{pha:2,f:()=>({loai:'the',tieu:'Khoảng cách giữa ba nơi',hoi:'Đọc kĩ thẻ này nhé.',hinh2:MH.baNoi(1),noi:'Với ba nơi A, B, C bất kì:\\n**AB − BC ≤ AC ≤ AB + BC**.\\nDấu bằng khi ba nơi **thẳng hàng**.\\nChẳng hạn: nhà cách trường 3 km, trường cách sân 1 km thì nhà cách sân từ 2 km đến 4 km.'})}"
lam('h3c3',them,[re0,1,2,3,the,'{pha:2,f:sinhKhay}',4,5,6,'{pha:4,f:sinhKhay}',7,8,9],'{pha:5,f:sinhKhay},{pha:5,f:sinhMin}','{pha:6,f:sinhMin},{pha:6,f:sinhKhay},{pha:6,f:sinhThang},{pha:6,f:sinhPhat}')
