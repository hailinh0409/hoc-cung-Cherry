them=r"""const sinhSx=()=>{const T=pick(TENS),[x,y,z]=ba(),S={[T[0]+T[1]]:x,[T[1]+T[2]]:y,[T[0]+T[2]]:z},o=Object.keys(S).sort((p,q)=>S[p]-S[q]),dd=c=>T.split('').find(k=>!c.includes(k));
 return{loai:'sx',hoi:`Δ${T} có ${T[0]+T[1]} = ${x} cm, ${T[1]+T[2]} = ${y} cm, ${T[0]+T[2]} = ${z} cm. Xếp các góc từ **nhỏ** đến **lớn**.`,the:o.map(c=>'«'+dd(c)+'»'),meo:'Góc nhỏ nhất đối diện cạnh ngắn nhất.',khen:'Đúng!',ly:QT}};
const sinhGhep=()=>{const T=pick(TENS),v=T.split(''),B=mix(v.map(K=>'«'+K+'»'));const C=[v[1]+v[2],v[0]+v[2],v[0]+v[1]];
 return{loai:'khay',ghep:1,hoi:`Trong Δ${T}, kéo mỗi cạnh tới **góc đối diện** của nó.`,nhom:B,the:mix(C.map((c,i)=>['Cạnh '+c,B.indexOf('«'+v[i]+'»')])),meo:'Góc đối diện nằm ở đỉnh không thuộc cạnh.',khen:'Đúng hết!',ly:QT}};
"""
re0="{pha:0,f:()=>({loai:'meo',mau:['Trong ΔABC, cạnh đối diện «C» là',' .'],hoi:'Nhớ lại. Điền chỗ trống.',opts:['AB','BC','CA'],sai:['','BC đi qua C.','CA đi qua C.'],khen:'Đúng!',ly:'AB không đi qua C.'})}"
the="{pha:2,f:()=>({loai:'the',tieu:'Cạnh lớn hơn, góc lớn hơn',hoi:'Đọc kĩ thẻ này nhé.',hinh2:motTG({ten:'ABC',gB:75,gC:35,so:{AB:'4',BC:'7',CA:'6,5'}}).hinh,noi:'Trong một tam giác, **cạnh lớn hơn thì góc đối diện lớn hơn**.\\n• Cạnh dài nhất BC = 7 → góc lớn nhất «A».\\n• Cạnh ngắn nhất AB = 4 → góc nhỏ nhất «C».'})}"
lam('h3a2',them,[re0,1,2,3,the,'{pha:2,f:sinhGhep}','{pha:3,f:sinhSx}',5,7,'{pha:4,f:sinhSx}',8,'{pha:4,f:sinhGhep}',9],'{pha:5,f:sinhSx},{pha:5,f:sinhLon}','{pha:6,f:sinhLon},{pha:6,f:sinhSx},{pha:6,f:sinhXep},{pha:6,f:sinhGhep}')
