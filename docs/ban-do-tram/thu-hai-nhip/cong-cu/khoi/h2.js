const QT='Hai góc **đối đỉnh** là hai góc mà mỗi cạnh của góc này là **tia đối** của một cạnh của góc kia. Hai góc đối đỉnh thì **bằng nhau**. Hai đường thẳng cắt nhau tạo thành hai cặp góc đối đỉnh.';
const C=[150,100];
const VUNG={xOz:p=>[p,180],zOy:p=>[0,p],yOt:p=>[p+180,360],tOx:p=>[180,p+180]};
function veCat(p,g={}){let s=dt(C,p,88)+dt(C,0,130);for(const [k,v] of Object.entries(g)){const [a1,a2]=VUNG[k](p);s+=cung(C,a1,a2,{mau:v[1]||'do',t:v[0],r:k==='zOy'||k==='tOx'?24:28})}
 s+=chu([22,C[1]+16],'x')+chu([278,C[1]+16],'y')+chuO(C,94,p,'z')+chuO(C,94,p+180,'t')+cham(C)+chuO(C,18,p/2+270+(p>90?-40:40),'O');return svgH(s,200)}
const sinhDD=()=>{const p=R(35,145),k=pick(['zOy','xOz']),gk=k==='zOy'?p:180-p,dd=k==='zOy'?'tOx':'yOt',ke=k==='zOy'?'xOz':'zOy',hoiDD=Math.random()<.5;
 return dien([[hoiDD?`«${dd}» = [0]°`:`«${ke}» = [0]°`]],[hoiDD?gk:180-gk],{hinh:veCat(p,{[k]:[gk+'°','do'],[hoiDD?dd:ke]:['?','lam']}),hoi:`Biết «${k}» = ${gk}°. Tính «${hoiDD?dd:ke}».`,
  kiem:kSo(hoiDD?gk:180-gk,[[hoiDD?180-gk:gk,hoiDD?'Hai góc này **đối đỉnh** nên bằng nhau.':'Hai góc này **kề bù**: tổng 180°.']]),khen:'Đúng!',ly:hoiDD?`«${dd}» và «${k}» đối đỉnh nên bằng nhau: ${gk}°.`:`«${ke}» kề bù với «${k}»: 180° − ${gk}° = ${180-gk}°.`})};
const sinhChon=()=>{const p=R(40,140),dd=pick([['xOz','yOt'],['zOy','tOx']]),kb=pick([['xOz','zOy'],['zOy','yOt'],['yOt','tOx']]);
 return{loai:'chon',hinh:veCat(p),hoi:'Cặp góc nào là hai góc **đối đỉnh**?',opts:[`«${dd[0]}» và «${dd[1]}»`,`«${kb[0]}» và «${kb[1]}»`,'«xOy» và «zOt»'],sai:['','Hai góc này có chung một cạnh: đó là kề bù.','Đó là hai góc bẹt.'],khen:'Đúng!',ly:QT}};
const sinhBon=()=>{const p=R(35,85);return dien([[`«xOz» = [0]°;  «yOt» = [1]°;  «tOx» = [2]°`]],[180-p,180-p,p],{hinh:veCat(p,{zOy:[p+'°','do']}),hoi:`Biết «zOy» = ${p}°. Tính ba góc còn lại.`,kiem:v=>v[0]!==180-p?'«xOz» kề bù với «zOy».':v[1]!==180-p?'«yOt» đối đỉnh với «xOz».':v[2]!==p?'«tOx» đối đỉnh với «zOy».':'',khen:'Đúng!',ly:`«xOz» = «yOt» = ${180-p}°, «tOx» = ${p}°.`})};
const DAY=[
 {pha:0,f:()=>dien([['«xOz» = [0]°']],[120],{hinh:veCat(60,{zOy:['60°','do'],xOz:['?','lam']}),hoi:'Nhớ lại: «xOz» và «zOy» kề bù.',kiem:kSo(120,[[60,'Kề bù: tổng 180°.']]),khen:'Đúng!',ly:'180° − 60° = 120°.'})},
 {pha:1,f:()=>dien([['«yOt» = [0]°']],[120],{hinh:veCat(60,{zOy:['60°','do'],xOz:['120°','lam'],yOt:['?','vang']}),hoi:'«yOt» kề bù với «zOy». Tính «yOt».',kiem:kSo(120,[[60,'«yOt» và «zOy» chung cạnh Oy: kề bù, tổng 180°.']]),khen:'Đúng! «yOt» = 120° = «xOz».',ly:'180° − 60° = 120°.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veCat(60,{xOz:['120°','lam'],yOt:['120°','vang']}),hoi:'«xOz» và «yOt» bằng nhau. Nhìn cạnh của hai góc: Ox và Oy, Oz và Ot là gì của nhau?',opts:['Hai tia đối nhau','Hai tia trùng nhau','Hai tia vuông góc'],sai:['','Ox và Oy chỉ ngược chiều nhau.','Không có góc vuông nào ở đây.'],khen:'Đúng! Mỗi cạnh góc này là tia đối của một cạnh góc kia: hai góc **đối đỉnh**.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:veCat(115,{xOz:['65°','lam'],yOt:['?','vang']}),hoi:'Đổi độ nghiêng: «xOz» = 65°. Góc đối đỉnh «yOt» bằng bao nhiêu?',opts:['65°','115°','180°'],sai:['','115° là góc kề bù với nó.','180° là góc bẹt.'],khen:'Đúng! Hai góc đối đỉnh luôn bằng nhau.',ly:'«yOt» = «xOz» = 65°.'})},
 {pha:2,f:()=>({loai:'meo',mau:['Hai góc đối đỉnh thì',' .'],hoi:'Gọi tên tính chất. Điền chỗ trống.',opts:['bằng nhau','có tổng 180°','có tổng 90°'],sai:['','Tổng 180° là của hai góc kề bù.','Không liên quan 90°.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>{const p=R(40,80);return dien([[`«zOy» = ${p}° nên «tOx» = ${p}° (đối đỉnh)`,1],[`«xOz» = 180° − ${p}° (kề bù)`,1],['«xOz» = [0]°']],[180-p],{hinh:veCat(p,{zOy:[p+'°','do'],xOz:['?','lam']}),hoi:'Cherry dùng cả đối đỉnh và kề bù. Cậu tính «xOz».',kiem:kSo(180-p,[[p,'«xOz» kề bù với «zOy», không đối đỉnh.']]),khen:'Đúng!',ly:`«xOz» = ${180-p}°.`})}},
 {pha:4,f:sinhDD},
 {pha:4,f:sinhChon},
 {pha:4,f:()=>({loai:'chon',hinh:veCat(70,{xOz:['110°','lam'],zOy:['70°','do']}),hoi:'Bạn Minh nói: "«xOz» và «zOy» đối đỉnh vì cùng đỉnh O". Minh sai ở đâu?',opts:['Chung đỉnh chưa đủ: hai góc này chung cạnh Oz, là kề bù','Hai góc này bằng nhau','Minh nói đúng'],sai:['','110° ≠ 70°.','Đối đỉnh thì cạnh góc này là tia đối của cạnh góc kia.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Hai góc đối đỉnh nằm',' nhau qua đỉnh, như hai chiếc kéo.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['đối diện','cạnh','chồng lên'],sai:['','Nằm cạnh nhau là kề bù.','Không chồng lên nhau.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhDD},{pha:5,f:sinhChon}];
const SAO=[{pha:6,f:sinhDD},{pha:6,f:sinhBon},{pha:6,f:sinhChon},{pha:6,f:sinhDD}];
