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
  if(loai==='pg'){const D=r1(chanPG(P[K],P[X],P[Y]));s+=`<path class="ln" d="M${P[K]}L${D}"${cl}/>`+cungDinh(P[K],P[X],D,{mau:'do',r:24})+cungDinh(P[K],D,P[Y],{mau:'do',r:24})+cham(D);if(nhan)nh+=chuO(D,13,huong(G,D),nhan)}
  if(loai==='dc'){const H=r1(chanVG(P[K],P[X],P[Y]));s+=`<path class="ln" d="M${P[K]}L${H}"${cl}/>`+(()=>{const d1=huong(H,P[K]),d2=huong(H,dd(H,P[Y])>1?P[Y]:P[X]);return vuong(H,Math.abs((d2-d1+360)%360-90)<5?d1:d2,9)})()+cham(H);if(nhan)nh+=chuO(H,13,huong(G,H),nhan)}
  if(loai==='trt'){const M=r1(trungD(P[X],P[Y])),d=huong(P[X],P[Y])+90,a=Pt(M,o.dai||70,d),b=Pt(M,o.dai2||40,d+180);s+=`<path class="ln" d="M${a}L${b}"${cl}/>`+gach(P[X],M,1,mau)+gach(M,P[Y],1,mau)+vuong(M,d,9);if(nhan)nh+=chuO(M,13,huong(G,M),nhan)}}
 for(const [Q,t] of (o.diem||[]))s+=cham(r1(Q))+chuO(r1(Q),12,o.dhuong||200,t);
 for(const K of ['A','B','C'])s+=chuO(P[K],13,huong(G,P[K]),ten[K]);return svgH(s+nh+(o.them||''),o.h||205)}
// điểm A ngoài đường thẳng d, AH ⊥ d, các đường xiên tới điểm trên d. o.diem: [[tên, x]]; o.so: {H:'4', B:'5'} ghi độ dài; o.ten: {A, H}; o.d: tên đường thẳng
function veVX(o={}){const ax=o.ax||120,y=168,A=[ax,38],H=[ax,y],tA=(o.ten||{}).A||'A',tH=(o.ten||{}).H||'H',so=o.so||{};
 let s=doan([15,y],[285,y])+chu([278,y-12],o.d||'d')+doan(A,H)+vuong(H,(o.diem||[]).some(p=>p[1]>ax)?90:0,10);
 for(const [t,x,mau] of (o.diem||[])){const P=[x,y];s+=`<path class="ln" d="M${A}L${P}"${mau?` style="stroke:${mau}"`:''}/>`+cham(P)+chu([x,y+17],t);if(so[t]!=null)s+=chu([(ax+x)/2+(x>ax?14:-14),(38+y)/2-8],so[t],{cls:'sd'})}
 if(so.H!=null)s+=chu([ax+((o.diem||[]).some(p=>p[1]>ax)&&!(o.diem||[]).some(p=>p[1]<ax)?-14:14),(38+y)/2+18],so.H,{cls:'sd'});
 s+=cham(A)+cham(H)+chu([ax,22],tA)+chu([ax,y+17],tH);return svgH(s+(o.them||''),195)}
