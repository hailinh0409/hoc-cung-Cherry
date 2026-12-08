const QT='Đọc biểu đồ hình quạt: phần **lớn nhất** là phần chiếm phần trăm cao nhất; so sánh hai phần bằng hiệu hoặc gấp bao nhiêu lần phần trăm; **nửa** hình tròn là 50%, **một phần tư** là 25%.';
const TEN=[['Bóng đá','Cầu lông','Bơi','Cờ vua'],['Xe đạp','Đi bộ','Xe buýt','Bố mẹ đưa'],['Táo','Cam','Xoài','Nho']];
const bo=()=>{for(;;){const P=[R(5,9)*5,R(3,7)*5,R(2,5)*5];P.push(100-P[0]-P[1]-P[2]);if(P[3]>=5&&new Set(P).size===4)return mix(P)}};
const sinhLon=()=>{const T=pick(TEN),P=bo(),k=pick([0,1]),i=k?P.indexOf(Math.max(...P)):P.indexOf(Math.min(...P));return{loai:'chon',hinh:quat(T.map((t,j)=>[t,P[j]])),hoi:`Phần nào **${k?'lớn':'nhỏ'} nhất**?`,opts:[T[i],...T.filter((_,j)=>j!==i).slice(0,2)],sai:['','So sánh các phần trăm.','So sánh các phần trăm.'],khen:'Đúng!',ly:`${T[i]}: ${P[i]}%.`}};
const sinhHieu=()=>{const T=pick(TEN),P=bo(),[a,b]=mix([0,1,2,3]).slice(0,2),hi=Math.abs(P[a]-P[b]),[x,y]=P[a]>P[b]?[a,b]:[b,a];return dien([[`Nhiều hơn [0]%`]],[hi],{hinh:quat(T.map((t,j)=>[t,P[j]])),hoi:`Phần ${T[x]} nhiều hơn phần ${T[y]} bao nhiêu phần trăm?`,kiem:kSo(hi,[]),khen:'Đúng!',ly:`${P[x]} − ${P[y]} = ${hi}.`})};
const sinhNhanXet=()=>{const P=[50,25,15,10],T=pick(TEN);return{loai:'chon',hinh:quat(T.map((t,j)=>[t,P[j]])),hoi:'Nhận xét nào đúng?',opts:[`${T[0]} chiếm một nửa số bạn`,`${T[1]} gấp đôi ${T[0]}`,`${T[2]} và ${T[3]} bằng nhau`],sai:['','Ngược lại: '+T[0]+' gấp đôi '+T[1]+'.','15% khác 10%.'],khen:'Đúng!',ly:'50% là một nửa.'}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: nửa hình tròn ứng với bao nhiêu phần trăm?',opts:['50%','25%','180%'],sai:['','25% là một phần tư.','180 là số độ.'],khen:'Đúng!',ly:'50%.'})},
 {pha:1,f:()=>({loai:'chon',hinh:quat([['Bóng đá',45],['Cầu lông',30],['Bơi',15],['Cờ vua',10]]),hoi:'Nhìn biểu đồ, môn nào được yêu thích nhất?',opts:['Bóng đá','Cầu lông','Cờ vua'],sai:['','30% < 45%.','Cờ vua nhỏ nhất.'],khen:'Đúng! Phần lớn nhất là 45%.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:quat([['Bóng đá',45],['Cầu lông',30],['Bơi',15],['Cờ vua',10]]),hoi:'Bơi so với Cầu lông thì sao?',opts:['Bằng một nửa','Gấp đôi','Bằng nhau'],sai:['','Ngược lại.','15% khác 30%.'],khen:'Đúng! 15% = 30% : 2.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Phần chiếm',' phần trăm cao nhất là phần lớn nhất.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['số','màu','vị trí'],sai:['','Màu không nói gì về độ lớn.','Vị trí không quan trọng.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hinh:quat([['Xe đạp',40],['Đi bộ',20],['Xe buýt',25],['Bố mẹ đưa',15]]),hoi:'Cherry viết nhận xét. Chọn nhận xét đúng.',opts:['Đi xe đạp nhiều nhất, gấp đôi đi bộ','Đi bộ nhiều nhất','Xe buýt bằng một nửa'],sai:['','20% không phải lớn nhất.','25% là một phần tư.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhLon},
 {pha:4,f:sinhHieu},
 {pha:4,f:sinhNhanXet},
 {pha:4,f:()=>({loai:'chon',hoi:'Lớp A có 30% bạn thích Vẽ, lớp B có 20% thích Vẽ. Minh nói: "Lớp A chắc chắn nhiều bạn thích Vẽ hơn". Minh sai ở đâu?',opts:['Chưa biết sĩ số hai lớp, không so được số bạn','Minh đúng','Lớp B nhiều hơn'],sai:['','Phần trăm của hai tổng khác nhau.','Cũng chưa biết.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['50% là một nửa; 25% là',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['một phần tư','một phần ba','một phần năm'],sai:['','Một phần ba khoảng 33%.','Một phần năm là 20%.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhLon},{pha:5,f:sinhHieu}];
const SAO=[{pha:6,f:sinhLon},{pha:6,f:sinhHieu},{pha:6,f:sinhNhanXet},{pha:6,f:sinhHieu}];
