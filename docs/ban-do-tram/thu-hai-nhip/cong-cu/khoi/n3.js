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
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: tam giác cân thì hai góc nào bằng nhau?',opts:['Hai góc ở đáy','Góc ở đỉnh và một góc ở đáy','Không có'],sai:['','Chỉ hai góc ở đáy.','Có hai góc bằng nhau.'],khen:'Đúng! Hôm nay đi ngược lại.',ly:'Hai góc ở đáy.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Bạn vẽ đoạn BC rồi dựng ở B và C hai góc cùng 55°, hai tia cắt nhau tại A. Đo AB và AC thấy?',opts:['AB = AC','AB > AC','AB < AC'],sai:['','Hình đối xứng, hai bên như nhau.','Hình đối xứng, hai bên như nhau.'],khen:'Đúng! Tam giác có **hai góc bằng nhau** là tam giác cân.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'ΔPQR có «Q» = «R». Đỉnh cân là?',opts:['P','Q','R'],sai:['','Q là đỉnh góc ở đáy.','R là đỉnh góc ở đáy.'],khen:'Đúng! PQ = PR.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'Tam giác cân có góc ở đỉnh 60°. Hai góc ở đáy bằng bao nhiêu?',opts:['60°','30°','120°'],sai:['','(180° − 60°) : 2 = 60°.','Đó là tổng hai góc.'],khen:'Đúng! Ba góc 60°: đó là **tam giác đều**.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Tam giác có hai',' bằng nhau là tam giác cân.'],hoi:'Gọi tên dấu hiệu. Điền chỗ trống.',opts:['góc','đỉnh','đường cao'],sai:['','Không phải.','Không phải.'],khen:'Đúng! (hoặc hai cạnh bằng nhau)',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hinh:vePG(),hoi:'Cherry chứng minh ΔOBC cân. Chọn thứ tự các bước.',opts:[DONG.join(' → '),[DONG[1],DONG[0],DONG[2]].join(' → '),[DONG[2],DONG[0],DONG[1]].join(' → ')],sai:['','Cần biết «ABC» = «ACB» trước.','Kết luận để cuối.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhGoc},
 {pha:4,f:sinhDinhCan},
 {pha:4,f:sinhSai},
 {pha:4,f:sinhDeu},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói: "ΔABC có «A» = «B» nên cân tại A". Minh sai ở đâu?',opts:['Hai góc bằng nhau là góc ở đáy, nên cân tại C','Minh đúng','Phải cân tại B'],sai:['','Đỉnh cân là đỉnh còn lại.','Đỉnh cân là đỉnh còn lại.'],khen:'Đúng! CA = CB.',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Hai góc «B» = «C» thì tam giác cân tại đỉnh',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['còn lại (A)','B','C'],sai:['','B là đỉnh góc ở đáy.','C là đỉnh góc ở đáy.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhGoc},{pha:5,f:sinhDinhCan}];
const SAO=[{pha:6,f:sinhGoc},{pha:6,f:sinhSai},{pha:6,f:sinhDeu},{pha:6,f:sinhDinhCan}];
