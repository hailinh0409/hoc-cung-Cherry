them=r"""const sinhGhepBac=()=>{const P=[1,2,3,4].map(n=>{const c=[R(1,5)*pick([1,-1])];for(let i=0;i<n;i++)c.push(pick([0,hs()]));return[da(c),n]});const L=mix(P).slice(0,3),B=mix(L.map(x=>String(x[1])));
 return{loai:'khay',ghep:1,hoi:'Kéo mỗi đa thức tới **bậc** của nó.',nhom:B.map(x=>'Bậc '+x),the:mix(L.map(x=>[x[0],B.indexOf(String(x[1]))])),meo:'Bậc là số mũ cao nhất của x (đa thức đã thu gọn).',khen:'Đúng hết!',ly:QT}};
const sinhGonK=()=>{const D=[['3x² + 2x − 1',0],['4x³ − x + 7',0],['−x² + 5',0],['x² + 2x² − 5',1],['5x − 2x + 1',1],['x³ + 4 − x³ + x',1]];
 return{loai:'khay',hoi:'Đa thức nào **đã thu gọn**? Kéo vào đúng ô.',nhom:['Đã thu gọn','Chưa thu gọn'],the:mix(mix(D.slice(0,3)).slice(0,2).concat(mix(D.slice(3)).slice(0,2))),meo:'Còn hai hạng tử cùng lũy thừa là **chưa** thu gọn.',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Bậc và hệ số',hoi:'Đọc kĩ thẻ này nhé.',noi:'Với đa thức **đã thu gọn**, chẳng hạn 4x³ − 2x² + x − 7:\\n• **Bậc**: số mũ cao nhất → 3.\\n• **Hệ số cao nhất**: hệ số của hạng tử bậc cao nhất → 4.\\n• **Hệ số tự do**: hạng tử không có biến → −7.'})}"
lam('dt6',them,[0,1,2,3,the,4,5,'{pha:4,f:sinhGhepBac}',6,7,'{pha:4,f:sinhGonK}',8,9],'{pha:5,f:sinhGhepBac},{pha:5,f:sinhHSCN}','{pha:6,f:sinhBac},{pha:6,f:sinhGhepBac},{pha:6,f:sinhHSCN},{pha:6,f:sinhGonK}')
