them=r"""const sinhKhay=()=>{const T=[];for(const t of [0,0,1,1,2,2]){let b,c;for(;;){b=R(15,110);c=R(15,110);const a=180-b-c;if(a<10)continue;const m=Math.max(a,b,c);if(t===0&&m<90||t===2&&m>90)break;if(t===1){b=R(20,70);c=90-b;break}}T.push([mix([180-b-c,b,c]).map(x=>x+'°').join(', '),t])}
 return{loai:'khay',hoi:'Mỗi thẻ là ba góc của một tam giác. Kéo vào đúng loại.',nhom:LS,the:mix(T),meo:'Chỉ nhìn góc lớn nhất: nhỏ hơn 90°, bằng 90° hay lớn hơn 90°.',khen:'Đúng hết!',ly:QT}};
"""
re0="{pha:0,f:()=>({loai:'meo',mau:['Góc 100° là góc',' .'],hoi:'Nhớ lại. Điền chỗ trống.',opts:['tù','nhọn','vuông'],sai:['','Góc nhọn nhỏ hơn 90°.','Góc vuông đúng 90°.'],khen:'Đúng! Góc tù lớn hơn 90°.',ly:'Góc tù lớn hơn 90° và nhỏ hơn 180°.'})}"
the="{pha:2,f:()=>({loai:'the',tieu:'Ba loại tam giác theo góc',hoi:'Đọc kĩ thẻ này nhé.',noi:'• **Tam giác nhọn**: ba góc đều nhọn.\\n• **Tam giác vuông**: có một góc vuông.\\n• **Tam giác tù**: có một góc tù.\\nMẹo: chỉ cần xem **góc lớn nhất**.'})}"
lam('h2-pl',them,[re0,1,2,4,the,'{pha:2,f:sinhKhay}',5,6,7,'{pha:4,f:sinhKhay}',8,3,9],'{pha:5,f:sinhKhay},{pha:5,f:sinhPL}','{pha:6,f:sinhPL},{pha:6,f:sinhKhay},{pha:6,f:sinhTinhPL},{pha:6,f:sinhCo}')
