/* ---------- Hải đồ: bản đồ học tập dạng quần đảo (thầy duyệt bản thử "Hải trình tri thức" 30/11/2026) ----------
   Mỗi bài là một hòn đảo; mỗi chặng (trạm) là một điểm dừng có biểu tượng đồ nghề tìm kho báu (không đánh số),
   lối mòn từ bến gỗ qua các chặng tới dấu X; số bài là vòng tròn gỗ ngoài biển, chạm vào mới hiện tên bài.
   Các chương nối tiếp: dải lụa tên chương nằm giữa biển; cuối bản đồ là đảo kho báu cuối năm, đầu bản đồ là ngọn hải đăng khởi hành.
   Vẽ bằng SVG, không ảnh. Các điểm chạm giữ đúng thuộc tính của bản đồ cũ (data-t, data-tr, data-pl, data-th, data-tl,
   data-gl, data-tg, data-pg, .pgem) nên journey()/bindTramMap()/bindPlanMap() gắn sự kiện như trước.
   Bố cục (vị trí đảo) tính một lần cho mỗi danh sách bài rồi nhớ lại (HD_CACHE): đảo không nhảy chỗ giữa các lần mở. */
var HAIDO=(()=>{
// W: bề ngang hải đồ (đơn vị vẽ). Điện thoại 400; màn rộng thì biển rộng ra theo màn hình (đảo giữ cỡ ~1,2 lần), hải trình uốn qua nhiều cột.
let W=400;const R=112,STOP_K=1.4,TAU=Math.PI*2,f1=v=>v.toFixed(1);
function rnd(seed){let s=seed;return()=>{s=(s*9301+49297)%233280;return s/233280}}
function isleM(seed,rough=1){const q=rnd(seed),F=[[1,.09],[2,.065],[3,.045],[5,.026],[8,.013]].map(([f,a])=>[f,a*rough*(.6+q()*.8),q()*TAU]);
  return Array.from({length:36},(_,i)=>{const t=i/36*TAU;let m=1;for(const [f,a,ph] of F)m+=a*Math.sin(f*t+ph);return m})}
const rot=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];
function pts(l,k=1,seed=l.seed,rough=1,dx=0,dy=0){const K=k*(l.k||1);return isleM(seed,rough).map((m,i)=>{const t=i/36*TAU,[x,y]=rot(Math.cos(t)*R*l.sx*m*K,Math.sin(t)*R*l.sy*m*K,l.rot);return [l.x+x+dx,l.y+y+dy]})}
function path(p,closed=true){const n=p.length,g=i=>closed?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];let s=`M${f1(p[0][0])} ${f1(p[0][1])}`;
  for(let i=0;i<(closed?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);s+=`C${f1(b[0]+(c[0]-a[0])/6)} ${f1(b[1]+(c[1]-a[1])/6)} ${f1(c[0]-(d[0]-b[0])/6)} ${f1(c[1]-(d[1]-b[1])/6)} ${f1(c[0])} ${f1(c[1])}`}return s+(closed?'Z':'')}
