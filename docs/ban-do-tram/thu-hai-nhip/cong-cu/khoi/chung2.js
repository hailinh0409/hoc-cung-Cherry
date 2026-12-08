// đại số: đa thức theo hệ số (bậc cao → thấp)
const MU=n=>n<=1?'':SUP(n);
const don=(a,n,v='x')=>{if(a===0)return'0';const s=a<0?'−':'',b=Math.abs(a);return s+(n===0?b:(b===1?'':b)+v+MU(n))};
const da=(c,v='x')=>{const n=c.length-1;let s='';c.forEach((a,i)=>{if(a===0)return;const d=n-i,t=don(Math.abs(a),d,v);s+=s===''?(a<0?'−'+t:t):(a<0?' − ':' + ')+t});return s||'0'};
const congDa=(p,q)=>{const n=Math.max(p.length,q.length),P=Array(n-p.length).fill(0).concat(p),Q=Array(n-q.length).fill(0).concat(q);return P.map((a,i)=>a+Q[i])};
const truDa=(p,q)=>congDa(p,q.map(a=>-a));
const nhanDa=(p,q)=>{const r=Array(p.length+q.length-1).fill(0);p.forEach((a,i)=>q.forEach((b,j)=>r[i+j]+=a*b));return r};
const gonDa=c=>{let i=0;while(i<c.length-1&&c[i]===0)i++;return c.slice(i)};
const giaTri=(c,x)=>c.reduce((s,a)=>s*x+a,0);
const hs=()=>pick([1,2,3,4,5,-1,-2,-3,-4,-5]);
const ngS=x=>x<0?`(${MINUS}${-x})`:String(x);
// hình học phẳng: tam giác cố định và các đường đặc biệt
const TA={A:[118,28],B:[38,182],C:[268,182]};
const trungD=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const chanVG=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy);return[a[0]+t*dx,a[1]+t*dy]};
const dd=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
const chanPG=(p,a,b)=>{const u=dd(p,a),v=dd(p,b),t=u/(u+v);return[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]};
const giao=(p1,p2,p3,p4)=>{const d=(p1[0]-p2[0])*(p3[1]-p4[1])-(p1[1]-p2[1])*(p3[0]-p4[0]),a=p1[0]*p2[1]-p1[1]*p2[0],b=p3[0]*p4[1]-p3[1]*p4[0];return[(a*(p3[0]-p4[0])-(p1[0]-p2[0])*b)/d,(a*(p3[1]-p4[1])-(p1[1]-p2[1])*b)/d]};
const r1=p=>p.map(v=>+v.toFixed(1));
// veDB(o): o.ten {A,B,C}, o.duong: mảng ['tt'|'pg'|'dc'|'trt', đỉnh] ; o.diem: [[P,'G']]; o.P: tam giác khác
function veDB(o={}){const P=o.P||TA,ten=o.ten||{A:'A',B:'B',C:'C'};let s=`<path class="ln" d="M${P.A}L${P.B}L${P.C}Z" stroke-linejoin="round"/>`,nh='';const G=[(P.A[0]+P.B[0]+P.C[0])/3,(P.A[1]+P.B[1]+P.C[1])/3];
 for(const [loai,K,nhan,mau] of (o.duong||[])){const [X,Y]=['A','B','C'].filter(z=>z!==K),cl=mau?` style="stroke:${mau}"`:'';
  if(loai==='tt'){const M=r1(trungD(P[X],P[Y]));s+=`<path class="ln" d="M${P[K]}L${M}"${cl}/>`+gach(P[X],M,1,mau)+gach(M,P[Y],1,mau)+cham(M);if(nhan)nh+=chuO(M,13,huong(G,M),nhan)}
  if(loai==='pg'){const D=r1(chanPG(P[K],P[X],P[Y]));s+=`<path class="ln" d="M${P[K]}L${D}"${cl}/>`+cungDinh(P[K],P[X],D,{mau:'do',r:30})+cungDinh(P[K],D,P[Y],{mau:'do',r:30})+[P[X],P[Y]].map(Q=>{const h1=huong(P[K],Q),h2=huong(P[K],D);let m=(h1+h2)/2;if(Math.abs(h1-h2)>180)m+=180;return `<path d="M${Pt(P[K],25,m)}L${Pt(P[K],35,m)}" stroke="${MAU.do}" stroke-width="2"/>`}).join('')+cham(D);if(nhan)nh+=chuO(D,13,huong(G,D),nhan)}
  if(loai==='dc'){const H=r1(chanVG(P[K],P[X],P[Y]));s+=`<path class="ln" d="M${P[K]}L${H}"${cl}/>`+(()=>{const d1=huong(H,P[K]),d2=huong(H,dd(H,P[Y])>1?P[Y]:P[X]);return vuong(H,Math.abs((d2-d1+360)%360-90)<5?d1:d2,9)})()+cham(H);if(nhan)nh+=chuO(H,13,huong(G,H),nhan)}
  if(loai==='trt'){const M=r1(trungD(P[X],P[Y]));let d=huong(P[X],P[Y])+90;{const u=Pt([0,0],1,d);if(u[0]*(G[0]-M[0])+u[1]*(G[1]-M[1])<0)d+=180}let a=Pt(M,o.dai||120,d),b=Pt(M,o.dai2||16,d+180);if(o.O){d=huong(M,o.O);a=Pt(o.O,22,d);b=Pt(M,16,d+180)}s+=`<path class="ln" d="M${a}L${b}"${cl}/>`+gach(P[X],M,1,mau)+gach(M,P[Y],1,mau)+vuong(M,d,9);if(nhan)nh+=chuO(M,15,d+225,nhan)}}
 for(const [Q,t] of (o.diem||[]))s+=cham(r1(Q))+chuO(r1(Q),o.dr||13,o.dhuong||200,t);
 for(const K of ['A','B','C'])s+=chuO(P[K],13,huong(G,P[K]),ten[K]);return svgH(s+nh+(o.them||''),o.h||205)}
