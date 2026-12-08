const QT='Hai đường thẳng phân biệt **cùng vuông góc** với một đường thẳng thứ ba thì song song với nhau. Một đường thẳng vuông góc với một trong hai đường thẳng song song thì vuông góc với đường kia. Hai đường thẳng phân biệt **cùng song song** với đường thẳng thứ ba thì song song với nhau.';
const ve3=(t)=>{let s='';if(t==='vv'){s+=dt([150,60],0,130)+dt([150,140],0,130)+dt([150,100],90,90)+vuong([150,60],270)+vuong([150,140],0)+chu([288,48],'a')+chu([288,128],'b')+chu([162,14],'c')}
 else if(t==='ss'){s+=dt([150,40],0,130)+dt([150,100],0,130)+dt([150,160],0,130)+chu([288,28],'a')+chu([288,88],'c')+chu([288,148],'b')}
 else{s+=dt([150,60],0,130)+dt([150,140],0,130)+dt([150,100],90,90)+vuong([150,60],270)+chu([288,48],'a')+chu([288,128],'b')+chu([162,14],'c')}return svgH(s,190)};
const CAU=[{t:'vv',de:'a ⊥ c và b ⊥ c',kq:'a ∥ b',sai:['a ⊥ b','a cắt b']},{t:'ss',de:'a ∥ c và b ∥ c',kq:'a ∥ b',sai:['a ⊥ b','a cắt b']},{t:'vs',de:'a ∥ b và c ⊥ a',kq:'c ⊥ b',sai:['c ∥ b','c ∥ a']}];
const sinhKL=()=>{const c=pick(CAU);return{loai:'chon',hinh:ve3(c.t),hoi:`Biết ${c.de}. Kết luận gì?`,opts:[c.kq,...c.sai],sai:['','Xem lại tính chất.','Xem lại tính chất.'],khen:'Đúng!',ly:QT}};
const sinhGoc=()=>dien([['Góc giữa c và b: [0]°']],[90],{hinh:ve3('vs'),hoi:'a ∥ b, c ⊥ a. Góc tạo bởi c và b bằng bao nhiêu độ?',kiem:kSo(90,[[180,'c ⊥ b nên là góc vuông.']]),khen:'Đúng! Góc đồng vị với góc vuông tại a.',ly:'90°.'});
const sinhChuoi=()=>{const n=R(3,5),ten=['a','b','c','d','e'].slice(0,n);return{loai:'chon',hoi:`${ten.slice(0,-1).map((x,i)=>x+' ∥ '+ten[i+1]).join(', ')}. Kết luận về ${ten[0]} và ${ten[n-1]}?`,opts:[`${ten[0]} ∥ ${ten[n-1]}`,`${ten[0]} ⊥ ${ten[n-1]}`,'Không kết luận được'],sai:['','Không có vuông góc nào.','Dùng tính chất nhiều lần, như bắc cầu.'],khen:'Đúng! Song song "truyền" qua từng đường.',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: hai góc đồng vị bằng nhau thì hai đường thẳng?',opts:['song song','vuông góc','trùng nhau'],sai:['','Dấu hiệu nhận biết song song.','Dấu hiệu nhận biết song song.'],khen:'Đúng!',ly:'Đồng vị bằng nhau thì song song.'})},
 {pha:1,f:()=>({loai:'chon',hinh:ve3('vv'),hoi:'a ⊥ c, b ⊥ c. Hai góc tạo bởi a, c và b, c ở vị trí đồng vị đều bằng 90°. Vậy a và b?',opts:['a ∥ b','a ⊥ b','a cắt b'],sai:['','a, b đều nằm ngang.','Đồng vị bằng nhau thì không cắt.'],khen:'Đúng! Cùng vuông góc với đường thứ ba thì song song.',ly:QT})},
 {pha:1,f:sinhGoc},
 {pha:1,f:()=>({loai:'chon',hinh:ve3('ss'),hoi:'a ∥ c, b ∥ c. Nếu a cắt b tại M thì qua M có hai đường song song với c. Điều đó?',opts:['Trái tiên đề Euclid, nên a ∥ b','Có thể xảy ra','Chứng tỏ a ⊥ b'],sai:['','Qua M chỉ có một đường song song c.','Không liên quan vuông góc.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì',' .'],hoi:'Gọi tên tính chất. Điền chỗ trống.',opts:['song song với nhau','vuông góc với nhau','cắt nhau'],sai:['','Thử vẽ: chúng nằm cùng hướng.','Thử vẽ: chúng không gặp nhau.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hinh:ve3('vs'),hoi:'Cherry: a ∥ b, c ⊥ a. Đường c cắt a nên cắt b (tiên đề Euclid). Góc đồng vị với góc vuông tại a cũng bằng 90°. Kết luận?',opts:['c ⊥ b','c ∥ b','c ∥ a'],sai:['','c cắt b.','c vuông góc a.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhKL},
 {pha:4,f:sinhChuoi},
 {pha:4,f:()=>({loai:'chon',hoi:'Bạn Minh: "a ⊥ c và b ⊥ c nên a ⊥ b". Minh sai ở đâu?',opts:['Phải là a ∥ b','Minh đúng','Phải là a trùng c'],sai:['','Vẽ thử: a, b cùng hướng, không vuông góc.','a vuông góc c, không trùng.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Hai đường cùng ⊥ một đường thì',' ; hai đường cùng ∥ một đường thì song song.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['song song','vuông góc','trùng nhau'],sai:['','Không vuông góc.','Hai đường phân biệt nên không trùng.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhKL},{pha:5,f:sinhChuoi}];
const SAO=[{pha:6,f:sinhKL},{pha:6,f:sinhChuoi},{pha:6,f:sinhGoc},{pha:6,f:sinhKL}];
