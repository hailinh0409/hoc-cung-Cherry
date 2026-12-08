const QT='Ba đường trung trực của tam giác cùng đi qua một điểm O. **O cách đều ba đỉnh**: OA = OB = OC.';
const hinhO=(ten={A:'A',B:'B',C:'C'})=>{const O=tamNg(TA);return veDB({ten,duong:[['trt','A'],['trt','B'],['trt','C']],O,diem:[[O,'O']],dhuong:15,dr:17,them:['A','B','C'].map(X=>`<path class="ln" d="M${O}L${TA[X]}" stroke-dasharray="5 4" style="stroke:${MAU.lam}"/>`).join('')})};
const sinhDeu=()=>{const x=R(3,15),[p,q]=mix(['A','B','C']).slice(0,2);return dien([[`O${q} = [0] cm`]],[x],{hinh:hinhO(),hoi:`O là giao ba đường trung trực của ΔABC, O${p} = ${x} cm. Tính O${q}.`,kiem:kSo(x,[]),khen:'Đúng!',ly:QT})};
const sinhGoc=()=>{const x=R(15,40),[p,q]=pick([['A','B'],['B','C'],['A','C']]);return dien([[`«O${q}${p}» = [0]°`]],[x],{hinh:hinhO(),hoi:`O là giao ba trung trực của ΔABC, «O${p}${q}» = ${x}°. Tính «O${q}${p}».`,kiem:kSo(x,[[180-2*x,'Đó là góc ở đỉnh O.']],`O${p} = O${q} nên ΔO${p}${q} cân tại O.`),khen:'Đúng!',ly:`O${p} = O${q} nên ΔO${p}${q} cân tại O, hai góc ở đáy bằng nhau.`})};
const sinhTT=()=>{const n=pick([['ba ngôi nhà','một giếng nước'],['ba trường học','một trạm xe buýt'],['ba khu dân cư','một trạm y tế']]);return{loai:'chon',hoi:`Cần đặt ${n[1]} **cách đều** ${n[0]} (không thẳng hàng). Đặt ở đâu?`,opts:['Giao của ba đường trung trực','Giao của ba đường phân giác','Giao của ba đường trung tuyến'],sai:['','Điểm đó cách đều ba cạnh.','Đó là trọng tâm.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: điểm M nằm trên trung trực của đoạn AB thì?',opts:['MA = MB','MA > MB','M là trung điểm AB'],sai:['','Cách đều hai đầu.','Không nhất thiết.'],khen:'Đúng!',ly:'MA = MB.'})},
 {pha:1,f:()=>({loai:'chon',hinh:hinhO(),hoi:'Vẽ ba đường trung trực: chúng cùng đi qua điểm O. O nằm trên trung trực của AB nên OA = OB. Tương tự với BC?',opts:['OB = OC','OB > OC','OA = BC'],sai:['','Cách đều chứ.','Không phải.'],khen:'Đúng! Vậy OA = OB = OC.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:hinhO(),hoi:'Vậy vẽ đường tròn tâm O, bán kính OA thì nó đi qua?',opts:['Cả ba đỉnh A, B, C','Chỉ A','Ba trung điểm'],sai:['','OB = OC = OA.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Giao ba đường trung trực cách đều ba',' của tam giác.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['đỉnh','cạnh','trung tuyến'],sai:['','Cách đều ba cạnh là giao phân giác.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhDeu},
 {pha:4,f:sinhTT},
 {pha:4,f:sinhGoc},
 {pha:4,f:sinhDeu},
 {pha:4,f:sinhGoc},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Cách đều ba đỉnh: vẽ ba đường','.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['trung trực','phân giác','trung tuyến'],sai:['','Phân giác cho cách đều ba cạnh.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhDeu},{pha:5,f:sinhGoc}];
const SAO=[{pha:6,f:sinhGoc},{pha:6,f:sinhTT},{pha:6,f:sinhDeu},{pha:6,f:sinhGoc}];
