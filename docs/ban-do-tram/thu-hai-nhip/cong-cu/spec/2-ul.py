them=r"""const sinhGhepK=()=>{const K=mix([2,3,4,5,6,7,8,9]).slice(0,3),N=K.map(k=>k*k+R(1,2*k)),B=mix(K.map(k=>`Giữa ${k} và ${k+1}`));
 return{loai:'khay',ghep:1,hoi:'Kéo mỗi căn tới khoảng chứa nó.',nhom:B,the:mix(N.map((n,i)=>['√'+n,B.indexOf(`Giữa ${K[i]} và ${K[i]+1}`)])),meo:'Tìm hai số chính phương liên tiếp kẹp số dưới căn.',khen:'Đúng hết!',ly:QT}};
const sinhSx=()=>{const k=R(3,8),a=k*k+R(1,k-1),b=(k+1)*(k+1)+R(1,k);return{loai:'sx',hoi:'Xếp các số từ **bé đến lớn**.',the:[String(k),'√'+a,String(k+1),'√'+b],meo:`${k}² = ${k*k} < ${a} < ${(k+1)*(k+1)}.`,khen:'Đúng!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Ước lượng căn bậc hai',hoi:'Đọc kĩ thẻ này nhé.',noi:'Tìm hai số chính phương **liên tiếp** kẹp a.\\nChẳng hạn: 25 < 30 < 36 nên **5 < √30 < 6**.\\na gần số chính phương nào hơn thì √a gần căn của số đó hơn.'})}"
lam('2-ul',them,[0,1,2,3,4,the,5,6,'{pha:4,f:sinhGhepK}',7,'{pha:4,f:sinhSx}',8,9],'{pha:5,f:sinhGhepK},{pha:5,f:sinhKep}','{pha:6,f:sinhKep},{pha:6,f:sinhSx},{pha:6,f:sinhGan},{pha:6,f:sinhGhepK}')
