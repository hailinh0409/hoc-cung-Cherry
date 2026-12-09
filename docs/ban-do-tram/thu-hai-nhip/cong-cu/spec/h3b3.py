them=r"""const sinhKhay=()=>{const D=[['Độ dài đoạn AH, với AH ⊥ d',0],['Đoạn ngắn nhất từ A tới d',0],['Bằng 0 khi A nằm trên d',0],['Độ dài một đường xiên AB',1],['Đoạn dài nhất từ A tới d',1],['Độ dài hình chiếu HB',1]];
 return{loai:'khay',hoi:'Câu nào mô tả đúng **khoảng cách từ A đến d**? Kéo vào đúng ô.',nhom:['Đúng','Sai'],the:mix(D),meo:'Khoảng cách là độ dài đường vuông góc.',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Khoảng cách từ điểm đến đường thẳng',hoi:'Đọc kĩ thẻ này nhé.',hinh2:veVX({ax:130,diem:[['B',240]],so:{H:'3',B:'5'}}),noi:'**Khoảng cách** từ A đến d là độ dài **đường vuông góc AH**.\\nNhìn hình bên: khoảng cách là 3 (không phải 5).\\nA nằm trên d thì khoảng cách bằng 0.'})}"
lam('h3b3',them,[0,1,2,3,the,'{pha:2,f:sinhKhay}',4,5,6,7,'{pha:4,f:sinhKhay}',8,9],'{pha:5,f:sinhKhay},{pha:5,f:sinhKC}','{pha:6,f:sinhKC},{pha:6,f:sinhKhay},{pha:6,f:sinhHCN},{pha:6,f:sinhTGV}')
