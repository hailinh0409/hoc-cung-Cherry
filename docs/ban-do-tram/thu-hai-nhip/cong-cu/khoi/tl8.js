const QT='Giải bài toán tỉ lệ thuận: (1) xác định hai đại lượng tỉ lệ thuận; (2) lập tỉ lệ thức hoặc tìm hệ số k; (3) tính giá trị cần tìm; (4) trả lời. Chia theo tỉ lệ thuận thì dùng dãy tỉ số bằng nhau.';
const sinhMua=()=>{const g=pick([['m vải','nghìn đồng',R(3,6),pick([60,75,80,90])],['quyển vở','nghìn đồng',R(4,8),pick([6,8,9,12])],['lít xăng','nghìn đồng',R(3,6),pick([20,22,24,25])]]),n2=R(2,12),k=g[3];if(n2===g[2])return sinhMua();return dien([[`Giá tiền: [0] ${g[1]}`]],[k*n2],{hoi:`Mua ${g[2]} ${g[0]} hết ${k*g[2]} ${g[1]}. Mua ${n2} ${g[0]} cùng loại hết bao nhiêu?`,kiem:kSo(k*n2,[],`Giá một ${g[0].replace(/^m /,'m ')}: ${k*g[2]} : ${g[2]} = ${k}.`),khen:'Đúng!',ly:`${k*g[2]} : ${g[2]} × ${n2} = ${k*n2}.`})};
const sinhKL=()=>{const a=R(10,30),b=R(2,5),c=R(6,12);const v=a*c/b;if(v!==Math.round(v))return sinhKL();return dien([[`Khối lượng: [0] g`]],[v],{hoi:`${b} m dây đồng nặng ${a} g. ${c} m dây cùng loại nặng bao nhiêu gam?`,kiem:kSo(v,[]),khen:'Đúng!',ly:`{${b}/${a}} = {${c}/x} nên x = ${a} · ${c} : ${b} = ${v}.`})};
const sinhChia=()=>{const a=R(3,5),b=R(4,7),c=R(5,9),k=R(2,6),S=(a+b+c)*k;return dien([['Lớp 7A: [0]'],['Lớp 7B: [1]'],['Lớp 7C: [2]']],[a*k,b*k,c*k],{hoi:`Ba lớp có ${a*10}, ${b*10}, ${c*10} học sinh, được chia ${S} quyển sách tỉ lệ thuận với số học sinh. Mỗi lớp được bao nhiêu quyển?`,kiem:v=>v[0]==a*k&&v[1]==b*k&&v[2]==c*k?'':`Tỉ lệ ${a} : ${b} : ${c}; mỗi phần ${S} : ${a+b+c}.`,khen:'Đúng!',ly:`Mỗi phần ${k}.`})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: y tỉ lệ thuận với x thì?',opts:['y = kx','y = {k/x}','y = x + k'],sai:['','Đó là tỉ lệ nghịch.','Không phải.'],khen:'Đúng!',ly:'y = kx.'})},
 {pha:1,f:()=>({loai:'chon',hinh:MH.mayIn(),hoi:'Một máy in in 120 trang trong 4 phút. Số trang và số phút là hai đại lượng?',opts:['Tỉ lệ thuận','Tỉ lệ nghịch','Không liên quan'],sai:['','In lâu hơn thì nhiều trang hơn.','Có liên quan.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>dien([['Trong 1 phút: [0] trang'],['Trong 7 phút: [1] trang']],[30,210],{hoi:'120 trang trong 4 phút. Tính số trang trong 1 phút, rồi trong 7 phút.',kiem:v=>v[0]==30&&v[1]==210?'':'120 : 4 = 30; 30 × 7.',khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Bài toán tỉ lệ thuận: tìm giá trị ứng với',' đơn vị trước.'],hoi:'Gọi tên cách làm. Điền chỗ trống.',opts:['một','mười','một trăm'],sai:['','Không cần.','Không cần.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhKL},
 {pha:4,f:sinhMua},
 {pha:4,f:sinhChia},
 {pha:4,f:sinhKL},
 {pha:4,f:()=>({loai:'chon',hoi:'5 kg gạo giá 100 nghìn. Minh tính 8 kg giá 100 + 3 = 103 nghìn. Minh sai ở đâu?',opts:['Phải nhân: 1 kg giá 20 nghìn, 8 kg giá 160 nghìn','Không sai','Phải là 80 nghìn'],sai:['','Tỉ lệ thuận là nhân.','Tính lại.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Giải xong, kiểm tra: đại lượng này tăng thì đại lượng kia có',' không?'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['tăng','giảm','biến mất'],sai:['','Đó là tỉ lệ nghịch.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhMua},{pha:5,f:sinhChia}];
const SAO=[{pha:6,f:sinhMua},{pha:6,f:sinhKL},{pha:6,f:sinhChia},{pha:6,f:sinhMua}];
