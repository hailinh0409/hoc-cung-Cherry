them=r"""const sinhKhay=()=>{const T=[];for(const ok of [1,1,1,0,0,0]){const [a,b,c]=bo(ok);T.push([mix([a,b,c]).join(' cm, ')+' cm',ok?0:1])}
 return{loai:'khay',hoi:'Mỗi thẻ là ba que. Ghép được tam giác không? Kéo vào đúng ô.',nhom:['Ghép được','Không ghép được'],the:mix(T),meo:'Cộng hai que ngắn: phải **lớn hơn** que dài nhất.',khen:'Đúng hết!',ly:QT}};
"""
re0="{pha:0,f:()=>({loai:'meo',hinh:motTG({ten:'ABC'}).hinh,mau:['Đi từ B đến C: đi thẳng thì',' đi vòng qua A.'],hoi:'Nhớ lại. Điền chỗ trống.',opts:['ngắn hơn','dài hơn','bằng'],sai:['','Đường thẳng là đường ngắn nhất.','Đường thẳng là đường ngắn nhất.'],khen:'Đúng! Vậy BC < BA + AC.',ly:'Đường thẳng ngắn nhất.'})}"
the="{pha:2,f:()=>({loai:'the',tieu:'Bất đẳng thức tam giác',hoi:'Đọc kĩ thẻ này nhé.',hinh2:MH.que([4,5,7]),noi:'Trong tam giác, **mỗi cạnh nhỏ hơn tổng hai cạnh kia**.\\nBa đoạn ghép được tam giác khi:\\n**tổng hai đoạn ngắn > đoạn dài nhất**.\\nChẳng hạn: 4 + 5 = 9 > 7 nên ghép được.'})}"
lam('h3c1',them,[re0,1,2,3,the,'{pha:2,f:sinhKhay}',4,5,6,'{pha:4,f:sinhKhay}',7,8,9],'{pha:5,f:sinhKhay},{pha:5,f:sinhKT}','{pha:6,f:sinhKT},{pha:6,f:sinhKhay},{pha:6,f:sinhBo},{pha:6,f:sinhTong}')
