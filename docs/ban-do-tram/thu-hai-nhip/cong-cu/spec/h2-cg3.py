them=r"""const sinhGhep=()=>{const T=pick(TENS),v=T.split(''),C=[v[0]+v[1],v[1]+v[2],v[2]+v[0]],B=mix(C.map(c=>`«${c[0]}» và «${c[1]}»`));
 return{loai:'khay',ghep:1,hoi:`Trong Δ${T}, kéo mỗi cạnh tới hai góc kề của nó.`,nhom:B,the:mix(C.map(c=>['Cạnh '+c,B.indexOf(`«${c[0]}» và «${c[1]}»`)])),meo:'Hai góc kề cạnh XY là «X» và «Y».',khen:'Đúng hết!',ly:QT}};
const sinhKhay=()=>{const T=[];for(let n=0;n<6;n++){const t=pick(TENS),i=R(0,2),c=t[i]+t[(i+1)%3],d=t[(i+2)%3],co=n%2===0;T.push([`Δ${t}, cạnh ${c}: «${co?pick([c[0],c[1]]):d}»`,co?0:1])}
 return{loai:'khay',hoi:'Mỗi thẻ cho một cạnh và một góc. Góc đó kề hay đối diện cạnh? Kéo vào đúng ô.',nhom:['Kề cạnh','Đối diện cạnh'],the:mix(T),meo:'Góc kề nằm ở đầu mút của cạnh.',khen:'Đúng hết!',ly:QT}};
"""
re0="{pha:0,f:()=>({loai:'meo',mau:['Trong ΔABC, góc xen giữa AB và AC là',' .'],hoi:'Nhớ lại. Điền chỗ trống.',opts:['«A»','«B»','«C»'],sai:['','A là đỉnh chung.','A là đỉnh chung.'],khen:'Đúng! Hôm nay ta đổi vai: một cạnh và hai góc.',ly:'Đỉnh chung là A.'})}"
the="{pha:2,f:()=>({loai:'the',tieu:'Hai góc kề một cạnh',hoi:'Đọc kĩ thẻ này nhé.',hinh2:motTG({ten:'ABC',canh:{BC:1},goc:{B:{mau:'do'},C:{mau:'lam'}}}).hinh,noi:'Mỗi cạnh có **hai góc kề**: hai góc ở hai đầu cạnh.\\nChẳng hạn: cạnh BC kề «B» và «C».\\nGóc còn lại «A» **đối diện** cạnh BC.\\nMẹo: hai góc kề cạnh XY là «X» và «Y».'})}"
lam('h2-cg3',them,[re0,1,2,4,the,'{pha:2,f:sinhGhep}',5,6,'{pha:4,f:sinhKhay}',7,8,'{pha:4,f:sinhGhep}',9,10],'{pha:5,f:sinhKhay},{pha:5,f:sinhKe}','{pha:6,f:sinhKe},{pha:6,f:sinhKhay},{pha:6,f:sinhCanh},{pha:6,f:sinhGhep}')
