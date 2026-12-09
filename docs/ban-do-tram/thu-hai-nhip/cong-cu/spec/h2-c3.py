them=r"""const sinhKhay=()=>{const T=pick(T2s),t=(x)=>x.split('').map(c=>({A:T[0],B:T[1],C:T[2]})[c]).join('');const D=[['AB = '+t('AB'),0],['CA = '+t('CA'),0],['«B» = «'+t('B')+'»',0],['AC = '+t('AB'),1],['«A» = «'+t('C')+'»',1],['BC = '+t('CA'),1]];
 return{loai:'khay',hoi:`Biết ΔABC = Δ${T}. Đẳng thức nào suy ra được? Kéo vào đúng ô.`,nhom:['Đúng','Sai'],the:mix(D),meo:`Viết ABC trên, ${T} ngay dưới: A↔${T[0]}, B↔${T[1]}, C↔${T[2]}.`,khen:'Đúng hết!',ly:QT}};
const sinhGhep=()=>{const T=pick(T2s),t=(x)=>x.split('').map(c=>({A:T[0],B:T[1],C:T[2]})[c]).join('');const B=mix([t('AB'),t('BC'),t('CA')]);
 return{loai:'khay',ghep:1,hoi:`Biết ΔABC = Δ${T}. Kéo mỗi cạnh tới cạnh bằng nó.`,nhom:B,the:mix([['AB',B.indexOf(t('AB'))],['BC',B.indexOf(t('BC'))],['CA',B.indexOf(t('CA'))]]),meo:'Thay từng chữ bằng chữ ở cùng vị trí.',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Đọc kí hiệu ra cạnh, góc',hoi:'Đọc kĩ thẻ này nhé.',noi:'Từ **ΔABC = ΔDEF** suy ra ngay, không cần hình:\\n• Cạnh: AB = DE, BC = EF, CA = FD.\\n• Góc: «A» = «D», «B» = «E», «C» = «F».\\nCách làm: viết ABC ở trên, DEF ngay dưới, chữ trên ứng chữ dưới.'})}"
lam('h2-c3',them,[0,1,2,3,4,the,'{pha:2,f:sinhKhay}',5,6,'{pha:4,f:sinhGhep}',7,8,'{pha:4,f:sinhKhay}',9],'{pha:5,f:sinhKhay},{pha:5,f:sinhCanh}','{pha:6,f:sinhCanh},{pha:6,f:sinhKhay},{pha:6,f:sinhGoc},{pha:6,f:sinhGhep}')
