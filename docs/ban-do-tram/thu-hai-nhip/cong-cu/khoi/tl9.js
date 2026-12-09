const QT='Hai đại lượng **tỉ lệ nghịch**: x · y = a (a là hệ số tỉ lệ, a ≠ 0), hay y = {a/x}. Dấu hiệu: **tích** x · y luôn **không đổi**; x gấp bao nhiêu lần thì y giảm bấy nhiêu lần.';
const sinhBang=()=>{const co=Math.random()<.55,a=pick([24,36,48,60,72]),X=[2,3,4,6].filter(v=>a%v===0),Y=X.map(x=>a/x);if(!co)Y[R(1,3)]+=pick([1,2]);return{loai:'chon',hoi:`Bảng: x = ${X.join('; ')} và y = ${Y.join('; ')}. x và y có tỉ lệ nghịch không?`,opts:co?[`Có, hệ số ${a}`,'Không','Có, hệ số '+(Y[0]/X[0])]:['Không: các tích x · y không bằng nhau',`Có, hệ số ${a}`,'Không đủ dữ kiện'],sai:['','Tính các tích x · y.','Tính các tích x · y.'],khen:'Đúng!',ly:X.map((x,i)=>x+'·'+Y[i]+'='+x*Y[i]).join('; ')+'.'}};
const sinhHS=()=>{const x=R(2,9),y=R(2,12);return dien([['a = [0]']],[x*y],{hoi:`x và y tỉ lệ nghịch, x = ${x} thì y = ${y}. Tìm hệ số tỉ lệ a.`,kiem:kSo(x*y,[[y/x,'Tỉ lệ nghịch: nhân, không chia.']]),khen:'Đúng!',ly:`a = ${x} · ${y} = ${x*y}.`})};
const TH=[['Số công nhân và thời gian làm xong một bức tường (cùng năng suất)',1],['Vận tốc và thời gian đi hết một quãng đường cố định',1],['Số quyển vở và số tiền phải trả',0],['Chiều dài và chiều rộng của các hình chữ nhật cùng diện tích 24 cm²',1],['Thời gian chạy máy và lượng điện tiêu thụ',0]];
const sinhNhan=()=>{const t=pick(TH);return{loai:'chon',hoi:`"${t[0]}" là hai đại lượng?`,opts:t[1]?['Tỉ lệ nghịch','Tỉ lệ thuận']:['Tỉ lệ thuận','Tỉ lệ nghịch'],sai:['',t[1]?'Một cái tăng thì cái kia giảm, tích không đổi.':'Hai cái cùng tăng.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: y tỉ lệ thuận với x thì?',opts:['y = kx','x · y = k'],sai:['','Đó là tỉ lệ nghịch, hôm nay mới học.'],khen:'Đúng!',ly:'y = kx.'})},
 {pha:1,f:()=>({loai:'chon',hinh:MH.banBanh(24,2),hoi:'Chia 24 cái bánh đều cho x bạn, mỗi bạn được y cái. 2 bạn thì mỗi bạn 12 cái; 4 bạn thì mỗi bạn 6 cái. Số bạn gấp đôi thì số bánh mỗi bạn?',opts:['Giảm một nửa','Gấp đôi','Không đổi'],sai:['','Nhiều bạn chia thì mỗi bạn ít hơn.','Có đổi.'],khen:'Đúng! x và y **tỉ lệ nghịch**.',ly:QT})},
 {pha:1,f:()=>dien([['2 · 12 = [0]'],['4 · 6 = [1]']],[24,24],{hoi:'Tính tích số bạn × số bánh mỗi bạn.',kiem:v=>v[0]==24&&v[1]==24?'':'Tính lại.',khen:'Đúng! Tích luôn bằng 24: hệ số tỉ lệ.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Hai đại lượng tỉ lệ nghịch có',' không đổi.'],hoi:'Gọi tên dấu hiệu. Điền chỗ trống.',opts:['tích','thương','tổng'],sai:['','Thương không đổi là tỉ lệ thuận.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hoi:'Cherry kiểm tra bảng x = 3; 5; 10 và y = 10; 6; 3 bằng cách nhân từng cặp: 30; 30; 30. Kết luận?',opts:['Tỉ lệ nghịch, hệ số 30','Tỉ lệ thuận','Không tỉ lệ'],sai:['','Thương không đều.','Tích bằng nhau.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhBang},
 {pha:4,f:sinhHS},
 {pha:4,f:sinhNhan},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói: "Tuổi và chiều cao là tỉ lệ thuận vì cùng tăng". Minh sai ở đâu?',opts:['Cùng tăng chưa đủ: thương không cố định, nên không tỉ lệ','Minh đúng','Là tỉ lệ nghịch'],sai:['','Tuổi gấp đôi, chiều cao không gấp đôi.','Chiều cao không giảm.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Tỉ lệ nghịch: x gấp bao nhiêu lần thì y',' bấy nhiêu lần.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['giảm','gấp','cộng'],sai:['','Đó là tỉ lệ thuận.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhBang},{pha:5,f:sinhHS}];
const SAO=[{pha:6,f:sinhBang},{pha:6,f:sinhNhan},{pha:6,f:sinhHS},{pha:6,f:sinhBang}];
