const QT='**Đơn thức một biến** là số, hoặc biến, hoặc tích của số với lũy thừa của biến (như 5, x, −3x², {1/2}x³). **Đa thức một biến** là tổng của các đơn thức một biến; mỗi đơn thức trong tổng gọi là một **hạng tử**.';
const DON=['3x²','−5x','7','x³','{1/2}x⁴','−y'],KDON=['x + 1','2x − 3','{1/x}','x² + x'];
const sinhDon=()=>{const k=pick([0,1]),s=k?pick(DON):pick(KDON);return{loai:'chon',hoi:`${s} có phải đơn thức một biến không?`,opts:k?['Có','Không']:['Không','Có'],sai:['',k?'Là tích của số với lũy thừa của biến (hoặc một số).':s==='{1/x}'?'Biến nằm ở mẫu.':'Đây là tổng của nhiều đơn thức.'],khen:'Đúng!',ly:QT}};
const sinhHT=()=>{const c=[hs(),hs(),hs(),hs()];c[R(1,3)]=0;const p=da(c),n=c.filter(a=>a!==0).length;return dien([['Số hạng tử: [0]']],[n],{hoi:`Đa thức ${p} có bao nhiêu hạng tử?`,kiem:kSo(n,[]),khen:'Đúng!',ly:'Đếm các đơn thức nối bằng dấu + hoặc −.'})};
const sinhChonHT=()=>{const c=[R(2,6),-R(1,5),R(1,9)],p=da(c);return{loai:'chon',hoi:`Các hạng tử của đa thức ${p} là?`,opts:[`${don(c[0],2)}; ${don(c[1],1)}; ${c[2]}`,`${don(c[0],2)}; ${don(-c[1],1)}; ${c[2]}`,`${c[0]}; ${c[1]}; ${c[2]}`],sai:['','Hạng tử mang theo **dấu** đứng trước nó.','Hạng tử gồm cả biến.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: x³ nghĩa là?',opts:['x · x · x','3x','x + x + x'],sai:['','Đó là 3 · x.','Đó là 3x.'],khen:'Đúng!',ly:'x·x·x.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Nhìn các biểu thức 4x², −x, 9, {2/3}x³. Mỗi biểu thức có dạng gì?',opts:['Một số, hoặc một số nhân với lũy thừa của x','Một tổng nhiều số hạng','Có x nằm ở mẫu'],sai:['','Không có dấu cộng, trừ giữa các phần.','Không có x ở mẫu.'],khen:'Đúng! Biểu thức như vậy gọi là **đơn thức một biến**.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'Cộng chúng lại: 4x² − x + 9. Biểu thức này gồm mấy đơn thức?',opts:['3','1','2'],sai:['','Đếm các phần nối bằng dấu + hoặc −.','Đếm lại: 4x², −x, 9.'],khen:'Đúng! Tổng của các đơn thức gọi là **đa thức một biến**; mỗi đơn thức trong tổng là một **hạng tử**.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Mỗi đơn thức trong đa thức gọi là một',' .'],hoi:'Gọi tên. Điền chỗ trống.',opts:['hạng tử','hệ số','biến'],sai:['','Hệ số là phần số.','Biến là chữ.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hoi:'Cherry tách đa thức 2x³ − 5x + 1 tại các dấu + và −, giữ dấu đi kèm. Các hạng tử?',opts:['2x³; −5x; 1','2x³; 5x; 1','2; 5; 1'],sai:['','Giữ dấu trừ.','Hạng tử có cả biến.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhDon},
 {pha:4,f:sinhHT},
 {pha:4,f:sinhChonHT},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói: "{3/x} là đơn thức vì có số và biến". Minh sai ở đâu?',opts:['Biến nằm ở mẫu nên không phải đơn thức','Minh đúng','Vì có phân số'],sai:['','Đơn thức không có biến ở mẫu.','{1/2}x vẫn là đơn thức.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Hạng tử luôn mang theo',' đứng trước nó.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['dấu','số 1','ngoặc'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhDon},{pha:5,f:sinhHT}];
const SAO=[{pha:6,f:sinhDon},{pha:6,f:sinhChonHT},{pha:6,f:sinhHT},{pha:6,f:sinhDon}];
