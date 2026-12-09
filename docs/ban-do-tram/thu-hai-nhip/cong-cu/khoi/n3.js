const sinhKhay=()=>{const T=[];const b=R(3,8)*10,b2=b===40?50:40;T.push([`${180-2*b}° và ${b}°`,1]);T.push([`${b2}° và ${b2}°`,1]);T.push(['60° và 60°',0]);
 let a=R(3,6)*10,c=R(2,5)*10+5;if(a===c||180-a-c===a||180-a-c===c)c+=10;T.push([`${a}° và ${c}°`,2]);const d=R(9,12)*10;T.push([`${d}° và 30°`,2]);
 return{loai:'khay',hoi:'Mỗi thẻ cho **hai góc** của một tam giác. Kéo thẻ vào đúng ô.',nhom:['Tam giác đều','Cân, không đều','Không cân'],the:T,meo:'Tính góc thứ ba = 180° trừ hai góc đã cho, rồi xem có hai góc nào bằng nhau.',khen:'Đúng hết!',ly:QT}};
const QT='Muốn chứng minh một tam giác cân, có hai cách: chỉ ra **hai cạnh bằng nhau**, hoặc chỉ ra **hai góc bằng nhau** (tam giác có hai góc bằng nhau là tam giác cân). Tam giác cân có một góc 60° là tam giác đều.';
const sinhGoc=()=>{const T=pick(TENS),b=R(40,75),c=pick([b,b,R(30,80)]),a=180-b-c,can=b===c;
 return{loai:'chon',hoi:`Δ${T} có «${T[0]}» = ${a}°, «${T[1]}» = ${b}°. Δ${T} có phải tam giác cân không?`,opts:can?[`Có: «${T[2]}» = ${c}° = «${T[1]}», cân tại ${T[0]}`,'Không','Chưa đủ dữ kiện']:[`Không: ba góc ${a}°, ${b}°, ${c}° khác nhau`,'Có, cân tại '+T[0],'Chưa đủ dữ kiện'],sai:['',`Tính «${T[2]}» trước rồi so sánh.`,'Đủ: tính được góc thứ ba.'],khen:'Đúng!',ly:`«${T[2]}» = 180° − ${a}° − ${b}° = ${c}°.`}};
const sinhDinhCan=()=>{const T=pick(TENS),i=R(0,2),j=(i+1)%3,k=(i+2)%3;return{loai:'chon',hoi:`Δ${T} có «${T[j]}» = «${T[k]}». Tam giác cân tại đỉnh nào?`,opts:[T[i],T[j],T[k]],sai:['','Đỉnh cân là đỉnh **còn lại**, không phải đỉnh của góc ở đáy.','Đỉnh cân là đỉnh **còn lại**, không phải đỉnh của góc ở đáy.'],khen:'Đúng!',ly:`Hai góc bằng nhau là góc ở đáy, nên cân tại ${T[i]}.`}};
const sinhDeu=()=>{const k=pick([0,1,2]),T=pick(TENS),L=[[`cân tại ${T[0]} và «${T[0]}» = 60°`,1],[`cân tại ${T[0]} và «${T[1]}» = 60°`,1],[`cân tại ${T[0]} và «${T[0]}» = 40°`,0]][k];
 return{loai:'chon',hoi:`Δ${T} ${L[0]}. Δ${T} có phải tam giác đều không?`,opts:L[1]?['Có','Không']:['Không','Có'],sai:['',L[1]?'Tính hai góc còn lại: đều bằng 60°.':'Góc ở đáy = 70°, không phải 60°.'],khen:'Đúng!',ly:QT}};
const DONG=['«ABC» = «ACB» (tam giác cân tại A)','Nên «DBC» = «ECB» (cùng bằng nửa hai góc bằng nhau)','Suy ra ΔOBC có hai góc bằng nhau nên cân tại O'];
const vePG=()=>{const A=[150,26],B=[50,180],C=[250,180],O=[150,125.7],D=[197.9,99.7],E=[102.1,99.7];return svgH(`<path class="ln" d="M${A}L${B}L${C}Z"/>`+doan(B,D)+doan(C,E)+gach(A,B,1)+gach(A,C,1)+cungDinh(B,C,D,{mau:'do',r:30})+cungDinh(B,D,A,{mau:'do',r:30})+cungDinh(C,B,E,{mau:'lam',r:30})+cungDinh(C,E,A,{mau:'lam',r:30})+cham(O)+chu([150,16],'A')+chu([38,188],'B')+chu([262,188],'C')+chu([150,144],'O')+chu([212,94],'D')+chu([88,94],'E'),200)};
const sinhSai=()=>{const L=DONG.slice(),i=R(0,2),S=['«ABC» = «BAC» (tam giác cân tại A)','Nên «DBC» = «ECB» (đối đỉnh)','Suy ra ΔOBC có hai góc bằng nhau nên cân tại B'];L[i]=S[i];
 return{loai:'chu',hinh:vePG(),chu:L,dung:i,sai:L.map((x,j)=>j===i?'':'Dòng này đúng. Tìm dòng sai.'),hoi:'ΔABC cân tại A, BD, CE là tia phân giác của «B», «C», cắt nhau tại O. Chứng minh ΔOBC cân. Chạm vào dòng sai.',khen:'Đúng!',ly:DONG.join('; ')+'.'}};
