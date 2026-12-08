const QT='Trong một tam giác, **cạnh đối diện** với một góc là cạnh **không đi qua đỉnh** của góc đó; **góc đối diện** với một cạnh là góc ở **đỉnh còn lại**. Trong ΔABC: BC đối diện «A», CA đối diện «B», AB đối diện «C».';
const sinhCanh=()=>{const T=pick(TENS),i=R(0,2),K=T[i],o=T.replace(K,'');return{loai:'chon',hoi:`Trong Δ${T}, cạnh đối diện với «${K}» là?`,opts:[o,K+o[0],K+o[1]],sai:['',`Cạnh này đi qua ${K}.`,`Cạnh này đi qua ${K}.`],khen:'Đúng!',ly:`${o} không đi qua ${K}.`}};
const sinhGoc=()=>{const T=pick(TENS),i=R(0,2),c=T[i]+T[(i+1)%3],K=T[(i+2)%3];return{loai:'chon',hoi:`Trong Δ${T}, góc đối diện với cạnh ${c} là?`,opts:[`«${K}»`,`«${c[0]}»`,`«${c[1]}»`],sai:['','Góc này kề cạnh '+c+'.','Góc này kề cạnh '+c+'.'],khen:'Đúng!',ly:`Đỉnh còn lại là ${K}.`}};
const sinhHinh=()=>{const h=motTG({goc:{B:{mau:'do'}}});return{loai:'chon',hinh:h.hinh,hoi:`Cạnh đối diện với góc tô đỏ là?`,opts:[h.ten.C+h.ten.A,h.ten.A+h.ten.B,h.ten.B+h.ten.C],sai:['','Cạnh này đi qua đỉnh góc đỏ.','Cạnh này đi qua đỉnh góc đỏ.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: hai góc kề cạnh BC của ΔABC là?',opts:['«B» và «C»','«A» và «B»','«A» và «C»'],sai:['','A không nằm trên BC.','A không nằm trên BC.'],khen:'Đúng! Còn «A» thì sao? Hôm nay ta tìm hiểu.',ly:'«B», «C».'})},
 {pha:1,f:()=>{const h=motTG({ten:'ABC',goc:{A:{mau:'do'}},canh:{BC:1}});return{loai:'chon',hinh:h.hinh,hoi:'Góc A (đỏ) "nhìn" thẳng về phía cạnh nào?',opts:['BC','AB','AC'],sai:['','AB là một cạnh của góc A.','AC là một cạnh của góc A.'],khen:'Đúng! BC là **cạnh đối diện** với «A».',ly:QT}}},
 {pha:1,f:()=>({loai:'chon',hoi:'Ngược lại, góc đối diện với cạnh AC là?',opts:['«B»','«A»','«C»'],sai:['','A nằm trên AC.','C nằm trên AC.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Cạnh không đi qua đỉnh của góc gọi là cạnh',' với góc đó.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['đối diện','kề','chung'],sai:['','Kề là cạnh đi qua đỉnh.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hoi:'Cherry: "bỏ chữ M khỏi tên MNP, còn NP". Vậy trong ΔMNP, cạnh đối diện «M» là?',opts:['NP','MN','MP'],sai:['','Đi qua M.','Đi qua M.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhCanh},
 {pha:4,f:sinhGoc},
 {pha:4,f:sinhHinh},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói: "Trong ΔDEF, cạnh đối diện «E» là DE". Minh sai ở đâu?',opts:['DE đi qua E; cạnh đối diện là DF','Không sai','Là EF'],sai:['','Bỏ chữ E.','EF cũng đi qua E.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Cạnh đối diện «X»: bỏ chữ',' khỏi tên tam giác.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['X','đầu','cuối'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhCanh},{pha:5,f:sinhGoc}];
const SAO=[{pha:6,f:sinhCanh},{pha:6,f:sinhGoc},{pha:6,f:sinhHinh},{pha:6,f:sinhCanh}];
