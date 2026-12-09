them=r"""const sinhSx=()=>{const P=[['−√5',-Math.sqrt(5)],['−2',-2],['−1,5',-1.5],['√3',Math.sqrt(3)],['1,8',1.8],['π',Math.PI],['3,1',3.1],['√2',Math.sqrt(2)],['0',0],['−√2',-Math.sqrt(2)]];const L=mix(P).slice(0,4).sort((a,b)=>a[1]-b[1]);
 return{loai:'sx',hoi:'Xếp các số từ **bé đến lớn**.',the:L.map(x=>x[0]),meo:'Viết ra số thập phân: √2 ≈ 1,41; √3 ≈ 1,73; √5 ≈ 2,24; π ≈ 3,14.',khen:'Đúng!',ly:QT}};
const sinhDauK=()=>{const D=[['√11 … √13',0],['√3 … 1,8',0],['−√3 … −1,7',0],['−√11 … −√13',1],['π … 3,14',1],['−1,4 … −√2',1],['√50 … 7',1]];
 return{loai:'khay',hoi:'Điền dấu nào vào chỗ … ? Kéo mỗi thẻ vào đúng ô.',nhom:['<','>'],the:mix(mix(D.slice(0,3)).slice(0,2).concat(mix(D.slice(3)).slice(0,2))),meo:'Hai số âm: số nào có phần số lớn hơn thì **bé hơn**.',khen:'Đúng hết!',ly:QT}};
"""
re0="{pha:0,f:()=>({loai:'meo',mau:['So sánh: 2,57',' 2,6.'],hoi:'Nhớ lại. Điền dấu.',opts:['<','>','='],sai:['','Hàng phần mười: 5 < 6.','Hai số khác nhau.'],khen:'Đúng!',ly:'2,57 < 2,6.'})}"
the="{pha:2,f:()=>({loai:'the',tieu:'So sánh số thực',hoi:'Đọc kĩ thẻ này nhé.',noi:'• Viết hai số dưới dạng **số thập phân**, so từng hàng từ trái sang phải.\\n• Hai căn: a < b thì √a < √b.\\n• Hai số âm: √11 < √13 nên −√11 > −√13.'})}"
lam('2-ss',them,[re0,1,2,4,the,5,'{pha:4,f:sinhDauK}',6,'{pha:4,f:sinhSx}',7,8,9],'{pha:5,f:sinhDauK},{pha:5,f:sinhCT}','{pha:6,f:sinhCT},{pha:6,f:sinhSx},{pha:6,f:sinhHC},{pha:6,f:sinhDauK}')
