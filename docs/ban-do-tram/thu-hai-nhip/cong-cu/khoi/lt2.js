const QT='Hình khai triển của lăng trụ đứng tam giác gồm **3 hình chữ nhật** (mặt bên) xếp liền nhau và **2 tam giác** (mặt đáy) ở **hai phía** của dải hình chữ nhật.';
const sinhChon=()=>{const o=mix([0,1,2]),i=o.indexOf(0);return{loai:'chon',hinh:baNetLT(o),hoi:'Hình nào gấp được thành **lăng trụ đứng tam giác**?',opts:[`(${i+1})`,...[0,1,2].filter(j=>j!==i).map(j=>`(${j+1})`)],sai:['','Hai đáy cùng một phía sẽ chồng lên nhau, hoặc thiếu mặt bên.','Hai đáy cùng một phía sẽ chồng lên nhau, hoặc thiếu mặt bên.'],khen:'Đúng!',ly:QT}};
const sinhDem=()=>{const tu=pick([0,1]),c=pick([0,1]);return dien([[c?'Số hình chữ nhật = [0]':'Số hình đáy = [0]']],[c?(tu?4:3):2],{hoi:`Hình khai triển của lăng trụ đứng ${tu?'tứ giác':'tam giác'} có bao nhiêu ${c?'hình chữ nhật (mặt bên)':'hình đáy'}?`,kiem:kSo(c?(tu?4:3):2,[],c?'Mỗi cạnh đáy cho một mặt bên.':'Có đáy trên và đáy dưới.'),khen:'Đúng!',ly:QT})};
const sinhKhop=()=>{const a=R(3,8),b=R(3,8),c=R(3,8),h=R(5,12);return{loai:'chon',hoi:`Hình khai triển gồm ba hình chữ nhật ${a} × ${h}, ${b} × ${h}, ${c} × ${h} (cm). Hai tam giác đáy phải có ba cạnh dài bao nhiêu?`,opts:[`${a} cm, ${b} cm, ${c} cm`,`${h} cm, ${h} cm, ${h} cm`,`${a} cm, ${h} cm, ${c} cm`].filter((x,i,A)=>A.indexOf(x)===i),sai:['',`${h} cm là chiều cao.`,`${h} cm là chiều cao.`],khen:'Đúng!',ly:'Mỗi cạnh tam giác khớp với một cạnh đáy của một mặt bên.'}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: lăng trụ đứng tam giác có mấy mặt bên?',opts:['3','2','5'],sai:['','Đếm lại.','5 là tổng số mặt.'],khen:'Đúng!',ly:'3 mặt bên.'})},
 {pha:1,f:()=>({loai:'chon',hinh:baNetLT([0,1,2]),hoi:'Hình (1): 3 hình chữ nhật và 2 tam giác. Khi gấp, hai tam giác thành gì?',opts:['Hai mặt đáy','Hai mặt bên','Hai cạnh'],sai:['','Mặt bên là hình chữ nhật.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:baNetLT([0,1,2]),hoi:'Hình (2) có hai tam giác cùng ở phía trên. Gấp được lăng trụ không?',opts:['Không, hai đáy chồng một phía','Có','Có, nếu gấp ngược'],sai:['','Một đáy phải ở dưới.','Không gấp được.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Hai tam giác đáy phải nằm ở',' dải hình chữ nhật.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['hai phía','cùng một phía','bên trong'],sai:['','Sẽ chồng nhau.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhChon},
 {pha:4,f:sinhDem},
 {pha:4,f:sinhChon},
 {pha:4,f:sinhKhop},
 {pha:4,f:sinhDem},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Đếm: đáy có n cạnh thì cần',' hình chữ nhật.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['n','2','n + 2'],sai:['','2 là số đáy.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhChon},{pha:5,f:sinhKhop}];
const SAO=[{pha:6,f:sinhChon},{pha:6,f:sinhDem},{pha:6,f:sinhKhop},{pha:6,f:sinhChon}];
