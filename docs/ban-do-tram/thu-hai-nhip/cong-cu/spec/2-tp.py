them=r"""const sinhGhepTP=()=>{const P=mix([['{3/8}','0,375'],['{5/8}','0,625'],['{3/4}','0,75'],['{2/5}','0,4'],['{1/3}','0,(3)'],['{7/12}','0,58(3)'],['{1/6}','0,1(6)'],['{2/11}','0,(18)']]).slice(0,3),B=mix(P.map(x=>x[1]));
 return{loai:'khay',ghep:1,hoi:'Kéo mỗi phân số tới số thập phân bằng nó.',nhom:B,the:mix(P.map(x=>[x[0],B.indexOf(x[1])])),meo:'Chia tử cho mẫu.',khen:'Đúng hết!',ly:QT}};
const sinhLoaiK=()=>{const D=[['{1/4}',0],['{3/8}',0],['{2/5}',0],['{9/20}',0],['{1/3}',1],['{5/6}',1],['{2/9}',1],['{5/11}',1]];
 return{loai:'khay',hoi:'Chia tử cho mẫu thì được loại số thập phân nào? Kéo vào đúng ô.',nhom:['Hữu hạn','Vô hạn tuần hoàn'],the:mix(mix(D.slice(0,4)).slice(0,2).concat(mix(D.slice(4)).slice(0,2))),meo:'Phép chia dừng lại → hữu hạn. Số dư lặp lại mãi → vô hạn tuần hoàn.',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Phân số thành số thập phân',hoi:'Đọc kĩ thẻ này nhé.',noi:'**Chia tử cho mẫu.**\\n• Phép chia dừng: số thập phân **hữu hạn**. {3/8} = 0,375.\\n• Phép chia không dừng, có nhóm số lặp lại: **vô hạn tuần hoàn**. {2/3} = 0,666… = 0,(6).'})}"
lam('2-tp',them,[0,1,2,3,4,the,5,6,'{pha:4,f:sinhGhepTP}',7,'{pha:4,f:sinhLoaiK}',8,9],'{pha:5,f:sinhGhepTP},{pha:5,f:sinhTP}','{pha:6,f:sinhTP},{pha:6,f:sinhLoaiK},{pha:6,f:sinhLoai},{pha:6,f:sinhGhepTP}')