const DAY=[
 {pha:0,f:()=>{const h=motCan({ten:'ABC',g:55});return dien([['«C» = [0]°']],[55],{hinh:h.hinh,hoi:'Nhớ lại: ΔABC cân tại A, «B» = 55°. Tính «C».',kiem:kSo(55,[[70,'Đó là góc ở đỉnh. Hai góc ở đáy bằng nhau.']]),khen:'Đúng! Tam giác cân thì hai góc ở đáy bằng nhau. Hôm nay ta đi chiều ngược lại.',ly:'«C» = «B» = 55°.'})}},
 {pha:1,f:()=>({loai:'chon',hinh:motTG({ten:'ABC',gB:55,gC:55,goc:{B:{mau:'lam',t:'55°'},C:{mau:'lam',t:'55°'}}}).hinh,hoi:'Lan vẽ BC, dựng ở B và C hai góc cùng 55°, hai tia cắt nhau tại A. Đo AB và AC thấy gì?',opts:['AB = AC','AB > AC','AB < AC'],sai:['','Hình hai bên giống hệt nhau, đo lại nhé.','Hình hai bên giống hệt nhau, đo lại nhé.'],khen:'Đúng! Tam giác có **hai góc bằng nhau** thì có hai cạnh bằng nhau, nên là **tam giác cân**.',ly:QT})},
 {pha:1,f:()=>dien([['PR = [0] cm']],[6],{hinh:motTG({ten:'PQR',gB:50,gC:50,goc:{B:{mau:'lam'},C:{mau:'lam'}},so:{AB:'6 cm',CA:'?'}}).hinh,hoi:'ΔPQR có «Q» = «R» = 50°. Đo được PQ = 6 cm. Theo điều vừa thấy, PR dài bao nhiêu?',kiem:kSo(6,[]),khen:'Đúng! PQ = PR nên ΔPQR cân tại P.',ly:'PR = PQ = 6 cm.'})},
 {pha:2,f:()=>({loai:'the',tieu:'Dấu hiệu nhận biết',hoi:'Đọc kĩ thẻ này nhé.',noi:'Muốn chỉ ra một tam giác là **tam giác cân**, ta chỉ ra một trong hai điều:\n• Tam giác có **hai cạnh bằng nhau**, hoặc\n• Tam giác có **hai góc bằng nhau**.\nĐỉnh cân là **đỉnh còn lại**, không nằm ở hai góc bằng nhau.\nTam giác cân có một góc 60° là **tam giác đều**.'})},
 {pha:2,f:()=>({loai:'chon',hoi:'Đọc lại thẻ: ΔPQR có «Q» = «R». Tam giác cân tại đỉnh nào?',opts:['P','Q','R'],sai:['','Q là đỉnh một góc bằng nhau; đỉnh cân là đỉnh còn lại.','R là đỉnh một góc bằng nhau; đỉnh cân là đỉnh còn lại.'],khen:'Đúng! PQ = PR.',ly:QT})},
 {pha:2,f:sinhKhay},
 {pha:3,f:()=>({loai:'sx',hinh:vePG().replace('<svg','<svg style="max-height:150px"'),hoi:'Xem mẫu: BD, CE là hai tia phân giác. Chứng minh ΔOBC cân. Xếp các bước.',the:DONG,meo:'Bắt đầu từ điều đã biết về ΔABC.',khen:'Đúng! Đó là cách chứng minh bằng hai góc bằng nhau.',ly:DONG.join('; ')+'.'})},
 {pha:4,f:sinhGoc},
 {pha:4,f:sinhDinhCan},
 {pha:4,f:sinhKhay},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói: "ΔABC có «A» = «B» nên cân tại A". Minh sai ở đâu?',opts:['Hai góc bằng nhau là góc ở đáy, nên cân tại C','Minh đúng','Phải cân tại B'],sai:['','Đỉnh cân là đỉnh còn lại.','Đỉnh cân là đỉnh còn lại.'],khen:'Đúng! CA = CB.',ly:QT})},
 {pha:4,f:sinhSai},
 {pha:4,f:sinhDeu},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Hai góc «B» = «C» thì tam giác cân tại đỉnh',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['còn lại (A)','B','C'],sai:['','B là đỉnh góc ở đáy.','C là đỉnh góc ở đáy.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhKhay},{pha:5,f:sinhDinhCan}];
const SAO=[{pha:6,f:sinhGoc},{pha:6,f:sinhSai},{pha:6,f:sinhKhay},{pha:6,f:sinhDeu}];
