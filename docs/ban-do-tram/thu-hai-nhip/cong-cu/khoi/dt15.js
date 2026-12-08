const QT='Chia đa thức cho đa thức theo cột (giống chia số): (1) sắp xếp hai đa thức theo lũy thừa giảm dần; (2) chia hạng tử bậc cao nhất của bị chia cho hạng tử bậc cao nhất của đa thức chia, được hạng tử đầu của thương; (3) nhân hạng tử đó với đa thức chia rồi **trừ**; (4) lặp lại với đa thức dư cho đến khi dư có bậc nhỏ hơn bậc của đa thức chia.';
const B=['Sắp xếp hai đa thức theo lũy thừa giảm dần','Chia hạng tử cao nhất cho hạng tử cao nhất','Nhân thương vừa tìm với đa thức chia rồi trừ','Lặp lại với phần dư đến khi bậc dư nhỏ hơn'];
const sinhThuTu=()=>({loai:'chon',hoi:'Chọn thứ tự đúng các bước chia đa thức theo cột.',opts:[B.join(' → '),[B[1],B[0],B[2],B[3]].join(' → '),[B[0],B[2],B[1],B[3]].join(' → ')],sai:['','Phải sắp xếp trước.','Phải chia trước khi nhân, trừ.'],khen:'Đúng!',ly:QT});
const sinhDau=()=>{const a=R(1,3),r=hs(),q=[a,hs(),hs()],p=nhanDa(q,[1,r]);return{loai:'chon',hoi:`Chia (${da(p)}) cho (${da([1,r])}). Hạng tử đầu tiên của thương là?`,opts:[don(a,2),don(a,3),don(p[1],1)],sai:['',`${don(p[0],3)} : x = ${don(a,2)}, trừ số mũ.`,'Chia hạng tử **cao nhất**.'],khen:'Đúng!',ly:`${don(p[0],3)} : x = ${don(a,2)}.`}};
const sinhBuoc=()=>{const r=pick([1,2,3,-1,-2]),b=hs(),p=nhanDa([1,b],[1,r]);return dien([[`(${da(p)}) : (${da([1,r])}) = x + [0]`]],[b],{hoi:`Thực hiện phép chia. (Bước 1: x² : x = x; nhân x(${da([1,r])}) rồi trừ.)`,kiem:kSo(b,[[-b,'Xem lại dấu khi trừ.']]),khen:'Đúng!',ly:`Thương x ${b<0?'− '+(-b):'+ '+b}, dư 0.`})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: (x² + 3x) : x = ?',opts:['x + 3','x² + 3','x + 3x'],sai:['','Chia cả x².','3x : x = 3.'],khen:'Đúng!',ly:'x + 3.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Chia 156 : 12 theo cột: lấy 15 : 12 được 1, nhân 1 · 12 = 12, trừ 15 − 12 = 3, hạ 6... Chia đa thức theo cột cũng: chia, nhân, trừ, lặp lại. Bước đầu tiên với (x² + 5x + 6) : (x + 2)?',opts:['x² : x = x','6 : 2 = 3','5x : x = 5'],sai:['','Bắt đầu từ bậc cao nhất.','Bắt đầu từ bậc cao nhất.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'Nhân x · (x + 2) = x² + 2x, lấy (x² + 5x + 6) − (x² + 2x) = ?',opts:['3x + 6','7x + 6','3x'],sai:['','Trừ, không cộng.','Hạ cả 6 xuống.'],khen:'Đúng! Tiếp: 3x : x = 3; 3(x + 2) = 3x + 6; dư 0. Thương x + 3.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Chia theo cột: chia → nhân →',' → lặp lại.'],hoi:'Gọi tên bước. Điền chỗ trống.',opts:['trừ','cộng','chia'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhThuTu},
 {pha:4,f:sinhDau},
 {pha:4,f:sinhBuoc},
 {pha:4,f:sinhThuTu},
 {pha:4,f:()=>({loai:'chon',hoi:'Chia (x² − 1) : (x − 1), Minh viết x² − 1 nhưng không chừa chỗ cho hạng tử bậc 1, nên đặt các hạng tử lệch cột. Sửa thế nào?',opts:['Viết x² + 0x − 1 để giữ chỗ cột x','Không cần','Bỏ −1'],sai:['','Lệch cột dễ trừ sai.','Không bỏ được.'],khen:'Đúng! Thương x + 1.',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Bậc thiếu trong đa thức bị chia: ghi hạng tử',' để giữ chỗ.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['hệ số 0','hệ số 1','âm'],sai:['','Sẽ làm sai đa thức.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhDau},{pha:5,f:sinhBuoc}];
const SAO=[{pha:6,f:sinhDau},{pha:6,f:sinhBuoc},{pha:6,f:sinhThuTu},{pha:6,f:sinhBuoc}];
