them=r"""const sinhKhay=()=>{const T=[];for(let n=0;n<6;n++){let a,b,c;for(;;){a=R(20,110);b=R(20,110);c=180-a-b;if(c>=15)break}const ok=n%2===0;if(!ok)c+=pick([-10,10,20]);T.push([`${a}°, ${b}°, ${c}°`,ok?0:1])}
 return{loai:'khay',hoi:'Mỗi thẻ là ba góc. Có tam giác nào có ba góc như vậy không? Kéo vào đúng ô.',nhom:['Có (tổng 180°)','Không có'],the:mix(T),meo:'Cộng ba số: đúng 180° thì có.',khen:'Đúng hết!',ly:QT}};
const BUOC=['«A» + «B» + «C» = 180°','«A» = 180° − 50° − 60°','«A» = 70°'];
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Tổng ba góc của tam giác',hoi:'Đọc kĩ thẻ này nhé.',hinh2:veTG(tgGoc(50,60),{goc:{A:{t:'70°',mau:'do'},B:{t:'50°',mau:'lam'},C:{t:'60°',mau:'vang'}}}),noi:'Trong mọi tam giác: **«A» + «B» + «C» = 180°**.\\nBiết hai góc, tính góc thứ ba:\\n**180° trừ tổng hai góc đã biết**.\\nChẳng hạn: 180° − (50° + 60°) = 70°.'})}"
sx="{pha:3,f:()=>({loai:'sx',hinh:veTG(tgGoc(50,60),{goc:{A:{t:'?',mau:'do'},B:{t:'50°',mau:'lam'},C:{t:'60°',mau:'vang'}}}).replace('<svg','<svg style=\"max-height:140px\"'),hoi:'Xem mẫu: tính «A». Xếp các dòng theo thứ tự.',the:BUOC,meo:'Viết tổng ba góc trước, rồi thay số.',khen:'Đúng!',ly:BUOC.join('; ')+'.'})}"
lam('h2-g3',them,[0,1,2,3,4,the,'{pha:2,f:sinhKhay}',sx,5,6,7,8,'{pha:4,f:sinhKhay}',9],'{pha:5,f:sinhKhay},{pha:5,f:sinhG3}','{pha:6,f:sinhG3},{pha:6,f:sinhKhay},{pha:6,f:sinhDeu},{pha:6,f:sinhCo}')