// điểm A ngoài đường thẳng d, AH ⊥ d, các đường xiên tới điểm trên d. o.diem: [[tên, x]]; o.so: {H:'4', B:'5'} ghi độ dài; o.ten: {A, H}; o.d: tên đường thẳng
function veVX(o={}){const ax=o.ax||120,y=168,A=[ax,38],H=[ax,y],tA=(o.ten||{}).A||'A',tH=(o.ten||{}).H||'H',so=o.so||{};
 let s=doan([15,y],[285,y])+chu([278,y-12],o.d||'d')+doan(A,H)+vuong(H,(o.diem||[]).some(p=>p[1]>ax)?90:0,10);
 for(const [t,x,mau] of (o.diem||[])){const P=[x,y];s+=`<path class="ln" d="M${A}L${P}"${mau?` style="stroke:${mau}"`:''}/>`+cham(P)+chu([x,y+17],t);if(so[t]!=null)s+=chu([(ax+x)/2+(x>ax?14:-14),(38+y)/2-8],so[t],{cls:'sd'})}
 if(so.H!=null)s+=chu([ax+((o.diem||[]).some(p=>p[1]>ax)&&!(o.diem||[]).some(p=>p[1]<ax)?-14:14),(38+y)/2+18],so.H,{cls:'sd'});
 s+=cham(A)+cham(H)+chu([ax,22],tA)+chu([ax,y+17],tH);return svgH(s+(o.them||''),195)}