function inside(p,[x,y]){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [xi,yi]=p[i],[xj,yj]=p[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
// nhớ hình đã tính (chỉ dùng sau khi bố cục xong, lúc vẽ): khoá theo đảo + tham số
const MEMO=new Map();function ptsM(l,k=1,seed=l.seed,rough=1,dx=0,dy=0){const key=`${l.seed}|${f1(l.x)}|${f1(l.y)}|${k}|${seed}|${rough}|${dx}|${dy}`;let v=MEMO.get(key);if(!v){v=pts(l,k,seed,rough,dx,dy);MEMO.set(key,v)}return v}
function apart(A,B){const bb=P=>[Math.min(...P.map(q=>q[0])),Math.max(...P.map(q=>q[0])),Math.min(...P.map(q=>q[1])),Math.max(...P.map(q=>q[1]))],a=bb(A),b=bb(B);
  const gx=Math.max(a[0]-b[1],b[0]-a[1],0),gy=Math.max(a[2]-b[3],b[2]-a[3],0);if(Math.hypot(gx,gy)>80)return Math.hypot(gx,gy); // xa hẳn: khỏi đo kỹ
  let m=1e9;for(const p of A)for(const q of B)m=Math.min(m,Math.hypot(p[0]-q[0],p[1]-q[1]));if(A.some(p=>inside(B,p))||B.some(q=>inside(A,q)))return -1;return m}
// điểm dừng xếp zigzag trên đảo (u: ngang, v: dọc, v dương gần bờ có bến); đảo bên phải thì lật ngang
const ZZ={1:[[-.1,.15]],2:[[-.55,.5],[.45,0]],3:[[-.6,.6],[.55,.28],[-.35,-.22]],4:[[-.62,.62],[.6,.38],[-.58,0],[.45,-.38]],
 5:[[-.65,.6],[.05,.64],[.68,.2],[-.05,0],[-.68,-.32]],6:[[-.68,.6],[0,.66],[.68,.45],[.2,.04],[-.56,-.12],[.38,-.46]],
 7:[[-.7,.62],[0,.7],[.7,.5],[.15,.18],[-.62,.02],[.45,-.3],[-.4,-.5]]};
const XUV={1:[.1,-.62],d:[0,-.74]};
const kOf=n=>n<=1?.62:n===2?.76:n===3?.9:1; // đảo ít chặng thì nhỏ lại
/* ---- nét vẽ (ánh sáng từ góc trên bên trái) ---- */
const TOOL={
 spy:'<path d="M-10 6l16-16" stroke="#7a4f2a" stroke-width="6" stroke-linecap="round"/><path d="M-4 0l10-10" stroke="#d6a90b" stroke-width="7" stroke-linecap="round"/><circle cx="7" cy="-11" r="3.4" fill="#9fd8f0" stroke="#d6a90b" stroke-width="2"/>',
 map:'<rect x="-10" y="-8" width="20" height="16" rx="2" fill="#f3e2b6" stroke="#a8743a" stroke-width="1.6"/><path d="M-10 -8v16M10 -8v16" stroke="#a8743a" stroke-width="3"/><path d="M-5 3q3-6 6-2" stroke="#7a4f2a" stroke-width="1.4" fill="none" stroke-dasharray="2 2"/><path d="M2 -4l4 4M6 -4l-4 4" stroke="#ef3b55" stroke-width="2" stroke-linecap="round"/>',
 rope:'<circle r="9" fill="none" stroke="#c7924c" stroke-width="4"/><circle r="4.5" fill="none" stroke="#c7924c" stroke-width="3"/><path d="M8 4q5 4 2 9" stroke="#c7924c" stroke-width="3" fill="none" stroke-linecap="round"/>',
 lamp:'<path d="M-4 -11h8" stroke="#5a3a1a" stroke-width="2.4" stroke-linecap="round"/><path d="M0 -14v3" stroke="#5a3a1a" stroke-width="2"/><rect x="-7" y="-9" width="14" height="16" rx="3" fill="#ffd23f" stroke="#a8641f" stroke-width="2"/><path d="M0 -5q3 4 0 7q-3-3 0-7z" fill="#ef3b55"/><path d="M-8 9h16" stroke="#5a3a1a" stroke-width="2.4" stroke-linecap="round"/>',
 key:'<circle cx="-5" cy="-5" r="5.5" fill="none" stroke="#d6a90b" stroke-width="3.4"/><path d="M-1 -1l10 10M5 5l3-3M8 8l3-3" stroke="#d6a90b" stroke-width="3.4" stroke-linecap="round"/>',
 shovel:'<path d="M-8 -11l10 11" stroke="#7a4f2a" stroke-width="3.4" stroke-linecap="round"/><path d="M-11 -13h6" stroke="#7a4f2a" stroke-width="3" stroke-linecap="round"/><path d="M1 -2l8 2 2 8-8-2z" fill="#9aa9ad" stroke="#5d6d72" stroke-width="1.4"/>',
 pen:'<path d="M-9 9l3-9 12-12 6 6-12 12z" fill="#ffd23f" stroke="#a8641f" stroke-width="1.6" stroke-linejoin="round"/><path d="M-9 9l3-9 6 6z" fill="#f3e2b6"/><path d="M6 -12l6 6" stroke="#ef3b55" stroke-width="3"/>',
 book:'<path d="M0 -8q-6-4-12-2v18q6-2 12 2q6-4 12-2v-18q-6-2-12 2z" fill="#fff6df" stroke="#2f80ed" stroke-width="1.8" stroke-linejoin="round"/><path d="M0 -8v18" stroke="#2f80ed" stroke-width="1.6"/>',
};
const LOCK='<path d="M-5 -2v-4a5 5 0 0 1 10 0v4" stroke="#a8946c" stroke-width="2.6" fill="none"/><rect x="-8" y="-3" width="16" height="12" rx="3" fill="#a8946c"/><circle cy="2" r="1.8" fill="#efe6cf"/>';
const toolsFor=n=>[...['spy','map','rope','lamp','key','spy'].slice(0,Math.max(0,n-1)),'shovel'];
// s: 1–3 sao · 0 = qua 0 sao · 'open' kế tiếp · 'lock' chưa tới · 'draft' đang soạn · 'free' luôn mở (lý thuyết, tự luận), không nhấp nháy
function stopSVG(x,y,tool,s,attrs){const lock=s==='lock',draft=s==='draft',open=s==='open',weak=s===0,done=typeof s==='number'&&s>0;
  const stroke=done?'#ffd23f':weak?'#e3b52c':open?'#ef3b55':draft?'#d9c79c':s==='free'?'#2fb787':'#6f8f86';
  let g=`<g transform="translate(${f1(x)},${f1(y)}) scale(${STOP_K})" ${attrs}><g class="hd-in">`;
  if(open)g+=`<circle class="hd-pulse" r="18" fill="none" stroke="#ef3b55" stroke-width="3"/>`;
  g+=`<circle r="24" fill="#000" fill-opacity="0"/><ellipse cx="2" cy="16" rx="14" ry="4" fill="#0002"/><circle r="17" fill="${lock?'#efe6cf':draft?'#fff6df99':'url(#hdStop)'}" stroke="${lock?'#c9b78f':stroke}" stroke-width="${open||done?3:2.4}"${weak||draft?' stroke-dasharray="4 3"':''}/>`;
  if(!lock&&!draft)g+=`<path d="M-11 -8a13 13 0 0 1 12-7" stroke="#fff" stroke-opacity=".8" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  // trạm chưa tới: ổ khoá rõ nét thay cho đồ nghề mờ (thầy chê icon mờ khó nhìn, 30/11)
  g+=lock?LOCK:`<g opacity="${draft?.4:1}">${TOOL[tool]}</g>`;
  if(done)g+=[0,1,2].map(i=>`<circle cx="${-6+i*6}" cy="23" r="2.4" fill="${i<s?'#ffd23f':'#ffffff55'}" stroke="#a8743a" stroke-width=".6"/>`).join('');
  return g+'</g></g>'}
function X(open,x,y){return `<g transform="translate(${f1(x)},${f1(y)})">${open
 ?`<ellipse cy="10" rx="16" ry="4" fill="#0003"/><path d="M-12 -1h24v10h-24z" fill="#a8641f"/><path d="M-12 -1l3-10h18l3 10z" fill="#c77b2a"/><path d="M-9 -8h18" stroke="#ffd23f" stroke-width="2.6"/><circle cx="-3" cy="-4" r="2.2" fill="#ffd23f"/><circle cx="4" cy="-5" r="2.4" fill="#fff3a6"/>`
 :`<ellipse rx="13" ry="5" cy="1" fill="#a8743a33"/><path d="M-8 -8l16 16M8 -8l-16 16" stroke="#b5303f" stroke-width="4.5" stroke-linecap="round"/>`}</g>`}
function boat(x,y){return `<g transform="translate(${f1(x)},${f1(y)}) scale(1.15)" pointer-events="none"><ellipse cx="2" cy="14" rx="20" ry="4" fill="#0003"/><g class="hd-boat"><path d="M-17 4h34l-6 9h-22z" fill="#8a5232"/><path d="M-11 9h22" stroke="#6b3d22" stroke-width="1.4"/><path d="M-17 4h34" stroke="#5a2f20" stroke-width="2.4" stroke-linecap="round"/>
 <line x1="-1" y1="4" x2="-1" y2="-28" stroke="#5a2f20" stroke-width="2.2"/><path d="M1 -26q15 12 1 28z" fill="#fff6df"/><path d="M1 -26q8 12 1 28z" fill="#efe0bd"/><path d="M-3 -22q-10 9-1 24z" fill="#f4e4bf"/><path d="M-1 -28l11 3-11 3z" fill="#ef3b55"/>
 <path d="M-22 15q6 3 12 0t12 0 12 0 12 0" stroke="#e3f6f2" stroke-width="1.6" fill="none" opacity=".7"/></g></g>`}
function dock(sp,u){const n=[-u[1],u[0]],P=(a,b)=>[sp[0]+u[0]*a+n[0]*b,sp[1]+u[1]*a+n[1]*b],poly=q=>`M${q.map(p=>p.map(f1).join(' ')).join('L')}Z`;
  let s=`<path d="${poly([P(-6,-8),P(32,-8),P(32,8),P(-6,8)])}" fill="#c4935c"/><path d="${poly([P(-6,4),P(32,4),P(32,8),P(-6,8)])}" fill="#9b6b3c"/>`;
  for(let a=0;a<=30;a+=6){const p=P(a,-8),q=P(a,8);s+=`<path d="M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}" stroke="#7a4f2a" stroke-width="1.2"/>`}
  for(const q of [P(30,-9),P(30,9),P(14,-9),P(14,9)])s+=`<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="2.8" fill="#5a3a1a"/>`;return s}
function deco(kind,x,y){const T=`translate(${f1(x)},${f1(y)})`;
  if(kind==='rock')return `<g transform="${T}"><ellipse cx="3" cy="7" rx="15" ry="4" fill="#0002"/><path d="M-14 6l3-11 9-5 10 4 6 12z" fill="#8f897d"/><path d="M-11 -5l9-5 10 4-6 3zM-14 6l3-11 5 6z" fill="#c9c3b6"/><path d="M-2 -10l10 4 6 12-10-6z" fill="#a8a296"/></g>`;
  if(kind==='cliff')return `<g transform="${T}"><ellipse cx="4" cy="13" rx="30" ry="6" fill="#0002"/><path d="M-26 12l6-26 12-10 10 6 12-8 12 16 2 22z" fill="#8f897d"/><path d="M-20 -14l12-10 10 6-6 10zM-26 12l6-26 4 20zM14 -12l10 14-8-2z" fill="#c9c3b6"/><path d="M2 -18l12-8 12 16-10 2z" fill="#a8a296"/></g>`;
  if(kind==='pine')return `<g transform="${T}"><ellipse cx="4" cy="12" rx="10" ry="3.2" fill="#0003"/><rect x="-1.6" y="5" width="3.2" height="7" fill="#6b4a2a"/><path d="M0 -22l10 15h-5l8 12H-13l8-12h-5z" fill="#2f7d45"/><path d="M0 -22l10 15h-5l8 12H0z" fill="#245f36"/></g>`;
  if(kind==='sakura')return `<g transform="${T}"><ellipse cx="5" cy="15" rx="22" ry="5.5" fill="#0003"/><path d="M0 15q-2-10 1-18M1 -2q6-4 9-10M0 0q-6-3-9-8" stroke="#6b4a2a" stroke-width="3.2" fill="none" stroke-linecap="round"/>${[[-10,-10,10],[3,-16,11],[13,-6,9],[-2,-4,9],[-14,-1,7],[9,4,6]].map(([a,b,c])=>`<circle cx="${a}" cy="${b}" r="${c}" fill="url(#hdSak)"/>`).join('')}${[[-6,-14],[6,-20],[14,-9],[-12,-4],[2,-8]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2" fill="#fff1f5"/>`).join('')}</g>`;
  if(kind==='tuft')return `<g transform="${T}" stroke="#4f9e55" stroke-width="1.6" stroke-linecap="round" fill="none"><path d="M-4 3l-2-6M0 3v-7M4 3l2-6"/></g>`;
  return `<g transform="${T}"><ellipse cx="4" cy="11" rx="17" ry="4.5" fill="#0003"/><rect x="-1.5" y="3" width="3" height="8" fill="#6b4a2a"/><circle cx="-7" cy="0" r="8" fill="url(#hdLeaf)"/><circle cx="6" cy="-3" r="10" fill="url(#hdLeaf)"/><circle cx="0" cy="4" r="6.5" fill="url(#hdLeaf)"/></g>`}
const DECO_UV=[[.7,-.55,'rock'],[-.7,-.62,'pine'],[.78,.72,'trees'],[-.3,.88,'rock'],[.12,-.36,'trees'],[-.78,.2,'pine'],[.76,-.02,'rock'],[-.22,-.92,'trees'],[.45,.92,'pine'],[-.55,-.2,'rock'],[.3,.5,'tuft'],[-.4,.35,'tuft'],[.6,.15,'tuft'],[-.15,-.6,'tuft'],[.2,-.85,'tuft']];
function ribbon(y,text,gem){return `<g transform="translate(${W/2},${f1(y)})"><path d="M-96 -6l-22 4 10 12-10 12 26-4z" fill="#b8892f"/><path d="M96 -6l22 4-10 12 10 12-26-4z" fill="#b8892f"/>
  <path d="M-90 -18q90-10 180 0v32q-90-10-180 0z" fill="#f3d47a"/><path d="M-90 8q90-10 180 0v6q-90-10-180 0z" fill="#d8b453"/><text y="6" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="21" fill="#5a4300">${esc(text)}</text>
  ${gem?`<g class="hd-gem" data-chn="${gem}" transform="translate(-140,0)" role="button" tabindex="0" aria-label="Soạn chương bằng Gemini"><circle r="17" fill="#8d7bff" stroke="#fff" stroke-width="2.5"/><text y="6" text-anchor="middle" font-size="17" fill="#fff">✦</text></g>`:''}</g>`}
function lighthouse(x,y,k){return `<g transform="translate(${f1(x)},${f1(y)})"><ellipse cx="4" cy="20" rx="56" ry="13" fill="#05303b" fill-opacity=".45"/><ellipse cy="14" rx="54" ry="16" fill="#7ad9cd" fill-opacity=".3"/>
  <path d="M-44 16q-4-14 10-20 12-8 30-4 20-8 34 2 16 6 12 22z" fill="#8f897d"/><path d="M-40 4q14-12 36-6 22-8 36 2" stroke="#c9c3b6" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M-10 6l3-46h14l3 46z" fill="#fff6df"/><path d="M-9 -8h18l-.5 9h-17zM-8 -26h16l-.5 8h-15z" fill="#ef3b55"/><path d="M-12 -40h24v-5h-24z" fill="#5a2f20"/><rect x="-7" y="-55" width="14" height="10" rx="2" fill="#ffd23f"/><path d="M-10 -55l10-9 10 9z" fill="#b81a37"/>
  <path d="M7 -50l40-12v24z" fill="#ffd23f" fill-opacity=".22"/>
  <g transform="translate(-46,-8)"><path d="M0 18v-26" stroke="#6b4a2a" stroke-width="3"/><rect x="-26" y="-22" width="52" height="20" rx="4" fill="#c4935c" stroke="#7a4f2a" stroke-width="1.6"/><text y="-7" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="13" fill="#fff6df">Lớp ${esc(String(k))}</text></g></g>`}
const DEFS=`<defs><linearGradient id="hdSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b5466"/><stop offset=".5" stop-color="#1a8597"/><stop offset="1" stop-color="#127082"/></linearGradient>
 <linearGradient id="hdGrass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a8e08f"/><stop offset=".55" stop-color="#7ccb72"/><stop offset="1" stop-color="#4e9f55"/></linearGradient>
 <linearGradient id="hdHill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9bd884"/><stop offset="1" stop-color="#5aad5c"/></linearGradient>
 <linearGradient id="hdSand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe6b5"/><stop offset="1" stop-color="#e8c47e"/></linearGradient>
 <linearGradient id="hdCliff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c79a5c"/><stop offset="1" stop-color="#8f6a3c"/></linearGradient>
 <radialGradient id="hdLeaf" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#8fd47a"/><stop offset=".6" stop-color="#4fae5f"/><stop offset="1" stop-color="#2f7d45"/></radialGradient>
 <radialGradient id="hdSak" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ffd3e1"/><stop offset=".6" stop-color="#f6a9c0"/><stop offset="1" stop-color="#e07c9c"/></radialGradient>
 <radialGradient id="hdStop" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f3e3bd"/></radialGradient>
 <radialGradient id="hdGlint"><stop offset="0" stop-color="#fff" stop-opacity=".15"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
 <radialGradient id="hdFog"><stop offset="0" stop-color="#eef5f4" stop-opacity=".97"/><stop offset=".6" stop-color="#eef5f4" stop-opacity=".9"/><stop offset="1" stop-color="#eef5f4" stop-opacity="0"/></radialGradient>
 <pattern id="hdWave" width="80" height="46" patternUnits="userSpaceOnUse"><path d="M0 23q20-8 40 0t40 0" stroke="#ffffff16" stroke-width="2" fill="none"/><path d="M10 8q10-4 20 0" stroke="#ffffff0e" stroke-width="1.6" fill="none"/></pattern></defs>`;
/* ---- danh sách bài → các hòn đảo (mô tả), ribbon chương / học kì ---- */
function model(items,ts){const out=[];
  items.forEach(x=>{
    if(x.hk)return out.push({rb:'Học kì II'});
    if(x.ch&&!x.L)return out.push({rb:x.ch.n?'Chương '+x.ch.n:'Bổ sung',gem:GV()&&x.ch.n?x.ch.n:0});
    // Không dùng lớp .tnode/.pgem của bản đồ cũ trên hình SVG: CSS cũ đặt transform sẽ đè vị trí. journey() gắn sự kiện theo thuộc tính data-*.
    if(x.tl){const S=tlStat(curK,x.tl.n);return out.push({id:'tl'+x.tl.n,tag:'TL',tagA:`data-tl="${x.tl.n}" aria-label="Tự luận"`,done:S.opened,
      stops:[{tool:'pen',s:S.full?3:'free',a:`data-tl="${x.tl.n}" aria-label="Tự luận"`}]})}
    const L=x.L,t=x.t,tag=L.lt?L.coin:L.num||(t?'★':'?'),a=t&&asgFor(t),as=a&&asgStatus(a,myPt),warn=a&&!as.complete?(as.overdue?'late':'due'):'';
    const nm=esc(L.lt?L.title:L.num?`Bài ${L.num}. ${L.title}`:(t?t.title:L.title));
    if(x.t&&hasTram(x.t)&&hasQ(x.t)){const j=ts.indexOf(t),open=topicOpen(ts,j);
      return out.push({id:t.id,tag,warn,tagA:`data-tg="${esc(t.id)}" aria-label="${nm}"`,done:topicDone(t),locked:!open&&!GV(),
        stops:t.trams.map((tr,i)=>{const b=bestOf(t,i),s=b>0?b:quaOf(t,i)?0:tramOpen(ts,j,i)?'open':'lock';return {s,a:`data-tr="${j}:${i}" role="button" tabindex="0" aria-label="${esc(tr.name)}"`}})})}
    if(hasPlan(x)){const K=khungOf(L),stops=K.map((k,i)=>({s:'draft',a:`data-pl="${esc(L.id)}:${i}" role="button" tabindex="0" aria-label="${esc(k[0])} (đang soạn)"`}));let done=false,locked=false;
      if(t&&hasQ(t)){const j=ts.indexOf(t),lo=topicOpen(ts,j),b=bestOf(t,0);done=b>0;locked=!lo&&!GV();stops.push({tool:'pen',s:!lo?'lock':b?b:'open',a:`data-t="${j}" aria-label="Luyện tập bài ${L.num}"`})}
      return out.push({id:L.id,tag,warn,tagA:`data-pg="${esc(L.id)}" aria-label="${nm}"`,done,locked,draft:!(t&&hasQ(t)),stops})}
    if(!t)return out.push({id:L.id||nm,tag,ghost:true,tagA:`data-gl="${esc(L.id||'')}" aria-label="${nm}"`,stops:[]});
    if(!hasQ(t))return out.push({id:t.id,tag,tagA:`data-hn="${nm}"`,stops:[{tool:'book',s:'free',a:`data-th="${esc(t.id)}" aria-label="Lý thuyết ${nm}"`}]});
    const j=ts.indexOf(t),lo=topicOpen(ts,j),b=hasTram(t)?(topicDone(t)?Math.round(topicStars(t)/nMan(t)):0):bestOf(t,0);
    out.push({id:t.id,tag,warn,tagA:`data-hn="${nm}${warn?` · Thầy giao · ${esc(dueLabel(a,as))}`:''}"`,done:b>0,locked:!lo&&!GV(),
      stops:[{tool:'pen',s:!lo?'lock':b?b:'open',a:`data-t="${j}" aria-label="${nm}"`}]})});
  return out}
/* ---- bố cục: đảo xen kẽ trái–phải, nghiêng chéo, lồng nhau; eo nước ngẫu nhiên 40–90 (thầy chỉnh 30/11: trước 16–56 thấy sát); dải tên chương; nhớ lại theo danh sách bài ---- */
const HD_CACHE={};
function layout(M){const key=curK+'|'+W+'|'+M.map(o=>o.rb||o.id+':'+o.stops.length).join(','),c=HD_CACHE[key];if(c)return c;
  const LAY=rnd(4242),isl=[],rbs=[];let side=0,floor=Infinity,lastTop=0;
  const top=o=>Math.min(...pts(o).map(q=>q[1])),bot=o=>Math.max(...pts(o).map(q=>q[1]));
  // Màn rộng: C cột, hải trình đi chữ chi qua các cột (0,1,…,C-1,C-2,…,1,0,…); đảo kế có thể đứng ngang hàng đảo trước.
  const C=W>500?Math.max(2,Math.floor((W-40)/260)):2,colX=c=>W>500?20+(W-40)*(c+.5)/C:(c?W*.625:W*.375),zig=p=>{const L2=2*(C-1),m=p%L2;return m<C?m:L2-m};
  // hải đăng khởi hành ở chân bản đồ (y = 0), các đảo đi dần lên (y âm)
  const start={x:W/2,y:0};lastTop=-60;floor=-70;
  M.forEach((o,idx)=>{
    if(o.rb){const y=lastTop-46;rbs.push({y,text:o.rb,gem:o.gem});lastTop=y-26;floor=y-56;return} // chừa chỗ cho bến gỗ và thuyền phía dưới đảo
    const col=zig(side++),cx=colX(col),left=cx<W/2||(C>2&&col===0),n=o.stops.length,g={idx,seed:7+idx*13,left,k:o.ghost?.42:kOf(n),sx:1.12+LAY()*.12,sy:1.42+LAY()*.18,rot:(left?-.3:.3)+(LAY()-.5)*.14,x:cx+(LAY()-.5)*20};
    const p0=pts({...g,y:0}),mn=Math.min(...p0.map(q=>q[0])),mx=Math.max(...p0.map(q=>q[0]));if(mn<6)g.x+=6-mn;if(mx>W-6)g.x-=mx-(W-6);
    // hình đảo tính một lần (y = 0); khi dò chỗ chỉ cộng thêm y. Hình hai đảo trước cũng tính một lần.
    // điện thoại: dò từ trên đảo trước; màn rộng: dò từ ngang đảo trước (đảo kế có thể nằm cùng hàng ở cột bên)
    const gap=40+LAY()*50,prev=isl.slice(-(C+1)).map(o2=>o2.shape),base=pts({...g,y:0}),bMax=Math.max(...base.map(q=>q[1]));g.y=Math.min(floor,isl.length?isl.at(-1).y+(W>500?90:0):0)-60;
    const P=()=>base.map(q=>[q[0],q[1]+g.y]),hit=()=>{const S=P();return prev.some(A=>{const d=apart(A,S);return d<0||d<gap})||bMax+g.y>floor-(isl.length?0:gap)};
    while(hit())g.y-=12;for(let s=0;s<3&&!hit();s++)g.y+=4;while(hit())g.y-=4;
    // floor giữ nguyên tới dải chương kế: mọi đảo của chương nằm trên dải tên chương (màn rộng có đảo đứng ngang hàng)
    g.shape=P();isl.push(g);lastTop=Math.min(lastTop,Math.min(...g.shape.map(q=>q[1])))});
  const fin={x:W/2,seed:999,k:.62,sx:1.05,sy:.92,rot:0,left:false};fin.y=lastTop-70;while(isl.slice(-(C+1)).some(o=>{const d=apart(o.shape,pts(fin));return d<0||d<30}))fin.y-=6;
  const minY=Math.min(top(fin),...rbs.map(r=>r.y-30))-110,shift=-minY;
  [start,fin,...isl].forEach(o=>{o.y+=shift;delete o.shape});rbs.forEach(r=>r.y+=shift);
  return HD_CACHE[key]={isl,rbs,fin,start,H:Math.round(start.y+70)}}
function plan(g,n){const d=g.left?1:-1,a=R*g.sx*g.k*.8,b=R*g.sy*g.k*.78,P=([u,v])=>{const [x,y]=rot(d*u*a,v*b,g.rot);return [g.x+x,g.y+y]};
  const stops=(ZZ[n]||ZZ[7]).map(P),xm=P(n<=1?XUV[1]:XUV.d),shore=ptsM(g),first=stops[0]||[g.x,g.y];
  let si=0;shore.forEach((q,i)=>{if(Math.hypot(q[0]-first[0],q[1]-first[1]-30)<Math.hypot(shore[si][0]-first[0],shore[si][1]-first[1]-30))si=i});
  const sp=shore[si],dl=Math.hypot(sp[0]-g.x,sp[1]-g.y)||1,u=[(sp[0]-g.x)/dl,(sp[1]-g.y)/dl],dockEnd=[sp[0]+u[0]*30,sp[1]+u[1]*30];
  const line=[sp,...stops,xm],samples=[];for(let i=0;i<line.length-1;i++)for(let t=0;t<1;t+=.1)samples.push([line[i][0]+(line[i+1][0]-line[i][0])*t,line[i][1]+(line[i+1][1]-line[i][1])*t]);
  return {stops,xm,sp,u,dockEnd,trail:path(line,false),samples,a,b,d}}
/* ---- vẽ ---- */
function render(el,items,ts){
  // bề ngang biển theo màn hình: điện thoại 400; màn rộng giữ đảo ~1,2 lần cỡ thật, biển rộng thêm (bậc 50 để ít phải xếp lại)
  const cw=el.clientWidth||400,sc0=cw<520?cw/400:1.2;W=Math.max(400,Math.min(1400,Math.round(cw/sc0/50)*50));el.dataset.hdw=W;
  const M=model(items,ts),Lay=layout(M),H=Lay.H,isl=Lay.isl,ML=M.filter(o=>!o.rb),dockZ=0; // nút Nhiệm vụ, Lý thuyết… đã xuống thanh dưới, không che mép phải nữa
  let s=`<svg class="hd-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Bản đồ học tập lớp ${esc(String(curK))}">${DEFS}<rect width="${W}" height="${H}" fill="url(#hdSea)"/>`;
  const q=rnd(31);for(let k=0;k<Math.round(H/260);k++)s+=`<ellipse cx="${f1(q()*W)}" cy="${f1(q()*H)}" rx="${f1(90+q()*80)}" ry="${f1(40+q()*30)}" fill="url(#hdGlint)"/>`;
  s+=`<rect class="hd-wave" width="${W+160}" height="${H}" fill="url(#hdWave)"/>`;
  for(let k=0;k<Math.round(H/50);k++){const x=q()*W,y=q()*H;s+=`<path class="hd-spark" style="animation-delay:${f1(q()*3)}s" d="M${f1(x)} ${f1(y-3)}l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#fff" opacity=".5"/>`}
  const plans=isl.map((g,i)=>plan(g,ML[i].stops.length)),all=[...isl,Lay.fin];
  all.forEach((o,i)=>{if(i<isl.length&&ML[i].ghost)return;s+=`<path d="${path(ptsM(o,1.02,o.seed,1,8,16))}" fill="#05303b" fill-opacity=".4"/>`}); // bãi chưa có bài: không đổ bóng
  // mỏm đá giữa biển
  for(let k=0;k<Math.round(H/170);k++){const p=[14+q()*(W-28),40+q()*(H-80)];if(all.every(o=>!inside(ptsM(o,1.25),p))&&Lay.rbs.every(r=>Math.abs(r.y-p[1])>40)&&Math.hypot(p[0]-Lay.start.x,p[1]-Lay.start.y)>90)s+=`<g transform="translate(${f1(p[0])},${f1(p[1])}) scale(${f1(.55+q()*.45)})"><ellipse rx="18" ry="5" cy="7" fill="#ffffff26"/>${deco('rock',0,0)}</g>`}
  // thuyền đậu ở đảo có chặng kế tiếp đầu tiên
  let here=ML.findIndex(o=>!o.locked&&o.stops.some(c=>c.s==='open'));if(here<0)here=Math.max(0,ML.reduce((m,o,i)=>o.done?i:m,-1));
  // đường thuyền: hải đăng → bến đảo 1 → … → đảo kho báu (vàng = đã đi)
  const route=[{p:[Lay.start.x+30,Lay.start.y-30]},...isl.map((g,i)=>({g,i})),{fin:true}];
  for(let r=0;r<route.length-1;r++){const A=route[r],B=route[r+1],to=B.fin?[Lay.fin.x,Math.max(...ptsM(Lay.fin).map(v=>v[1]))+4]:plans[B.i].dockEnd,
      from=A.p||ptsM(A.g).reduce((m,p)=>Math.hypot(p[0]-to[0],p[1]-to[1])<Math.hypot(m[0]-to[0],m[1]-to[1])?p:m),done=A.p?here>0||ML[0]?.done:A.i<here,mx=(from[0]+to[0])/2+(A.g&&A.g.left?-40:40);
    s+=`<path d="M${f1(from[0])} ${f1(from[1])}Q${f1(mx)} ${f1((from[1]+to[1])/2)} ${f1(to[0])} ${f1(to[1])}" fill="none" stroke="${done?'#ffd23f':'#e3f6f2'}" stroke-opacity="${done?.95:.5}" stroke-width="3" stroke-dasharray="8 7" stroke-linecap="round"/>`}
  s+=lighthouse(Lay.start.x,Lay.start.y-10,curK);
  Lay.rbs.forEach(r=>s+=ribbon(r.y,r.text,r.gem));
  isl.forEach((g,i)=>{const o=ML[i],p=plans[i],dashed=o.ghost||o.draft,lk=!!o.locked;
    // đảo chưa mở: màu nhạt (cát xám, cỏ xám xanh), không phủ sương; trạm hiện ổ khoá rõ nét (thầy chê đảo sương che kín, 30/11)
    s+=`<g><path d="${path(ptsM(g,1.14,g.seed,.6))}" fill="#7ad9cd" fill-opacity="${dashed||lk?.12:.26}"/>`;
    if(dashed)s+=`<path d="${path(ptsM(g))}" fill="#f3d9a12e" stroke="#f3d9a1" stroke-opacity=".8" stroke-width="2.5" stroke-dasharray="8 7"/>`;
    else{s+=`<path d="${path(ptsM(g,1.025))}" fill="none" stroke="#fff" stroke-opacity="${lk?.3:.6}" stroke-width="2.4"/>`+
      `<path d="${path(ptsM(g,1,g.seed,1,0,10))}" fill="${lk?'#9c8f74':'url(#hdCliff)'}"/><path d="${path(ptsM(g))}" fill="${lk?'#e3dac4':'url(#hdSand)'}"/>`+
      `<path d="${path(ptsM(g,.84,g.seed+1,1.2,0,-5))}" fill="${lk?'#b9c7b0':'url(#hdGrass)'}"/>`;
      if(o.stops.length){s+=`<path d="${p.trail}" fill="none" stroke="${lk?'#c9bc9c':'#a87a45'}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/><path d="${p.trail}" fill="none" stroke="${lk?'#ece4d0':'#f0d8a6'}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`}
      if(!lk){const busy=[...p.stops,p.xm],inner=ptsM(g,.84,g.seed+1,1.2,0,-5);let put=0,tufts=0;
      for(const [u,v,k] of [[p.d>0?-.05:.05,.05,i%3===0?'sakura':'trees'],...DECO_UV]){const isT=k==='tuft';if(isT?tufts>=3:put>=(g.k<.8?1:3))continue;const [x0,y0]=rot(p.d*u*p.a/.8,v*p.b/.78,g.rot),pt=[g.x+x0,g.y+y0];
        if(busy.every(c=>Math.hypot(c[0]-pt[0],c[1]-pt[1])>(isT?34:50))&&p.samples.every(c=>Math.hypot(c[0]-pt[0],c[1]-pt[1])>(isT?14:24))&&inside(inner,pt)){s+=deco(k,pt[0],pt[1]);isT?tufts++:put++}}}}
    if(o.draft&&o.stops.length)s+=`<path d="${p.trail}" fill="none" stroke="#f3d9a1" stroke-opacity=".45" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 10"/>`;
    if(o.stops.length)s+=dock(p.sp,p.u);
    if(o.stops.length&&!o.draft)s+=X(!!o.done,p.xm[0],p.xm[1]);
    const tools=toolsFor(o.stops.length);
    o.stops.forEach((c,k)=>{const [px,py]=p.stops[k];s+=stopSVG(px,py,c.tool||tools[k],c.s,`class="hd-stop" role="button" tabindex="0" ${c.a.replace(/\s*role="button"\s*tabindex="0"/,'')}`)});
    // số bài: ở dải biển bên trái (bên phải là cột nút Lý thuyết, Ôn tập…), chỗ trống gần đảo nhất
    const shapes=all.map(o2=>ptsM(o2,1.12)),free=(x,y)=>shapes.every(P=>[[0,0],[22,0],[-22,0],[0,22],[0,-22]].every(([a,b])=>!inside(P,[x+a,y+b])))&&Lay.rbs.every(r=>Math.abs(r.y-y)>40)&&Math.hypot(x-Lay.start.x,y-Lay.start.y)>80;
    // điện thoại: mép trái biển; màn rộng: sát bờ trái hoặc phải của chính đảo (tránh cột nút bên phải)
    const gx=ptsM(g).map(v=>v[0]),gmn=Math.min(...gx),gmx=Math.max(...gx),xs=W>500?[gmn-28,gmn-58,gmx+28,gmx+58].filter(x=>x>24&&x<W-24-dockZ):[34,64,94];
    let tx=xs[0]||34,ty=g.y,put=false;
    // số bài cắm như lá cờ trên mép bờ phía trên của chính đảo (trên trái, không được thì trên phải), không trôi ngoài biển (thầy chê 30/11)
    {const sh=ptsM(g),busy=[...p.stops,p.xm];
      for(const f of [q=>q[0]*.8+q[1],q=>-q[0]*.8+q[1],q=>q[0],q=>-q[0]]){const e=sh.reduce((m,v)=>f(v)<f(m)?v:m),c=[e[0]+(g.x-e[0])*.1,e[1]+(g.y-e[1])*.1];
        if(busy.every(b=>Math.hypot(b[0]-c[0],b[1]-c[1])>46)&&c[0]>24&&c[0]<W-24){tx=c[0];ty=c[1];put=true;break}}}
    if(o.ghost){tx=g.x;ty=g.y;put=true} // bãi cát chưa có bài: số nằm giữa bãi
    if(!put)found:for(let off=0;off<=260;off+=20)for(const sg of off?[-1,1]:[1])for(const x of xs){if(free(x,g.y+sg*off)){tx=x;ty=g.y+sg*off;break found}}
    s+=`<g class="hd-tag" ${o.tagA} transform="translate(${tx},${f1(ty)})" role="button" tabindex="0"><circle r="26" fill="#000" fill-opacity="0"/><circle cx="2" cy="3" r="19" fill="#0003"/><circle r="19" fill="${dashed?'#0b4152':'#a8743a'}" stroke="${dashed?'#f3d9a1':'#fff6df'}" stroke-width="3"${dashed?' stroke-dasharray="4 3"':''}/><text y="7" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="${String(o.tag).length>2?15:21}" fill="${dashed?'#f3d9a1':'#fff6df'}">${esc(String(o.tag))}</text>${o.warn?`<circle cx="15" cy="-15" r="7" fill="${o.warn==='late'?'#ef3b55':'#ff9f1a'}" stroke="#fff" stroke-width="2"/><text x="15" y="-11" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">!</text>`:''}</g></g>`;
  });
  // đảo kho báu cuối năm
  // như bản đồ cũ: mọi bài có câu hỏi đều xong, và không còn bài nào chưa có câu hỏi
  const F=Lay.fin,learn=ML.filter(o=>o.stops.some(c=>c.s!=='free'&&c.s!=='draft')),allDone=learn.length>0&&learn.every(o=>o.done)&&!ML.some(o=>o.ghost);
  s+=`<g class="hd-tag" data-fin="1" role="button" tabindex="0" aria-label="Kho báu cuối năm"><path d="${path(ptsM(F,1.2,F.seed,.6))}" fill="#7ad9cd" fill-opacity=".28"/><path d="${path(ptsM(F,1,F.seed,1,0,9))}" fill="url(#hdCliff)"/><path d="${path(ptsM(F))}" fill="url(#hdSand)"/><path d="${path(ptsM(F,.7,F.seed+1,1.2,0,-4))}" fill="url(#hdGrass)"/>
   ${deco('pine',F.x-48,F.y-14)}${deco('trees',F.x+50,F.y-10)}<g transform="translate(${F.x},${f1(F.y+4)}) scale(1.9)">${allDone?'<path d="M-12 -1h24v10h-24z" fill="#a8641f"/><path d="M-12 -1l3-10h18l3 10z" fill="#c77b2a"/><circle cx="-3" cy="-4" r="2.4" fill="#ffd23f"/><circle cx="4" cy="-5" r="2.6" fill="#fff3a6"/>':'<path d="M-12 -1h24v10h-24z" fill="#8a5a22"/><path d="M-12 -1l3-10h18l3 10z" fill="#a8641f"/><rect x="-3" y="-3" width="6" height="6" rx="1" fill="#ffd23f"/>'}</g></g>`;
  const ph=plans[here];if(ph)s+=boat(ph.dockEnd[0]+ph.u[0]*14,ph.dockEnd[1]+ph.u[1]*14+4);
  el.classList.add('hd-on');
  el.innerHTML=`<div class="hd-cw"><svg class="hd-compass" viewBox="-30 -30 60 60" aria-hidden="true"><circle r="27" fill="#072d38cc" stroke="#e3f6f2" stroke-opacity=".55" stroke-width="1.5"/><circle r="20" fill="none" stroke="#e3f6f2" stroke-opacity=".25" stroke-dasharray="1 4"/><path d="M0 -22l5 22h-10z" fill="#ef3b55"/><path d="M0 22l5-22h-10z" fill="#e3f6f2"/><path d="M-22 0l22-4v8z" fill="#e3f6f288"/><path d="M22 0l-22-4v8z" fill="#e3f6f288"/><circle r="3" fill="#ffd23f"/></svg></div><div class="hd">${s}</svg></div>`;
  // chạm số bài kiểu cũ / kho báu cuối năm: chỉ hiện tên (ít chữ)
  el.querySelectorAll('[data-hn]').forEach(b=>b.onclick=()=>{sfx.tap();toast(b.dataset.hn)});
  const fin=el.querySelector('[data-fin]');if(fin)fin.onclick=()=>{sfx.tap();toast(allDone?'Đã mở kho báu cuối năm!':`Kho báu cuối năm: qua mọi bài của lớp ${curK}`)};
  // bàn phím: Enter/Space như chạm
  el.querySelector('.hd-svg').addEventListener('keydown',e=>{const t=e.target.closest('[role="button"]');if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();t.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
  // mở ở chỗ thuyền đang đậu
  requestAnimationFrame(()=>{const sv=el.querySelector('.hd-svg');if(!sv||!ph)return;const sc=sv.getBoundingClientRect().width/W;el.scrollTop=Math.max(0,ph.sp[1]*sc-el.clientHeight*.55)});
}
// Đổi cỡ cửa sổ / xoay máy: bề ngang biển đổi bậc thì vẽ lại bản đồ đang mở
let rzT=0;window.addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{const el=document.getElementById('tmap'),scr=document.getElementById('journey');
  if(!el||!scr||!scr.classList.contains('on')||!el.dataset.hdw)return;const cw=el.clientWidth||400,sc0=cw<520?cw/400:1.2,w2=Math.max(400,Math.min(1400,Math.round(cw/sc0/50)*50));
  if(String(w2)!==el.dataset.hdw&&typeof journey==='function')journey()},250)});
return {render};
})();
// Lắc nhẹ điểm chạm bị khoá (dùng được cho cả nút HTML và điểm dừng SVG của hải đồ)
function nudge(n){const t=n.querySelector&&n.querySelector('.hd-in')||n;t.classList.remove('hd-shake');void t.getBoundingClientRect();t.classList.add('hd-shake')}
