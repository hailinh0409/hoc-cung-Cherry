const QT='Từ ΔABC = ΔDEF (đúng thứ tự) suy ra ngay, không cần hình: AB = DE, BC = EF, CA = FD và «A» = «D», «B» = «E», «C» = «F».';
const T2s=['DEF','MNP','HIK','XYZ'];
const sinhCanh=()=>{const T=pick(T2s),tu={A:T[0],B:T[1],C:T[2]},c=pick(['AB','BC','CA']),v=R(3,15),c2=doiCanh(tu,c),hoiTrai=Math.random()<.5;
 return dien([[`${hoiTrai?c2:c} = [0] cm`]],[v],{hoi:`ΔABC = Δ${T}, ${hoiTrai?c:c2} = ${v} cm. Tính ${hoiTrai?c2:c}.`,kiem:kSo(v,[],'Hai cạnh tương ứng bằng nhau.'),khen:'Đúng!',ly:`${c} = ${c2} = ${v} cm.`})};
const sinhGoc=()=>{const T=pick(T2s),tu={A:T[0],B:T[1],C:T[2]},b=R(30,80),c=R(30,80),a=180-b-c,K=pick(['A','B','C']),v={A:a,B:b,C:c};
 return dien([[`«${tu[K]}» = [0]°`]],[v[K]],{hoi:`ΔABC = Δ${T}, «A» = ${a}°, «B» = ${b}°. Tính «${tu[K]}».`,kiem:kSo(v[K],[],K==='C'?'Tính «C» = 180° − «A» − «B» trước.':'Góc tương ứng bằng nhau.'),khen:'Đúng!',ly:`«${tu[K]}» = «${K}» = ${v[K]}°.`})};
const sinhChon=()=>{const T=pick(T2s),tu={A:T[0],B:T[1],C:T[2]},c=pick(['AB','BC','CA','BA','CB','AC']),dung=doiCanh(tu,c),sai=[doiCanh(tu,c[1]+(c.includes('A')&&c.includes('B')?'C':c.includes('A')?'B':'A')),T[2]+T[0]===dung?T[0]+T[1]:T[2]+T[0]].filter(x=>x!==dung&&x.split('').reverse().join('')!==dung);
 const opts=[dung,...new Set(sai)];while(opts.length<3){const x=pick([T[0]+T[1],T[1]+T[2],T[2]+T[0]]);if(!opts.some(y=>y===x||y===x.split('').reverse().join('')))opts.push(x)}
 return{loai:'chon',so:1,hoi:`ΔABC = Δ${T}. Cạnh ${c} bằng cạnh nào?`,opts:opts.slice(0,3),sai:['','Thay từng chữ: A → '+T[0]+', B → '+T[1]+', C → '+T[2]+'.','Thay từng chữ: A → '+T[0]+', B → '+T[1]+', C → '+T[2]+'.'],khen:'Đúng!',ly:`${c} = ${dung}.`}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: ΔABC = ΔMNP thì đỉnh tương ứng với B là?',opts:['N','M','P'],sai:['','M ứng A.','P ứng C.'],khen:'Đúng! Cùng vị trí thứ hai.',ly:'B ↔ N.'})},
 {pha:1,f:()=>dien([['AB ↔ MN'],['MN = [0] cm']],[6],{hoi:'ΔABC = ΔMNP và AB = 6 cm. Không cần hình: A ↔ M, B ↔ N nên AB ứng MN. MN bằng bao nhiêu?',kiem:kSo(6,[]),khen:'Đúng!',ly:'MN = AB = 6 cm.'})},
 {pha:1,f:()=>dien([['«P» = [0]°']],[50],{hoi:'ΔABC = ΔMNP, «C» = 50°. C ứng với P. «P» = ?',kiem:kSo(50,[]),khen:'Đúng!',ly:'«P» = «C» = 50°.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'ΔABC = ΔMNP. Cạnh CA bằng cạnh nào?',opts:['PM','MN','NP'],sai:['','MN ứng AB.','NP ứng BC.'],khen:'Đúng! C → P, A → M.',ly:'CA = PM.'})},
 {pha:2,f:()=>({loai:'meo',mau:['Từ kí hiệu hai tam giác bằng nhau, thay từng chữ ở vị trí',' để tìm cạnh, góc tương ứng.'],hoi:'Gọi tên cách làm. Điền chỗ trống.',opts:['giống nhau','đầu tiên','cuối cùng'],sai:['','Không chỉ vị trí đầu.','Không chỉ vị trí cuối.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>dien([['ΔABC = ΔDEF: B ↔ E, C ↔ F',1],['BC = EF = [0] cm']],[9],{hoi:'Biết EF = 9 cm. Cherry ghép đỉnh, cậu ghi BC.',kiem:kSo(9,[]),khen:'Đúng!',ly:'BC = 9 cm.'})},
 {pha:4,f:sinhCanh},
 {pha:4,f:sinhGoc},
 {pha:4,f:()=>({loai:'chon',hoi:'ΔABC = ΔDEF. Bạn Minh suy ra AC = DE. Minh sai ở đâu?',opts:['A ↔ D, C ↔ F nên AC = DF','Minh đúng','AC = EF'],sai:['','DE ứng với AB.','EF ứng với BC.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Viết hai kí hiệu thẳng hàng trên dưới, mỗi chữ trên ứng với chữ',' nó.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['ngay dưới','bên cạnh','cuối'],sai:['','Không phải bên cạnh.','Không phải cuối.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhCanh},{pha:5,f:sinhGoc}];
const SAO=[{pha:6,f:sinhCanh},{pha:6,f:sinhGoc},{pha:6,f:sinhChon},{pha:6,f:sinhGoc}];
