const QT='Trong một tam giác, **cạnh lớn hơn thì góc đối diện lớn hơn**. Góc lớn nhất đối diện cạnh lớn nhất; góc nhỏ nhất đối diện cạnh nhỏ nhất.';
const ba=()=>{for(;;){const L=mix([R(3,6),R(7,9),R(10,12)]);const [a,b,c]=L;if(a+b>c&&b+c>a&&a+c>b)return L}};
const sinhLon=()=>{const T=pick(TENS),[x,y,z]=ba(),S={[T[0]+T[1]]:x,[T[1]+T[2]]:y,[T[0]+T[2]]:z},k=pick([0,1]),key=Object.keys(S).reduce((m,c)=>(k?S[c]>S[m]:S[c]<S[m])?c:m),K=T.split('').find(c=>!key.includes(c));
 return{loai:'chon',hoi:`Δ${T} có ${Object.entries(S).map(([c,v])=>c+' = '+v+' cm').join(', ')}. Góc **${k?'lớn':'nhỏ'} nhất** là?`,opts:[`«${K}»`,...T.split('').filter(c=>c!==K).map(c=>`«${c}»`)],sai:['',`Tìm cạnh ${k?'lớn':'nhỏ'} nhất rồi lấy góc đối diện.`,`Tìm cạnh ${k?'lớn':'nhỏ'} nhất rồi lấy góc đối diện.`],khen:'Đúng!',ly:`Cạnh ${k?'lớn':'nhỏ'} nhất ${key} = ${S[key]} cm, đối diện «${K}».`}};
const sinhXep=()=>{const T='ABC',[x,y,z]=ba();/* AB=x, BC=y, CA=z */const g={C:x,A:y,B:z},o=Object.keys(g).sort((p,q)=>g[p]-g[q]);return{loai:'chon',hoi:`ΔABC có AB = ${x} cm, BC = ${y} cm, CA = ${z} cm. Sắp xếp các góc theo thứ tự tăng dần.`,opts:[o.map(c=>`«${c}»`).join(' < '),o.slice().reverse().map(c=>`«${c}»`).join(' < '),['A','B','C'].map(c=>`«${c}»`).join(' < ')].filter((v,i,A)=>A.indexOf(v)===i),sai:['','Đó là giảm dần.','Phải dựa vào cạnh đối diện.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: trong ΔABC, cạnh đối diện «C» là?',opts:['AB','BC','CA'],sai:['','Đi qua C.','Đi qua C.'],khen:'Đúng!',ly:'AB.'})},
 {pha:1,f:()=>{const h=motTG({ten:'ABC',gB:75,gC:35,so:{AB:'4',BC:'7',CA:'6,5'}});return{loai:'chon',hinh:h.hinh,hoi:'Tam giác có AB = 4, BC = 7, CA = 6,5 (cm). Nhìn hình, góc nào trông lớn nhất?',opts:['«A»','«B»','«C»'],sai:['','Ước lượng lại.','«C» trông nhỏ nhất.'],khen:'Đúng! «A» đối diện cạnh lớn nhất BC.',ly:QT}}},
 {pha:1,f:()=>({loai:'chon',hoi:'Còn góc nhỏ nhất đối diện cạnh nào?',opts:['Cạnh nhỏ nhất AB','Cạnh lớn nhất BC','CA'],sai:['','Ngược lại.','CA ở giữa.'],khen:'Đúng! «C» nhỏ nhất.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Trong tam giác, cạnh lớn hơn thì góc',' lớn hơn.'],hoi:'Gọi tên quan hệ. Điền chỗ trống.',opts:['đối diện','kề','ngoài'],sai:['','Không phải góc kề.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhXep},
 {pha:4,f:sinhLon},
 {pha:4,f:sinhXep},
 {pha:4,f:sinhLon},
 {pha:4,f:()=>({loai:'chon',hoi:'ΔMNP có MN = 5, NP = 8, MP = 6. Minh nói góc lớn nhất là «N» vì N nằm trên cạnh dài nhất. Minh sai ở đâu?',opts:['Phải lấy góc đối diện cạnh NP, đó là «M»','Không sai','Là «P»'],sai:['','N nằm trên NP, không đối diện.','«P» đối diện MN.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Tìm góc lớn nhất: tìm cạnh',' nhất rồi lấy góc đối diện.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['lớn','nhỏ','đẹp'],sai:['','Ngược lại.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhLon},{pha:5,f:sinhXep}];
const SAO=[{pha:6,f:sinhLon},{pha:6,f:sinhXep},{pha:6,f:sinhLon},{pha:6,f:sinhXep}];
