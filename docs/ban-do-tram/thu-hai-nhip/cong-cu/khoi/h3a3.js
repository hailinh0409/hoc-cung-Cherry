const QT='Trong một tam giác, **góc lớn hơn thì cạnh đối diện lớn hơn**. Tam giác vuông: cạnh huyền (đối diện góc vuông) dài nhất; tam giác tù: cạnh đối diện góc tù dài nhất.';
const sinhLon=()=>{const T=pick(TENS);let a,b;do{a=R(30,100);b=R(25,100)}while(a+b>=160||a===b||a===180-a-b||b===180-a-b);const c=180-a-b,g={[T[0]]:a,[T[1]]:b,[T[2]]:c},k=pick([0,1]),K=Object.keys(g).reduce((m,x)=>(k?g[x]>g[m]:g[x]<g[m])?x:m),canh=T.replace(K,'');
 return{loai:'chon',hoi:`Δ${T} có «${T[0]}» = ${a}°, «${T[1]}» = ${b}°. Cạnh **${k?'dài':'ngắn'} nhất** là?`,opts:[canh,...[T[0]+T[1],T[1]+T[2],T[0]+T[2]].filter(x=>x!==canh&&x.split('').sort().join('')!==canh.split('').sort().join(''))],sai:['',`Tính góc thứ ba, tìm góc ${k?'lớn':'nhỏ'} nhất rồi lấy cạnh đối diện.`,`Tính góc thứ ba, tìm góc ${k?'lớn':'nhỏ'} nhất rồi lấy cạnh đối diện.`],khen:'Đúng!',ly:`«${T[2]}» = ${c}°; góc ${k?'lớn':'nhỏ'} nhất «${K}» đối diện ${canh}.`}};
const sinhVuong=()=>{const T=pick(TENS),K=pick(T.split('')),c=T.replace(K,'');return{loai:'chon',hoi:`Δ${T} vuông tại ${K}. Cạnh dài nhất là?`,opts:[c,K+c[0],K+c[1]],sai:['','Đó là cạnh góc vuông.','Đó là cạnh góc vuông.'],khen:'Đúng! Cạnh huyền dài nhất.',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: trong tam giác, cạnh lớn nhất đối diện góc nào?',opts:['Góc lớn nhất','Góc nhỏ nhất','Góc vuông'],sai:['','Ngược lại.','Không phải lúc nào cũng có.'],khen:'Đúng! Điều ngược lại cũng đúng.',ly:'Góc lớn nhất.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'ΔABC có «A» = 100°, «B» = 50°, «C» = 30°. Cạnh nào dài nhất?',opts:['BC','AC','AB'],sai:['','AC đối diện «B» = 50°.','AB đối diện «C» nhỏ nhất.'],khen:'Đúng! Góc lớn hơn thì cạnh đối diện lớn hơn.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'Tam giác vuông tại A. Vì «A» = 90° là góc lớn nhất, cạnh dài nhất là?',opts:['Cạnh huyền BC','AB','AC'],sai:['','AB là cạnh góc vuông.','AC là cạnh góc vuông.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Trong tam giác, góc lớn hơn thì cạnh',' lớn hơn.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['đối diện','kề','chung'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hoi:'Cherry: ΔDEF có «D» = 70°, «E» = 45°, nên «F» = 65°. Sắp xếp các cạnh từ ngắn đến dài.',opts:['DF < DE < EF','EF < DE < DF','DE < DF < EF'],sai:['','Ngược lại.','DE đối diện «F» = 65°, DF đối diện «E» = 45°.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhLon},
 {pha:4,f:sinhVuong},
 {pha:4,f:sinhLon},
 {pha:4,f:()=>({loai:'chon',hoi:'ΔABC có «B» = 40°, «C» = 60°. Minh nói cạnh dài nhất là BC vì nó nối hai góc đã biết. Minh sai ở đâu?',opts:['«A» = 80° lớn nhất nên cạnh dài nhất là BC... Minh đúng vì BC đối diện «A»','Sai: dài nhất là AB','Sai: dài nhất là AC'],sai:['','AB đối diện «C» = 60°.','AC đối diện «B» = 40°.'],khen:'Đúng! Kết luận đúng (dù lí do Minh nêu chưa chuẩn).',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Biết hai góc thì tính góc thứ ba bằng',' trước.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['180° trừ tổng hai góc','90°','360°'],sai:['','Chỉ đúng khi biết là tam giác vuông.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhLon},{pha:5,f:sinhVuong}];
const SAO=[{pha:6,f:sinhLon},{pha:6,f:sinhVuong},{pha:6,f:sinhLon},{pha:6,f:sinhLon}];
