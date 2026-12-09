them=r"""const sinhNhom=()=>{const a=hs(),b=hs(),c=hs(),d=hs(),e=R(1,9)*pick([1,-1]);const T=[[don(a,2),0],[don(b,2),0],[don(c,1),1],[don(d,1),1],[don(e,0),2]];
 return{loai:'khay',hoi:`Thu gọn ${T.map(x=>x[0]).join(' + ').replace(/\+ −/g,'− ')}. Kéo các hạng tử **cùng lũy thừa** vào cùng ô.`,nhom:['Nhóm x²','Nhóm x','Số'],the:mix(T),meo:'Cùng lũy thừa của x mới cộng được với nhau.',khen:'Đúng hết!',ly:QT}};
const sinhSx=()=>{const c=[R(1,4),hs(),hs(),hs()],n=3,T=c.map((a,i)=>[a,n-i]).filter(x=>x[0]!==0);const t=T.map(([a,d],i)=>i===0?don(a,d):(a<0?'− '+don(-a,d):'+ '+don(a,d)));
 return{loai:'sx',hoi:`Sắp xếp các hạng tử của ${mix(T.slice()).map(([a,d],i)=>i===0?don(a,d):(a<0?' − '+don(-a,d):' + '+don(a,d))).join('')} theo lũy thừa **giảm dần** của x.`,the:t,meo:'Hạng tử có số mũ lớn nhất đứng đầu, số tự do đứng cuối.',khen:'Đúng!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Thu gọn và sắp xếp',hoi:'Đọc kĩ thẻ này nhé.',noi:'• **Thu gọn**: cộng các hạng tử **cùng lũy thừa** (cộng hệ số, giữ phần biến). 3x² + 5x² = 8x².\\n• 3x² và 5x **không** cộng được.\\n• **Sắp xếp** giảm dần: x³ − 2x + 5.'})}"
lam('dt5',them,[0,1,2,3,4,the,5,'{pha:4,f:sinhNhom}',6,7,8,'{pha:4,f:sinhSx}',9,10],'{pha:5,f:sinhNhom},{pha:5,f:sinhGon}','{pha:6,f:sinhGon},{pha:6,f:sinhSx},{pha:6,f:sinhHS},{pha:6,f:sinhNhom}')
