const QT='Hình hộp chữ nhật có **8 đỉnh, 12 cạnh, 6 mặt** (đều là hình chữ nhật). Các cạnh song song bằng nhau. Hình lập phương là hình hộp chữ nhật có **12 cạnh bằng nhau**, 6 mặt là hình vuông. Đoạn nối hai đỉnh đối nhau như AC\' là **đường chéo**; có 4 đường chéo.';
const sinhDem=()=>{const c=R(0,2),Q=[['đỉnh',8,[[12,'12 là số cạnh.'],[6,'6 là số mặt.']]],['cạnh',12,[[8,'8 là số đỉnh.'],[6,'6 là số mặt.']]],['mặt',6,[[8,'8 là số đỉnh.'],[12,'12 là số cạnh.']]]][c],lp=pick([0,1]);
 return dien([[`Số ${Q[0]} = [0]`]],[Q[1]],{hinh:veHop({lp,dinh:1}),hoi:`Hình ${lp?'lập phương':'hộp chữ nhật'} ABCD.A'B'C'D' có bao nhiêu ${Q[0]}?`,kiem:kSo(Q[1],Q[2],'Đếm cả các '+Q[0]+' bị khuất.'),khen:'Đúng!',ly:QT})};
const sinhBang=()=>{const a=R(4,12),b=R(2,a-1),h=R(2,10),c=R(0,2),Q=[[`C'D'`,a],[`A'D'`,b],[`CC'`,h]][c];
 return dien([[`${Q[0]} = [0] cm`]],[Q[1]],{hinh:veHop({dinh:1,so:{dai:a+' cm',rong:b+' cm',cao:h+' cm'}}),hoi:`Hình hộp chữ nhật ABCD.A'B'C'D' có AB = ${a} cm, BC = ${b} cm, AA' = ${h} cm. Tính ${Q[0]}.`,kiem:kSo(Q[1],[],'Tìm cạnh song song với nó.'),khen:'Đúng!',ly:`${Q[0]} song song và bằng ${['AB','BC',"AA'"][c]}.`})};
const sinhCheo=()=>{const k=pick([0,1]);return{loai:'chon',hinh:veHop({dinh:1,lp:1}),hoi:k?'Đoạn nào là một **đường chéo** của hình lập phương?':'Đoạn nào là một **cạnh** của hình lập phương?',opts:k?["BD'","AC","A'B"]:["CC'","AC'","BD"],sai:k?['','AC là đường chéo của mặt đáy.',"A'B là đường chéo của mặt bên."]:['',"AC' là đường chéo.",'BD là đường chéo mặt đáy.'],khen:'Đúng!',ly:QT}};
const sinhLP=()=>{const a=R(2,15);return dien([['Tổng độ dài các cạnh = [0] cm']],[12*a],{hinh:veHop({lp:1}),hoi:`Hình lập phương cạnh ${a} cm. Tổng độ dài tất cả các cạnh là?`,kiem:kSo(12*a,[[8*a,'Có 12 cạnh, không phải 8.'],[6*a,'Có 12 cạnh.']]),khen:'Đúng!',ly:`12 · ${a} = ${12*a} cm.`})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: hình chữ nhật có mấy cạnh?',opts:['4','6','8'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:'4 cạnh.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veHop({dinh:1}),hoi:"Một hộp bánh có dạng như hình. Hai mặt ABCD và A'B'C'D' nằm ở đâu khi đặt hộp trên bàn?",opts:['Một mặt dưới, một mặt trên','Hai mặt đứng hai bên','Cả hai ở phía trước'],sai:['','Đó là các mặt đứng.','Nhìn lại hình.'],khen:'Đúng! Hai mặt đó gọi là **hai mặt đáy**; bốn mặt đứng còn lại gọi là **mặt bên**.',ly:QT})},
 {pha:1,f:()=>dien([['Số cạnh = [0]']],[12],{hinh:veHop({dinh:1}),hoi:'Đếm: 4 cạnh đáy dưới, 4 cạnh đáy trên, 4 cạnh bên. Tổng số cạnh?',kiem:kSo(12,[[8,'Đó là số đỉnh.']]),khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Hình hộp chữ nhật: 8 đỉnh, 12 cạnh,',' mặt.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['6','4','8'],sai:['','Thêm hai mặt đáy.','8 là số đỉnh.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhBang},
 {pha:4,f:sinhDem},
 {pha:4,f:sinhCheo},
 {pha:4,f:sinhBang},
 {pha:4,f:sinhLP},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Cạnh song song trong hình hộp chữ nhật thì',' nhau.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['bằng','vuông góc với','cắt'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhDem},{pha:5,f:sinhBang}];
const SAO=[{pha:6,f:sinhBang},{pha:6,f:sinhDem},{pha:6,f:sinhCheo},{pha:6,f:sinhLP}];
