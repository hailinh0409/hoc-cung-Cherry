them=r"""const sinhSx=()=>{const L=[];while(L.length<4){const t=pick([0,1]),v=t?pick(TPS):(x=>[vt(x),x])(soQ(pick([3,4,5,6]),{gioi:2}));if(!L.some(x=>ssv(x[1],v[1])==='='))L.push(v)}L.sort((x,y)=>x[1].p*y[1].q-y[1].p*x[1].q);
 return{loai:'sx',hoi:'Xếp các số từ **bé đến lớn**.',the:L.map(x=>x[0]),meo:'Số âm luôn bé hơn số dương. Hai số âm: số nào xa 0 hơn thì bé hơn.',khen:'Đúng!',ly:QT}};
const sinhDauK=()=>{const T=[];while(T.length<4){const q=pick([3,5,7,8]),a=soQ(q,{gioi:1}),b=soQ(q,{gioi:1});const d=ssv(a,b);if(d==='='||T.some(x=>x[0]===`${vt(a)} … ${vt(b)}`))continue;T.push([`${vt(a)} … ${vt(b)}`,d==='<'?0:1])}if(T.every(x=>x[1]===T[0][1]))return sinhDauK();
 return{loai:'khay',hoi:'Điền dấu nào vào chỗ … ? Kéo mỗi thẻ vào đúng ô.',nhom:['<','>'],the:T,meo:'Cùng mẫu dương: tử nào lớn hơn thì số đó lớn hơn (nhớ tử âm).',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'So sánh số hữu tỉ',hoi:'Đọc kĩ thẻ này nhé.',noi:'• Viết thành phân số **cùng mẫu dương**, rồi so sánh **tử**.\\n• Trên trục số: số bé hơn nằm **bên trái**.\\n• Số âm < 0 < số dương.\\nChẳng hạn: {−3/8} < {−1/8} vì −3 < −1.'})}"
lam('1-ss',them,[0,1,2,3,4,the,5,'{pha:4,f:sinhDauK}',6,'{pha:4,f:sinhSx}',8,9],'{pha:5,f:sinhDauK},{pha:5,f:sinhDau}','{pha:6,f:sinhDau},{pha:6,f:sinhSx},{pha:6,f:sinhDauTP},{pha:6,f:sinhDauK}')
