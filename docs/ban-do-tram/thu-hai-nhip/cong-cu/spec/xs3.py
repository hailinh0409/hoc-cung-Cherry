them=r"""const motMoiSo=()=>{const Q=[];mix(BCX.slice()).forEach(b=>{if(!Q.some(q=>q[1]===b[1]))Q.push(b)});return Q};
const sinhGhepTL=()=>{const Q=motMoiSo().slice(0,3),B=mix(Q.map(q=>String(q[1])));
 return{loai:'khay',ghep:1,hoi:'Gieo xúc xắc. Mỗi biến cố có mấy kết quả làm nó xảy ra? Kéo tới số đúng.',nhom:B,the:Q.map(q=>['Gieo được '+q[0],B.indexOf(String(q[1]))]),meo:'Đếm trong 1, 2, 3, 4, 5, 6 những số thỏa mãn.',khen:'Đúng hết!',ly:QT}};
const sinhSxKN=()=>{const Q=motMoiSo().slice(0,4).sort((a,b)=>b[1]-a[1]);
 return{loai:'sx',hoi:'Gieo xúc xắc. Sắp xếp các biến cố từ **dễ xảy ra nhất** đến **khó nhất**.',the:Q.map(q=>'Được '+q[0]),meo:'Biến cố nào có nhiều kết quả làm nó xảy ra hơn thì dễ hơn.',khen:'Đúng thứ tự! Số kết quả: '+Q.map(q=>q[1]).join(', ')+'.',ly:QT}};
"""
re0="{pha:0,f:()=>({loai:'meo',mau:['Rút một bi từ hộp có cả bi đỏ và bi xanh, “được bi xanh” là biến cố ',' .'],hoi:'Nhớ lại. Chọn để điền chỗ trống.',opts:['ngẫu nhiên','chắc chắn','không thể'],sai:['','Có thể rút ra bi đỏ.','Hộp có bi xanh nên có thể rút được.'],khen:'Đúng!',ly:'Lúc được, lúc không: ngẫu nhiên.'})}"
the="{pha:2,f:()=>({loai:'the',tieu:'So sánh khả năng xảy ra',hoi:'Đọc kĩ thẻ này nhé.',noi:'• Đếm số kết quả làm mỗi biến cố xảy ra.\\n• Biến cố có **nhiều kết quả hơn** thì **dễ xảy ra hơn** (khi các kết quả có khả năng như nhau).\\n• Chẳng hạn: hộp 7 bi đỏ, 2 bi xanh → dễ rút được bi đỏ hơn.\\n• Số chấm to hay nhỏ không làm khó hơn: mỗi mặt có khả năng như nhau.'})}"
lam('xs3',them,[re0,1,2,3,the,4,'{pha:3,f:sinhGhepTL}',5,6,'{pha:4,f:sinhSxKN}',7,8,9],'{pha:5,f:sinhHop},{pha:5,f:sinhGhepTL}','{pha:6,f:sinhHop},{pha:6,f:sinhGhepTL},{pha:6,f:sinhXX},{pha:6,f:sinhSxKN}')
