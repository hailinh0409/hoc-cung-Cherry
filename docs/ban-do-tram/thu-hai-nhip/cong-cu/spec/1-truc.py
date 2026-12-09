them=r"""const sinhKhoang=()=>{const T=[],used=new Set();const add=(v,s)=>{const k=v.p+'/'+v.q;if(used.has(k))return;used.add(k);const x=v.p/v.q;T.push([s||vt(v),x<0?0:x<1?1:2])};
 while(T.length<5){const c=pick([0,1,2]),q=pick([2,3,4,5,6]);let v;if(c===0)v=F(-R(1,q-1),q);else if(c===1)v=F(R(1,q-1),q);else v=F(q+R(1,q-1),q);if(v.q!==q)continue;if(Math.random()<.3){const e=Object.entries(TP).find(([s,f])=>bang(f,v));if(e){add(v,e[0]);continue}}add(v)}
 if(new Set(T.map(x=>x[1])).size<3)return sinhKhoang();
 return{loai:'khay',hoi:'Mỗi số nằm ở đoạn nào trên trục số? Kéo vào đúng ô.',nhom:['Từ −1 đến 0','Từ 0 đến 1','Từ 1 đến 2'],the:mix(T),meo:'Tử nhỏ hơn mẫu → giữa 0 và 1 (nếu dương). Tử lớn hơn mẫu → qua vạch 1.',khen:'Đúng hết!',ly:QT}};
const sinhSx=()=>{const L=[];while(L.length<4){const q=pick([2,3,4,5]),v=soQ(q,{gioi:1.8});if(!L.some(x=>bang(x,v)))L.push(v)}L.sort((a,b)=>a.p*b.q-b.p*a.q);
 return{loai:'sx',hoi:'Trên trục số, các điểm nằm từ **trái sang phải** theo thứ tự nào?',the:L.map(vt),meo:'Bên trái là số bé hơn. Số âm ở bên trái 0.',khen:'Đúng!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Biểu diễn trên trục số',hoi:'Đọc kĩ thẻ này nhé.',noi:'Biểu diễn {a/b} (b > 0):\\n• Chia đoạn từ 0 đến 1 thành **b phần bằng nhau**.\\n• Số dương: đếm a phần **sang phải** 0.\\n• Số âm: đếm **sang trái** 0.\\nChẳng hạn: {−3/4} cách 0 ba phần, ở bên trái.'})}"
lam('1-truc',them,[0,1,2,3,4,5,the,6,'{pha:4,f:sinhKhoang}',7,8,'{pha:4,f:sinhSx}',9,10],'{pha:5,f:sinhKhoang},{pha:5,f:sinhCham}','{pha:6,f:sinhCham},{pha:6,f:sinhSx},{pha:6,f:sinhTP},{pha:6,f:sinhKhoang}')
