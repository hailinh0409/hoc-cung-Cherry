them=r"""const sinhXep=()=>{const h=haiTG({...CS,t2:pick(['MNP','DEF','HIK'])});return{loai:'sx',hinh:h.hinh,hoi:'Ghép chữ để viết đúng: ΔABC = Δ? Chạm lần lượt ba đỉnh theo đúng thứ tự.',the:[h.tu.A,h.tu.B,h.tu.C],meo:'Ô 1 là đỉnh ứng với A (góc cùng màu với A), ô 2 ứng với B, ô 3 ứng với C.',khen:`Đúng! ΔABC = ${h.kh}.`,ly:QT}};
const sinhKhay=()=>{const h=haiTG({...CS,t2:pick(['MNP','DEF','HIK'])}),v=[h.tu.A,h.tu.B,h.tu.C],T=[];
 T.push(['ΔABC = Δ'+v.join(''),0]);T.push(['ΔBCA = Δ'+[v[1],v[2],v[0]].join(''),0]);T.push(['ΔCAB = Δ'+[v[2],v[0],v[1]].join(''),0]);
 T.push(['ΔABC = Δ'+[v[1],v[0],v[2]].join(''),1]);T.push(['ΔBCA = Δ'+[v[0],v[1],v[2]].join(''),1]);T.push(['ΔCAB = Δ'+[v[2],v[1],v[0]].join(''),1]);
 return{loai:'khay',hinh:h.hinh,hoi:'Hai tam giác trong hình bằng nhau. Kí hiệu nào viết đúng thứ tự? Kéo vào đúng ô.',nhom:['Viết đúng','Sai thứ tự'],the:mix(T),meo:'Đọc từng cặp: chữ thứ nhất với chữ thứ nhất, thứ hai với thứ hai…',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Viết kí hiệu hai tam giác bằng nhau',hoi:'Đọc kĩ thẻ này nhé.',hinh2:haiTG({...CS,t2:'MNP'}).hinh,noi:'Viết **ΔABC = ΔMNP** nghĩa là:\\nA ứng M, B ứng N, C ứng P.\\nCác đỉnh tương ứng phải viết **cùng thứ tự**.\\nĐổi thứ tự bên trái thì bên phải đổi theo: ΔBCA = ΔNPM.'})}"
lam('h2-c2',them,[0,1,2,3,4,the,'{pha:2,f:sinhXep}',5,6,'{pha:4,f:sinhKhay}',7,8,'{pha:4,f:sinhXep}',9],'{pha:5,f:sinhKhay},{pha:5,f:sinhViet}','{pha:6,f:sinhViet},{pha:6,f:sinhKhay},{pha:6,f:sinhDoi},{pha:6,f:sinhXep}')