const tamNg=P=>{const m1=trungD(P.A,P.B),m2=trungD(P.B,P.C),q=(p,a,b)=>[p[0]-(b[1]-a[1]),p[1]+(b[0]-a[0])];return r1(giao(m1,q(m1,P.A,P.B),m2,q(m2,P.B,P.C)))};
const trongT=P=>r1([(P.A[0]+P.B[0]+P.C[0])/3,(P.A[1]+P.B[1]+P.C[1])/3]);
const tamNoi=P=>{const a=dd(P.B,P.C),b=dd(P.A,P.C),c=dd(P.A,P.B),t=a+b+c;return r1([(a*P.A[0]+b*P.B[0]+c*P.C[0])/t,(a*P.A[1]+b*P.B[1]+c*P.C[1])/t])};
const trucT=P=>r1(giao(P.A,chanVG(P.A,P.B,P.C),P.B,chanVG(P.B,P.A,P.C)));
// ba dáng tam giác cho các bài đường đặc biệt; tenTG(): tên đỉnh ngẫu nhiên và chữ cho điểm phụ không trùng
const TAS=[TA,{A:[176,28],B:[36,182],C:[266,182]},{A:[132,30],B:[40,180],C:[262,166]}];
const tenTG=()=>{const T=pick(['ABC','MNP','DEF','PQR','ABC']),con='MHDEKINPQFGO'.split('').filter(c=>!T.includes(c));return{T,ten:{A:T[0],B:T[1],C:T[2]},con}};
// ---------- hình khối (phối cảnh xiên) ----------
const NET=(c,dx=0,dy=0,k=22)=>c.map(([x,y])=>`<rect x="${dx+x*k}" y="${dy+y*k}" width="${k}" height="${k}" fill="#eaf3fb" stroke="var(--ink)" stroke-width="1.8"/>`).join('');
const NETD=[[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]],[[0,0],[0,1],[1,1],[2,1],[3,1],[3,2]],[[0,0],[0,1],[1,1],[2,1],[3,1],[1,2]],[[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]],[[2,0],[0,1],[1,1],[2,1],[3,1],[0,2]]];
const NETS=[[[0,1],[1,1],[2,1],[3,1],[1,0],[2,0]],[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],[[0,0],[1,0],[2,0],[3,0],[1,1],[3,1]],[[0,1],[1,1],[2,1],[1,0],[1,2],[2,2]]];
// ba hình khai triển (1)(2)(3) cạnh nhau
const baNet=L=>svgH(L.map((c,i)=>{const W=Math.max(...c.map(p=>p[0]))+1,H=Math.max(...c.map(p=>p[1]))+1,k=Math.min(22,88/W),dx=i*100+(100-W*k)/2,dy=30+(88-H*k)/2;return NET(c,dx,dy,k)+chu([i*100+50,150],'('+(i+1)+')')}).join(''),165);
// hình hộp: o.dinh = true ghi tên đỉnh; o.so = {dai, rong, cao}; o.lp = lập phương
function veHop(o={}){const w=o.lp?110:150,h=o.lp?110:85,ex=o.lp?55:60,ey=o.lp?-40:-38,x0=o.lp?65:45,y0=180;
 const A=[x0,y0],B=[x0+w,y0],C=[x0+w+ex,y0+ey],D=[x0+ex,y0+ey],up=p=>[p[0],p[1]-h],[A1,B1,C1,D1]=[A,B,C,D].map(up);
 let s=`<path class="ln" d="M${A}L${B}L${C}L${C1}L${D1}L${A1}Z M${A1}L${B1}L${C1} M${B}L${B1}" stroke-linejoin="round" fill="#eaf3fb" fill-opacity=".5"/>`+`<path class="ln" d="M${D}L${A} M${D}L${C} M${D}L${D1}" stroke-dasharray="5 4"/>`;
 if(o.cheo)s+=`<path class="ln" d="M${A}L${C1}" style="stroke:${MAU.do}"/>`;
 if(o.dinh){const t=o.ten||['A','B','C','D'];s+=chuO(A,14,225,t[0])+chuO(B,14,315,t[1])+chuO(C,14,330,t[2])+chuO(D,13,135,t[3])+chuO(A1,14,135,t[0]+"'")+chuO(B1,14,150,t[1]+"'")+chuO(C1,14,45,t[2]+"'")+chuO(D1,14,100,t[3]+"'")}
 const so=o.so||{};if(so.dai!=null)s+=chu([(A[0]+B[0])/2,y0+16],so.dai,{cls:'sd'});if(so.rong!=null)s+=chu([(B[0]+C[0])/2+16,(B[1]+C[1])/2+8],so.rong,{cls:'sd'});if(so.cao!=null)s+=chu([A[0]-16,y0-h/2],so.cao,{cls:'sd'});
 return svgH(s,200)}
