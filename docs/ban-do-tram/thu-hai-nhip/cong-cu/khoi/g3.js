const QT='Trong một tam giác, mỗi cạnh có **hai góc kề**: hai góc ở hai đầu mút của cạnh đó. Trong ΔABC, cạnh BC kề «B» và «C»; góc còn lại «A» là góc **đối diện** cạnh BC.';
const key=(p,q)=>['AB','BC','CA'].find(s=>s.includes(p)&&s.includes(q));
const sinhKe=()=>{const T=pick(TENS),i=R(0,2),c=T[i]+T[(i+1)%3],d=T[(i+2)%3];return{loai:'chon',hoi:`Trong Δ${T}, hai góc kề cạnh ${c} là?`,opts:[`«${c[0]}» và «${c[1]}»`,`«${c[0]}» và «${d}»`,`«${c[1]}» và «${d}»`],sai:['',`«${d}» đối diện cạnh ${c}, không kề.`,`«${d}» đối diện cạnh ${c}, không kề.`],khen:'Đúng!',ly:`Hai đầu mút của ${c}: ${c[0]}, ${c[1]}.`}};
const sinhCanh=()=>{const T=pick(TENS),i=R(0,2),c=T[i]+T[(i+1)%3],d=T[(i+2)%3];return{loai:'chon',hoi:`Trong Δ${T}, cạnh nào kề cả hai góc «${c[0]}» và «${c[1]}»?`,opts:[c,c[0]+d,c[1]+d],sai:['',`Cạnh này không đi qua ${c[1]}.`,`Cạnh này không đi qua ${c[0]}.`],khen:'Đúng!',ly:`Cạnh nối hai đỉnh ${c[0]}, ${c[1]}.`}};
const sinhHinh=()=>{const co=Math.random()<.5,K=pick(['A','B','C']),[X,Y]=['A','B','C'].filter(x=>x!==K),canh={[key(X,Y)]:1},goc=co?{[X]:{mau:'do'},[Y]:{mau:'lam'}}:{[K]:{mau:'do'},[pick([X,Y])]:{mau:'lam'}},h=motTG({canh,goc});
 return{loai:'chon',hinh:h.hinh,hoi:'Hai góc tô màu có phải hai góc kề cạnh có gạch không?',opts:co?['Có','Không']:['Không','Có'],sai:['',co?'Hai góc nằm ở hai đầu cạnh có gạch.':`Góc ở ${h.ten[K]} đối diện cạnh có gạch.`],khen:'Đúng!',ly:`Hai góc kề cạnh ${h.ten[X]}${h.ten[Y]} là «${h.ten[X]}», «${h.ten[Y]}».`}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: trong ΔABC, góc xen giữa AB và AC là?',opts:['«A»','«B»','«C»'],sai:['','A là đỉnh chung.','A là đỉnh chung.'],khen:'Đúng! Hôm nay ta đổi vai: một **cạnh** và hai **góc**.',ly:'«A».'})},
 {pha:1,f:()=>{const h=motTG({ten:'ABC',canh:{BC:1},goc:{B:{mau:'do'},C:{mau:'lam'}}});return{loai:'chon',hinh:h.hinh,hoi:'Cạnh BC có gạch. Hai góc tô màu nằm ở đâu?',opts:['Ở hai đầu mút của BC','Đối diện BC','Một góc ở A'],sai:['','Hai góc chạm cạnh BC.','Không có góc nào ở A.'],khen:'Đúng! «B» và «C» là hai **góc kề** cạnh BC.',ly:QT}}},
 {pha:1,f:()=>{const h=motTG({ten:'ABC',canh:{BC:1},goc:{A:{mau:'vang'}}});return{loai:'chon',hinh:h.hinh,hoi:'Góc «A» (vàng) với cạnh BC thì sao?',opts:['«A» đối diện BC, không kề BC','«A» kề BC','«A» xen giữa BC'],sai:['','A không nằm trên BC.','Xen giữa dùng cho góc giữa hai cạnh.'],khen:'Đúng!',ly:QT}}},
 {pha:1,f:()=>({loai:'chon',hoi:'Mỗi cạnh của tam giác có mấy góc kề?',opts:['2','1','3'],sai:['','Cạnh có hai đầu mút.','Góc đối diện không kề.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Hai góc ở hai đầu mút của một cạnh gọi là hai góc',' cạnh đó.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['kề','đối','xen giữa'],sai:['','Góc đối ở đỉnh còn lại.','"Xen giữa" là góc giữa hai cạnh.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hoi:'Cherry tìm hai góc kề cạnh PQ của ΔPQR: lấy hai chữ của tên cạnh. Kết quả?',opts:['«P» và «Q»','«Q» và «R»','«P» và «R»'],sai:['','R không nằm trên PQ.','R không nằm trên PQ.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhKe},
 {pha:4,f:sinhHinh},
 {pha:4,f:sinhCanh},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói: "Trong ΔMNP, hai góc kề cạnh NP là «M» và «N»". Minh sai ở đâu?',opts:['«M» đối diện NP; phải là «N» và «P»','Minh đúng','Phải là «M» và «P»'],sai:['','M không nằm trên NP.','M không nằm trên NP.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Hai góc kề cạnh XY là «X» và «Y»: đọc ngay từ',' của cạnh.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['tên','độ dài','màu'],sai:['','Không cần độ dài.','Không cần màu.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhKe},{pha:5,f:sinhHinh}];
const SAO=[{pha:6,f:sinhKe},{pha:6,f:sinhCanh},{pha:6,f:sinhHinh},{pha:6,f:sinhKe}];
