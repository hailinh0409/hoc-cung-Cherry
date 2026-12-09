// hai tam giác bằng nhau: ΔABC và tam giác thứ hai (tên ngẫu nhiên, đỉnh tương ứng theo thứ tự A, B, C)
function haiTG(o={}){const gB=o.gB||R(45,75),gC=o.gC||R(35,60),T2=o.t2||pick(['MNP','DEF','HIK','XYZ']),ds=o.giu?[0,1,2]:mix([0,1,2]),ten2={A:T2[ds[0]],B:T2[ds[1]],C:T2[ds[2]]};
 const tg1={P:tgO(gB,gC,[26,24,104,140]),ten:{A:'A',B:'B',C:'C'},canh:o.canh||{},goc:o.goc||{}},tg2={P:tgO(gB,gC,[170,24,104,140],o.lat!==0),ten:ten2,canh:o.canh2||o.canh||{},goc:o.goc2||o.goc||{}};
 const tu={A:ten2.A,B:ten2.B,C:ten2.C},kh=`Δ${tu.A}${tu.B}${tu.C}`;const y0=Math.min(...Object.values(tg1.P).map(p=>p[1]))-26;for(const T of [tg1,tg2])for(const K in T.P)T.P[K]=[T.P[K][0],+(T.P[K][1]-y0).toFixed(1)];const yM=Math.max(...Object.values(tg1.P).map(p=>p[1]));return{hinh:veTGs([tg1,tg2],Math.round(yM+28)),tu,kh,ten2,gB,gC}}
const doiCanh=(tu,s)=>s.split('').map(c=>tu[c]).join('');
// hai tam giác cho bằng ba cạnh (số đo), tam giác 2 tên T2 (mặc định đỉnh tương ứng xáo)
function haiTGso(s1,s2,o={}){const [b1,c1]=gocTuCanh(s1.BC,s1.CA,s1.AB),[b2,c2]=gocTuCanh(s2.BC,s2.CA,s2.AB),T2=o.t2||pick(['MNP','DEF','HIK','XYZ']),ds=o.giu?[0,1,2]:mix([0,1,2]),ten2={A:T2[ds[0]],B:T2[ds[1]],C:T2[ds[2]]};
 const t1={P:tgO(b1,c1,[26,24,104,130]),ten:{A:'A',B:'B',C:'C'},so:{AB:s1.AB,BC:s1.BC,CA:s1.CA}},t2={P:tgO(b2,c2,[170,24,104,130],true),ten:ten2,so:{AB:s2.AB,BC:s2.BC,CA:s2.CA}};
 const y0=Math.min(...[t1,t2].flatMap(T=>Object.values(T.P).map(p=>p[1])))-30;let yM=0;for(const T of [t1,t2])for(const K in T.P){T.P[K]=[T.P[K][0],+(T.P[K][1]-y0).toFixed(1)];yM=Math.max(yM,T.P[K][1])}
 return{hinh:veTGs([t1,t2],Math.round(yM+30)),tu:ten2,kh:'Δ'+ten2.A+ten2.B+ten2.C}}
// tứ giác ABCD đối xứng qua AC (hình "cánh diều"): ΔABC và ΔADC
function veDieu(o={}){const A=[40,110],C=[262,110],xb=o.xb||R(105,150),hb=o.hb||R(62,80),B=[xb,110-hb],D=[xb,110+hb],cnh=o.canh===undefined?{AB:1,CB:2}:o.canh,cnh2=o.canh2===undefined?{AB:1,CB:2}:o.canh2;
 const t1={P:{A,B,C},ten:{A:'A',B:'B',C:'C'},canh:cnh,goc:o.goc||{}},t2={P:{A,B:D,C},ten:{A:'A',B:'D',C:'C'},canh:cnh2,goc:o.goc2||{},an:['A','C']};
 return veTGs([t1,t2],220).replace('</svg>',(o.them||'')+'</svg>')}
