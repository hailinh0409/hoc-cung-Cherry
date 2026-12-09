const QT='Trong tam giác vuông, cạnh **đối diện góc vuông** gọi là **cạnh huyền**; hai cạnh còn lại (hai cạnh tạo nên góc vuông) gọi là **hai cạnh góc vuông**. Cạnh huyền là cạnh dài nhất.';
const cn=(T,x,y)=>T.indexOf(x)<T.indexOf(y)?x+y:y+x;
const tenV=()=>{const T=pick(TENS),i=R(0,2),K=T[i],o=T.replace(K,'');return{T,K,o,ten:K+o,c1:cn(T,K,o[0]),c2:cn(T,K,o[1])}};
const BOBA=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]];
const boBa=()=>{const t=pick(BOBA),k=t[2]>17?1:pick([1,2]);return t.map(x=>x*k)};
const sinhHuyen=()=>{const v=tenV(),h=motV({ten:v.ten});return{loai:'chon',hinh:h.hinh,hoi:`Δ${v.T} vuông tại ${v.K}. Cạnh huyền là?`,opts:[v.o,v.c1,v.c2],sai:['',`Cạnh này đi qua đỉnh góc vuông ${v.K}.`,`Cạnh này đi qua đỉnh góc vuông ${v.K}.`],khen:'Đúng!',ly:`Cạnh huyền ${v.o} đối diện góc vuông ${v.K}.`}};
const sinhCGV=()=>{const v=tenV(),h=motV({ten:v.ten});return{loai:'chon',hinh:h.hinh,hoi:`Δ${v.T} vuông tại ${v.K}. Hai cạnh góc vuông là?`,opts:[`${v.c1} và ${v.c2}`,`${v.c1} và ${v.o}`,`${v.o} và ${v.c2}`],sai:['',`${v.o} là cạnh huyền.`,`${v.o} là cạnh huyền.`],khen:'Đúng!',ly:`Hai cạnh đi qua ${v.K}.`}};
const sinhDai=()=>{const [a,b,c]=boBa(),v=tenV(),ds=mix([a,b,c]);return dien([['Cạnh huyền dài [0] cm']],[c],{hoi:`Δ${v.T} vuông tại ${v.K}. Ba cạnh dài ${ds[0]} cm, ${ds[1]} cm, ${ds[2]} cm (chưa biết cạnh nào là cạnh nào). Cạnh huyền dài bao nhiêu?`,kiem:kSo(c,[[a,'Cạnh huyền là cạnh dài nhất.'],[b,'Cạnh huyền là cạnh dài nhất.']]),khen:'Đúng! Cạnh huyền dài nhất.',ly:QT})};
const sinhKhay=()=>{const T=[];const L=mix(['ABC','MNP','DEF','HIK','XYZ']).slice(0,3);
 L.forEach((t,j)=>{const i=R(0,2),K=t[i],o=t.replace(K,'');T.push([`Δ${t} vuông tại ${K}: ${o}`,0]);T.push([`Δ${t} vuông tại ${K}: ${cn(t,K,o[j%2])}`,1])});
 return{loai:'khay',hoi:'Mỗi thẻ cho một tam giác vuông và một cạnh. Kéo thẻ vào đúng ô.',nhom:['Cạnh huyền','Cạnh góc vuông'],the:mix(T),meo:'Cạnh **không** chứa đỉnh góc vuông là cạnh huyền.',khen:'Đúng hết!',ly:QT}};
