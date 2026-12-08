const QT='Ba trường hợp bằng nhau: **c.c.c** (ba cặp cạnh); **c.g.c** (hai cạnh và góc xen giữa); **g.c.g** (một cạnh và hai góc kề). Ba góc bằng nhau, hoặc hai cạnh và một góc không xen giữa thì **chưa đủ**.';
const key=(p,q)=>['AB','BC','CA'].find(s=>s.includes(p)&&s.includes(q));
const DAP=['c.c.c','c.g.c','g.c.g','Chưa đủ để kết luận'];
const dauHieu=(t)=>{const K=pick(['A','B','C']),[X,Y]=['A','B','C'].filter(x=>x!==K);
 if(t===0)return{canh:{AB:1,BC:2,CA:3},goc:{}};if(t===1)return{canh:{[key(K,X)]:1,[key(K,Y)]:2},goc:{[K]:{mau:'do'}}};if(t===2)return{canh:{[key(X,Y)]:1},goc:{[X]:{mau:'do'},[Y]:{mau:'lam'}}};
 return pick([{canh:{[key(K,X)]:1,[key(K,Y)]:2},goc:{[X]:{mau:'do'}}},{canh:{},goc:{A:{mau:'do'},B:{mau:'lam'},C:{mau:'vang'}}}])};
const LY=['Ba cặp cạnh bằng nhau.','Góc bằng nhau kẹp giữa hai cạnh bằng nhau.','Hai góc bằng nhau ở hai đầu cạnh bằng nhau.','Không khớp trường hợp nào: góc không xen giữa, hoặc chỉ có góc.'];
const sinhChon=()=>{const t=R(0,3),d=dauHieu(t),h=haiTG(d);return{loai:'chon',hinh:h.hinh,hoi:'Cạnh cùng số gạch bằng nhau, góc cùng màu bằng nhau. Hai tam giác bằng nhau theo trường hợp nào?',opts:[DAP[t],...DAP.filter((_,i)=>i!==t)],sai:['',...DAP.filter((_,i)=>i!==t).map(()=>'Đếm số cặp cạnh, số cặp góc, rồi xem góc nằm ở đâu.')],khen:'Đúng!',ly:LY[t]}};
const sinhChu=()=>{const L=[['AB = DE, BC = EF, CA = FD',0],['AB = DE, «B» = «E», BC = EF',1],['«B» = «E», BC = EF, «C» = «F»',2],['AB = DE, AC = DF, «B» = «E»',3],['«A» = «D», «B» = «E», «C» = «F»',3],['AC = DF, «A» = «D», AB = DE',1],['«A» = «D», AC = DF, «C» = «F»',2]],x=pick(L);
 return{loai:'chon',hoi:`ΔABC và ΔDEF có ${x[0]}. Kết luận được ΔABC = ΔDEF theo trường hợp nào?`,opts:[DAP[x[1]],...DAP.filter((_,i)=>i!==x[1])],sai:['',...DAP.filter((_,i)=>i!==x[1]).map(()=>'Xem góc có xen giữa hai cạnh (hay kề cạnh) không.')],khen:'Đúng!',ly:LY[x[1]]}};
