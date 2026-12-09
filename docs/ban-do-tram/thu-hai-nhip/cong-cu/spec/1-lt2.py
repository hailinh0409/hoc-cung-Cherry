them=r"""const sinhKhay=()=>{const b=mix(['x','(−2)','({1/2})','a','(−0,5)','3']).slice(0,4),T=b.map((c,i)=>{const m=R(4,8),n=R(2,m-1);return i%2?[`${c}${SUP(m)} : ${c}${SUP(n)}`,1]:[`${c}${SUP(m)} · ${c}${SUP(n)}`,0]});
 return{loai:'khay',hoi:'Mỗi phép tính thì làm gì với số mũ? Kéo vào đúng ô.',nhom:['Cộng số mũ','Trừ số mũ'],the:mix(T),meo:'Nhân → cộng số mũ. Chia → trừ số mũ.',khen:'Đúng hết!',ly:QT}};
const sinhGhep=()=>{const c=pick(['2','(−3)','({2/5})','(−0,4)']);const L=[];while(L.length<3){const k=pick([0,1]),m=R(2,7),n=R(2,6),r=k?m+n:m+n,e=k?[`${c}${SUP(m+n)} : ${c}${SUP(n)}`,m]:[`${c}${SUP(m)} · ${c}${SUP(n)}`,m+n];if(!L.some(x=>x[1]===e[1]))L.push(e)}const B=mix(L.map(x=>x[1]));
 return{loai:'khay',ghep:1,hoi:'Kéo mỗi phép tính tới kết quả đúng.',nhom:B.map(e=>c+SUP(e)),the:mix(L.map(x=>[x[0],B.indexOf(x[1])])),meo:'Giữ cơ số; nhân thì cộng mũ, chia thì trừ mũ.',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Nhân, chia lũy thừa cùng cơ số',hoi:'Đọc kĩ thẻ này nhé.',noi:'• xᵐ · xⁿ = xᵐ⁺ⁿ: giữ cơ số, **cộng** số mũ.\\n• xᵐ : xⁿ = xᵐ⁻ⁿ (x ≠ 0, m ≥ n): giữ cơ số, **trừ** số mũ.\\nChẳng hạn: 2⁵ · 2³ = 2⁸; 2⁵ : 2³ = 2².'})}"
lam('1-lt2',them,[0,1,2,3,4,the,5,6,'{pha:4,f:sinhKhay}',7,'{pha:4,f:sinhGhep}',8,9],'{pha:5,f:sinhGhep},{pha:5,f:sinhNhan}','{pha:6,f:sinhNhan},{pha:6,f:sinhKhay},{pha:6,f:sinhChia},{pha:6,f:sinhGhep}')
