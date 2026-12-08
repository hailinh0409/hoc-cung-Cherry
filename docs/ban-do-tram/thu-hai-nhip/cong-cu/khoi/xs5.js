const QT='So sánh xác suất: biến cố có **xác suất lớn hơn** thì **dễ xảy ra hơn**. Xếp các biến cố theo khả năng xảy ra: đổi xác suất về cùng dạng (phân số cùng mẫu hoặc số thập phân) rồi so sánh.';
const sinhXep=()=>{const n=pick([8,10,12]),L=mix([1,2,3,4,5,6,7].filter(x=>x<n)).slice(0,3),T=['đỏ','xanh','vàng'];if(L[0]+L[1]+L[2]>n)return sinhXep();const i=L.indexOf(Math.max(...L));return{loai:'chon',hoi:`Hộp có ${n} bi cùng cỡ: ${L.map((v,j)=>v+' bi '+T[j]).join(', ')}${n-L[0]-L[1]-L[2]>0?', còn lại bi trắng':''}. Màu nào có xác suất rút được lớn nhất (trong ba màu đỏ, xanh, vàng)?`,opts:[T[i],...T.filter((_,j)=>j!==i)],sai:['','So sánh {'+L[i]+'/'+n+'} với các phân số khác.','So sánh {'+L[i]+'/'+n+'} với các phân số khác.'],khen:'Đúng!',ly:`Xác suất ${T[i]}: {${L[i]}/${n}}.`}};
const sinhSoSanh=()=>{const P=pick([['{1/4}','0,3','{1/4} < 0,3'],['{2/5}','0,35','{2/5} > 0,35'],['{3/10}','{1/3}','{3/10} < {1/3}'],['0,5','{1/2}','bằng nhau']]),k=P[2].includes('<')?1:P[2].includes('>')?0:2;return{loai:'chon',hoi:`Biến cố A có xác suất ${P[0]}, biến cố B có xác suất ${P[1]}. Biến cố nào dễ xảy ra hơn?`,opts:[['A','B','Như nhau'][k],...['A','B','Như nhau'].filter((_,j)=>j!==k)],sai:['','Đổi về cùng dạng rồi so sánh.','Đổi về cùng dạng rồi so sánh.'],khen:'Đúng!',ly:P[2]+'.'}};
const sinhXX=()=>({loai:'chon',hoi:'Gieo xúc xắc. Xếp các biến cố theo xác suất tăng dần: A "được số 6", B "được số chẵn", C "được số nhỏ hơn 6".',opts:['A, B, C','C, B, A','B, A, C'],sai:['','Đó là giảm dần.','A ({1/6}) nhỏ hơn B ({3/6}).'],khen:'Đúng! {1/6} < {3/6} < {5/6}.',ly:QT});
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: xác suất của biến cố chắc chắn là?',opts:['1','0','{1/2}'],sai:['','0 là không thể.','Không phải.'],khen:'Đúng!',ly:'1.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'Vòng quay 10 ô: 6 ô đỏ, 3 ô xanh, 1 ô vàng. Xác suất kim dừng ô đỏ {6/10}, ô xanh {3/10}. Màu nào dễ hơn?',opts:['Đỏ','Xanh','Như nhau'],sai:['','{3/10} < {6/10}.','Khác nhau.'],khen:'Đúng! Xác suất lớn hơn thì dễ xảy ra hơn.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'Xác suất ô vàng {1/10} so với ô xanh {3/10}?',opts:['Nhỏ hơn: khó xảy ra hơn','Lớn hơn','Bằng'],sai:['','1 < 3 (cùng mẫu).','Khác nhau.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Xác suất càng',' thì biến cố càng dễ xảy ra.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['lớn','nhỏ','gần 0'],sai:['','Ngược lại.','Gần 0 là khó xảy ra.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhXX},
 {pha:4,f:sinhXep},
 {pha:4,f:sinhSoSanh},
 {pha:4,f:sinhXep},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh so sánh {1/3} và {1/4}: "{1/4} lớn hơn vì 4 > 3". Minh sai ở đâu?',opts:['Cùng tử, mẫu lớn hơn thì phân số nhỏ hơn: {1/3} > {1/4}','Minh đúng','Bằng nhau'],sai:['','Chia cho nhiều phần thì mỗi phần nhỏ hơn.','Khác nhau.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['So sánh xác suất: đổi về cùng',' trước.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['mẫu số (hoặc số thập phân)','tử số lớn','màu'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhXep},{pha:5,f:sinhSoSanh}];
const SAO=[{pha:6,f:sinhXep},{pha:6,f:sinhSoSanh},{pha:6,f:sinhXX},{pha:6,f:sinhSoSanh}];
