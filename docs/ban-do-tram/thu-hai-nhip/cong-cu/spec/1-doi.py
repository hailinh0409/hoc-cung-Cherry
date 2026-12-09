them=r"""const sinhGhep=()=>{const L=[];while(L.length<3){const q=pick([2,3,4,5,7]),v=soQ(q,{gioi:1.5});if(!L.some(x=>bang(x,v)||bang(x,doi(v))))L.push(v)}const B=mix(L.map(doi));return{loai:'khay',ghep:1,hoi:'Kéo mỗi số tới **số đối** của nó.',nhom:B.map(vt),the:mix(L.map(v=>[vt(v),B.findIndex(x=>bang(x,doi(v)))])),meo:'Số đối: giữ nguyên số, chỉ đổi dấu.',khen:'Đúng hết!',ly:QT}};
const sinhCapK=()=>{const g=()=>soQ(pick([3,4,5,7]),{duong:1,gioi:1.5});const a=g(),b=g(),c=g(),d=g();
 const T=[[`${vt(a)} và ${vt(doi(a))}`,0],[`${vt(doi(b))} và ${vt(b)}`,0],[`${vt(c)} và ${vt(F(c.q,c.p))}`,1],[`${vt(d)} và ${vt(F(-d.q,d.p))}`,1]];
 return{loai:'khay',hoi:'Cặp nào là hai **số đối** nhau? Kéo vào đúng ô.',nhom:['Hai số đối','Không phải'],the:mix(T),meo:'Hai số đối: cùng tử, cùng mẫu, chỉ khác dấu. Đảo tử và mẫu là chuyện khác.',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Số đối',hoi:'Đọc kĩ thẻ này nhé.',noi:'Số đối của {a/b} là {−a/b}: chỉ **đổi dấu**.\\n• Trên trục số: hai số đối nằm **hai phía** điểm 0, **cách đều** 0.\\n• Số đối của số âm là số dương. Chẳng hạn: số đối của {−2/5} là {2/5}.'})}"
lam('1-doi',them,[0,1,2,3,4,the,5,'{pha:4,f:sinhGhep}',6,7,'{pha:4,f:sinhCapK}',8,9],'{pha:5,f:sinhGhep},{pha:5,f:sinhDoi}','{pha:6,f:sinhDoi},{pha:6,f:sinhCapK},{pha:6,f:sinhTrucD},{pha:6,f:sinhGhep}')
