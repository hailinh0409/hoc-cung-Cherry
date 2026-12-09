const QT='**Thu gọn** đa thức: cộng các hạng tử có **cùng lũy thừa** của biến (cộng hệ số, giữ nguyên phần biến). **Sắp xếp** theo lũy thừa **giảm dần** của biến: hạng tử bậc cao nhất đứng đầu, hạng tử tự do đứng cuối.';
const tron=c=>{const n=c.length-1,T=[];c.forEach((a,i)=>{if(a===0)return;const d=n-i;if(Math.random()<.5&&d>0){const b=pick([1,2,-1,-2].filter(z=>z!==a));T.push([b,d],[a-b,d])}else T.push([a,d])});return mix(T)};
const viet=T=>T.map(([a,d],i)=>{const t=don(Math.abs(a),d);return i===0?(a<0?'−'+t:t):(a<0?' − ':' + ')+t}).join('');
const sinhGon=()=>{const c=[R(1,4),hs(),hs(),hs()],T=tron(c),dung=da(c),s1=c.slice();s1[1]=-s1[1];const s2=c.slice();s2[3]+=1;return{loai:'chon',hoi:`Thu gọn và sắp xếp: ${viet(T)}.`,opts:[dung,da(s1),da(s2)].filter((x,i,A)=>A.indexOf(x)===i),sai:['','Cộng lại các hệ số cùng bậc, chú ý dấu.','Cộng lại các hệ số cùng bậc, chú ý dấu.'],khen:'Đúng!',ly:`${dung}.`}};
const sinhHS=()=>{const a=hs(),b=hs(),d=pick([1,2,3]);return dien([[`${viet([[a,d],[b,d]])} = [0]${'x'+MU(d)}`]],[a+b],{hoi:'Thu gọn hai hạng tử cùng bậc: điền hệ số.',kiem:kSo(a+b,[[a*b,'Cộng hệ số, không nhân.']]),khen:'Đúng!',ly:`${a} + ${ngS(b)} = ${a+b}.`})};
const sinhXep=()=>{const c=[R(1,5),hs(),hs(),R(1,9)],T=mix([[c[0],3],[c[1],2],[c[2],1],[c[3],0]]);if(T[0][1]===3||T[0][1]===0)return sinhXep();return{loai:'chon',hoi:`Sắp xếp theo lũy thừa giảm dần: ${viet(T)}.`,opts:[da(c),viet([[c[3],0],[c[2],1],[c[1],2],[c[0],3]]),viet(T)],sai:['','Đó là tăng dần.','Chưa sắp xếp.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: các hạng tử của 3x² − x + 2 là?',opts:['3x²; −x; 2','3x²; x; 2','3; 1; 2'],sai:['','Giữ dấu trừ.','Có cả biến.'],khen:'Đúng!',ly:'3x²; −x; 2.'})},
 {pha:1,f:()=>dien([['3x² + 5x² = [0]x²']],[8],{hinh:MH.taoCong(3,5),hoi:'3 quả táo cộng 5 quả táo là 8 quả táo. Tương tự 3x² + 5x² = ?',kiem:kSo(8,[[15,'Cộng, không nhân.']]),khen:'Đúng! Hai hạng tử **cùng bậc** cộng được.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'3x² + 5x có cộng thành 8x³ được không?',opts:['Không: khác bậc thì giữ nguyên','Được','Được, thành 8x²'],sai:['','x² và x khác nhau.','x² và x khác nhau.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'Viết 5 − 2x + x³ theo lũy thừa giảm dần.',opts:['x³ − 2x + 5','5 − 2x + x³','−2x + x³ + 5'],sai:['','Đó là tăng dần.','Chưa đúng thứ tự.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Sắp xếp đa thức theo lũy thừa',' của biến.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['giảm dần','ngẫu nhiên','theo hệ số'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hoi:'Cherry thu gọn 2x² + 3x − x² + 4 − 5x: gom x²: 2x² − x² = x²; gom x: 3x − 5x = −2x. Kết quả?',opts:['x² − 2x + 4','x² + 2x + 4','3x² − 2x + 4'],sai:['','3x − 5x = −2x.','2x² − x² = x².'],khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhGon},
 {pha:4,f:sinhHS},
 {pha:4,f:sinhXep},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh thu gọn 4x² − x² được 4. Minh sai ở đâu?',opts:['4x² − x² = 3x²: giữ phần biến, trừ hệ số','Không sai','Bằng 3'],sai:['','Phần biến x² giữ nguyên.','Thiếu x².'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Thu gọn xong, gạch dưới các hạng tử đã gom để không',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['sót','tô màu','vẽ'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhGon},{pha:5,f:sinhXep}];
const SAO=[{pha:6,f:sinhGon},{pha:6,f:sinhHS},{pha:6,f:sinhXep},{pha:6,f:sinhGon}];