// lăng trụ đứng đáy tam giác (o.tu = đáy tứ giác)
function veLT(o={}){const h=o.h||95,y0=182;let Bd=o.tu?[[45,y0],[175,y0],[250,y0-45],[140,y0-45]]:[[55,y0],[195,y0],[228,y0-58]];const up=p=>[p[0],p[1]-h],T=Bd.map(up);
 let s=`<path class="ln" d="M${T.join('L')}Z" fill="#eaf3fb" fill-opacity=".6" stroke-linejoin="round"/>`;
 if(o.tu)s+=`<path class="ln" d="M${Bd[0]}L${Bd[1]}L${Bd[2]} M${Bd[0]}L${T[0]} M${Bd[1]}L${T[1]} M${Bd[2]}L${T[2]}"/><path class="ln" d="M${Bd[2]}L${Bd[3]}L${Bd[0]} M${Bd[3]}L${T[3]}" stroke-dasharray="5 4"/>`;
 else s+=`<path class="ln" d="M${Bd[0]}L${Bd[1]}L${Bd[2]} M${Bd[0]}L${T[0]} M${Bd[1]}L${T[1]} M${Bd[2]}L${T[2]}"/><path class="ln" d="M${Bd[2]}L${Bd[0]}" stroke-dasharray="5 4"/>`;
 if(o.toDay)s=`<path d="M${T.join('L')}Z" fill="${MAU.vang}" fill-opacity=".35"/><path d="M${Bd.join('L')}Z" fill="${MAU.vang}" fill-opacity=".25"/>`+s;
 if(o.toBen)s=`<path d="M${Bd[0]}L${Bd[1]}L${T[1]}L${T[0]}Z" fill="${MAU.lam}" fill-opacity=".25"/>`+s;
 const so=o.so||{};if(so.h!=null)s+=chu([Bd[0][0]-16,y0-h/2],so.h,{cls:'sd'});if(so.a!=null)s+=chu([(Bd[0][0]+Bd[1][0])/2,y0+15],so.a,{cls:'sd'});if(so.b!=null)s+=chu([(Bd[1][0]+Bd[2][0])/2+16,(Bd[1][1]+Bd[2][1])/2+6],so.b,{cls:'sd'});if(so.c!=null)s+=chu([(T[0][0]+T[2][0])/2-4,(T[0][1]+T[2][1])/2-10],so.c,{cls:'sd'});
 if(o.dinh){const t=o.tu?['A','B','C','D']:['A','B','C'];Bd.forEach((p,i)=>{s+=chuO(p,14,[225,315,330,135][i],t[i])+chuO(T[i],14,[135,150,45,100][i],t[i]+"'")})}
 return svgH(s,200)}
// khai triển lăng trụ tam giác: ba hình chữ nhật thành hàng, hai tam giác. kieu: 0 đúng (hai phía), 1 sai (cùng phía), 2 sai (thiếu một mặt bên)
function netLT(kieu,dx=0){const k=26,y=60,h=40,n=kieu===2?2:3;let s='';for(let i=0;i<n;i++)s+=`<rect x="${dx+i*k}" y="${y}" width="${k}" height="${h}" fill="#eaf3fb" stroke="var(--ink)" stroke-width="1.8"/>`;
 const tr=(x,up)=>`<path d="M${dx+x} ${up?y:y+h}l${k/2} ${up?-22:22}l${k/2} ${up?22:-22}Z" fill="#fbecc9" stroke="var(--ink)" stroke-width="1.8"/>`;
 s+=kieu===1?tr(0,1)+tr(2*k,1):tr(k,1)+tr(k,0);return s}
const baNetLT=ord=>svgH(ord.map((kk,i)=>netLT(kk,i*100+11)+chu([i*100+50,150],'('+(i+1)+')')).join(''),165);
