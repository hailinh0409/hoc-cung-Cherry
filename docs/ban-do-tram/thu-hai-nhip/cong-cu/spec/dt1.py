them=r"""const sinhKhayBT=()=>({loai:'khay',hoi:'Biểu thức nào là biểu thức số, biểu thức nào là biểu thức đại số?',nhom:['Biểu thức số','Biểu thức đại số'],the:mix([...mix(BS).slice(0,2).map(x=>[x,0]),...mix(BD).slice(0,2).map(x=>[x[0],1])]),meo:'Có **chữ** (biến) → biểu thức đại số. Chỉ có số → biểu thức số.',khen:'Đúng hết!',ly:QT});
const sinhGhepBien=()=>{const P=[];for(const x of mix(BD)){if(!P.some(y=>y[1]===x[1]))P.push(x);if(P.length===3)break}const B=mix(P.map(x=>x[1]));
 return{loai:'khay',ghep:1,hoi:'Kéo mỗi biểu thức tới các **biến** của nó.',nhom:B,the:mix(P.map(x=>[x[0],B.indexOf(x[1])])),meo:'Biến là các chữ đứng thay cho số.',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Biểu thức đại số',hoi:'Đọc kĩ thẻ này nhé.',noi:'• **Biểu thức số**: chỉ có số và phép tính. Chẳng hạn: 2 · (5 + 3).\\n• **Biểu thức đại số**: có thêm **chữ** (biến). Chẳng hạn: 2 · (5 + a).\\n• Phân số như {3/4} vẫn là số, không phải biến.'})}"
lam('dt1',them,[0,1,2,3,the,4,'{pha:4,f:sinhKhayBT}',5,6,'{pha:4,f:sinhGhepBien}',7,8,9],'{pha:5,f:sinhKhayBT},{pha:5,f:sinhBien}','{pha:6,f:sinhLoai},{pha:6,f:sinhKhayBT},{pha:6,f:sinhTim},{pha:6,f:sinhGhepBien}')
