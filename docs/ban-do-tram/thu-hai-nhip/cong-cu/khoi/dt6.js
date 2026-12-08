const QT='Với đa thức đã thu gọn: **bậc** là số mũ cao nhất của biến; **hệ số cao nhất** là hệ số của hạng tử bậc cao nhất; **hệ số tự do** là hạng tử không chứa biến (bậc 0). Số khác 0 có bậc 0.';
const sinhBac=()=>{const n=R(2,5),c=[hs(),...Array(n).fill(0).map(()=>pick([0,hs()]))],p=da(c);return dien([['Bậc: [0]']],[n],{hoi:`Đa thức ${p} có bậc mấy?`,kiem:kSo(n,[[c.filter(a=>a!==0).length,'Đó là số hạng tử; bậc là số mũ lớn nhất.']]),khen:'Đúng!',ly:`Số mũ lớn nhất là ${n}.`})};
const sinhHSCN=()=>{const n=R(2,4),c=[hs(),...Array(n).fill(0).map(()=>hs())],T=mix(c.map((a,i)=>[a,n-i])),s=T.map(([a,d],i)=>{const t=don(Math.abs(a),d);return i===0?(a<0?'−'+t:t):(a<0?' − ':' + ')+t}).join('');
 return dien([['Hệ số cao nhất: [0]'],['Hệ số tự do: [1]']],[c[0],c[n]],{hoi:`Đa thức ${s}.`,kiem:v=>v[0]==c[0]&&v[1]==c[n]?'':v[0]==c[n]?'Đổi chỗ rồi.':'Tìm hạng tử có số mũ cao nhất và hạng tử không có biến; nhớ dấu.',khen:'Đúng!',ly:`Hệ số cao nhất ${c[0]}, hệ số tự do ${c[n]}.`})};
const sinhGon=()=>{const a=R(2,5);return dien([['Bậc: [0]']],[2],{hoi:`Đa thức ${a}x³ + x² − ${a}x³ + 3x − 1. Thu gọn rồi tìm bậc.`,kiem:kSo(2,[[3,`${a}x³ − ${a}x³ = 0, phải thu gọn trước.`]]),khen:'Đúng!',ly:'Thu gọn: x² + 3x − 1, bậc 2.'})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: thu gọn 2x² + 3x² = ?',opts:['5x²','5x⁴','6x²'],sai:['','Không cộng số mũ.','Cộng hệ số.'],khen:'Đúng!',ly:'5x².'})},
 {pha:1,f:()=>dien([['Bậc: [0]']],[3],{hoi:'Đa thức 4x³ − 2x² + x − 7. Số mũ lớn nhất của x là bao nhiêu?',kiem:kSo(3,[]),khen:'Đúng! Đó là **bậc** của đa thức.',ly:QT})},
 {pha:1,f:()=>dien([['Hệ số cao nhất: [0]'],['Hệ số tự do: [1]']],[4,-7],{hoi:'Cũng đa thức 4x³ − 2x² + x − 7: hệ số của x³ và hạng tử không có biến?',kiem:v=>v[0]==4&&v[1]==-7?'':'Nhớ dấu trừ của 7.',khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Số mũ cao nhất của biến trong đa thức thu gọn gọi là',' của đa thức.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['bậc','hệ số','hạng tử'],sai:['','Hệ số là phần số.','Hạng tử là từng đơn thức.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhGon},
 {pha:4,f:sinhBac},
 {pha:4,f:sinhHSCN},
 {pha:4,f:sinhBac},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói đa thức 5 − x² có hệ số cao nhất là 5. Minh sai ở đâu?',opts:['Hạng tử bậc cao nhất là −x², hệ số −1','Không sai','Hệ số là 2'],sai:['','5 là hệ số tự do.','2 là số mũ.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Tìm bậc: nhớ',' đa thức trước.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['thu gọn','tô màu','đảo ngược'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhBac},{pha:5,f:sinhHSCN}];
const SAO=[{pha:6,f:sinhBac},{pha:6,f:sinhHSCN},{pha:6,f:sinhGon},{pha:6,f:sinhHSCN}];
