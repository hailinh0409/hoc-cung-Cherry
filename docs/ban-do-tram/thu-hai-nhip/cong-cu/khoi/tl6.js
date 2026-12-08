const QT='Chia số S thành các phần **tỉ lệ với** a, b, c: mỗi "phần" bằng S : (a + b + c); phần thứ nhất = a · (S : (a+b+c)), phần thứ hai = b · …, phần thứ ba = c · … Kiểm tra: cộng các phần phải bằng S.';
const sinh3=()=>{const a=R(1,5),b=R(2,6),c=R(3,7),k=pick([2,3,4,5,10,20,50]),S=(a+b+c)*k,T=pick([['Ba bạn góp vốn mua sách','nghìn đồng','bạn'],['Ba tổ làm được số sản phẩm','sản phẩm','tổ']]);
 return dien([['Phần thứ nhất: [0]'],['Phần thứ hai: [1]'],['Phần thứ ba: [2]']],[a*k,b*k,c*k],{hoi:`Chia ${S} thành ba phần tỉ lệ với ${a}, ${b}, ${c}.`,kiem:v=>v[0]==a*k&&v[1]==b*k&&v[2]==c*k?'':`Mỗi phần nhỏ: ${S} : ${a+b+c} = ${k}.`,khen:'Đúng!',ly:`${S} : ${a+b+c} = ${k}; ${a*k}, ${b*k}, ${c*k}.`})};
const sinhTien=()=>{const a=R(2,4),b=R(3,6),k=pick([20,25,30,40,50]),S=(a+b)*k;if(a===b)return sinhTien();return dien([['An nhận: [0] nghìn đồng'],['Bình nhận: [1] nghìn đồng']],[a*k,b*k],{hoi:`An góp ${a*10} nghìn đồng, Bình góp ${b*10} nghìn đồng để làm chung một món đồ thủ công, bán được ${S} nghìn đồng. Chia tiền tỉ lệ với số vốn góp. Mỗi bạn nhận bao nhiêu?`,kiem:v=>v[0]==a*k&&v[1]==b*k?'':`Tỉ lệ ${a} : ${b}; mỗi phần ${S} : ${a+b}.`,khen:'Đúng!',ly:`Mỗi phần ${k}; An ${a*k}, Bình ${b*k} (nghìn đồng).`})};
const sinhPhan=()=>{const a=R(1,4),b=R(2,5),c=R(3,6);return dien([['Tổng số phần: [0]']],[a+b+c],{hoi:`Chia một số thành ba phần tỉ lệ với ${a}, ${b}, ${c}. Có tất cả bao nhiêu "phần nhỏ" bằng nhau?`,kiem:kSo(a+b+c,[[a*b*c,'Cộng, không nhân.']]),khen:'Đúng!',ly:`${a} + ${b} + ${c} = ${a+b+c}.`})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: {x/2} = {y/3}, x + y = 25 thì mỗi tỉ số bằng?',opts:['5','25','6'],sai:['','Chia 25 cho 2 + 3.','Không nhân.'],khen:'Đúng!',ly:'25 : 5 = 5.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Ba anh em chia 90 viên bi tỉ lệ với 2, 3, 4. Hiểu là: anh cả được 2 phần, anh hai 3 phần, em út 4 phần. Có tất cả bao nhiêu phần?',opts:['9','24','4'],sai:['','Cộng các phần.','Còn hai người kia.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>dien([['Mỗi phần: [0] viên'],['Em út: [1] viên']],[10,40],{hoi:'90 viên chia 9 phần. Mỗi phần bao nhiêu viên? Em út (4 phần) được bao nhiêu?',kiem:v=>v[0]==10&&v[1]==40?'':'90 : 9 = 10; em út 4 × 10.',khen:'Đúng! Anh cả 20, anh hai 30, em út 40; cộng lại 90.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Chia theo tỉ lệ: tìm giá trị một',' trước.'],hoi:'Gọi tên bước đầu. Điền chỗ trống.',opts:['phần','người','số'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhPhan},
 {pha:4,f:sinh3},
 {pha:4,f:sinhTien},
 {pha:4,f:sinh3},
 {pha:4,f:()=>({loai:'chon',hoi:'Chia 60 kẹo cho hai bạn tỉ lệ với 1 và 2. Minh chia mỗi bạn 30 cái. Minh sai ở đâu?',opts:['Chia đều, không theo tỉ lệ: phải là 20 và 40','Không sai','Phải là 1 và 2 cái'],sai:['','Bạn thứ hai phải gấp đôi.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Chia xong, cộng các phần phải bằng',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['số ban đầu','số phần','một'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinh3},{pha:5,f:sinhTien}];
const SAO=[{pha:6,f:sinh3},{pha:6,f:sinhTien},{pha:6,f:sinhPhan},{pha:6,f:sinh3}];
