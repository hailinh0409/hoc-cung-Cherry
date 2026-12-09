them=r"""const sinhKhay=()=>{for(;;){const b=PSD(),c=PSD(),d=PSD(),s1=pick(['+','−']),s2=pick(['+','−']),tr=pick(['−','−','+']);if(bang(b,c)||bang(b,d)||bang(c,d))continue;const f=x=>tr==='−'?DOIS[x]:x;
 const T=[[vt(b),f('+')==='+'?0:1],[vt(c),f(s1)==='+'?0:1],[vt(d),f(s2)==='+'?0:1]];
 return{loai:'khay',hoi:`Bỏ ngoặc: … ${tr} (${vt(b)} ${s1} ${vt(c)} ${s2} ${vt(d)}). Mỗi số mang dấu gì sau khi bỏ ngoặc?`,nhom:['Dấu +','Dấu −'],the:mix(T),meo:tr==='−'?'Trước ngoặc là dấu **−**: đổi dấu **tất cả**.':'Trước ngoặc là dấu **+**: giữ nguyên dấu.',khen:'Đúng hết!',ly:QT}}};
const sinhSx=()=>{const p=sinhHL();return{loai:'sx',hoi:'Xếp các bước tính hợp lí theo đúng thứ tự.',the:[p.de,'= '+p.bo,'= '+p.gon,'= '+vt(p.r)],meo:'Bỏ ngoặc → gạch hai số đối nhau → tính phần còn lại.',khen:'Đúng!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Bỏ dấu ngoặc',hoi:'Đọc kĩ thẻ này nhé.',noi:'• Trước ngoặc là dấu **+**: **giữ nguyên** dấu các số trong ngoặc.\\n  a + (b − c) = a + b − c\\n• Trước ngoặc là dấu **−**: **đổi dấu tất cả** các số trong ngoặc.\\n  a − (b − c) = a − b + c'})}"
lam('1-bn',them,[0,1,2,3,4,the,5,'{pha:4,f:sinhKhay}',6,7,'{pha:4,f:sinhSx}',8,9],'{pha:5,f:sinhKhay},{pha:5,f:()=>manHL(sinhHL())}','{pha:6,f:sinhBo},{pha:6,f:sinhSx},{pha:6,f:sinhKhay},{pha:6,f:()=>manHL(sinhHL())}')
