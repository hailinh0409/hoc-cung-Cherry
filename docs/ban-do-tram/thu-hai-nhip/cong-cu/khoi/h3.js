const QT='Tia **phân giác** của góc là tia nằm giữa hai cạnh của góc và tạo với hai cạnh ấy **hai góc bằng nhau**. Nếu Ot là tia phân giác của «xOy» thì «xOt» = «tOy» = «xOy» : 2.';
const O=[60,160];
function veGPG(a,b,o={}){let s=tia(O,0,220)+tia(O,a,200)+tia(O,b,190,o.ng?'ln2':'ln');
 s+=cung(O,0,b,{mau:'do',t:o.t1,r:46})+cung(O,b,a,{mau:'lam',t:o.t2,r:62});
 s+=chuO(O,212,a,'y')+chu([290,O[1]+14],'x')+chuO(O,200,b,'t')+cham(O)+chu([O[0]-10,O[1]+14],'O');return svgH(s,180)}
const sinhNua=()=>{const a=2*R(25,80),b=a/2;return dien([['«xOt» = [0]°']],[b],{hinh:veGPG(a,b,{t1:'?',t2:''}),hoi:`Ot là tia phân giác của «xOy», «xOy» = ${a}°. Tính «xOt».`,kiem:kSo(b,[[a,'Tia phân giác chia góc thành **hai** phần bằng nhau.'],[180-a,'Không phải kề bù.']],`${a} : 2 = ?`),khen:'Đúng!',ly:`«xOt» = ${a}° : 2 = ${b}°.`})};
const sinhCo=()=>{const a=R(70,160),dung=Math.random()<.5,b=dung&&a%2===0?a/2:a%2===0?a/2+pick([-1,1])*R(5,12):Math.round(a/2)+R(5,12),t2=a-b,ok=b===t2;
 return{loai:'chon',hinh:veGPG(a,b,{t1:b+'°',t2:t2+'°'}),hoi:'Ot có phải tia phân giác của «xOy» không?',opts:ok?['Có','Không']:['Không','Có'],sai:['',ok?`Ot nằm giữa và «xOt» = «tOy» = ${b}°.`:`${b}° ≠ ${t2}°: hai góc không bằng nhau.`],khen:'Đúng!',ly:QT}};
const sinhGoc=()=>{const b=R(20,75);return dien([['«xOy» = [0]°']],[2*b],{hinh:veGPG(2*b,b,{t1:b+'°',t2:''}),hoi:`Ot là tia phân giác của «xOy», «xOt» = ${b}°. Tính «xOy».`,kiem:kSo(2*b,[[b/2,'Ngược rồi: «xOy» gấp **đôi** «xOt».']]),khen:'Đúng!',ly:`«xOy» = 2 · ${b}° = ${2*b}°.`})};
const DAY=[
 {pha:0,f:()=>dien([['«xOt» + «tOy» = [0]°']],[100],{hinh:veGPG(100,40,{t1:'40°',t2:'60°'}),hoi:'Nhớ lại: tia Ot nằm giữa Ox và Oy. «xOt» = 40°, «tOy» = 60°. «xOy» bằng bao nhiêu?',kiem:kSo(100,[[20,'Hai góc **ghép** lại, nên cộng.']]),khen:'Đúng! Tia nằm giữa thì hai góc cộng lại thành góc lớn.',ly:'40° + 60° = 100°.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veGPG(100,50,{t1:'50°',t2:'50°'}),hoi:'Xoay Ot tới chỗ «xOt» = «tOy» = 50°. Tia Ot lúc này có gì đặc biệt?',opts:['Chia «xOy» thành hai góc bằng nhau','Vuông góc với Ox','Trùng với Oy'],sai:['','«xOt» = 50°, không phải 90°.','Ot nằm giữa Ox và Oy.'],khen:'Đúng! Ot gọi là **tia phân giác** của «xOy».',ly:QT})},
 {pha:1,f:()=>dien([['«xOt» = «tOy» = [0]°']],[65],{hinh:veGPG(130,65,{t1:'?',t2:'?'}),hoi:'«xOy» = 130°, Ot là tia phân giác. Mỗi góc nhỏ bằng bao nhiêu?',kiem:kSo(65,[[130,'Chia đôi.']]),khen:'Đúng! 130° : 2 = 65°.',ly:'130° : 2 = 65°.'})},
 {pha:1,f:()=>({loai:'chon',hinh:svgH(tia(O,0,220)+tia(O,80,170)+tia(O,140,120)+cung(O,0,80,{mau:'do',t:'80°',r:40})+cung(O,80,140,{mau:'lam',t:'60°',r:58})+chuO(O,180,80,'y')+chuO(O,128,140,'t')+chu([290,O[1]+14],'x')+cham(O)+chu([O[0]-10,O[1]+14],'O'),180),hoi:'Ot ở **ngoài** «xOy» = 80°. Ot có là tia phân giác của «xOy» không?',opts:['Không, vì Ot không nằm giữa Ox và Oy','Có'],sai:['','Tia phân giác phải **nằm giữa** hai cạnh.'],khen:'Đúng! Phải nằm giữa **và** chia đôi.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Tia nằm giữa hai cạnh và chia góc thành hai góc bằng nhau gọi là tia',' của góc.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['phân giác','đối','vuông góc'],sai:['','Tia đối tạo góc bẹt.','Không liên quan vuông góc.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>{const a=2*R(30,70);return dien([[`«xOt» = «xOy» : 2`,1],[`«xOt» = ${a}° : 2 = [0]°`]],[a/2],{hinh:veGPG(a,a/2,{t1:'?',t2:''}),hoi:`«xOy» = ${a}°, Ot là phân giác. Cherry viết rồi, cậu tính.`,kiem:kSo(a/2,[],`${a} : 2 = ?`),khen:'Đúng!',ly:`${a/2}°.`})}},
 {pha:4,f:sinhNua},
 {pha:4,f:sinhCo},
 {pha:4,f:()=>({loai:'chon',hinh:veGPG(120,50,{t1:'50°',t2:'70°'}),hoi:'Bạn Minh nói: "Ot nằm giữa Ox và Oy nên Ot là tia phân giác". Minh sai ở đâu?',opts:['Thiếu điều kiện hai góc bằng nhau: 50° ≠ 70°','Ot không nằm giữa','Minh nói đúng'],sai:['','Ot có nằm giữa.','Nằm giữa chưa đủ, còn phải chia đôi.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Kiểm tra tia phân giác: nằm giữa','hai góc nhỏ bằng nhau.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['và','hoặc','nhưng không'],sai:['','Cần **cả hai** điều kiện.','Cần cả hai.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhNua},{pha:5,f:sinhCo}];
const SAO=[{pha:6,f:sinhNua},{pha:6,f:sinhCo},{pha:6,f:sinhGoc},{pha:6,f:sinhCo}];
