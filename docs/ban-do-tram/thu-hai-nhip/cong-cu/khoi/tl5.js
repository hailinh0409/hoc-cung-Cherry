const QT='**Dãy tỉ số bằng nhau:** {x/a} = {y/b} = {x+y/a+b} = {x−y/a−b} (khi các mẫu khác 0). Tìm hai số biết tổng x + y = S và {x/a} = {y/b}: mỗi tỉ số bằng {S/a+b}, rồi x = a · {S/a+b}, y = b · {S/a+b}.';
const sinhTong=()=>{const a=R(2,7),b=R(2,9),k=R(2,9);if(a===b)return sinhTong();const S=(a+b)*k;return dien([['x = [0]'],['y = [1]']],[a*k,b*k],{hoi:`Tìm x, y biết {x/${a}} = {y/${b}} và x + y = ${S}.`,kiem:v=>v[0]==a*k&&v[1]==b*k?'':v[0]==b*k?'Đổi chỗ rồi: x đi với '+a+'.':`Mỗi tỉ số bằng ${S} : ${a+b} = ${k}.`,khen:'Đúng!',ly:`Mỗi tỉ số = ${S} : ${a+b} = ${k}; x = ${a*k}, y = ${b*k}.`})};
const sinhHieu=()=>{const a=R(5,9),b=R(2,a-1),k=R(2,8),D=(a-b)*k;return dien([['x = [0]'],['y = [1]']],[a*k,b*k],{hoi:`Tìm x, y biết {x/${a}} = {y/${b}} và x − y = ${D}.`,kiem:v=>v[0]==a*k&&v[1]==b*k?'':`Mỗi tỉ số bằng ${D} : ${a-b} = ${k}.`,khen:'Đúng!',ly:`Mỗi tỉ số = ${D} : ${a-b} = ${k}.`})};
const sinhBai=()=>{const a=R(2,5),b=R(3,7),k=R(3,9);if(a===b)return sinhBai();const S=(a+b)*k;return dien([['Lớp 7A: [0] cây'],['Lớp 7B: [1] cây']],[a*k,b*k],{hoi:`Hai lớp 7A, 7B trồng tổng cộng ${S} cây, số cây tỉ lệ với ${a} và ${b}. Mỗi lớp trồng bao nhiêu cây?`,kiem:v=>v[0]==a*k&&v[1]==b*k?'':`Mỗi phần: ${S} : ${a+b} = ${k}.`,khen:'Đúng!',ly:`${S} : (${a} + ${b}) = ${k}; 7A: ${a*k}, 7B: ${b*k}.`})};
const DAY=[
 {pha:0,f:()=>dien([['x = [0]']],[6],{hoi:'Nhớ lại: tìm x trong {x/3} = {4/2}.',kiem:kSo(6,[]),khen:'Đúng!',ly:'x = 3 · 4 : 2 = 6.'})},
 {pha:1,f:()=>dien([['{2+6/3+9} = {8/12} = {[0]/3}']],[2],{hoi:'Có {2/3} = {6/9}. Cộng tử với tử, mẫu với mẫu: {2+6/3+9} = {8/12}. Rút gọn được {?/3}?',kiem:kSo(2,[]),khen:'Đúng! Vẫn bằng {2/3}: cộng tử, cộng mẫu vẫn giữ nguyên tỉ số.',ly:QT})},
 {pha:1,f:()=>dien([['Mỗi tỉ số = 40 : (3 + 5) = [0]']],[5],{hoi:'{x/3} = {y/5} và x + y = 40. Theo dãy tỉ số bằng nhau, {x/3} = {y/5} = {x+y/3+5}. Tính.',kiem:kSo(5,[[8,'Chia 40 cho 8.']]),khen:'Đúng! Vậy x = 15, y = 25.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['{x/a} = {y/b} = {x+y/',' }'],hoi:'Gọi tên tính chất. Điền mẫu số.',opts:['a+b','a·b','b−a'],sai:['','Cộng mẫu, không nhân.','Cộng thì cộng cả hai.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>dien([['x = [0]'],['y = [1]']],[12,20],{hoi:'Cherry: {x/3} = {y/5}, x + y = 32 → mỗi tỉ số = 32 : 8 = 4. Tính x, y.',kiem:v=>v[0]==12&&v[1]==20?'':'x = 3·4, y = 5·4.',khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhTong},
 {pha:4,f:sinhHieu},
 {pha:4,f:sinhBai},
 {pha:4,f:()=>({loai:'chon',hoi:'{x/2} = {y/3}, x + y = 20. Minh tính mỗi tỉ số = 20 : 6. Minh sai ở đâu?',opts:['Phải chia cho tổng 2 + 3 = 5, không phải tích','Không sai','Phải chia cho 3 − 2'],sai:['','Cộng mẫu.','Đó là khi biết hiệu.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Biết tổng thì chia cho tổng các mẫu; biết hiệu thì chia cho',' các mẫu.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['hiệu','tích','tổng'],sai:['','Không phải.','Đó là khi biết tổng.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhTong},{pha:5,f:sinhBai}];
const SAO=[{pha:6,f:sinhTong},{pha:6,f:sinhHieu},{pha:6,f:sinhBai},{pha:6,f:sinhTong}];