const sinhHinhLon=()=>{const k=pick([0,1,2]);if(k===0)return{loai:'chon',hinh:veDieu(),hoi:'AB = AD, CB = CD. ΔABC = ΔADC theo trường hợp nào?',opts:['c.c.c','c.g.c','g.c.g'],sai:['','Không có góc nào cho biết bằng nhau.','Không có góc nào cho biết bằng nhau.'],khen:'Đúng! (thêm AC chung)',ly:'AB = AD, CB = CD, AC chung.'};
 if(k===1)return{loai:'chon',hinh:veNo({goc:{A:{mau:'do',r:22}}}),hoi:'O là trung điểm AD và BC. ΔOAB = ΔODC theo trường hợp nào?',opts:['c.g.c','c.c.c','g.c.g'],sai:['','Chưa biết AB = DC.','Mới biết một cặp góc.'],khen:'Đúng! Góc đối đỉnh xen giữa.',ly:'OA = OD, «AOB» = «DOC», OB = OC.'};
 return{loai:'chon',hinh:veDieu({canh:{},canh2:{},goc:{A:{mau:'do',r:30},C:{mau:'lam',r:30}},goc2:{A:{mau:'do',r:30},C:{mau:'lam',r:30}}}),hoi:'Góc cùng màu bằng nhau. ΔABC = ΔADC theo trường hợp nào?',opts:['g.c.g','c.g.c','c.c.c'],sai:['','Chỉ có một cặp cạnh (AC chung).','Chỉ có một cặp cạnh (AC chung).'],khen:'Đúng!',ly:'«BAC» = «DAC», AC chung, «BCA» = «DCA».'}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: trường hợp c.g.c cần góc nằm ở đâu?',opts:['Xen giữa hai cạnh','Kề một cạnh','Đối diện một cạnh'],sai:['','Đó là g.c.g.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>{const h=haiTG({...dauHieu(0),t2:'MNP'});return{loai:'chon',hinh:h.hinh,hoi:'Hình này chỉ đánh dấu cạnh. Có mấy cặp cạnh bằng nhau?',opts:['3: dùng c.c.c','2: dùng c.g.c','1: dùng g.c.g'],sai:['','Đếm lại số gạch.','Đếm lại số gạch.'],khen:'Đúng!',ly:QT}}},
 {pha:1,f:()=>({loai:'chon',hoi:'Có hai cặp cạnh và một cặp góc bằng nhau. Bước tiếp theo là gì?',opts:['Xem góc có xen giữa hai cạnh không','Kết luận c.g.c ngay','Đo cạnh thứ ba'],sai:['','Nếu góc không xen giữa thì chưa đủ.','Không đo được trong chứng minh.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'Có ba cặp góc bằng nhau. Kết luận gì?',opts:['Chưa đủ: tam giác có thể to nhỏ khác nhau','Bằng nhau theo g.g.g','Bằng nhau theo g.c.g'],sai:['','Không có trường hợp g.g.g.','Cần một cặp cạnh.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Chọn trường hợp: đếm số cặp',' bằng nhau trước.'],hoi:'Gọi tên bước đầu. Điền chỗ trống.',opts:['cạnh','góc','đỉnh'],sai:['','Đếm cạnh dễ phân loại hơn: 3, 2 hay 1.','Đỉnh không giúp phân loại.'],khen:'Đúng! 3 cạnh: c.c.c; 2 cạnh: c.g.c; 1 cạnh: g.c.g.',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hoi:'Cherry đếm: "1 cặp cạnh BC = EF, 2 cặp góc «B» = «E», «C» = «F», cả hai góc kề BC". Chọn trường hợp.',opts:['g.c.g','c.g.c','Chưa đủ'],sai:['','c.g.c cần hai cạnh.','Một cạnh và hai góc kề là đủ.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhChon},
 {pha:4,f:sinhChu},
 {pha:4,f:sinhHinhLon},
 {pha:4,f:sinhChon},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh thấy AB = DE, AC = DF, «C» = «F» và kết luận c.g.c. Minh sai ở đâu?',opts:['«C» không xen giữa AB và AC nên chưa đủ','Minh đúng','Phải là g.c.g'],sai:['','Góc xen giữa AB và AC là «A».','Chỉ có một góc.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['3 cạnh → c.c.c; 2 cạnh + góc xen giữa → c.g.c; 1 cạnh + 2 góc',' → g.c.g.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['kề','đối','bất kì'],sai:['','Phải là góc kề.','Phải là góc kề.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhChon},{pha:5,f:sinhChu}];
const SAO=[{pha:6,f:sinhChon},{pha:6,f:sinhHinhLon},{pha:6,f:sinhChu},{pha:6,f:sinhChon}];
