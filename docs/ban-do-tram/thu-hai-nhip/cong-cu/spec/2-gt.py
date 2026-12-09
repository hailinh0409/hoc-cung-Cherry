them=r"""const sinhGhepGT=()=>{const P=mix([['|−3,5|','3,5'],['|{−2/7}|','{2/7}'],['|0|','0'],['|1,2|','1,2'],['|−√5|','√5'],['|−8|','8'],['|{3/4}|','{3/4}']]).slice(0,3),B=mix(P.map(x=>x[1]));
 return{loai:'khay',ghep:1,hoi:'Kéo mỗi biểu thức tới giá trị của nó.',nhom:B,the:mix(P.map(x=>[x[0],B.indexOf(x[1])])),meo:'|x| là khoảng cách tới 0, nên không bao giờ âm.',khen:'Đúng hết!',ly:QT}};
const sinhDS=()=>{const D=[['|−5| = 5',0],['|3| = |−3|',0],['|x| ≥ 0 với mọi x',0],['|−2,1| = −2,1',1],['|x| = 4 thì x = 4',1],['|−√2| = −√2',1]];
 return{loai:'khay',hoi:'Câu nào đúng, câu nào sai? Kéo vào đúng ô.',nhom:['Đúng','Sai'],the:mix(mix(D.slice(0,3)).slice(0,2).concat(mix(D.slice(3)).slice(0,2))),meo:'|x| không âm. |x| = a (a > 0) thì x = a hoặc x = −a.',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Giá trị tuyệt đối',hoi:'Đọc kĩ thẻ này nhé.',noi:'|x| là **khoảng cách** từ x đến 0 trên trục số.\\n• x ≥ 0 thì |x| = x;  x < 0 thì |x| = −x.\\n• |x| luôn **không âm**.\\n• |x| = 3,6 thì x = 3,6 hoặc x = −3,6.'})}"
lam('2-gt',them,[0,1,2,3,4,the,5,6,'{pha:4,f:sinhGhepGT}',7,'{pha:4,f:sinhDS}',8,9],'{pha:5,f:sinhGhepGT},{pha:5,f:sinhTimX}','{pha:6,f:sinhGT},{pha:6,f:sinhDS},{pha:6,f:sinhTimX},{pha:6,f:sinhGhepGT}')
