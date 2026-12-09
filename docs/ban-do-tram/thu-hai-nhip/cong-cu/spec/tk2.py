them=r"""const sinhGhepTH=()=>{const Q=mix(TH.slice()).slice(0,3),B=mix(Q.map(p=>p[1]));
 return{loai:'khay',ghep:1,hoi:'Muốn biết điều này thì thu thập bằng cách nào? Kéo tới cách phù hợp.',nhom:B,the:Q.map(p=>[p[0],B.indexOf(p[1])]),meo:'Hỏi: đã có ai ghi sẵn chưa? Cần hỏi người khác không? Tự đo, đếm được không?',khen:'Đúng hết!',ly:QT}};
const sinhKhayHoi=()=>{const A=mix(TH.filter(p=>/phiếu|Phỏng/.test(p[1]))).slice(0,2),C=mix(TH.filter(p=>!/phiếu|Phỏng/.test(p[1]))).slice(0,3);
 return{loai:'khay',hoi:'Việc nào cần **hỏi người khác**, việc nào **tự làm** được? Kéo vào đúng ô.',nhom:['Cần hỏi người khác','Tự đo, đếm, tìm được'],the:mix(A.map(p=>[p[0],0]).concat(C.map(p=>[p[0],1]))),meo:'Ý thích, ý kiến của ai thì phải hỏi chính người đó.',khen:'Đúng hết!',ly:QT}};
"""
re0="{pha:0,f:()=>({loai:'meo',mau:['Chiều cao các bạn (148 cm, 152 cm…) là dữ liệu ',' .'],hoi:'Nhớ lại. Chọn để điền chỗ trống.',opts:['định lượng','định tính'],sai:['','Chiều cao đo được ra số.'],khen:'Đúng!',ly:'Đo được ra số nên là định lượng.'})}"
the="{pha:2,f:()=>({loai:'the',tieu:'Các cách thu thập dữ liệu',hoi:'Đọc kĩ thẻ này nhé.',noi:'• **Quan sát, đo, đếm**: tự nhìn và ghi lại.\\n• **Làm thí nghiệm**: tự làm rồi ghi kết quả.\\n• **Phiếu hỏi, phỏng vấn**: hỏi ý thích, ý kiến của người khác.\\n• **Nguồn có sẵn**: sách báo, internet, sổ sách.'})}"
lam('tk2',them,[re0,1,2,3,the,4,'{pha:3,f:sinhGhepTH}',5,6,'{pha:4,f:sinhKhayHoi}',7,8,9],'{pha:5,f:sinhChon},{pha:5,f:sinhGhepTH}','{pha:6,f:sinhChon},{pha:6,f:sinhKhayHoi},{pha:6,f:sinhPhieu},{pha:6,f:sinhGhepTH}')
