them=r"""const sinhKhay=()=>{const b=mix(['x','(−2)','({1/3})','a','5','(−0,5)']).slice(0,4),T=b.map((c,i)=>{const m=R(2,5),n=R(2,5);return i%2?[`${c}${SUP(m)} · ${c}${SUP(n)}`,1]:[`(${c}${SUP(m)})${SUP(n)}`,0]});
 return{loai:'khay',hoi:'Mỗi biểu thức thì làm gì với số mũ? Kéo vào đúng ô.',nhom:['Nhân số mũ','Cộng số mũ'],the:mix(T),meo:'Lũy thừa của lũy thừa → **nhân** mũ. Nhân hai lũy thừa → **cộng** mũ.',khen:'Đúng hết!',ly:QT}};
const sinhGhep=()=>{const c=pick(['2','(−3)','({1/2})','7']);const L=[];while(L.length<3){const m=R(2,5),n=R(2,5);if(!L.some(x=>x[2]===m*n))L.push([m,n,m*n])}const B=mix(L.map(x=>x[2]));
 return{loai:'khay',ghep:1,hoi:'Kéo mỗi biểu thức tới lũy thừa bằng nó.',nhom:B.map(e=>c+SUP(e)),the:mix(L.map(x=>[`(${c}${SUP(x[0])})${SUP(x[1])}`,B.indexOf(x[2])])),meo:'(xᵐ)ⁿ = xᵐ·ⁿ.',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Lũy thừa của lũy thừa',hoi:'Đọc kĩ thẻ này nhé.',noi:'(xᵐ)ⁿ = xᵐ·ⁿ: giữ cơ số, **nhân** hai số mũ.\\nChẳng hạn: (2³)² = 2⁶.\\nĐừng nhầm: 2³ · 2² = 2⁵ (**cộng** số mũ).'})}"
lam('1-lt3',them,[0,1,2,3,4,the,5,6,'{pha:4,f:sinhKhay}',7,'{pha:4,f:sinhGhep}',8,9],'{pha:5,f:sinhKhay},{pha:5,f:sinhLL}','{pha:6,f:sinhLL},{pha:6,f:sinhGhep},{pha:6,f:sinhNguoc},{pha:6,f:sinhKhay}')