// một tam giác, tên ngẫu nhiên
const TENS=['ABC','MNP','DEF','HIK','XYZ','PQR'];
function motTG(o={}){const T=o.ten||pick(TENS),ten={A:T[0],B:T[1],C:T[2]},gB=o.gB||R(48,72),gC=o.gC||R(40,62);const t={P:tgO(gB,gC,[80,26,140,140],o.lat),ten,canh:o.canh||{},goc:o.goc||{},so:o.so};{const y0=Math.min(...Object.values(t.P).map(p=>p[1]))-26;for(const K in t.P)t.P[K]=[t.P[K][0],+(t.P[K][1]-y0).toFixed(1)]}const yM=Math.max(...Object.values(t.P).map(p=>p[1]));return{hinh:veTGs([t],Math.round(yM+30)),ten,T}}
// hai tam giác chung đỉnh O, O là trung điểm AD và BC ("hình nơ")
function veNo(o={}){const A=[46,36],B=[46,176],O=[150,106],D=[254,176],C=[254,36];const t1={P:{A:O,B:A,C:B},ten:{A:'O',B:'A',C:'B'},canh:o.canh||{AB:1,CA:2},goc:o.goc||{},an:['A']},t2={P:{A:O,B:D,C:C},ten:{A:'O',B:'D',C:'C'},canh:o.canh||{AB:1,CA:2},goc:o.goc2||o.goc||{},an:['A']};
 return veTGs([t1,t2],210).replace('</svg>',chu([150,78],'O')+'</svg>')}
const g=(X,Y,Z)=>`«${X}${Y}${Z}»`;
const keyC=(p,q)=>['AB','BC','CA'].find(s=>s.includes(p)&&s.includes(q));
// tam giác vuông tại A (một hoặc hai hình)
const vg=()=>R(32,58);
const motV=(o={})=>{const b=o.gB||vg();return motTG({...o,gB:b,gC:90-b,goc:{A:{vuong:true},...(o.goc||{})}})};
const haiV=(o={})=>{const b=o.gB||vg();return haiTG({...o,gB:b,gC:90-b,goc:{A:{vuong:true},...(o.goc||{})}})};
// tam giác cân tại A có đường cao AH
const veCanH=(o={})=>{const A=[150,28],B=[62,178],C=[238,178],H=[150,178],t1={P:{A,B,C:H},ten:{A:'A',B:'B',C:'H'},canh:o.canh||{AB:1},goc:{C:{vuong:true},...(o.goc||{})},an:['C']},t2={P:{A,B:C,C:H},ten:{A:'A',B:'C',C:'H'},canh:o.canh2||o.canh||{AB:1},goc:o.goc2||{},an:['A','C']};
 return veTGs([t1,t2],205).replace('</svg>',chu([150,196],'H')+'</svg>')};
// tam giác cân tại đỉnh A (khóa A ở trên)
const motCan=(o={})=>{const g=o.g||R(50,72);return motTG({...o,gB:g,gC:g,canh:o.canh||{AB:1,CA:1}})};
// đường trung trực d của AB, điểm M trên d (o.lech: M lệch khỏi d)
const veTT=(o={})=>{const A=[60,170],B=[240,170],I=[150,170],M=o.lech?[182,o.my||60]:[150,o.my||60];let s=doan(A,B)+tia(I,90,155)+tia(I,270,22)+(o.vuong===false?'':vuong(I,0,10))+(o.gach===false?'':gach(A,I,1)+gach(I,B,1))+cham(A)+cham(B)+cham(I)+chu([48,182],'A')+chu([252,182],'B')+chu([162,186],'I')+chu([164,22],'d');
 if(o.M!==false)s+=doan(M,A)+doan(M,B)+cham(M)+chuO(M,13,o.lech?45:135,'M');return svgH(s,205)};
const veCan=(o={})=>{const A=[150,28],B=[62,178],C=[238,178],M=[150,178],t1={P:{A,B,C:M},ten:{A:'A',B:'B',C:'M'},canh:{AB:1,BC:2},goc:o.goc||{},an:['C']},t2={P:{A,B:C,C:M},ten:{A:'A',B:'C',C:'M'},canh:{AB:1,BC:2},goc:o.goc2||{},an:['A','C']};
 return veTGs([t1,t2],205).replace('</svg>',chu([150,196],'M')+'</svg>')};
