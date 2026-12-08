/* ---------- hình vẽ (SVG 300 × 200, góc đo ngược chiều kim đồng hồ, 0° hướng sang phải) ---------- */
const rad=d=>d*Math.PI/180;
const Pt=(c,r,d)=>[+(c[0]+r*Math.cos(rad(d))).toFixed(1),+(c[1]-r*Math.sin(rad(d))).toFixed(1)];
const MAU={do:'#e5484d',xanh:'#2f9e6e',vang:'#e0a400',lam:'#3b7dd8',tim:'#8e5bd0'};
const svgH=(s,h=200)=>`<svg viewBox="0 0 300 ${h}" role="img">${s}</svg>`;
const doan=(p,q,cls='ln')=>`<path class="${cls}" d="M${p}L${q}"/>`;
const tia=(c,d,len=120,cls='ln')=>doan(c,Pt(c,len,d),cls);
const dt=(c,d,len=130,cls='ln')=>doan(Pt(c,len,d+180),Pt(c,len,d),cls);
const cham=(c)=>`<circle cx="${c[0]}" cy="${c[1]}" r="3.4" fill="var(--ink)"/>`;
const chu=(p,t,o={})=>`<text x="${p[0]}" y="${p[1]}" text-anchor="middle" dominant-baseline="middle"${o.mau?` style="fill:${o.mau}"`:''} class="${o.cls||''}">${t}</text>`;
const chuO=(c,r,d,t,o)=>chu(Pt(c,r,d),t,o);
// cung góc từ a1 đến a2 (ngược chiều kim đồng hồ), có tô nhạt và nhãn
function cung(c,a1,a2,o={}){let b=a2;while(b<=a1)b+=360;const r=o.r||26,m=MAU[o.mau||'do'],p=Pt(c,r,a1),q=Pt(c,r,b),lon=b-a1>180?1:0;
 let s=`<path d="M${c}L${p}A${r} ${r} 0 ${lon} 0 ${q}Z" fill="${m}" fill-opacity=".16" stroke="none"/><path d="M${p}A${r} ${r} 0 ${lon} 0 ${q}" fill="none" stroke="${m}" stroke-width="2.4"/>`;
 if(o.t!=null)s+=chuO(c,r+(o.xa||17),(a1+b)/2,o.t,{mau:m,cls:'nh'});return s}
const vuong=(c,d,k=11)=>{const p=Pt(c,k,d),q=Pt(c,k,d+90),r=Pt(p,k,d+90);return `<path d="M${p}L${r}L${q}" fill="none" stroke="var(--ink)" stroke-width="1.8"/>`};
// hai đường thẳng a (trên), b (dưới) bị c cắt tại A, B; c nghiêng phi độ. Góc A1..A4, B1..B4: 1 = [0, phi], 2 = [phi, 180], 3 = [180, 180 + phi], 4 = [180 + phi, 360]
const GOC=phi=>({1:[0,phi],2:[phi,180],3:[180,180+phi],4:[180+phi,360]});
const soDo=(phi,k)=>k%2?phi:180-phi;
function veSS(o){const phi=o.phi,th=o.th||0,A=[160,56],L=95,B=[+(A[0]-L/Math.tan(rad(phi))).toFixed(1),A[1]+L];let s='';
 s+=dt(A,0,140)+dt(B,th,140)+dt(A,phi,85)+doan(A,Pt(B,70,phi+180));
 s+=chu([288,A[1]-12],'a')+chu([288,B[1]-12-Math.tan(rad(th))*128],'b')+chuO(A,78,phi,'c');
 const G=GOC(phi);for(const [k,v] of Object.entries(o.goc||{})){const [X,i]=[k[0],+k[1]],C=X==='A'?A:B,[a1,a2]=G[i];s+=cung(C,a1,a2,{mau:v.mau,t:v.t,r:v.r||(o.so?28:24)})}
 if(o.so)for(const X of ['A','B'])for(let i=1;i<=4;i++){const C=X==='A'?A:B,[a1,a2]=G[i];s+=chuO(C,19,(a1+a2)/2,String(i),{cls:'nh'})}
 const gk=o.goc||{},cho=(X,L)=>L.find(i=>!gk[X+i])||L[0];for(const [X,C,L] of [['A',A,[2,4,1,3]],['B',B,[4,2,3,1]]]){const i=cho(X,L),[a1,a2]=G[i];s+=chuO(C,o.so?40:20,(a1+a2)/2,X)}s+=cham(A)+cham(B);
 if(o.ss)s+=`<path d="M${A[0]+92} ${A[1]-5}l7 5-7 5M${B[0]+120} ${B[1]-5}l7 5-7 5" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
 return svgH(s,205)}
// tam giác theo hai góc ở B, C (độ); trả về ba đỉnh đã co vừa khung 300 × 190
function tgGoc(gB,gC,o={}){const gA=180-gB-gC,a=100,t=a*Math.sin(rad(gC))/Math.sin(rad(gA));let P={B:[0,0],C:[a,0],A:[t*Math.cos(rad(gB)),-t*Math.sin(rad(gB))]};
 const xs=Object.values(P).map(p=>p[0]),ys=Object.values(P).map(p=>p[1]),W=Math.max(...xs)-Math.min(...xs),H=Math.max(...ys)-Math.min(...ys),k=Math.min(236/W,138/H),x0=(300-k*W)/2-k*Math.min(...xs),y0=(190-k*H)/2-k*Math.min(...ys)+4;
 for(const K in P)P[K]=[+(x0+k*P[K][0]).toFixed(1),+(y0+k*P[K][1]).toFixed(1)];if(o.lat){for(const K in P)P[K][0]=300-P[K][0]}return P}
const huong=(p,q)=>{let d=Math.atan2(-(q[1]-p[1]),q[0]-p[0])*180/Math.PI;return (d+360)%360};
function cungDinh(P,Q,R,o={}){let a1=huong(P,Q),a2=huong(P,R);let d=(a2-a1+360)%360;if(d>180){[a1,a2]=[a2,a1]}return cung(P,a1,a2,{r:o.r||22,...o})}
function veTG(P,o={}){const ten=o.ten||{A:'A',B:'B',C:'C'};let s=`<path class="ln" d="M${P.A}L${P.B}L${P.C}Z" stroke-linejoin="round"/>`;
 for(const [K,v] of Object.entries(o.goc||{})){const [X,Y]=['A','B','C'].filter(x=>x!==K);s+=v.vuong?(()=>{const d1=huong(P[K],P[X]),d2=huong(P[K],P[Y]),dd=(d2-d1+360)%360;return vuong(P[K],dd<180?d1:d2,12)})():cungDinh(P[K],P[X],P[Y],{mau:v.mau||'do',t:v.t,xa:14})}
 const G=[(P.A[0]+P.B[0]+P.C[0])/3,(P.A[1]+P.B[1]+P.C[1])/3];for(const K of ['A','B','C']){const d=huong(G,P[K]);s+=chuO(P[K],15,d,ten[K])}
 return svgH(s,200)}
