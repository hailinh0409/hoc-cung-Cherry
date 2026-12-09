them=r"""const sinhKhay=()=>{const T=[];for(let n=0;n<5;n++){const s=boBa(),a=[s.AB,s.BC,s.CA],co=n<2||(n===4&&Math.random()<.5),b=mix(a.slice());if(!co){const k=R(0,2);b[k]=b[k]+1}T.push([`${a.join(', ')} và ${b.join(', ')}`,co?0:1])}
 return{loai:'khay',hoi:'Mỗi thẻ cho độ dài ba cạnh (cm) của hai tam giác. Kéo vào đúng ô.',nhom:['Bằng nhau (c.c.c)','Không bằng nhau'],the:mix(T),meo:'Xếp ba số mỗi bên từ nhỏ đến lớn rồi so từng cặp.',khen:'Đúng hết!',ly:QT}};
const BUOC=['Xét ΔABC và ΔADC có AB = AD, CB = CD','AC là cạnh chung','Nên ΔABC = ΔADC (c.c.c)'];
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Trường hợp cạnh – cạnh – cạnh',hoi:'Đọc kĩ thẻ này nhé.',hinh2:veDieu(),noi:'Nếu **ba cạnh** của tam giác này bằng **ba cạnh** của tam giác kia thì hai tam giác bằng nhau (**c.c.c**).\\nHai tam giác có **cạnh chung** thì cạnh chung là một cặp cạnh bằng nhau.\\nVí dụ hình bên: AB = AD, CB = CD, AC chung nên ΔABC = ΔADC.'})}"
sx="{pha:3,f:()=>({loai:'sx',hinh:veDieu().replace('<svg','<svg style=\"max-height:130px\"'),hoi:'Xem mẫu: chứng minh ΔABC = ΔADC. Xếp các bước.',the:BUOC,meo:'Bắt đầu bằng \"Xét…\", kết thúc bằng tên trường hợp.',khen:'Đúng!',ly:BUOC.join('; ')+'.'})}"
lam('h2-c4',them,[0,1,3,2,4,the,'{pha:2,f:sinhKhay}',sx,6,7,'{pha:4,f:sinhKhay}',8,9,10],'{pha:5,f:sinhKhay},{pha:5,f:sinhThieu}','{pha:6,f:sinhCo},{pha:6,f:sinhKhay},{pha:6,f:sinhKH},{pha:6,f:sinhThieu}')
