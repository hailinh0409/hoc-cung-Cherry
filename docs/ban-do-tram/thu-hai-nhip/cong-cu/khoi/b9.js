const QT='So sánh hai số thực: viết cả hai dưới dạng **số thập phân** rồi so từng hàng từ trái sang phải. Với hai căn: a < b thì √a < √b. Số âm: số nào có phần số lớn hơn thì **nhỏ hơn**.';
const CN=[2,3,5,6,7,8,10,11,12,13,14,15,17,18,19,20];
const tpCan=n=>tps(catBo(Math.sqrt(n),5))+'…';
const sinhCT=()=>{for(;;){const n=pick(CN),x=Math.sqrt(n),k=pick([1,2]),d=pick([-1,1])*Math.pow(10,-k)*R(1,3),y=sach(catBo(x,k)+(d>0?d:-Math.pow(10,-k)*R(0,2)));if(gan1(y,x)||y<=0)continue;const am_=Math.random()<.3,X=am_?-x:x,Y=am_?-y:y,lon=X>Y,sx=(am_?'−':'')+`√${n}`;
 return{loai:'chon',so:1,hoi:`So sánh ${sx} và ${tps(Y)}. (√${n} = ${tpCan(n)})`,opts:lon?['>','<']:['<','>'],sai:['',am_?'Hai số âm: phần số lớn hơn thì số **nhỏ hơn**.':`So từng hàng: ${tpCan(n)} với ${tps(y)}.`],khen:'Đúng!',ly:`${sx} ${lon?'>':'<'} ${tps(Y)}.`}}};
const sinhHC=()=>{const a=R(2,40),b=R(2,40);if(a===b)return sinhHC();const am_=Math.random()<.35,lon=am_?a<b:a>b,s=am_?'−':'';return{loai:'chon',so:1,hoi:`So sánh ${s}√${a} và ${s}√${b}.`,opts:lon?['>','<']:['<','>'],sai:['',am_?'Có dấu trừ: căn lớn hơn thì số **nhỏ hơn**.':`${a} ${a>b?'>':'<'} ${b} nên √${a} ${a>b?'>':'<'} √${b}.`],khen:'Đúng!',ly:`${a} ${a>b?'>':'<'} ${b}.`}};
const sinhXep=()=>{const n=pick([2,3,5,7]),x=Math.sqrt(n),a=sach(catBo(x,1)),b=sach(a+0.1),c=pick([F(1,3),F(2,3),F(3,2),F(4,3)]),L=[[`√${n}`,x],[tps(a),a],[tps(b),b],[vt(c),c.p/c.q]];const ok=L.slice().sort((u,v)=>u[1]-v[1]).map(u=>u[0]);
 const sh=[ok,ok.slice().reverse(),[ok[0],ok[2],ok[1],ok[3]]].map(o=>o.join(' < '));if(new Set(sh).size<3)return sinhXep();
 return{loai:'chon',hoi:`Sắp xếp tăng dần: ${mix(L.map(u=>u[0])).join(';  ')}. (√${n} = ${tpCan(n)})`,opts:sh,sai:['','Đây là thứ tự **giảm** dần.','Đổi hết ra số thập phân rồi so từng hàng.'],khen:'Đúng!',ly:sh[0]+'.'}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',so:1,hoi:'Nhớ lại: so sánh 2,57 và 2,6',opts:['<','>','='],sai:['','Hàng phần mười: 5 < 6.','Hai số khác nhau.'],khen:'Đúng! So từng hàng từ trái sang phải.',ly:'2,57 < 2,6.'})},
 {pha:1,f:()=>({loai:'chon',so:1,hoi:'So sánh √3 và 1,8. Biết √3 = 1,73205…',opts:['<','>','='],sai:['','Hàng phần mười: 7 < 8.','Hai số khác nhau.'],khen:'Đúng! √3 = 1,73… < 1,8.',ly:'√3 < 1,8.'})},
 {pha:1,f:()=>({loai:'chon',so:1,hoi:'So sánh √11 và √13 (không dùng máy tính).',opts:['<','>','='],sai:['','11 < 13 nên căn của 11 nhỏ hơn.','11 ≠ 13.'],khen:'Đúng! Số dưới căn nhỏ hơn thì căn nhỏ hơn.',ly:'√11 < √13.'})},
 {pha:1,f:()=>({loai:'chon',so:1,hoi:'So sánh −√11 và −√13.',opts:['>','<','='],sai:['','√11 < √13, thêm dấu trừ thì **ngược** chiều.','Hai số khác nhau.'],khen:'Đúng! Như −3 > −4: số âm thì đổi chiều.',ly:'−√11 > −√13.'})},
 {pha:2,f:()=>({loai:'meo',mau:['So sánh số thực: đổi ra số thập phân rồi so từng hàng từ','sang phải.'],hoi:'Gọi tên cách so sánh. Điền chỗ trống.',opts:['trái','phải','giữa'],sai:['','Bắt đầu từ hàng cao nhất, bên trái.','So từ hàng lớn nhất.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',so:1,hoi:'So sánh π và {22/7}. Cherry tính: π = 3,14159…; {22/7} = 3,142857… Hai số giống nhau tới hàng phần trăm. Cậu so hàng phần nghìn.',opts:['<','>','='],sai:['','Hàng phần nghìn: 1 < 2.','Khác ở hàng phần nghìn.'],khen:'Đúng! π < {22/7}: {22/7} chỉ là giá trị gần đúng của π.',ly:'3,141… < 3,142…'})},
 {pha:4,f:sinhCT},
 {pha:4,f:sinhHC},
 {pha:4,f:()=>({loai:'chon',hoi:'Bạn Minh nói: "−√2 > −1,4 vì √2 > 1,4". Minh sai ở đâu?',opts:['Có dấu trừ thì đổi chiều: −√2 < −1,4','Phải là −√2 = −1,4','Minh làm đúng'],sai:['','√2 = 1,414… khác 1,4.','Với số âm, phần số lớn hơn thì số nhỏ hơn.'],khen:'Đúng! −1,414… < −1,4.',ly:'−√2 < −1,4.'})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Hai số âm: bỏ dấu trừ, so sánh, rồi','chiều dấu.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['đổi','giữ','bỏ'],sai:['','Giữ chiều là sai với số âm.','Không bỏ dấu so sánh.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhCT},{pha:5,f:sinhHC}];
const SAO=[{pha:6,f:sinhCT},{pha:6,f:sinhHC},{pha:6,f:sinhXep},{pha:6,f:sinhCT}];
