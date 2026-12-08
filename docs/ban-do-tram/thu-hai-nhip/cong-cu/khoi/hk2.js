const QT='Hình khai triển của hình lập phương gồm **6 hình vuông** nối nhau. Không gấp được nếu có **khối 2 × 2**, có 5 ô thẳng hàng, hoặc hai ô cùng gấp vào một mặt.';
const sinhChon=()=>{const d=pick(NETD),s=mix(NETS).slice(0,2),o=mix([0,1,2]),L=[];o.forEach((x,i)=>L[i]=x===0?d:s[x-1]);const i=o.indexOf(0);
 return{loai:'chon',hinh:baNet(L),hoi:'Hình nào gấp được thành **hình lập phương**?',opts:[`(${i+1})`,...[0,1,2].filter(j=>j!==i).map(j=>`(${j+1})`)],sai:['','Hình này có hai mặt chồng lên nhau khi gấp.','Hình này có hai mặt chồng lên nhau khi gấp.'],khen:'Đúng!',ly:QT}};
const sinhSai=()=>{const s=pick(NETS),d=mix(NETD).slice(0,2),o=mix([0,1,2]),L=[];o.forEach((x,i)=>L[i]=x===0?s:d[x-1]);const i=o.indexOf(0);
 return{loai:'chon',hinh:baNet(L),hoi:'Hình nào **không** gấp được thành hình lập phương?',opts:[`(${i+1})`,...[0,1,2].filter(j=>j!==i).map(j=>`(${j+1})`)],sai:['','Hình này gấp được.','Hình này gấp được.'],khen:'Đúng!',ly:QT}};
const sinhHop=()=>{const a=R(3,9),b=R(2,a-1)+0,h=R(2,8);return{loai:'chon',hoi:`Muốn gấp hộp chữ nhật kích thước ${a} cm × ${b} cm × ${h} cm, hình khai triển cần mấy hình chữ nhật ${a} cm × ${b} cm?`,opts:['2','1','4'],sai:['','Có hai mặt đáy.','Chỉ hai mặt có kích thước đó.'],khen:'Đúng!',ly:'Các mặt đối diện bằng nhau: 2 mặt mỗi loại.'}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: hình lập phương có mấy mặt?',opts:['6','4','8'],sai:['','Thiếu hai mặt đáy.','8 là số đỉnh.'],khen:'Đúng!',ly:'6 mặt vuông.'})},
 {pha:1,f:()=>({loai:'chon',hinh:baNet([NETD[0],NETS[1],NETS[0]]),hoi:'Cắt mở một hộp hình lập phương rồi trải phẳng được hình (1). Hình (1) có mấy ô vuông?',opts:['6','5','8'],sai:['','Đếm lại.','Đếm lại.'],khen:'Đúng! Mỗi ô là một mặt.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:baNet([NETD[0],NETS[1],NETS[0]]),hoi:'Hình (2) có khối 2 × 2 (bốn ô thành hình vuông lớn). Gấp thử: có được hình lập phương không?',opts:['Không, có mặt bị chồng','Có','Có, nếu gấp ngược'],sai:['','Bốn ô quanh một đỉnh không gấp kín được.','Gấp kiểu nào cũng chồng.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Hình khai triển của hình lập phương có',' ô vuông.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['6','4','8'],sai:['','Thiếu.','Thừa.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhChon},
 {pha:4,f:sinhSai},
 {pha:4,f:sinhChon},
 {pha:4,f:sinhHop},
 {pha:4,f:sinhSai},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Thấy khối 2 × 2 hoặc 5 ô',' là biết không gấp được.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['thẳng hàng','màu khác','to hơn'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhChon},{pha:5,f:sinhSai}];
const SAO=[{pha:6,f:sinhChon},{pha:6,f:sinhSai},{pha:6,f:sinhHop},{pha:6,f:sinhChon}];
