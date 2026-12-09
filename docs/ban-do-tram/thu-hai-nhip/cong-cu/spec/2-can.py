them=r"""const sinhGhepC=()=>{const P=mix([['√49','7'],['√121','11'],['√{9/16}','{3/4}'],['√0,64','0,8'],['√{25/36}','{5/6}'],['√144','12'],['√0,09','0,3'],['√{4/49}','{2/7}']]).slice(0,3),B=mix(P.map(x=>x[1]));
 return{loai:'khay',ghep:1,hoi:'Kéo mỗi căn tới giá trị của nó.',nhom:B,the:mix(P.map(x=>[x[0],B.indexOf(x[1])])),meo:'Tìm số **không âm** mà bình phương lên bằng số dưới căn.',khen:'Đúng hết!',ly:QT}};
const sinhNghia=()=>{const D=[['√0',0],['√{4/9}',0],['√2',0],['√0,25',0],['√(−16)',1],['√(−0,49)',1],['√(−1)',1]];
 return{loai:'khay',hoi:'Biểu thức nào **có nghĩa**? Kéo vào đúng ô.',nhom:['Có nghĩa','Không có nghĩa'],the:mix(mix(D.slice(0,4)).slice(0,2).concat(mix(D.slice(4)).slice(0,2))),meo:'Số âm **không có** căn bậc hai.',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Căn bậc hai số học',hoi:'Đọc kĩ thẻ này nhé.',noi:'√a (a ≥ 0) là số x **không âm** sao cho x² = a.\\n• √49 = 7 (vì 7 ≥ 0 và 7² = 49), không phải −7.\\n• √{9/16} = {3/4};  √0,64 = 0,8.\\n• Số âm **không có** căn bậc hai.'})}"
lam('2-can',them,[0,1,2,3,4,the,5,6,'{pha:4,f:sinhGhepC}',7,'{pha:4,f:sinhNghia}',8,9],'{pha:5,f:sinhGhepC},{pha:5,f:sinhNg}','{pha:6,f:sinhNg},{pha:6,f:sinhGhepC},{pha:6,f:sinhTP},{pha:6,f:sinhNghia}')
