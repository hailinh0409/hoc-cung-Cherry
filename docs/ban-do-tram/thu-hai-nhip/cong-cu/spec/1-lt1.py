them=r"""const sinhDauK=()=>{const L=[];while(L.length<4){const b=pick([F(-2,1),F(-3,1),F(-1,2),F(-2,3),F(-5,1),F(-3,4)]),n=R(2,5),k=cs(b)+SUP(n);if(!L.some(x=>x[0]===k))L.push([k,n%2?1:0])}if(L.every(x=>x[1]===L[0][1]))return sinhDauK();
 return{loai:'khay',hoi:'Không cần tính. Mỗi lũy thừa là số dương hay số âm?',nhom:['Dương','Âm'],the:L,meo:'Cơ số âm: số mũ **chẵn** → dương, số mũ **lẻ** → âm.',khen:'Đúng hết!',ly:QT}};
const sinhGhepLT=()=>{const P=mix([[F(2,3),2],[F(1,2),3],[F(-1,2),2],[F(3,4),2],[F(-2,3),3],[F(1,3),3],[F(-3,2),2]]).slice(0,3),V=P.map(([f,n])=>mu(f,n)),B=mix(V.slice());
 return{loai:'khay',ghep:1,hoi:'Kéo mỗi lũy thừa tới giá trị của nó.',nhom:B.map(vt),the:mix(P.map(([f,n],i)=>[cs(f)+SUP(n),B.findIndex(x=>bang(x,V[i]))])),meo:'({a/b})ⁿ = {aⁿ/bⁿ}: lũy thừa cả tử và mẫu.',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Lũy thừa',hoi:'Đọc kĩ thẻ này nhé.',noi:'xⁿ = x · x · … · x (n thừa số).\\n• ({a/b})ⁿ = {aⁿ/bⁿ}. Chẳng hạn: ({2/3})² = {4/9}.\\n• x⁰ = 1 (x ≠ 0), x¹ = x.\\n• Cơ số âm: mũ **chẵn** ra số dương, mũ **lẻ** ra số âm.'})}"
lam('1-lt1',them,[0,1,2,3,4,5,the,6,'{pha:4,f:sinhDauK}',7,8,'{pha:4,f:sinhGhepLT}',9,10],'{pha:5,f:sinhDauK},{pha:5,f:sinhNg}','{pha:6,f:sinhNg},{pha:6,f:sinhGhepLT},{pha:6,f:sinhPS},{pha:6,f:sinhDauK}')
