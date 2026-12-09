them=r"""const sinhKhay=()=>{const g=hinhNg(),{A,H,B,C}=g,T=[[A+H,0],[A+B,1],[A+C,1],[H+B,2],[H+C,2]];
 return{loai:'khay',hinh:g.hinh,hoi:`${A}${H} ⊥ d. Kéo mỗi đoạn vào đúng tên gọi.`,nhom:['Đường vuông góc','Đường xiên','Hình chiếu'],the:mix(T),meo:`Đoạn từ ${A} vuông góc với d là đường vuông góc; đoạn từ ${A} nghiêng là đường xiên; đoạn nằm trên d là hình chiếu.`,khen:'Đúng hết!',ly:QT}};
"""
re0="{pha:0,f:()=>dien([['Góc tạo bởi hai đường vuông góc = [0]°']],[90],{hoi:'Nhớ lại: hai đường thẳng vuông góc tạo thành góc bao nhiêu độ?',kiem:kSo(90,[[180,'180° là góc bẹt.']]),khen:'Đúng!',ly:'90°.'})}"
the="{pha:2,f:()=>({loai:'the',tieu:'Đường vuông góc, đường xiên, hình chiếu',hoi:'Đọc kĩ thẻ này nhé.',hinh2:veVX({ax:120,diem:[['B',230]]}),noi:'Từ A ở ngoài đường thẳng d:\\n• **AH ⊥ d**: AH là **đường vuông góc**, H là chân đường vuông góc.\\n• **AB** (B trên d, B khác H): **đường xiên**.\\n• **HB** nằm trên d: **hình chiếu** của AB.'})}"
lam('h3b1',them,[re0,1,2,3,the,'{pha:2,f:sinhKhay}',4,5,'{pha:4,f:sinhKhay}',6,7,'{pha:4,f:sinhKhay}',8,9],'{pha:5,f:sinhKhay},{pha:5,f:sinhGoi}','{pha:6,f:sinhGoi},{pha:6,f:sinhKhay},{pha:6,f:sinhDS},{pha:6,f:sinhGoi}')
