them=r"""const sinhKhayTLT=()=>{const G=mix([[2,3],[3,4],[2,5],[3,5],[4,7],[1,3],[5,6]]),T=[];
 G.slice(0,3).forEach(([a,b],i)=>{const k=R(2,4);T.push([`{${a}/${b}} và {${a*k}/${b*k}}`,0])});
 G.slice(3,6).forEach(([a,b],i)=>{const k=R(1,3);T.push(i%2?[`{${a}/${b}} và {${b}/${a}}`,1]:[`{${a}/${b}} và {${a+k}/${b+k}}`,1])});
 return{loai:'khay',hoi:'Hai tỉ số nào lập thành **tỉ lệ thức**? Kéo vào đúng ô.',nhom:['Lập được tỉ lệ thức','Không lập được'],the:mix(T),meo:'Rút gọn hai tỉ số rồi so, hoặc tính hai tích chéo.',khen:'Đúng hết!',ly:QT}};
const sinhSxTLT=()=>({loai:'sx',hoi:'Kiểm tra {3/4} và {9/12} có lập thành tỉ lệ thức không. Sắp xếp các bước đúng thứ tự.',the:['Viết hai tỉ số {3/4} và {9/12}','Tính tích chéo thứ nhất: 3 · 12 = 36','Tính tích chéo thứ hai: 4 · 9 = 36','Hai tích bằng nhau nên lập được tỉ lệ thức'],meo:'Tính cả hai tích rồi mới so sánh.',khen:'Đúng thứ tự!',ly:QT});
"""
re0="{pha:0,f:()=>({loai:'meo',mau:['Rút gọn {12/18} = ',''],hoi:'Nhớ lại. Chọn để điền chỗ trống.',opts:['{2/3}','{3/2}','{6/9}'],sai:['','Tử nhỏ hơn mẫu, không đảo ngược.','Còn rút gọn tiếp được: chia cho 3.'],khen:'Đúng!',ly:'Chia cả tử và mẫu cho 6.'})}"
the="{pha:2,f:()=>({loai:'the',tieu:'Tỉ lệ thức',hoi:'Đọc kĩ thẻ này nhé.',noi:'• **Tỉ lệ thức**: hai tỉ số bằng nhau, {a/b} = {c/d}.\\n• Kiểm tra cách 1: rút gọn hai tỉ số rồi so.\\n• Kiểm tra cách 2: **tích chéo** a · d và b · c bằng nhau.\\n• Chẳng hạn: {2/5} = {4/10} vì 2 · 10 = 5 · 4 = 20.'})}"
lam('tl1',them,[re0,1,2,3,the,4,'{pha:3,f:sinhKhayTLT}',5,6,'{pha:4,f:sinhSxTLT}',7,8,9],'{pha:5,f:sinhCo},{pha:5,f:sinhKhayTLT}','{pha:6,f:sinhCo},{pha:6,f:sinhKhayTLT},{pha:6,f:sinhTich},{pha:6,f:sinhSxTLT}')
