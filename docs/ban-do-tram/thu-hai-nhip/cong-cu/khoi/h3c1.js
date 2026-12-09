const QT='**Bất đẳng thức tam giác**: trong một tam giác, mỗi cạnh nhỏ hơn tổng hai cạnh kia. Ba đoạn lập được tam giác khi **tổng hai đoạn nhỏ lớn hơn đoạn lớn nhất**.';
const bo=ok=>{for(;;){const a=R(2,9),b=R(a+1,12),c=ok?R(b+1,a+b-1):a+b+R(0,4);if(c>=b&&c<=20)return[a,b,c]}};
const sinhKT=()=>{const ok=pick([1,0,0]),[a,b,c]=bo(ok),L=mix([a,b,c]).map(String).join(' cm, ')+' cm';
 const opts=ok?[`Có, vì ${a} + ${b} > ${c}`,`Không, vì ${c} > ${b}`,`Không, vì ${c} > ${a}`]:[`Không, vì ${a} + ${b} ${a+b===c?'=':'<'} ${c}`,`Có, vì ${b} + ${c} > ${a}`,`Có, vì ${c} > ${b}`];
 return{loai:'chon',hoi:`Ba đoạn ${L} có lập thành một tam giác không?`,opts,sai:['','Phải xét tổng hai đoạn **nhỏ** với đoạn lớn nhất.','Phải xét tổng hai đoạn **nhỏ** với đoạn lớn nhất.'],khen:'Đúng!',ly:QT}};
const sinhBo=()=>{const t=bo(1),s1=bo(0),s2=bo(0),f=x=>x.join(' cm; ')+' cm';const o=[f(t),f(s1),f(s2)];if(new Set(o).size<3)return sinhBo();
 return{loai:'chon',hoi:'Bộ ba độ dài nào lập được tam giác?',opts:o,sai:['',`${s1[0]} + ${s1[1]} không lớn hơn ${s1[2]}.`,`${s2[0]} + ${s2[1]} không lớn hơn ${s2[2]}.`],khen:'Đúng!',ly:QT}};
const sinhTong=()=>{const [a,b,c]=bo(1);return dien([[`${a} + ${b} = [0]`],[`Vậy ${a} + ${b} > ${c}: lập được tam giác.`,1]],[a+b],{hoi:`Kiểm tra ba đoạn ${a} cm, ${b} cm, ${c} cm. Cộng hai đoạn nhỏ.`,kiem:kSo(a+b,[]),khen:'Đúng!',ly:QT})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hinh:motTG({ten:'ABC'}).hinh,hoi:'Nhớ lại: đi từ B đến C, đi thẳng hay vòng qua A thì ngắn hơn?',opts:['Đi thẳng BC','Vòng qua A','Bằng nhau'],sai:['','Đoạn thẳng là đường ngắn nhất.','Không bằng.'],khen:'Đúng! BC < BA + AC.',ly:'Đi thẳng ngắn nhất.'})},
 {pha:1,f:()=>({loai:'chon',hinh:MH.que([3,4,8]),hoi:'Ba que dài 3 cm, 4 cm, 8 cm. Ghép được tam giác không?',opts:['Không, vì 3 + 4 < 8','Có','Có, vì 8 > 4'],sai:['','Hai que ngắn nối lại vẫn không với tới.','Phải so tổng hai que ngắn.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:MH.que([4,5,7]),hoi:'Còn 4 cm, 5 cm, 7 cm thì sao?',opts:['Có, vì 4 + 5 > 7','Không, vì 7 > 5','Không, vì 4 < 5'],sai:['','Đủ điều kiện rồi.','Không phải lí do.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Trong tam giác, mỗi cạnh',' tổng hai cạnh kia.'],hoi:'Gọi tên quan hệ. Điền chỗ trống.',opts:['nhỏ hơn','lớn hơn','bằng'],sai:['','Ngược lại.','Không bằng.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhTong},
 {pha:4,f:sinhKT},
 {pha:4,f:sinhBo},
 {pha:4,f:sinhKT},
 {pha:4,f:()=>({loai:'chon',hoi:'Ba đoạn 5 cm, 6 cm, 11 cm. Vì 5 + 6 = 11, ba đoạn này?',opts:['Không lập được tam giác','Lập được tam giác','Lập được tam giác vuông'],sai:['','Tổng phải **lớn hơn**, bằng thì ba đầu nằm thẳng hàng.','Không phải.'],khen:'Đúng! Bằng nhau thì nằm trên một đường thẳng.',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Chỉ cần kiểm tra: tổng hai đoạn nhỏ',' đoạn lớn nhất.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['lớn hơn','nhỏ hơn','bằng'],sai:['','Ngược lại.','Bằng thì không được.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhKT},{pha:5,f:sinhBo}];
const SAO=[{pha:6,f:sinhKT},{pha:6,f:sinhBo},{pha:6,f:sinhKT},{pha:6,f:sinhBo}];