const sinhSx=()=>{const [a,b,c]=boBa(),v=tenV();const n=[v.c1,v.c2];return{loai:'sx',hoi:`Δ${v.T} vuông tại ${v.K}: ${n[0]} = ${a} cm, ${n[1]} = ${b} cm, ${v.o} = ${c} cm. Xếp ba cạnh từ **ngắn** đến **dài**.`,the:[`${n[0]} = ${a} cm`,`${n[1]} = ${b} cm`,`${v.o} = ${c} cm`],meo:'So sánh các số đo. Cạnh huyền đứng cuối.',khen:`Đúng! Cạnh dài nhất ${v.o} là cạnh huyền.`,ly:QT}};
const DAY=[
 {pha:0,f:()=>dien([['Tổng hai góc còn lại = [0]°']],[90],{hinh:motV({ten:'ABC',gB:40}).hinh,hoi:'Nhớ lại: tam giác vuông có một góc 90°. Hai góc còn lại cộng lại bằng bao nhiêu?',kiem:kSo(90,[[180,'180° là tổng cả ba góc. Bớt góc vuông 90° đi.']]),khen:'Đúng! 180° − 90° = 90°.',ly:'Tổng ba góc là 180°.'})},
 {pha:1,f:()=>({loai:'chon',hinh:MH.thang(),hoi:'Chiếc thang dựa vào bức tường. Tường dựng thẳng đứng trên mặt đất. Góc giữa tường và mặt đất là góc gì?',opts:['Góc vuông','Góc nhọn','Góc tù'],sai:['','Nhìn kí hiệu đỏ ở chân tường.','Nhìn kí hiệu đỏ ở chân tường.'],khen:'Đúng! Thang, tường, mặt đất tạo thành một **tam giác vuông**.',ly:'Tường vuông góc mặt đất.'})},
 {pha:1,f:()=>dien([['Đoạn dài nhất dài [0] m']],[5],{hinh:MH.thang({thang:'5 m',cao:'4 m',chan:'3 m'}),hoi:'Thang dài 5 m, chỗ tựa cao 4 m, chân thang cách tường 3 m. Đoạn dài nhất dài bao nhiêu mét?',kiem:kSo(5,[[4,'So 3, 4, 5: số nào lớn nhất?'],[3,'So 3, 4, 5: số nào lớn nhất?']]),khen:'Đúng! Chiếc thang nằm **đối diện góc vuông** và dài nhất. Cạnh đó gọi là **cạnh huyền**.',ly:QT})},
 {pha:2,f:()=>({loai:'the',tieu:'Các cạnh của tam giác vuông',hoi:'Đọc kĩ thẻ này nhé.',hinh2:motV({ten:'ABC',gB:50}).hinh,noi:'ΔABC vuông tại A:\n• **Cạnh huyền** BC: đối diện góc vuông, **dài nhất**.\n• **Hai cạnh góc vuông** AB, AC: hai cạnh tạo nên góc vuông.\nMẹo: bỏ chữ của đỉnh góc vuông khỏi tên tam giác, hai chữ còn lại là cạnh huyền.'})},
 {pha:2,f:sinhHuyen},
 {pha:2,f:sinhKhay},
 {pha:3,f:()=>({loai:'chon',hoi:'Cherry: "ΔMNP vuông tại N. Bỏ chữ N khỏi tên, còn lại MP". Vậy cạnh huyền là?',opts:['MP','MN','NP'],sai:['','MN đi qua N.','NP đi qua N.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhDai},
 {pha:4,f:sinhCGV},
 {pha:4,f:sinhSx},
 {pha:4,f:sinhHuyen},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói: "ΔDEF vuông tại E nên cạnh huyền là DE". Minh sai ở đâu?',opts:['Cạnh huyền đối diện E, là DF','Minh đúng','Cạnh huyền là EF'],sai:['','DE đi qua E.','EF đi qua E.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhKhay},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Tìm cạnh huyền: bỏ chữ của','khỏi tên tam giác.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['đỉnh góc vuông','đỉnh đầu tiên','đỉnh cuối'],sai:['','Không phải lúc nào cũng là đỉnh đầu.','Không phải lúc nào cũng là đỉnh cuối.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:()=>({loai:'chon',hinh:MH.thang({thang:'5 m',cao:'4 m',chan:'3 m'}),hoi:'Quay lại chiếc thang lúc đầu. Trong tam giác thang – tường – mặt đất, cạnh huyền là gì?',opts:['Chiếc thang','Bức tường','Mặt đất'],sai:['','Tường là một cạnh góc vuông.','Mặt đất là một cạnh góc vuông.'],khen:'Đúng! Thang đối diện góc vuông ở chân tường nên là cạnh huyền.',ly:QT})},{pha:5,f:sinhKhay}];
const SAO=[{pha:6,f:sinhHuyen},{pha:6,f:sinhDai},{pha:6,f:sinhKhay},{pha:6,f:sinhSx}];
