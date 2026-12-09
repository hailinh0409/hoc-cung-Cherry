them=r"""const sinhGhep=()=>{const P=mix([['8','2³'],['9','3²'],['27','3³'],['16','2⁴'],['25','5²'],['{1/4}','({1/2})²'],['{1/9}','({1/3})²'],['125','5³']]).slice(0,3),B=mix(P.map(x=>x[1]));
 return{loai:'khay',ghep:1,hoi:'Kéo mỗi số tới lũy thừa bằng nó.',nhom:B,the:mix(P.map(x=>[x[0],B.indexOf(x[1])])),meo:'Thử nhân cơ số nhiều lần: 2 · 2 · 2 = 8.',khen:'Đúng hết!',ly:QT}};
const sinhSx=()=>{const a=R(2,6),b=R(2,4);return{loai:'sx',hoi:`Xếp các bước rút gọn 2${SUP(a)} · 4${SUP(b)}.`,the:[`2${SUP(a)} · 4${SUP(b)}`,`= 2${SUP(a)} · (2²)${SUP(b)}`,`= 2${SUP(a)} · 2${SUP(2*b)}`,`= 2${SUP(a+2*b)}`],meo:'Đưa về cùng cơ số 2 trước: 4 = 2².',khen:'Đúng!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Rút gọn có lũy thừa',hoi:'Đọc kĩ thẻ này nhé.',noi:'**Bước 1.** Viết các số về **cùng một cơ số** (8 = 2³, 9 = 3², {1/4} = ({1/2})²…).\\n**Bước 2.** Dùng quy tắc: xᵐ · xⁿ = xᵐ⁺ⁿ; xᵐ : xⁿ = xᵐ⁻ⁿ; (xᵐ)ⁿ = xᵐ·ⁿ.'})}"
lam('1-lt4',them,[0,1,2,3,4,the,5,6,'{pha:4,f:sinhGhep}',7,'{pha:4,f:sinhSx}',8,9],'{pha:5,f:sinhSx},{pha:5,f:sinhRG}','{pha:6,f:sinhRG},{pha:6,f:sinhGhep},{pha:6,f:sinhGT},{pha:6,f:sinhSx}')
