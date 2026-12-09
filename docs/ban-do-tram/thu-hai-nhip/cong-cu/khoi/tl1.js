const QT='**Tỉ lệ thức** là đẳng thức của hai tỉ số: {a/b} = {c/d}. Kiểm tra: rút gọn hai tỉ số rồi so sánh, hoặc xem **tích chéo** a·d và b·c có bằng nhau không.';
const cap=()=>{const a=R(1,6),b=R(2,9),k=R(2,5),m=R(2,6);if(a===b||k===m)return cap();return[a*k,b*k,a*m,b*m]};
const sinhCo=()=>{const co=Math.random()<.5,[a,b,c,d]=cap(),d2=co?d:d+pick([1,-1,2]);return{loai:'chon',hoi:`Hai tỉ số {${a}/${b}} và {${c}/${d2}} có lập thành tỉ lệ thức không?`,opts:co?['Có','Không']:['Không','Có'],sai:['',co?`Tích chéo: ${a}·${d2} = ${b}·${c} = ${a*d2}.`:`Tích chéo: ${a}·${d2} = ${a*d2} khác ${b}·${c} = ${b*c}.`],khen:'Đúng!',ly:`${a}·${d2} = ${a*d2}; ${b}·${c} = ${b*c}.`}};
const sinhChon=()=>{const [a,b,c,d]=cap(),sai1=[c,d+1],sai2=[d,c];return{loai:'chon',hoi:`Tỉ số nào lập được tỉ lệ thức với {${a}/${b}}?`,opts:[`{${c}/${d}}`,`{${sai1[0]}/${sai1[1]}}`,`{${sai2[0]}/${sai2[1]}}`],sai:['','Rút gọn thử xem.','Đảo ngược tỉ số thì khác.'],khen:'Đúng!',ly:`{${a}/${b}} = {${c}/${d}}.`}};
const sinhTich=()=>{const [a,b,c,d]=cap();return dien([[`${a} · ${d} = [0]`],[`${b} · ${c} = [1]`]],[a*d,b*c],{hoi:`Kiểm tra {${a}/${b}} = {${c}/${d}} bằng tích chéo.`,kiem:v=>v[0]==a*d&&v[1]==b*c?'':'Tính lại từng tích.',khen:'Đúng! Hai tích bằng nhau nên đây là tỉ lệ thức.',ly:QT})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: rút gọn {12/18} được?',opts:['{2/3}','{3/2}','{4/9}'],sai:['','Đảo ngược rồi.','Chia sai.'],khen:'Đúng!',ly:'Chia cả tử và mẫu cho 6.'})},
 {pha:1,f:()=>({loai:'chon',hinh:MH.cocCam(2,5,4,10),hoi:'Pha nước cam: 2 cốc nước cốt với 5 cốc nước, hoặc 4 cốc nước cốt với 10 cốc nước. Hai cách có đậm như nhau không?',opts:['Như nhau: {2/5} = {4/10}','Cách hai đậm hơn','Cách một đậm hơn'],sai:['','Gấp đôi cả hai thứ.','Gấp đôi cả hai thứ.'],khen:'Đúng! Đẳng thức {2/5} = {4/10} gọi là **tỉ lệ thức**.',ly:QT})},
 {pha:1,f:()=>dien([['2 · 10 = [0]'],['5 · 4 = [1]']],[20,20],{hoi:'Với {2/5} = {4/10}, tính hai tích chéo.',kiem:v=>v[0]==20&&v[1]==20?'':'Tính lại.',khen:'Đúng! Tích chéo bằng nhau.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Đẳng thức của hai tỉ số gọi là',' .'],hoi:'Gọi tên. Điền chỗ trống.',opts:['tỉ lệ thức','phân số','phương trình'],sai:['','Phân số là một tỉ số.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhTich},
 {pha:4,f:sinhCo},
 {pha:4,f:sinhChon},
 {pha:4,f:sinhCo},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói {3/4} = {4/3} là tỉ lệ thức vì "cùng có số 3 và 4". Minh sai ở đâu?',opts:['{3/4} khác {4/3}; tích chéo 9 khác 16','Minh đúng','Phải viết {3/3} = {4/4}'],sai:['','Kiểm tra tích chéo.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Kiểm tra nhanh tỉ lệ thức: so sánh hai',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['tích chéo','tổng','hiệu'],sai:['','Tổng không dùng được.','Hiệu không dùng được.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhCo},{pha:5,f:sinhChon}];
const SAO=[{pha:6,f:sinhCo},{pha:6,f:sinhChon},{pha:6,f:sinhTich},{pha:6,f:sinhCo}];
