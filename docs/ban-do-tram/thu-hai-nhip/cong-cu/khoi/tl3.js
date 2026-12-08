const QT='Từ a · d = b · c (các số khác 0) lập được **bốn** tỉ lệ thức: {a/b} = {c/d}; {a/c} = {b/d}; {d/b} = {c/a}; {d/c} = {b/a}. Mẹo: hai số của **cùng một tích** không đứng cùng một tỉ số ở hai vị trí tử–mẫu cùng bên.';
const sinhDung=()=>{let a,b,c,d;do{[a,b,c,d]=[R(2,9),R(2,9),R(2,9),R(2,9)]}while(a*d!==b*c||a===b||a===c);return{a,b,c,d}};
const bo=()=>{const L=[[2,3,1,6],[2,6,3,4],[3,4,2,6],[4,5,2,10],[3,8,4,6],[2,9,3,6]],[a,d,b,c]=pick(L);return{a,b,c,d}};
const sinhChon=()=>{const {a,b,c,d}=bo();return{loai:'chon',hoi:`Từ ${a} · ${d} = ${b} · ${c}, tỉ lệ thức nào đúng?`,opts:[pick([`{${a}/${b}} = {${c}/${d}}`,`{${a}/${c}} = {${b}/${d}}`,`{${d}/${b}} = {${c}/${a}}`]),`{${a}/${d}} = {${b}/${c}}`,`{${b}/${a}} = {${c}/${d}}`],sai:['','Nhân chéo thử: tích chéo phải ra '+a+'·'+d+'.','Nhân chéo thử: tích chéo phải ra '+a+'·'+d+'.'],khen:'Đúng!',ly:QT}};
const sinhDem=()=>dien([['Số tỉ lệ thức: [0]']],[4],{hoi:'Từ một đẳng thức a · d = b · c (các số khác 0, khác nhau) lập được bao nhiêu tỉ lệ thức?',kiem:kSo(4,[[2,'Còn đổi chỗ tử và mẫu.']]),khen:'Đúng!',ly:QT});
const sinhSai=()=>{const {a,b,c,d}=bo(),L=[`{${a}/${b}} = {${c}/${d}}`,`{${a}/${c}} = {${b}/${d}}`,`{${d}/${b}} = {${c}/${a}}`,`{${d}/${c}} = {${b}/${a}}`],i=R(0,3);L[i]=[`{${b}/${a}} = {${c}/${d}}`,`{${c}/${a}} = {${b}/${d}}`,`{${b}/${d}} = {${c}/${a}}`,`{${c}/${d}} = {${b}/${a}}`][i];
 return{loai:'chu',chu:L,dung:i,sai:L.map((x,j)=>j===i?'':'Dòng này đúng. Tìm dòng sai.'),hoi:`Từ ${a} · ${d} = ${b} · ${c}, bạn An lập bốn tỉ lệ thức. Chạm vào dòng sai.`,khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: từ {a/b} = {c/d} suy ra?',opts:['a · d = b · c','a · b = c · d','a + d = b + c'],sai:['','Nhân chéo.','Không cộng.'],khen:'Đúng! Hôm nay đi ngược lại.',ly:'a·d = b·c.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Biết 2 · 6 = 3 · 4. Chia cả hai vế cho 3 · 6, được tỉ lệ thức nào?',opts:['{2/3} = {4/6}','{2/6} = {3/4}','{3/2} = {4/6}'],sai:['','Thử nhân chéo: 2·4 khác 6·3.','Nhân chéo: 3·6 khác 2·4.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'Từ {2/3} = {4/6}, đổi chỗ 3 và 4 được {2/4} = {3/6}. Có đúng không?',opts:['Đúng: tích chéo vẫn là 2·6 = 4·3','Sai'],sai:['','Kiểm tra tích chéo.'],khen:'Đúng! Đổi chỗ hai số ở giữa (hoặc hai số ở đầu) vẫn được tỉ lệ thức.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Từ a·d = b·c lập được',' tỉ lệ thức.'],hoi:'Gọi tên số lượng. Điền chỗ trống.',opts:['bốn','hai','một'],sai:['','Còn nữa.','Còn nữa.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hoi:'Cherry: "a, d ở một tích thì làm **hai đầu**; b, c làm **hai số giữa**". Với 4 · 5 = 2 · 10, tỉ lệ thức nào đúng?',opts:['{4/2} = {10/5}','{4/5} = {2/10}','{4/10} = {5/2}'],sai:['','4 và 5 cùng một tích, không nằm cùng tỉ số.','Tích chéo 4·2 khác 10·5.'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhChon},
 {pha:4,f:sinhSai},
 {pha:4,f:sinhDem},
 {pha:4,f:()=>({loai:'chon',hoi:'Từ 3 · 8 = 4 · 6, Minh viết {3/8} = {4/6}. Minh sai ở đâu?',opts:['3 và 8 cùng một tích, không đứng cùng một tỉ số','Không sai','Phải viết {3/4} = {8/6}'],sai:['','Tích chéo 3·6 khác 8·4.','Thử nhân chéo: 3·6 khác 4·8.'],khen:'Đúng! Ví dụ đúng: {3/4} = {6/8}.',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Lập xong, kiểm tra lại bằng',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['tích chéo','máy tính','đo'],sai:['','Không cần.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhChon},{pha:5,f:sinhSai}];
const SAO=[{pha:6,f:sinhChon},{pha:6,f:sinhSai},{pha:6,f:sinhChon},{pha:6,f:sinhDem}];
