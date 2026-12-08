const QT='Trong các đoạn kẻ từ một điểm ngoài đường thẳng tới đường thẳng đó, **đường vuông góc ngắn nhất**. Mọi đường xiên đều dài hơn đường vuông góc.';
const sinhNgan=()=>{const [A,H,B,C]=pick([['A','H','B','C'],['M','K','P','Q'],['S','I','E','F'],['D','K','E','F'],['T','H','U','V']]),h=R(3,7),b=h+R(1,4),c=h+R(2,6);const L=mix([[A+H,h],[A+B,b],[A+C,c]]);
 return dien([[`Ba độ dài: ${L.map(x=>x[1]).join('; ')} (cm)`],[`${A}${H} = [0] cm`]],[h],{hinh:veVX({ax:130,ten:{A,H},diem:[[B,240],[C,40]]}),hoi:`Ba đoạn trên hình dài ${L.map(x=>x[1]).join(', ')} cm (không theo thứ tự). Tính ${A}${H}.`,kiem:kSo(h,[[b,'Đoạn này dài hơn, là đường xiên.'],[c,'Đoạn này dài hơn, là đường xiên.']],'Đường vuông góc ngắn nhất.'),khen:'Đúng!',ly:QT})};
const sinhCo=()=>{const x=R(6,12),y=x-R(1,3),A=pick(['A','M','O','S']);return{loai:'chon',hoi:`Từ ${A} kẻ đường vuông góc ${A}H và đường xiên ${A}B tới d, ${A}B = ${x} cm. ${A}H có thể dài bao nhiêu?`,opts:[`${y} cm`,`${x} cm`,`${x+R(1,3)} cm`],sai:['','Đường xiên không bằng đường vuông góc.','Đường vuông góc phải ngắn hơn.'],khen:'Đúng!',ly:QT}};
const sinhSS=()=>{const A=pick(['A','M','O','S','P']),k=pick([0,1]);return{loai:'chon',hoi:`${A}H ⊥ d tại H, ${A}B là một đường xiên. Khẳng định nào ${k?'đúng':'**sai**'}?`,opts:k?[`${A}H < ${A}B`,`${A}H > ${A}B`,`${A}H = ${A}B`]:[`${A}B < ${A}H`,`${A}H < ${A}B`,`${A}B > ${A}H`],sai:['',k?'Ngược lại.':'Câu này đúng.',k?'Không thể bằng.':'Câu này đúng.'],khen:'Đúng!',ly:QT}};
const sinhDuong=()=>{const n=pick([['nhà Lan','con đường'],['chiếc thuyền','bờ sông thẳng'],['cột cờ','hàng rào thẳng']]),L=mix([['Đường vuông góc với '+n[1],1],['Đường xiên dài nhất',0],['Một đường xiên bất kì',0]]);
 return{loai:'chon',hoi:`Muốn đi từ ${n[0]} tới ${n[1]} theo đường **ngắn nhất**, nên đi theo đường nào?`,opts:['Đường vuông góc với '+n[1],'Một đường xiên bất kì','Đường xiên dài nhất'],sai:['','Đường xiên luôn dài hơn.','Dài nhất thì càng không.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hinh:veVX({ax:130,diem:[['B',240]]}),hoi:'Nhớ lại: AH ⊥ d. Tam giác AHB vuông tại đâu?',opts:['H','A','B'],sai:['','Góc A không vuông.','Góc B không vuông.'],khen:'Đúng!',ly:'Vuông tại H.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veVX({ax:130,diem:[['B',240]],so:{H:'4',B:'5'}}),hoi:'Đo được AH = 4 cm, AB = 5 cm. Đoạn nào ngắn hơn?',opts:['AH','AB','Bằng nhau'],sai:['','5 > 4.','Không bằng.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'Trong tam giác AHB vuông tại H, AB là cạnh gì?',opts:['Cạnh huyền, lớn nhất','Cạnh góc vuông','Cạnh nhỏ nhất'],sai:['','AB đối diện góc vuông.','Ngược lại.'],khen:'Đúng! Góc H = 90° lớn nhất nên AB lớn nhất.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Đường vuông góc',' mọi đường xiên.'],hoi:'Gọi tên quan hệ. Điền chỗ trống.',opts:['ngắn hơn','dài hơn','bằng'],sai:['','Ngược lại.','Không bằng.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhNgan},
 {pha:4,f:sinhCo},
 {pha:4,f:sinhSS},
 {pha:4,f:sinhNgan},
 {pha:4,f:sinhDuong},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Đoạn',' nhất từ một điểm tới đường thẳng là đường vuông góc.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['ngắn','dài','đẹp'],sai:['','Ngược lại.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhCo},{pha:5,f:sinhNgan}];
const SAO=[{pha:6,f:sinhNgan},{pha:6,f:sinhCo},{pha:6,f:sinhSS},{pha:6,f:sinhNgan}];
