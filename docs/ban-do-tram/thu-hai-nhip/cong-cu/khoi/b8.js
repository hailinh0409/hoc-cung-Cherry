const QT='Số hữu tỉ và số vô tỉ gọi chung là **số thực**, tập hợp kí hiệu ℝ. Mỗi số tự nhiên là số nguyên, mỗi số nguyên là số hữu tỉ, mỗi số hữu tỉ là số thực. Mỗi số thực hoặc là số hữu tỉ, hoặc là số vô tỉ.';
const LOAI=['ℕ','ℤ nhưng không thuộc ℕ','ℚ nhưng không thuộc ℤ','Số vô tỉ'];
const SO=[()=>{const n=R(0,30);return[pick([String(n),`√${n*n}`]),0]},
 ()=>{const n=R(1,30);return[pick([am(-n),`−√${n*n}`]),1]},
 ()=>{const q=pick([3,4,5,7,9]);let p=R(1,2*q);while(p%q===0||gcd(p,q)>1)p=R(1,2*q);const f=F(pick([1,-1])*p,q);return[pick([vt(f),gon(F(p,q)),tps(sach(R(1,99)/10+0.05))]),2]},
 ()=>{const n=pick([2,3,5,6,7,8,10,11,13,15]);return[pick([`√${n}`,`−√${n}`,'π',`${n} + √2`]),3]}];
const sinhPL=()=>{const k=R(0,3),[s]=SO[k]();return{loai:'chon',so:1,hoi:`Số ${s} thuộc nhóm nào?`,opts:[LOAI[k],...LOAI.filter((x,i)=>i!==k)],sai:['',...LOAI.filter((x,i)=>i!==k).map(()=>k===3?`${s} viết ra là số thập phân vô hạn không tuần hoàn.`:k===2?`${s} viết được thành phân số nhưng không phải số nguyên.`:k===1?`${s} là số nguyên âm.`:`${s} là số tự nhiên.`)],khen:'Đúng!',ly:QT}};
const sinhThuoc=()=>{const k=R(0,3),[s]=SO[k](),T=pick(['ℚ','ℤ','I','ℝ']),c=T==='ℝ'?true:T==='I'?k===3:T==='ℚ'?k<3:k<2;
 return{loai:'chon',so:1,hoi:`Chọn kí hiệu đúng: ${s} … ${T}`,opts:c?['∈','∉']:['∉','∈'],sai:['',T==='ℝ'?'Mọi số đều là số thực.':c?`${s} có thuộc ${T}.`:`${s} không thuộc ${T}.`],khen:'Đúng!',ly:QT}};
const sinhDem=()=>{const L=[];const ks=[];for(let i=0;i<5;i++){let k=R(0,3),[s]=SO[k]();while(L.includes(s)){k=R(0,3);[s]=SO[k]()}L.push(s);ks.push(k)}const n=ks.filter(k=>k===3).length;
 return dien([[`Các số: ${L.join(';  ')}`],['Số vô tỉ: [0] số']],[n],{hoi:'Đếm xem có **mấy** số vô tỉ.',kiem:kSo(n,[],'Số vô tỉ: căn của số không chính phương, π…; còn √ của số chính phương là số nguyên.'),khen:'Đúng!',ly:`Có ${n} số vô tỉ.`})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: câu nào đúng?',opts:['Mỗi số tự nhiên đều là số nguyên','Mỗi số nguyên đều là số tự nhiên','Mỗi số hữu tỉ đều là số nguyên'],sai:['','−1 là số nguyên nhưng không là số tự nhiên.','1/2 là số hữu tỉ nhưng không là số nguyên.'],khen:'Đúng! Giờ thêm số vô tỉ vào nữa.',ly:'Số tự nhiên là số nguyên, số nguyên là số hữu tỉ.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'√5 có thuộc ℚ không?',opts:['Không, √5 là số vô tỉ','Có','Có, vì √5 có dấu căn'],sai:['','√5 = 2,2360679…, không có chu kì.','Dấu căn không làm số thành hữu tỉ.'],khen:'Đúng! √5 ∉ ℚ. Nhưng √5 vẫn là một **số thực**.',ly:'√5 ∈ I, √5 ∈ ℝ.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'√64 thuộc nhóm nào?',opts:['ℕ (vì √64 = 8)','Số vô tỉ (vì có dấu căn)','Không phải số thực'],sai:['','√64 = 8 là số tự nhiên.','√64 = 8 là số thực.'],khen:'Đúng! Tính căn ra trước rồi mới xếp.',ly:'√64 = 8 ∈ ℕ.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Số thực gồm những số nào?',opts:['Số hữu tỉ và số vô tỉ','Chỉ số vô tỉ','Chỉ số hữu tỉ'],sai:['','Số hữu tỉ như {1/2} cũng là số thực.','Số vô tỉ như √2 cũng là số thực.'],khen:'Đúng! ℝ chứa tất cả.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Số hữu tỉ và số vô tỉ gọi chung là số',', kí hiệu ℝ.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['thực','nguyên','tự nhiên'],sai:['','Số nguyên chỉ là một phần nhỏ.','Số tự nhiên là tập nhỏ nhất.'],khen:'Đúng! Số tự nhiên, số nguyên, số hữu tỉ, số vô tỉ đều là số thực.',ly:QT})},
 {pha:3,f:()=>({loai:'chon',so:1,hoi:'Cherry xếp: −9 ∈ ℤ; {3/7} ∈ ℚ; √10 là số vô tỉ. Còn −√25 thuộc nhóm nào?',opts:[LOAI[1],LOAI[3],LOAI[2],LOAI[0]],sai:['','−√25 = −5, tính ra được số nguyên.','−5 là số nguyên.','−5 âm nên không thuộc ℕ.'],khen:'Đúng! −√25 = −5.',ly:'−√25 = −5 ∈ ℤ.'})},
 {pha:4,f:sinhPL},
 {pha:4,f:sinhThuoc},
 {pha:4,f:()=>({loai:'chon',hoi:'Bạn Minh nói: "√16 là số vô tỉ vì có dấu căn". Minh sai ở đâu?',opts:['√16 = 4 là số tự nhiên','√16 là số âm','Minh làm đúng'],sai:['','√16 = 4 ≥ 0.','Tính ra √16 = 4.'],khen:'Đúng! Có dấu căn chưa chắc là số vô tỉ.',ly:'√16 = 4 ∈ ℕ.'})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Gặp dấu căn, thử','trước rồi mới xếp loại.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['tính căn','bỏ dấu căn','nhân đôi'],sai:['','Bỏ dấu căn làm đổi giá trị.','Không nhân đôi.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhPL},{pha:5,f:sinhThuoc}];
const SAO=[{pha:6,f:sinhPL},{pha:6,f:sinhThuoc},{pha:6,f:sinhDem},{pha:6,f:sinhPL}];
