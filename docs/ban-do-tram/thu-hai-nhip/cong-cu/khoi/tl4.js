const QT='Tìm số chưa biết trong tỉ lệ thức: dùng tích chéo. Số ở **đầu** (hoặc **giữa**) bằng tích hai số kia chéo nhau chia cho số còn lại: từ {x/b} = {c/d} có x = {b·c/d}.';
const sinhX=()=>{const vt=R(0,3),b=R(2,9),k=R(2,5),a=R(1,8),T=[a,b,a*k,b*k],x=T[vt];const S=T.map((v,i)=>i===vt?'x':v);return dien([['x = [0]']],[x],{hoi:`Tìm x: {${S[0]}/${S[1]}} = {${S[2]}/${S[3]}}.`,kiem:kSo(x,[],'Nhân chéo hai số đã biết đối nhau, rồi chia cho số còn lại.'),khen:'Đúng!',ly:`x = ${x}.`})};
const sinhAm=()=>{const b=R(2,6),k=R(2,4),a=-R(1,7);return dien([['x = [0]']],[a*k],{hoi:`Tìm x: {${a}/${b}} = {x/${b*k}}.`,kiem:kSo(a*k,[[-a*k,'Xem lại dấu.']]),khen:'Đúng!',ly:`x = ${a} · ${b*k} : ${b} = ${a*k}.`})};
const sinhTT=()=>{const g=pick([[3,45000,5],[4,60000,7],[2,26000,5]]),v=g[1]/g[0]*g[2];return dien([['Giá tiền = [0] đồng']],[v],{hoi:`${g[0]} quyển vở giá ${g[1].toLocaleString('vi')} đồng. ${g[2]} quyển cùng loại giá bao nhiêu? (lập tỉ lệ thức {${g[0]}/${g[1]}} = {${g[2]}/x})`,kiem:kSo(v,[]),khen:'Đúng!',ly:`x = ${g[1]} · ${g[2]} : ${g[0]} = ${v}.`})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: {x/4} = {6/8} suy ra?',opts:['x · 8 = 4 · 6','x · 6 = 4 · 8','x · 4 = 6 · 8'],sai:['','x chéo với 8.','x chéo với 8.'],khen:'Đúng!',ly:'Nhân chéo.'})},
 {pha:1,f:()=>dien([['x = 4 · 6 : 8 = [0]']],[3],{hoi:'Từ x · 8 = 4 · 6, tìm x.',kiem:kSo(3,[[12,'Chia 24 cho 8.']]),khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>dien([['x = 5 · 12 : 4 = [0]']],[15],{hoi:'Khi x ở dưới: {4/5} = {12/x}. Tích chéo 4 · x = 5 · 12. Tìm x.',kiem:kSo(15,[]),khen:'Đúng! x ở đâu cũng làm như vậy.',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['x = tích hai số chéo nhau',' số còn lại.'],hoi:'Gọi tên cách tìm. Điền chỗ trống.',opts:['chia cho','nhân với','cộng với'],sai:['','Không phải.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>dien([['x = 9 · 4 : 6 = [0]']],[6],{hoi:'Cherry tìm x trong {9/x} = {6/4}: tích chéo 9 · 4 = x · 6.',kiem:kSo(6,[]),khen:'Đúng!',ly:QT})},
 {pha:4,f:sinhX},
 {pha:4,f:sinhAm},
 {pha:4,f:sinhTT},
 {pha:4,f:sinhX},
 {pha:4,f:()=>({loai:'chon',hoi:'Tìm x: {x/3} = {8/12}. Minh làm x = 3 · 12 : 8. Minh sai ở đâu?',opts:['Nhân nhầm cặp: x = 3 · 8 : 12 = 2','Không sai','x = 8 − 3'],sai:['','3 chéo với 8.','Không trừ.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Tìm xong, thay x vào và kiểm tra lại',' .'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['tích chéo','tổng','hình vẽ'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhX},{pha:5,f:sinhAm}];
const SAO=[{pha:6,f:sinhX},{pha:6,f:sinhTT},{pha:6,f:sinhAm},{pha:6,f:sinhX}];
