const QT='Biểu đồ hình quạt tròn cho biết mỗi phần chiếm bao nhiêu **phần trăm** của cả nhóm. Số lượng của một phần = **tổng số × phần trăm : 100**.';
const BO=[[['Bóng đá','Cầu lông','Bơi','Cờ vua'],'môn thể thao yêu thích'],[['Xe đạp','Đi bộ','Xe buýt','Bố mẹ đưa'],'cách đi học'],[['Truyện tranh','Khoa học','Văn học','Lịch sử'],'loại sách thích đọc']];
const chiaPT=()=>{for(;;){const a=R(4,9)*5,b=R(3,8)*5,c=R(2,6)*5,d=100-a-b-c;if(d>=10)return[a,b,c,d]}};
const sinhTinh=()=>{const B=pick(BO),P=chiaPT(),N=pick([20,40,60,80,120,200]),i=R(0,3),v=N*P[i]/100;if(v!==Math.round(v))return sinhTinh();
 return dien([[`Số bạn chọn ${B[0][i]}: [0]`]],[v],{hinh:quat(B[0].map((t,j)=>[t,P[j]])),hoi:`Khảo sát ${N} bạn về ${B[1]}. Có bao nhiêu bạn chọn **${B[0][i]}**?`,kiem:kSo(v,[[P[i],'Đó là phần trăm, còn phải nhân với tổng số rồi chia 100.']]),khen:'Đúng!',ly:`${N} × ${P[i]} : 100 = ${v}.`})};
const sinhNguoc=()=>{const N=pick([40,50,80,200]),p=pick([10,20,25,30,40]),v=N*p/100;return dien([['Phần trăm = [0]%']],[p],{hoi:`Trong ${N} bạn có ${v} bạn chọn Bơi. Phần Bơi chiếm bao nhiêu phần trăm?`,kiem:kSo(p,[[v,'Đó là số bạn; tính ${v} : ${N} × 100.']]),khen:'Đúng!',ly:`${v} : ${N} × 100 = ${p}%.`})};
const DAY=[
 {pha:0,f:()=>dien([['25% của 80 = [0]']],[20],{hoi:'Nhớ lại: tính 25% của 80.',kiem:kSo(20,[]),khen:'Đúng!',ly:'80 × 25 : 100 = 20.'})},
 {pha:1,f:()=>({loai:'chon',hinh:quat([['Bóng đá',40],['Cầu lông',25],['Bơi',20],['Cờ vua',15]]),hoi:'Biểu đồ cho biết môn thể thao yêu thích của các bạn khối 7. Cả hình tròn ứng với bao nhiêu phần trăm?',opts:['100%','360%','50%'],sai:['','360 là số độ của góc, không phải phần trăm.','Đó là nửa hình tròn.'],khen:'Đúng! Cả hình tròn là tất cả các bạn được hỏi.',ly:QT})},
 {pha:1,f:()=>dien([['Số bạn thích Bóng đá = 200 × 40 : 100 = [0]']],[80],{hinh:quat([['Bóng đá',40],['Cầu lông',25],['Bơi',20],['Cờ vua',15]]),hoi:'Khối 7 có 200 bạn được hỏi. Bóng đá chiếm 40%. Bao nhiêu bạn thích Bóng đá?',kiem:kSo(80,[[40,'40 là phần trăm, chưa phải số bạn.']]),khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Số lượng = tổng số × phần trăm :',' .'],hoi:'Gọi tên công thức. Điền chỗ trống.',opts:['100','360','10'],sai:['','360 dùng cho số đo góc.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>dien([['60 × 35 : 100 = [0]']],[21],{hinh:quat([['Xe đạp',35],['Đi bộ',30],['Xe buýt',20],['Bố mẹ đưa',15]]),hoi:'Cherry: 60 bạn được hỏi, Xe đạp chiếm 35%. Tính.',kiem:kSo(21,[]),khen:'Đúng! 21 bạn đi xe đạp.',ly:'21.'})},
 {pha:4,f:sinhTinh},
 {pha:4,f:sinhNguoc},
 {pha:4,f:sinhTinh},
 {pha:4,f:()=>({loai:'chon',hinh:quat([['Truyện tranh',45],['Khoa học',25],['Văn học',20],['Lịch sử',10]]),hoi:'Lớp có 40 bạn. Minh nói: "Có 45 bạn thích truyện tranh". Minh sai ở đâu?',opts:['45 là phần trăm; số bạn là 40 × 45 : 100 = 18','Minh đúng','Phải là 4,5 bạn'],sai:['','Lớp chỉ có 40 bạn.','Tính lại.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Kiểm tra: cộng các phần trăm phải được',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['100%','360%','tổng số bạn'],sai:['','Phần trăm cộng lại là 100%.','Phần trăm cộng lại là 100%.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhTinh},{pha:5,f:sinhNguoc}];
const SAO=[{pha:6,f:sinhTinh},{pha:6,f:sinhNguoc},{pha:6,f:sinhTinh},{pha:6,f:sinhTinh}];
