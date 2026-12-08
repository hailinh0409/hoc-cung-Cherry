const QT='Chia đa thức A cho đa thức B (B ≠ 0) được **thương Q** và **dư R**: **A = B · Q + R**, trong đó R = 0 hoặc bậc của R nhỏ hơn bậc của B. R = 0 thì A **chia hết** cho B.';
const sinhDu=()=>{const r=pick([1,2,-1,-2,3]),b=hs(),d=pick([1,2,3,-1,-2,4,5]),A=congDa(nhanDa([1,r],[1,b]),[d]);return dien([['Thương: x + [0]'],['Dư: [1]']],[b,d],{hoi:`Chia (${da(A)}) cho (${da([1,r])}). Tìm thương và dư.`,kiem:v=>v[0]==b&&v[1]==d?'':`Thương x ${b<0?'− '+(-b):'+ '+b}; dư là phần còn lại cuối cùng.`,khen:'Đúng!',ly:`${da(A)} = (${da([1,r])})(${da([1,b])}) ${d<0?'− '+(-d):'+ '+d}.`})};
const sinhHet=()=>{const r=pick([1,2,-1,-3]),b=hs(),d=pick([0,0,1,-2,3]),A=congDa(nhanDa([1,r],[1,b]),[d]);return{loai:'chon',hoi:`(${da(A)}) có chia hết cho (${da([1,r])}) không?`,opts:d===0?['Có (dư 0)','Không']:['Không (dư '+d+')','Có'],sai:['','Thực hiện phép chia và xem phần dư.'],khen:'Đúng!',ly:QT}};
const sinhTimA=()=>{const q=[1,hs()],B=[1,hs()],R0=R(1,5),A=congDa(nhanDa(B,q),[R0]);return{loai:'chon',hoi:`Chia A cho ${da(B)} được thương ${da(q)}, dư ${R0}. A = ?`,opts:[da(A),da(nhanDa(B,q)),da(congDa(nhanDa(B,q),[-R0]))],sai:['','Thiếu cộng dư.','Cộng dư, không trừ.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>dien([['Thương: [0]'],['Dư: [1]']],[3,2],{hoi:'Nhớ lại: 17 chia 5.',kiem:v=>v[0]==3&&v[1]==2?'':'17 = 5 · 3 + 2.',khen:'Đúng! 17 = 5 · 3 + 2.',ly:'Thương 3, dư 2.'})},
 {pha:1,f:()=>dien([['Dư: [0]']],[4],{hoi:'Chia (x² + 3x + 6) cho (x + 1): x² : x = x; trừ x(x + 1) còn 2x + 6; 2x : x = 2; trừ 2(x + 1) còn 4. Dư bao nhiêu?',kiem:kSo(4,[]),khen:'Đúng! Thương x + 2, dư 4. Dư 4 có bậc 0, nhỏ hơn bậc 1 của x + 1, nên dừng.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'Viết lại kết quả trên dưới dạng A = B · Q + R.',opts:['x² + 3x + 6 = (x + 1)(x + 2) + 4','x² + 3x + 6 = (x + 1) + (x + 2) · 4','x² + 3x + 6 = (x + 2) · 4'],sai:['','B nhân Q rồi cộng R.','Thiếu B.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['A = B · Q + R; dư R bằng 0 thì A',' cho B.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['chia hết','không chia hết','bằng'],sai:['','Ngược lại.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhTimA},
 {pha:4,f:sinhDu},
 {pha:4,f:sinhHet},
 {pha:4,f:sinhDu},
 {pha:4,f:()=>({loai:'chon',hoi:'Chia cho x − 2, Minh dừng khi còn dư 3x + 1. Minh sai ở đâu?',opts:['Dư 3x + 1 có bậc 1 bằng bậc số chia; phải chia tiếp','Không sai','Dư phải là 0'],sai:['','Dừng khi bậc dư nhỏ hơn bậc số chia.','Dư có thể khác 0.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Kiểm tra: tính B · Q + R xem có bằng',' không.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['A','0','B'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhDu},{pha:5,f:sinhHet}];
const SAO=[{pha:6,f:sinhDu},{pha:6,f:sinhTimA},{pha:6,f:sinhHet},{pha:6,f:sinhDu}];
