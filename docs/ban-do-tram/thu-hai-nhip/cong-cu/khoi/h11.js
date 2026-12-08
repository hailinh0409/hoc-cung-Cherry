const QT='Định lí thường phát biểu dạng "**Nếu** … **thì** …". Phần sau "nếu" là **giả thiết** (GT): điều đã cho. Phần sau "thì" là **kết luận** (KL): điều phải chứng minh. Viết GT, KL bằng kí hiệu theo hình vẽ.';
const DL=[{c:'Nếu hai góc đối đỉnh thì chúng bằng nhau.',gt:'Hai góc đối đỉnh',kl:'Hai góc đó bằng nhau'},
 {c:'Nếu hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì chúng song song.',gt:'a ⊥ c, b ⊥ c (a, b phân biệt)',kl:'a ∥ b'},
 {c:'Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc so le trong bằng nhau.',gt:'a ∥ b, c cắt a và b',kl:'Hai góc so le trong bằng nhau'},
 {c:'Nếu Ot là tia phân giác của «xOy» thì «xOt» = «xOy» : 2.',gt:'Ot là tia phân giác của «xOy»',kl:'«xOt» = «xOy» : 2'},
 {c:'Nếu hai góc kề bù thì tổng của chúng bằng 180°.',gt:'Hai góc kề bù',kl:'Tổng hai góc bằng 180°'},
 {c:'Nếu a ∥ c và b ∥ c thì a ∥ b.',gt:'a ∥ c, b ∥ c',kl:'a ∥ b'}];
const sinhGT=()=>{const d=pick(DL),k=Math.random()<.5;return{loai:'chon',hoi:`"${d.c}" Đâu là **${k?'giả thiết':'kết luận'}**?`,opts:k?[d.gt,d.kl]:[d.kl,d.gt],sai:['',k?'Đó là phần sau chữ "thì": kết luận.':'Đó là phần sau chữ "nếu": giả thiết.'],khen:'Đúng!',ly:`GT: ${d.gt}. KL: ${d.kl}.`}};
const sinhNeu=()=>{const L=[['Hai góc đối đỉnh thì bằng nhau.','Nếu hai góc đối đỉnh thì hai góc đó bằng nhau.','Nếu hai góc bằng nhau thì chúng đối đỉnh.'],['Hai góc kề bù có tổng 180°.','Nếu hai góc kề bù thì tổng của chúng bằng 180°.','Nếu tổng hai góc bằng 180° thì chúng kề bù.'],['Tia phân giác chia góc thành hai góc bằng nhau.','Nếu Ot là tia phân giác của «xOy» thì «xOt» = «tOy».','Nếu «xOt» = «tOy» thì Ot nằm ngoài «xOy».']];const [a,b,c]=pick(L);
 return{loai:'chon',hoi:`Viết dưới dạng "Nếu … thì …": ${a}`,opts:[b,c],sai:['','Đảo ngược giả thiết và kết luận rồi; câu đó còn sai nữa.'],khen:'Đúng!',ly:QT}};
const sinhKH=()=>{const t=pick([0,1]);return t?{loai:'chon',hinh:svgH(dt([150,60],0,130)+dt([150,140],0,130)+dt([150,100],90,90)+vuong([150,60],270)+vuong([150,140],0)+chu([288,48],'a')+chu([288,128],'b')+chu([162,14],'c'),190),hoi:'Theo hình, viết GT, KL của: "Hai đường thẳng cùng vuông góc với đường thứ ba thì song song".',opts:['GT: a ⊥ c, b ⊥ c;  KL: a ∥ b','GT: a ∥ b;  KL: a ⊥ c, b ⊥ c','GT: a ⊥ b;  KL: a ∥ c'],sai:['','Đảo ngược rồi.','Sai kí hiệu theo hình.'],khen:'Đúng!',ly:'GT: a ⊥ c, b ⊥ c. KL: a ∥ b.'}:
 {loai:'chon',hoi:'Viết GT, KL của: "Hai góc đối đỉnh «xOy» và «x′Oy′» thì bằng nhau".',opts:['GT: «xOy» và «x′Oy′» đối đỉnh;  KL: «xOy» = «x′Oy′»','GT: «xOy» = «x′Oy′»;  KL: hai góc đối đỉnh','GT: «xOy» + «x′Oy′» = 180°;  KL: đối đỉnh'],sai:['','Đảo ngược rồi.','Đó là kề bù, không liên quan.'],khen:'Đúng!',ly:'GT: hai góc đối đỉnh. KL: bằng nhau.'}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại tính chất: "Hai góc đối đỉnh thì…"',opts:['bằng nhau','bù nhau','phụ nhau'],sai:['','Bù nhau là kề bù.','Không phải.'],khen:'Đúng! Câu này là một **định lí**: một khẳng định đúng, được suy ra bằng lập luận.',ly:'Hai góc đối đỉnh thì bằng nhau.'})},
 {pha:1,f:()=>({loai:'chon',hoi:'"Nếu hai góc đối đỉnh thì chúng bằng nhau." Phần nào là điều **đã cho**?',opts:['Hai góc đối đỉnh','Chúng bằng nhau'],sai:['','Đó là điều cần suy ra.'],khen:'Đúng! Phần sau "nếu" gọi là **giả thiết** (GT).',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'Còn phần sau chữ "thì"?',opts:['Điều phải chứng minh: kết luận','Điều đã cho','Hình vẽ'],sai:['','Điều đã cho là giả thiết.','Không phải.'],khen:'Đúng! Gọi là **kết luận** (KL).',ly:QT})},
 {pha:1,f:sinhNeu},
 {pha:2,f:()=>({loai:'meo',mau:['Trong "Nếu A thì B": A là giả thiết, B là',' .'],hoi:'Gọi tên. Điền chỗ trống.',opts:['kết luận','giả thiết','định nghĩa'],sai:['','A mới là giả thiết.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hoi:'Cherry đổi "Nếu a ∥ c và b ∥ c thì a ∥ b" thành bảng. Cậu chọn bảng đúng.',opts:['GT: a ∥ c, b ∥ c;  KL: a ∥ b','GT: a ∥ b;  KL: a ∥ c, b ∥ c'],sai:['','Đảo ngược rồi.'],khen:'Đúng!',ly:'GT: a ∥ c, b ∥ c. KL: a ∥ b.'})},
 {pha:4,f:sinhGT},
 {pha:4,f:sinhKH},
 {pha:4,f:()=>({loai:'chon',hoi:'Bạn Minh ghi cho định lí "Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc đồng vị bằng nhau": GT: hai góc đồng vị bằng nhau; KL: a ∥ b. Minh sai ở đâu?',opts:['Đảo ngược GT và KL','Thiếu hình','Minh đúng'],sai:['','Lỗi chính không phải ở hình.','GT phải là a ∥ b.'],khen:'Đúng!',ly:'GT: a ∥ b, c cắt a, b. KL: đồng vị bằng nhau.'})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Tìm chữ "thì": phần',' nó là kết luận.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['đứng sau','đứng trước','chứa'],sai:['','Phần đứng trước là giả thiết.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhGT},{pha:5,f:sinhKH}];
const SAO=[{pha:6,f:sinhGT},{pha:6,f:sinhKH},{pha:6,f:sinhNeu},{pha:6,f:sinhGT}];
