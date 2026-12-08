const QT='Vẽ tia phân giác của «xOy» bằng thước đo góc: (1) đo «xOy» = a°; (2) tính a : 2; (3) vẽ tia Ot nằm giữa Ox, Oy sao cho «xOt» = a° : 2. Với tờ giấy: gấp sao cho cạnh Ox **trùng** cạnh Oy, nếp gấp là tia phân giác.';
const O=[150,158];
function veGPG(a,b,o={}){let s=tia(O,0,135)+tia(O,a,122)+(b!=null?tia(O,b,118,o.ng?'ln2':'ln'):'');
 if(b!=null)s+=cung(O,0,b,{mau:'do',t:o.t1,r:46});s+=cung(O,b!=null?b:0,a,{mau:'lam',t:o.t2,r:b!=null?62:40});
 s+=chuO(O,134,a,'y')+chu([288,O[1]+14],'x')+(b!=null?chuO(O,130,b,'t'):'')+cham(O)+chu([O[0]+4,O[1]+16],'O');return svgH(s,182)}
const BUOC=a=>[`Đo «xOy» được ${a}°`,`Tính ${a}° : 2 = ${a/2}°`,`Vẽ tia Ot nằm giữa Ox, Oy sao cho «xOt» = ${a/2}°`];
const sinhNua=()=>{const a=2*R(25,80);return dien([[`Cần vẽ «xOt» = [0]°`]],[a/2],{hinh:veGPG(a,null,{t2:a+'°'}),hoi:`Muốn vẽ tia phân giác Ot của «xOy» = ${a}° bằng thước đo góc. «xOt» phải bằng bao nhiêu?`,kiem:kSo(a/2,[[a,'Tia phân giác chia **đôi** góc.']]),khen:'Đúng!',ly:`${a}° : 2 = ${a/2}°.`})};
const sinhBuoc=()=>{const a=2*R(25,80),B=BUOC(a),k=R(0,2);const truoc=B.slice(0,k);return{loai:'chon',hinh:veGPG(a,null,{t2:a+'°'}),hoi:k?`Đã làm: ${truoc.join('; ')}. Bước tiếp theo?`:'Vẽ tia phân giác bằng thước đo góc. Bước đầu tiên?',opts:[B[k],...B.filter((x,i)=>i!==k).slice(0,1),`Vẽ tia Ot sao cho «xOt» = ${a}°`],sai:['','Thứ tự: đo, tính nửa, rồi vẽ.','Ot phải tạo góc bằng **nửa** «xOy».'],khen:'Đúng!',ly:QT}};
const sinhChu=()=>{const a=2*R(25,80),B=BUOC(a),k=R(1,2),sai=k===1?`Tính ${a}° · 2 = ${2*a}°`:`Vẽ tia Ot sao cho «xOt» = ${a}°`,L=B.slice();L[k]=sai;
 return{loai:'chu',hinh:veGPG(a,null,{t2:a+'°'}),chu:L,dung:k,sai:L.map((x,i)=>i===k?'':'Dòng này đúng. Tìm dòng sai khác.'),hoi:'Bạn Minh ghi các bước vẽ tia phân giác. Chạm vào **dòng sai**.',khen:'Đúng! '+(k===1?'Phải **chia** 2.':'Phải là nửa góc.'),ly:B.join('; ')+'.'}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: đo góc bằng thước đo góc, đặt thước thế nào?',opts:['Tâm thước trùng đỉnh O, vạch 0 nằm trên một cạnh','Mép thước trùng một cạnh bất kì','Tâm thước đặt trên cạnh Ox'],sai:['','Tâm thước phải trùng **đỉnh**.','Tâm thước trùng đỉnh, không trùng cạnh.'],khen:'Đúng!',ly:'Tâm thước trùng đỉnh góc, vạch 0 trên một cạnh.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veGPG(100,50,{t1:'',t2:'',ng:1}),hoi:'Cắt một góc bằng giấy rồi gấp. Gấp thế nào để nếp gấp là tia phân giác?',opts:['Gấp sao cho Ox trùng Oy','Gấp đôi theo cạnh Ox','Gấp bất kì qua O'],sai:['','Gấp theo cạnh Ox thì nếp gấp chính là Ox.','Gấp bất kì thì hai phần không bằng nhau.'],khen:'Đúng! Hai nửa chồng khít nên «xOt» = «tOy».',ly:QT})},
 {pha:1,f:()=>dien([['«xOt» = [0]°']],[55],{hinh:veGPG(110,null,{t2:'110°'}),hoi:'Dùng thước đo góc: «xOy» = 110°. Muốn vẽ tia phân giác Ot, ta vẽ «xOt» bằng bao nhiêu?',kiem:kSo(55,[[110,'Nửa góc thôi.']]),khen:'Đúng! 110° : 2 = 55°.',ly:'110° : 2 = 55°.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Sắp xếp các bước vẽ tia phân giác bằng thước đo góc:',opts:['Đo góc → tính nửa → vẽ tia','Vẽ tia → đo góc → tính nửa','Tính nửa → đo góc → vẽ tia'],sai:['','Chưa biết số đo thì chưa vẽ được.','Chưa đo thì chưa biết lấy nửa của số nào.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Vẽ tia phân giác của góc a°: vẽ tia nằm giữa tạo với một cạnh góc',' .'],hoi:'Gọi tên cách vẽ. Điền chỗ trống.',opts:['a° : 2','a°','180° − a°'],sai:['','Đó là cả góc.','Đó là góc kề bù.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>{const a=2*R(30,75);return dien([[BUOC(a)[0],1],[`Tính ${a}° : 2 = [0]°`],['Vẽ tia Ot nằm giữa với góc vừa tính',1]],[a/2],{hinh:veGPG(a,a/2,{t1:'?',t2:'',ng:1}),hoi:'Cherry đo được góc rồi. Cậu tính góc cần vẽ.',kiem:kSo(a/2,[[a,'Chia 2.']]),khen:'Đúng!',ly:`${a/2}°.`})}},
 {pha:4,f:sinhNua},
 {pha:4,f:sinhBuoc},
 {pha:4,f:sinhChu},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Vẽ xong, đo lại «tOy»: phải',' «xOt».'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['bằng','gấp đôi','bù với'],sai:['','Hai góc phải bằng nhau.','Hai góc phải bằng nhau.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhNua},{pha:5,f:sinhBuoc}];
const SAO=[{pha:6,f:sinhNua},{pha:6,f:sinhBuoc},{pha:6,f:sinhChu},{pha:6,f:sinhBuoc}];
