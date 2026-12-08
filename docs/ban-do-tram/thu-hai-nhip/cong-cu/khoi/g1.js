const QT='Trong một tam giác, góc tạo bởi hai cạnh gọi là **góc xen giữa** hai cạnh đó. Đỉnh của góc xen giữa là **đỉnh chung** của hai cạnh: trong ΔABC, góc xen giữa AB và AC là «A».';
const haiCanh=(T,K)=>{const o=T.replace(K,'').split('');return[K+o[0],K+o[1]]};
const sinhXen=()=>{const T=pick(TENS),K=pick(T.split('')),[c1,c2]=haiCanh(T,K),khac=T.split('').filter(x=>x!==K);return{loai:'chon',hoi:`Trong Δ${T}, góc xen giữa hai cạnh ${c1} và ${c2} là?`,opts:[`«${K}»`,...khac.map(x=>`«${x}»`)],sai:['','Tìm chữ cái có mặt ở **cả hai** cạnh.','Tìm chữ cái có mặt ở **cả hai** cạnh.'],khen:'Đúng!',ly:`${c1} và ${c2} chung đỉnh ${K}, nên góc xen giữa là «${K}».`}};
const sinhNguoc=()=>{const T=pick(TENS),K=pick(T.split('')),[c1,c2]=haiCanh(T,K),o=T.replace(K,'');return{loai:'chon',hoi:`Trong Δ${T}, «${K}» là góc xen giữa hai cạnh nào?`,opts:[`${c1} và ${c2}`,`${c1} và ${o}`,`${c2} và ${o}`],sai:['',`Cạnh ${o} không đi qua ${K}.`,`Cạnh ${o} không đi qua ${K}.`],khen:'Đúng!',ly:`Hai cạnh đi qua đỉnh ${K}: ${c1}, ${c2}.`}};
const sinhHinh=()=>{const co=Math.random()<.5,K=pick(['A','B','C']),[X,Y]=['A','B','C'].filter(x=>x!==K),canh={},key=(p,q)=>['AB','BC','CA'].find(s=>s.includes(p)&&s.includes(q));canh[key(K,X)]=1;canh[key(K,Y)]=2;const Kg=co?K:pick([X,Y]),h=motTG({canh,goc:{[Kg]:{mau:'do',r:22}}});
 return{loai:'chon',hinh:h.hinh,hoi:'Góc tô đỏ có phải góc xen giữa hai cạnh có gạch không?',opts:co?['Có','Không']:['Không','Có'],sai:['',co?`Hai cạnh có gạch chung đỉnh ${h.ten[K]}, đúng chỗ góc đỏ.`:`Hai cạnh có gạch chung đỉnh ${h.ten[K]}, nhưng góc đỏ ở ${h.ten[Kg]}.`],khen:'Đúng!',ly:`Góc xen giữa hai cạnh có gạch là «${h.ten[K]}».`}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: góc «xOy» có đỉnh là điểm nào?',opts:['O','x','y'],sai:['','Chữ ở giữa là đỉnh.','Chữ ở giữa là đỉnh.'],khen:'Đúng!',ly:'Chữ ở giữa là đỉnh.'})},
 {pha:1,f:()=>{const h=motTG({ten:'ABC',canh:{AB:1,CA:2},goc:{A:{mau:'do',r:22}}});return{loai:'chon',hinh:h.hinh,hoi:'Hai cạnh có gạch là AB và AC. Chúng gặp nhau ở đỉnh nào?',opts:['A','B','C'],sai:['','B chỉ nằm trên AB.','C chỉ nằm trên AC.'],khen:'Đúng! Góc đỏ ở A nằm **kẹp giữa** hai cạnh: đó là **góc xen giữa** AB và AC.',ly:QT}}},
 {pha:1,f:()=>{const h=motTG({ten:'ABC',canh:{AB:1,BC:2},goc:{B:{mau:'lam',r:22}}});return{loai:'chon',hinh:h.hinh,hoi:'Còn góc xen giữa hai cạnh AB và BC?',opts:['«B»','«A»','«C»'],sai:['','A không nằm trên BC.','C không nằm trên AB.'],khen:'Đúng! B là đỉnh chung.',ly:QT}}},
 {pha:1,f:()=>({loai:'chon',hoi:'Vậy muốn tìm góc xen giữa hai cạnh, ta tìm gì?',opts:['Đỉnh chung của hai cạnh','Cạnh dài nhất','Góc lớn nhất'],sai:['','Độ dài không quan trọng.','Độ lớn không quan trọng.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Góc tạo bởi hai cạnh của tam giác gọi là góc',' hai cạnh đó.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['xen giữa','kề','đối'],sai:['','"Kề" dùng cho góc và cạnh, khác nghĩa.','Góc đối là góc không chạm cạnh.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hoi:'Cherry tìm góc xen giữa MN và NP: chữ N có ở cả hai cạnh. Vậy góc xen giữa là?',opts:['«N»','«M»','«P»'],sai:['','M chỉ có ở MN.','P chỉ có ở NP.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhXen},
 {pha:4,f:sinhHinh},
 {pha:4,f:sinhNguoc},
 {pha:4,f:()=>({loai:'chon',hoi:'Bạn Minh nói: trong ΔDEF, góc xen giữa DE và DF là «E». Minh sai ở đâu?',opts:['Đỉnh chung là D nên góc xen giữa là «D»','Minh đúng','Phải là «F»'],sai:['','E không nằm trên DF.','F không nằm trên DE.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Góc xen giữa hai cạnh: lấy chữ cái','của hai tên cạnh.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['chung','đầu tiên','cuối cùng'],sai:['','Không phải lúc nào cũng là chữ đầu.','Không phải lúc nào cũng là chữ cuối.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhXen},{pha:5,f:sinhHinh}];
const SAO=[{pha:6,f:sinhXen},{pha:6,f:sinhNguoc},{pha:6,f:sinhHinh},{pha:6,f:sinhXen}];
