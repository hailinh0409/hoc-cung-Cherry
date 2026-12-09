them=r"""const sinhKhayTH=()=>{const A=mix(TH.filter(x=>x[1])).slice(0,3),C=mix(TH.filter(x=>!x[1])).slice(0,2);
 return{loai:'khay',hoi:'Hai đại lượng nào **tỉ lệ nghịch**? Kéo vào đúng ô.',nhom:['Tỉ lệ nghịch','Không phải tỉ lệ nghịch'],the:mix(A.map(x=>[x[0],0]).concat(C.map(x=>[x[0],1]))),meo:'Hỏi thử: cái này gấp đôi thì cái kia **giảm một nửa** không?',khen:'Đúng hết!',ly:QT}};
const sinhKhayBangN=()=>{const T=[],AA=mix([12,18,24,30,36]);for(let i=0;i<2;i++){const a=AA[i],X=i?[1,2,3]:[2,3,6];T.push([`x: ${X.join('; ')} → y: ${X.map(x=>a/x).join('; ')}`,0])}
 for(let i=0;i<2;i++){const k=R(2,6),X=[1,2,3+i];T.push([`x: ${X.join('; ')} → y: ${X.map(x=>i?k*x+1:k*x).join('; ')}`,1])}
 return{loai:'khay',hoi:'Bảng nào cho x, y **tỉ lệ nghịch**? Nhân từng cặp rồi kéo vào đúng ô.',nhom:['Tỉ lệ nghịch (tích không đổi)','Không phải'],the:mix(T),meo:'Nhân x với y ở từng cột. Mọi tích bằng nhau thì tỉ lệ nghịch.',khen:'Đúng hết!',ly:QT}};
"""
re0="{pha:0,f:()=>({loai:'meo',mau:['y tỉ lệ thuận với x thì ',' không đổi.'],hoi:'Nhớ lại. Chọn để điền chỗ trống.',opts:['thương y : x','tích x · y','tổng x + y'],sai:['','Tích không đổi là tỉ lệ nghịch.','Tổng thay đổi.'],khen:'Đúng!',ly:'y = kx nên y : x = k không đổi.'})}"
the="{pha:2,f:()=>({loai:'the',tieu:'Tỉ lệ nghịch',hoi:'Đọc kĩ thẻ này nhé.',noi:'• x, y **tỉ lệ nghịch**: **x · y = a** (a ≠ 0), hay y = {a/x}.\\n• Dấu hiệu: **tích** luôn không đổi.\\n• x gấp đôi thì y giảm một nửa.\\n• Cùng tăng chưa chắc là tỉ lệ thuận; phải kiểm tra thương.'})}"
lam('tl9',them,[re0,1,2,3,the,4,'{pha:3,f:sinhKhayTH}',5,6,7,'{pha:4,f:sinhKhayBangN}',8,9],'{pha:5,f:sinhBang},{pha:5,f:sinhKhayTH}','{pha:6,f:sinhBang},{pha:6,f:sinhKhayTH},{pha:6,f:sinhHS},{pha:6,f:sinhKhayBangN}')
