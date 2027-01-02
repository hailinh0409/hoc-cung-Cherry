/* ---------- dạng mới: Sắp xếp lời giải (exsx) và Sơ đồ phân tích đi lên (exsd) ----------
   Chạm ô trống (dòng lời giải / ô sơ đồ) rồi chạm khối ở kho bên dưới để điền; chạm MỘT lần vào ô đã có khối để gỡ khối (thầy chốt 14/12/2026, không bắt chạm hai lần).
   Bản đồ: phải đúng hết mới tính đúng. Thi đấu: được điểm theo tỉ lệ dòng/ô đúng (G.frac). */
/* Từ 09/12/2026 file này KHÔNG gói vào app.html: build biến thành public/q2.js, app tải khi sắp gặp câu dạng này (client/app.js loadQ2).
   isQ2, q2Slots, SD_SLOT_S, SX_EXTRA_S nằm trong app.js (cần trước khi tải). CSS các dạng này: client/q2.css (build nhúng vào file).
   Dạng thêm cho trạm luyện (lib/latex.js): expl (phân loại), exld (luôn/có khi/không bao giờ đúng), exloi (tìm dòng sai),
   exdien (điền thẻ vào chỗ trống), exfbs (nhiều ô đáp số), exuoc (ước lượng bằng thanh trượt). */
const tsP=el=>window.__mjReady?MathJax.typesetPromise([el]).catch(()=>{}).then(()=>mathFit(el)):Promise.resolve();
const sdById=q=>Object.fromEntries(q.nodes.map(n=>[n.id,n]));
const sdOrder=q=>{const out=[],root=q.nodes.find(n=>!n.p),walk=n=>{out.push(n);q.nodes.filter(c=>c.p===n.id).forEach(walk)};if(root)walk(root);return out};

function q2Init(q){
  if(Q2X[q.type])return void(G.q2=Q2X[q.type].init(q));
  if(q.type==='exsx'){let id=0;const bl=[...q.steps.map((s,i)=>({t:s.t,k:'s',i})),...(q.bad||[]).filter(b=>!q.steps.some(s=>s.t===b.t)).map(b=>({t:b.t,k:'x',why:b.why||''}))];
    G.q2={blocks:shuffle(bl).map(b=>({...b,id:id++})),place:q.steps.map(()=>null),sel:null};return}
  const order=sdOrder(q),hid=new Set(q.hid),hidc=new Set(q.hidc),slots=[];
  order.forEach(n=>{if(hid.has(n.id))slots.push({key:'n'+n.id,kind:'n',id:n.id});if(hidc.has(n.id))slots.push({key:'c'+n.id,kind:'c',id:n.id})});
  const dedup=a=>a.filter(b=>!b.trap||!a.some(x=>!x.trap&&x.t===b.t));
  const nb=order.filter(n=>hid.has(n.id)).map(n=>({t:n.t,k:'n',nid:n.id})).concat((q.bad||[]).map(b=>({t:b.t,k:'n',why:b.why||'',trap:1})));
  const cb=order.filter(n=>hidc.has(n.id)).map(n=>({t:n.c,k:'c',nid:n.id})).concat((q.badc||[]).map(b=>({t:b.t,k:'c',why:b.why||'',trap:1})));
  let id=0;const nblk=shuffle(dedup(nb)).map(b=>({...b,id:id++})),cblk=shuffle(dedup(cb)).map(b=>({...b,id:id++}));
  G.q2={slots,nblk,cblk,fill:{},sel:(slots.find(s=>s.kind==='n')||slots[0]||{}).key||null}}
const q2Blk=(id,S=G.q2)=>{return (S.blocks||S.nblk.concat(S.cblk)).find(b=>b.id===id)};

/* ---- sơ đồ: HTML (dùng cho màn làm bài, lời giải đúng, xem đáp án). v = {txt(key), cls(key), src(n), hl, live} ---- */
function sdHTML(q,v){const by=sdById(q),hid=new Set(q.hid),hidc=new Set(q.hidc),kids=id=>q.nodes.some(c=>c.p===id),H=k=>v.hl&&v.hl.has(k)?' hl':'';let h='';
  const slot=(key,cc,empty)=>{const t=v.txt(key),tg=v.live?'button':'span';return `<${tg} class="sd-slot${cc?' cc':''} ${t!=null?'full':'empty'} ${v.cls(key)||''}${v.live&&G.q2&&G.q2.sel===key?' sel':''}${H(key)}" data-s="${key}">${t!=null?tex(t):empty}</${tg}>`};
  q.nodes.forEach(n=>{const leaf=!kids(n.id),src=hid.has(n.id)?v.src(n):n;
    const box=`<div class="sd-tb${hid.has(n.id)?' hs':''}" data-tb="${esc(n.id)}" data-par="${esc(n.p)}">${hid.has(n.id)?slot('n'+n.id,false,'?'):tex(n.t)}</div>`;
    const why=hidc.has(n.id)?slot('c'+n.id,true,'? căn cứ'):(src&&src.c?`<span class="sd-chip${H('c'+n.id)}">${tex(src.c)}</span>`:'');
    h+=`<div class="sd-node" data-node="${esc(n.id)}">${box}${leaf&&why?`<div class="sd-lr">${why}</div>`:''}</div>`;
    if(!leaf)h+=`<div class="sd-jn" data-jn="${esc(n.id)}">${why||(hid.has(n.id)&&!src?'<span class="sd-pend">…</span>':'<span class="sd-dot"></span>')}</div>`});
  return `<div class="sd-box"><div class="sd-tw"><div class="sd-sz"><div class="sd-ti"><svg class="sd-ar"></svg>${h}</div></div></div><button class="sd-eg l" aria-label="Xem nhánh bên trái">‹</button><button class="sd-eg r" aria-label="Xem nhánh bên phải">›</button></div><div class="sd-panh">⟷ Vuốt ngang để xem các nhánh hai bên</div>`}
// Sơ đồ đã điền đúng hết (lời giải đúng / xem đáp án)
function sdFull(q,hl){const by=sdById(q);return sdHTML(q,{txt:k=>{const n=by[k.slice(1)];return k[0]==='n'?n.t:n.c},cls:()=>'',src:n=>n,hl,live:false})}

/* ---- xếp cây nhánh ngang: kết luận ở trên, các ô cần có ở dưới, mũi tên đi lên.
   Mỗi nhánh con đặt sát nhánh bên cạnh nhất có thể, chỉ cần không chồng nhau ở cùng một tầng. ---- */
function sdPlace(ti){const GAP=14,VG=24,PAD=6;ti.style.width='2000px';
  const E={},J={},Wd={},dep={},par={},ids=[];
  ti.querySelectorAll('.sd-node').forEach(e=>{const id=e.dataset.node;ids.push(id);E[id]=e;J[id]=ti.querySelector(`.sd-jn[data-jn="${CSS.escape(id)}"]`);par[id]=e.querySelector('.sd-tb').dataset.par||'';
    Wd[id]=Math.max(e.offsetWidth,J[id]?J[id].offsetWidth:0)});
  const kids=id=>ids.filter(c=>par[c]===id),root=ids.find(id=>!par[id]);if(!root)return;
  const ht=k=>{const c=kids(k);return c.length?1+Math.max(...c.map(ht)):0};
  // nhánh lá đứng cạnh nhau, nhánh sâu nằm về một phía để mũi tên ngắn và không cắt nhau
  const order=id=>{const ks=kids(id),lv=ks.filter(k=>!ht(k)),dp=ks.filter(k=>ht(k));if(!dp.length||!lv.length)return ks;
    const before=lv.slice(0,Math.ceil(lv.length/2)),after=lv.slice(before.length);return dp.length===1?[...before,...dp,...after]:[...lv,...dp]};
  const lay=(id,d)=>{dep[id]=d;const half=Wd[id]/2,ks=order(id);if(!ks.length)return{pos:{[id]:0},L:[-half],R:[half]};
    const subs=ks.map(k=>lay(k,d+1)),offs=[];let L=null,R=null;
    subs.forEach(sb=>{if(!L){offs.push(0);L=sb.L.slice();R=sb.R.slice();return}
      let off=-Infinity;for(let k=0;k<Math.min(R.length,sb.L.length);k++)off=Math.max(off,R[k]+GAP-sb.L[k]);offs.push(off);
      sb.L.forEach((v,k)=>{L[k]=k<L.length?Math.min(L[k],v+off):v+off;R[k]=k<R.length?Math.max(R[k],sb.R[k]+off):sb.R[k]+off})});
    const mid=(offs[0]+offs[offs.length-1])/2,pos={[id]:0};subs.forEach((sb,i)=>{for(const x in sb.pos)pos[x]=sb.pos[x]+offs[i]-mid});
    return{pos,L:[-half,...L.map(v=>v-mid)],R:[half,...R.map(v=>v-mid)]}};
  const r=lay(root,0),minL=Math.min(...r.L),maxR=Math.max(...r.R),nd=Math.max(...Object.values(dep))+1,BH=Array(nd).fill(0),JH=Array(nd).fill(0);
  ids.forEach(id=>{BH[dep[id]]=Math.max(BH[dep[id]],E[id].offsetHeight);if(J[id])JH[dep[id]]=Math.max(JH[dep[id]],J[id].offsetHeight)});
  const Y=[PAD];for(let d=0;d<nd-1;d++)Y.push(Y[d]+BH[d]+VG+JH[d]+VG);
  ids.forEach(id=>{const x=r.pos[id]-minL+PAD,d=dep[id],e=E[id];e.style.left=(x-e.offsetWidth/2)+'px';e.style.top=Y[d]+'px';
    if(J[id]){J[id].style.left=(x-J[id].offsetWidth/2)+'px';J[id].style.top=(Y[d]+BH[d]+VG)+'px'}});
  ti.style.width=(maxR-minL+2*PAD)+'px';ti.style.height=(Y[nd-1]+BH[nd-1]+PAD)+'px'}
function sdArrow(x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,h=9,w=5.5,bx=x2-ux*h,by=y2-uy*h;
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}"/><polygon points="${x2},${y2} ${bx-uy*w},${by+ux*w} ${bx+uy*w},${by-ux*w}"/>`}
function sdLayOne(wrap){const sz=wrap.firstElementChild,ti=sz.firstElementChild,svg=ti.querySelector('svg.sd-ar');if(!wrap.clientWidth)return;ti.style.transform='none';sdPlace(ti);
  // đo bằng offset (không bị ảnh hưởng bởi hiệu ứng phóng to/thu nhỏ của khung chứa)
  const R=e=>{let l=0,t=0,x=e;while(x&&x!==ti){l+=x.offsetLeft;t+=x.offsetTop;x=x.offsetParent}return{l,t,w:e.offsetWidth,h:e.offsetHeight}};let p='';
  ti.querySelectorAll('.sd-jn').forEach(j=>{const id=j.dataset.jn,tb=ti.querySelector(`.sd-tb[data-tb="${CSS.escape(id)}"]`);if(!tb)return;const T=R(tb),J=R(j),cx=J.l+J.w/2;
    p+=sdArrow(cx,J.t-3,T.l+T.w/2,T.t+T.h+3);
    ti.querySelectorAll(`.sd-tb[data-par="${CSS.escape(id)}"]`).forEach(k=>{const K=R(k),kx=K.l+K.w/2,ex=cx+Math.max(-J.w/2+8,Math.min(J.w/2-8,(kx-cx)*.25));p+=sdArrow(kx,K.t-3,ex,J.t+J.h+3)})});
  const W=ti.offsetWidth,H=ti.offsetHeight;svg.setAttribute('width',W);svg.setAttribute('height',H);svg.innerHTML=p;
  // vừa màn thì thu nhỏ; quá rộng (nhỏ hơn 70%) thì giữ 70% và cho vuốt ngang, mở ra ở giữa (ngay dưới kết luận)
  let s=Math.min(1,(wrap.clientWidth-8)/W);const pan=s<.7;if(pan)s=.7;const box=wrap.parentElement;box.classList.toggle('pan',pan);
  ti.style.transform=`scale(${s})`;sz.style.width=W*s+'px';sz.style.height=H*s+'px';
  if(pan&&!wrap.dataset.c){wrap.dataset.c=1;wrap.scrollLeft=(wrap.scrollWidth-wrap.clientWidth)/2}
  const edge=()=>{const mx=wrap.scrollWidth-wrap.clientWidth;box.classList.toggle('L',pan&&wrap.scrollLeft>4);box.classList.toggle('R',pan&&wrap.scrollLeft<mx-4)};
  wrap.onscroll=()=>{if(wrap.closest('#stage')&&G&&G.q2)G.q2.sx=wrap.scrollLeft;edge()};edge();
  box.querySelector('.sd-eg.l').onclick=()=>wrap.scrollBy({left:-wrap.clientWidth*.6,behavior:'smooth'});
  box.querySelector('.sd-eg.r').onclick=()=>wrap.scrollBy({left:wrap.clientWidth*.6,behavior:'smooth'})}
function sdLay(root){if(!root||!root.querySelectorAll)return;root.querySelectorAll('.sd-tw').forEach(w=>{try{sdLayOne(w)}catch(e){}})}
if(window.ResizeObserver){let lw=0;new ResizeObserver(()=>{const w=document.body.clientWidth;if(w!==lw){lw=w;sdLay(document.body)}}).observe(document.body)}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>sdLay(document.body));

/* ---- màn làm bài ---- */
function q2Area(q){const S=G.q2,mk=S.mark||{};
  if(Q2X[q.type])return Q2X[q.type].area(q,S,mk);
  if(q.type==='exsx')return `<div class="sx-lbl">Lời giải (${S.place.filter(x=>x!=null).length}/${S.place.length} dòng)</div><ol class="sx-sol">${S.place.map((b,i)=>{const B=b!=null?q2Blk(b):null;
    return `<li><button class="sx-ln ${B?'full':'empty'} ${mk[i]||''}${S.sel===i&&!G.done?' sel':''}" data-ln="${i}"><span class="n">${i+1}</span><span class="t">${B?tex(B.t):'Chạm một khối ở kho để điền'}</span></button></li>`}).join('')}</ol>`;
  const by=sdById(q);
  return `<div class="sx-lbl">Sơ đồ: có các ô dưới thì suy ra ô trên</div>`+sdHTML(q,{live:!G.done,cls:k=>mk[k]||'',hl:null,
    txt:k=>S.fill[k]!=null?q2Blk(S.fill[k]).t:null,src:n=>{const F=S.fill['n'+n.id],B=F!=null?q2Blk(F):null;return B&&!B.trap?by[B.nid]:null}})}
// Trạm kĩ năng (thầy chốt 10/12/2026): xếp/điền đủ là chấm luôn, không nút Kiểm tra; trừ nhiều ô số và thanh trượt (em còn đang gõ/kéo)
const q2Ngay=q=>G.mode==='man'&&q.type!=='exfbs'&&q.type!=='exuoc';
function q2Dock(q){if(G.done)return '';const S=G.q2,K=G.mode==='rank'||q2Ngay(q)||G.cuon; // G.cuon: đề ôn tập dạng cuộn, chấm khi nộp
  if(Q2X[q.type]){const d=Q2X[q.type].dock(q,S),on=q2Full(q,S)?'':'disabled';
    // bàn phím số: nút Kiểm tra nằm vào 2 ô trống hàng cuối (cạnh 0 và ","), không thêm hàng riêng (thầy góp ý 10/12/2026)
    if(!K&&d.startsWith('<div class="pad">'))return `<div class="q2kho">${d.slice(0,-6)}<button class="go" id="q2chk" ${on}>Kiểm tra</button></div></div>`;
    return `<div class="q2kho">${d}${K?'':`<button class="btn" id="q2chk" ${on}>Kiểm tra</button>`}</div>`}
  if(q.type==='exsx'){const used=new Set(S.place.filter(x=>x!=null));
    return `<div class="q2kho"><p class="tip">Chạm khối để điền vào dòng trống (hoặc dòng đang sáng). Chạm dòng đã điền để gỡ khối.</p><h3>Kho khối${S.blocks.some(b=>b.k==='x')?' · có khối sai lẫn vào':''}</h3><div class="blks">${S.blocks.map(b=>`<button class="blk${used.has(b.id)?' used':''}" data-b="${b.id}">${tex(b.t)}</button>`).join('')}</div>${K?'':`<button class="btn" id="q2chk" ${S.place.every(x=>x!=null)?'':'disabled'}>Kiểm tra</button>`}</div>`}
  const used=new Set(Object.values(S.fill)),sk=S.sel&&S.sel[0],kind=sk||((S.slots.find(x=>S.fill[x.key]==null)||S.slots[0]||{}).kind);
  const grp=(arr,k,title)=>arr.length?`<h3>${title}${kind===k?'<span class="need">ô đang sáng cần</span>':''}</h3><div class="blks${kind!==k?' off':''}">${arr.map(b=>`<button class="blk${k==='c'?' cc':''}${used.has(b.id)?' used':''}" data-b="${b.id}">${tex(b.t)}</button>`).join('')}</div>`:'';
  return `<div class="q2kho"><p class="tip">Chạm một ô để chọn, chạm ô đã điền để gỡ khối ra.</p>${kind==='c'?grp(S.cblk,'c','Căn cứ')+grp(S.nblk,'n','Mệnh đề'):grp(S.nblk,'n','Mệnh đề')+grp(S.cblk,'c','Căn cứ')}${K?'':`<button class="btn" id="q2chk" ${S.slots.every(s=>S.fill[s.key]!=null)?'':'disabled'}>Kiểm tra</button>`}</div>`}
function q2Draw(){const q=cur(),a=$('#q2a'),d=$('#dock');if(!a)return;const st=$('#stage'),y=st.scrollTop,sx=G.q2.sx;
  if(window.__mjReady&&MathJax.typesetClear)try{MathJax.typesetClear([a,d])}catch(e){}
  const dn=q.type==='exdien'&&$('#qc .stem');if(dn){if(window.__mjReady&&MathJax.typesetClear)try{MathJax.typesetClear([dn])}catch(e){}dnStem(q)}
  a.innerHTML=q2Area(q);d.innerHTML=q2Dock(q);q2Bind(q);if(G.mode==='rank'&&typeof rkBar==='function')rkBar();if(G.cuon)cuonDoi();
  if(!G.done&&q2Ngay(q)&&q2Full(q,G.q2))setTimeout(()=>{if(!G.done&&cur()===q)q2Check(q)},350);
  const fix=()=>{sdLay(a);const w=a.querySelector('.sd-tw');if(w&&sx!=null)w.scrollLeft=sx;if(!G.cuon)st.scrollTop=y};fix();
  Promise.all([tsP(a),tsP(d),dn?tsP(dn):0]).then(fix)}
function q2Bind(q){const S=G.q2;
  if(Q2X[q.type]){Q2X[q.type].bind(q,S);const c=$('#q2chk');if(c)c.onclick=()=>q2Check(q);return}
  $$('#q2a [data-ln]').forEach(b=>b.onclick=()=>{if(G.done)return;sfx.tap();const i=+b.dataset.ln;if(S.place[i]!=null){S.place[i]=null;S.sel=i}else S.sel=S.sel===i?null:i;q2Draw()});
  $$('#q2a button[data-s]').forEach(b=>b.onclick=()=>{if(G.done)return;sfx.tap();const k=b.dataset.s;if(S.fill[k]!=null)delete S.fill[k];S.sel=k;q2Draw()});
  $$('#dock [data-b]').forEach(b=>b.onclick=()=>{if(G.done)return;sfx.tap();const B=q2Blk(+b.dataset.b);
    if(q.type==='exsx'){const i=S.sel!=null?S.sel:S.place.indexOf(null);if(i>=0){S.place[i]=B.id;S.sel=null}}
    else{const s=S.slots.find(s=>s.key===S.sel&&s.kind===B.k)||S.slots.find(s=>s.kind===B.k&&S.fill[s.key]==null);if(!s)return;S.fill[s.key]=B.id;
      const nx=S.slots.find(x=>x.kind===s.kind&&S.fill[x.key]==null)||S.slots.find(x=>S.fill[x.key]==null);S.sel=nx?nx.key:null}
    q2Draw()});
  const c=$('#q2chk');if(c)c.onclick=()=>q2Check(q)}

/* ---- chấm ---- */
function q2Score(q,S){const wrong=[];let ok=0,tot=0,right='',ans='';S.mark={};
  if(Q2X[q.type])return Q2X[q.type].score(q,S);
  if(q.type==='exsx'){const runs=[];q.steps.forEach((s,i)=>{const r=runs[runs.length-1];if(r&&s.g&&r.g===s.g)r.e=i;else runs.push({g:s.g,s:i,e:i})});
    const runOf=i=>runs.findIndex(r=>r.s<=i&&i<=r.e);
    S.place.forEach((id,i)=>{const B=q2Blk(id,S);tot++;const good=B.k==='s'&&runOf(B.i)===runOf(i);S.mark[i]=good?'ok':'no';if(good){ok++;return}
      const r=runs[runOf(B.i)];wrong.push(B.k==='x'?`Dòng ${i+1}: <span class="q2b">${tex(B.t)}</span> là khối sai.${B.why?' '+tex(B.why):''}`:`Dòng ${i+1}: <span class="q2b">${tex(B.t)}</span> đúng nhưng phải ở dòng ${r.s===r.e?r.s+1:(r.s+1)+' hoặc '+(r.e+1)}.`)});
    ans=S.place.map((id,i)=>(i+1)+') '+q2Blk(id,S).t).join('; ');right=sxRight(q)}
  else{const by=sdById(q),nodeOk={},hl=new Set(),groups={};
    // các ô lá cùng ô cha được đổi chỗ cho nhau
    S.slots.filter(s=>s.kind==='n').forEach(s=>{const n=by[s.id],leaf=!q.nodes.some(c=>c.p===n.id),g=leaf?'L'+n.p:'N'+n.id;(groups[g]=groups[g]||[]).push(s)});
    Object.values(groups).forEach(ss=>{const need=ss.map(s=>by[s.id].t);ss.forEach(s=>{const B=q2Blk(S.fill[s.key],S);tot++;const j=!B.trap?need.indexOf(B.t):-1,good=j>=0;
      if(good){need.splice(j,1);ok++;nodeOk[s.id]=B.nid}S.mark[s.key]=good?'ok':'no';
      if(!good){if(!B.trap)hl.add('n'+B.nid);wrong.push(B.trap?`<span class="q2b">${tex(B.t)}</span> là khối sai.${B.why?' '+tex(B.why):''}`:`<span class="q2b">${tex(B.t)}</span> đúng nhưng đặt nhầm ô. Chỗ đúng của nó được tô viền vàng trong sơ đồ đúng.`)}})});
    S.slots.filter(s=>s.kind==='c').forEach(s=>{const B=q2Blk(S.fill[s.key],S);tot++;const occ=nodeOk[s.id]||s.id,exp=by[occ].c,good=!B.trap&&B.t===exp;
      S.mark[s.key]=good?'ok':'no';if(good){ok++;return}if(!B.trap)hl.add('c'+B.nid);
      wrong.push(B.trap?`Căn cứ <span class="q2b">${tex(B.t)}</span> chưa đúng.${B.why?' '+tex(B.why):''}`:`Căn cứ <span class="q2b">${tex(B.t)}</span> đặt nhầm chỗ (ô này cần: ${tex(exp)}). Chỗ đúng của nó được tô viền vàng.`)});
    ans=S.slots.map(s=>'ô '+s.key+': '+q2Blk(S.fill[s.key],S).t).join('; ');right=sdFull(q,hl)}
  return {ok,tot,wrong,right,ans}}
function q2Check(q){const S=G.q2,{ok,tot,wrong,right,ans}=q2Score(q,S);G.ansTxt=ans;
  const all=ok===tot;G.done=true;G.frac=tot?ok/tot:0;$('#qc').classList.add('lock');if(G.mode==='rank')S.mark={}; // Thi đấu: không tô đúng/sai trong trận
  q2Draw();
  const D=Q2X[q.type]||{don:q.type==='exsx'?'dòng':'ô',dung:q.type==='exsx'?'Lời giải đúng:':'Sơ đồ đúng:'};
  result(all,$('#q2a'),all?'':whyBox(wrong)+`<div class="q2r">${tot>1?`Đúng ${ok}/${tot} ${D.don}${G.mode==='rank'&&ok?` · được ${Math.round(100*G.frac)}% điểm câu`:''}. `:''}${D.dung}</div>${right}`)}
function sxRight(q){const runs={};q.steps.forEach((s,i)=>{if(s.g)(runs[s.g]=runs[s.g]||[]).push(i+1)});
  return `<ol class="sx-sol">${q.steps.map((s,i)=>`<li><div class="sx-ln full"><span class="n">${i+1}</span><span class="t">${tex(s.t)}</span></div></li>`).join('')}</ol>`+
    Object.values(runs).filter(r=>r.length>1).map(r=>`<div class="q2r">Dòng ${r.join(', ')} đổi chỗ cho nhau được.</div>`).join('')}
// Xem đáp án (câu đã lưu, sửa câu, báo lỗi, hết giờ)
function q2Answer(q){const w=x=>x?`<div class="vw">↳ ${tex(x)}</div>`:'';
  if(Q2X[q.type])return Q2X[q.type].right(q);
  const bad=(xs,lab)=>(xs||[]).map(b=>`<div class="va">${lab}: ${tex(b.t)}${w(b.why)}</div>`).join('');
  return q.type==='exsx'?sxRight(q)+bad(q.bad,'Khối sai'):sdFull(q,null)+bad(q.bad,'Mệnh đề sai')+bad(q.badc,'Căn cứ sai')}

// Đã làm đủ để bấm Kiểm tra / nộp (Thi đấu: client/app.js rkDone)
function q2Full(q,S){if(!S)return false;if(Q2X[q.type])return Q2X[q.type].full(q,S);
  return q.type==='exsx'?S.place.every(x=>x!=null):S.slots.every(x=>S.fill[x.key]!=null)}

/* ---- kéo thẻ: thẻ [data-b] kéo được tới chỗ thả [data-drop]; chạm (không kéo) vẫn là chọn như cũ ---- */
let q2KeoTat=0;
function q2Keo(onDrop){$$('#q2a [data-b],#dock [data-b]').forEach(el=>{el.onpointerdown=e=>{if(G.done||e.button>0)return;
  const x0=e.clientX,y0=e.clientY,r=el.getBoundingClientRect();let gh=null,over=null;
  const mv=ev=>{if(!gh){if(Math.hypot(ev.clientX-x0,ev.clientY-y0)<8)return;gh=el.cloneNode(true);gh.className+=' q2gh';
      Object.assign(gh.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',zIndex:999,pointerEvents:'none',margin:0});document.body.appendChild(gh);el.classList.add('keo')}
    ev.preventDefault();gh.style.transform=`translate(${ev.clientX-x0}px,${ev.clientY-y0}px) rotate(-2deg)`;
    const t=document.elementFromPoint(ev.clientX,ev.clientY),d=t&&t.closest('[data-drop]');if(d!==over){over&&over.classList.remove('over');over=d;d&&d.classList.add('over')}};
  const up=()=>{document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);
    if(!gh)return;gh.remove();el.classList.remove('keo');over&&over.classList.remove('over');q2KeoTat=Date.now();if(over){sfx.tap();onDrop(el.dataset.b,over.dataset.drop)}};
  document.addEventListener('pointermove',mv,{passive:false});document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)}})}
const q2Cham=f=>e=>{if(Date.now()-q2KeoTat<350||G.done)return;sfx.tap();f(e.currentTarget)}; // bỏ cú chạm ngay sau khi thả thẻ

/* ---- các dạng của trạm luyện ---- */
const plRight=q=>`<div class="pl-ks">${q.groups.map((g,k)=>`<div class="pl-k"><h4>${tex(g)}</h4><div class="pl-in">${q.items.filter(it=>it.g===k).map(it=>`<span class="blk">${tex(it.t)}</span>`).join('')}</div></div>`).join('')}</div>`;
const PL={don:'thẻ',dung:'Xếp đúng:',
  init:q=>({cards:shuffle(q.items.map((it,i)=>({t:it.t,i,id:i}))),at:{},sel:null}),
  full:(q,S)=>q.items.every((_,i)=>S.at[i]!=null),
  area:(q,S,mk)=>`<div class="pl-ks${q.type==='exld'?' ld':''}">${q.groups.map((g,k)=>`<div class="pl-k" data-drop="${k}" role="button" tabindex="0"><h4>${tex(g)}</h4><div class="pl-in">${S.cards.filter(c=>S.at[c.i]===k).map(c=>`<button class="blk ${mk[c.i]||''}" data-b="${c.i}" data-trong="1">${tex(c.t)}</button>`).join('')||'<i>Thả thẻ vào đây</i>'}</div></div>`).join('')}</div>`,
  dock:(q,S)=>{const rest=S.cards.filter(c=>S.at[c.i]==null);return rest.length?`<p class="tip">Kéo thẻ vào đúng nhóm (hoặc chạm thẻ rồi chạm nhóm). Chạm thẻ trong nhóm để lấy ra.</p><div class="blks">${rest.map(c=>`<button class="blk${S.sel===c.i?' on':''}" data-b="${c.i}">${tex(c.t)}</button>`).join('')}</div>`:'<p class="tip">Đã xếp hết thẻ. Chạm thẻ trong nhóm nếu muốn đổi.</p>'},
  bind:(q,S)=>{const dat=(i,k)=>{S.at[i]=k;S.sel=null;q2Draw()};
    $$('#dock [data-b]').forEach(b=>b.onclick=q2Cham(b=>{const i=+b.dataset.b;S.sel=S.sel===i?null:i;q2Draw()}));
    $$('#q2a [data-trong]').forEach(b=>b.onclick=q2Cham(b=>{delete S.at[+b.dataset.b];q2Draw()}));
    $$('#q2a [data-drop]').forEach(d=>d.onclick=e=>{if(e.target.closest('[data-trong]')||S.sel==null||G.done)return;sfx.tap();dat(S.sel,+d.dataset.drop)});
    q2Keo((i,k)=>dat(+i,+k))},
  score:(q,S)=>{S.mark={};const wrong=[];let ok=0;q.items.forEach((it,i)=>{const good=S.at[i]===it.g;S.mark[i]=good?'ok':'no';if(good)ok++;
      else wrong.push(`<span class="q2b">${tex(it.t)}</span> thuộc nhóm <span class="q2b">${tex(q.groups[it.g])}</span>.${it.why?' '+tex(it.why):''}`)});
    return {ok,tot:q.items.length,wrong,right:plRight(q),ans:q.items.map((it,i)=>it.t+' → '+(S.at[i]!=null?q.groups[S.at[i]]:'?')).join('; ')}},
  right:q=>plRight(q)+q.items.filter(it=>it.why).map(it=>`<div class="va">${tex(it.t)}<div class="vw">↳ ${tex(it.why)}</div></div>`).join('')};

const loiDong=(q,S,mk,live)=>`<ol class="sx-sol">${q.items.map((l,i)=>`<li><${live?'button':'div'} class="sx-ln full ${mk&&mk[i]||''}${live&&S.line===i?' sel':''}" data-ln="${i}"><span class="n">${i+1}</span><span class="t">${tex(l.t)}</span></${live?'button':'div'}></li>`).join('')}</ol>`;
const loiRight=q=>{const k=q.items.findIndex(l=>l.x),L=q.items[k],r=(q.opts||[]).find(o=>o.ok);
  return loiDong(q,null,{[k]:'no'},false)+`<div class="q2r">Dòng ${k+1} sai.${L.why?' '+tex(L.why):''}${r&&!L.why?' '+tex(r.t):''}</div>`};
const LOI={don:'ý',dung:'Lời giải có dòng sai:',
  init:q=>({line:null,ly:null,lys:q.opts?shuffle(q.opts.map((o,i)=>({...o,i}))):null}),
  full:(q,S)=>S.line!=null&&(!S.lys||S.ly!=null),
  area:(q,S,mk)=>`<div class="sx-lbl">Chạm vào dòng sai</div>`+loiDong(q,S,mk,!G.done),
  dock:(q,S)=>S.lys?(S.line==null?'<p class="tip">Chạm vào dòng em cho là sai.</p>':`<h3>Dòng ${S.line+1} sai vì</h3><div class="blks col">${S.lys.map(o=>`<button class="blk${S.ly===o.i?' on':''}" data-ly="${o.i}">${tex(o.t)}</button>`).join('')}</div>`):'<p class="tip">Chạm vào dòng em cho là sai.</p>',
  bind:(q,S)=>{$$('#q2a [data-ln]').forEach(b=>b.onclick=q2Cham(b=>{const i=+b.dataset.ln;S.line=S.line===i?null:i;q2Draw()}));
    $$('#dock [data-ly]').forEach(b=>b.onclick=q2Cham(b=>{S.ly=+b.dataset.ly;q2Draw()}))},
  score:(q,S)=>{S.mark={};const k=q.items.findIndex(l=>l.x),wrong=[];let ok=0,tot=1;
    if(S.line===k){ok++;S.mark[k]='ok'}else{S.mark[S.line]='no';wrong.push(`Dòng ${S.line+1} đúng rồi. Dòng sai là dòng ${k+1}.`)}
    if(q.opts){tot++;const o=q.opts[S.ly];if(o&&o.ok)ok++;else wrong.push(`Lí do chưa đúng.${o&&o.why?' '+tex(o.why):''}`)}
    return {ok,tot,wrong,right:loiRight(q),ans:'dòng '+(S.line+1)+(q.opts&&q.opts[S.ly]?' · '+q.opts[S.ly].t:'')}},
  right:q=>loiRight(q)+(q.opts?`<div class="va y">Lí do: ${tex(q.opts.find(o=>o.ok).t)}</div>`:'')};

// Điền thẻ: đề có chỗ trống [[k]] (lib/latex.js đổi \dien{…} thành [[k]]); thẻ cùng chữ đổi chỗ được cho nhau
// dấu câu ngay sau chỗ trống đi liền ô, không rớt một mình xuống dòng dưới
const dnHTML=(q,o)=>{const a=q.stem.split(/\[\[(\d+)\]\]/);return a.map((x,j)=>{if(!(j%2))return tex(x);const d=/^[.,;:?!)]+/.exec(a[j+1]);if(!d)return o(+x);
  a[j+1]=a[j+1].slice(d[0].length);return `<span style="white-space:nowrap">${o(+x)}${d[0]}</span>`}).join('')};
const dnRight=q=>`<div class="dn-de">${dnHTML(q,k=>`<span class="dn-o full">${tex(q.steps[k].t)}</span>`)}</div>`;
const dnKhac=q=>(q.khac||[]).map(s=>`<div class="va">Cũng đúng: ${tex(s)}</div>`).join('');
const DN={don:'ô',dung:'Điền đúng:',
  init:q=>{let id=0;const seen=new Set(q.steps.map(s=>s.t));const bl=[...q.steps.map(s=>({t:s.t})),...(q.bad||[]).filter(b=>!seen.has(b.t)).map(b=>({t:b.t,x:1}))];
    return {blocks:shuffle(bl).map(b=>({...b,id:id++})),place:q.steps.map(()=>null),sel:0,dn:1}},
  full:(q,S)=>S.place.every(x=>x!=null),
  area:()=>'',
  dock:(q,S)=>{const used=new Set(S.place.filter(x=>x!=null));return `<p class="tip">Kéo thẻ vào chỗ trống (hoặc chạm chỗ trống rồi chạm thẻ). Chạm thẻ đã đặt để gỡ ra.</p><div class="blks">${S.blocks.map(b=>`<button class="blk${used.has(b.id)?' used':''}" data-b="${b.id}">${tex(b.t)}</button>`).join('')}</div>`},
  bind:(q,S)=>{const dat=(id,k)=>{const j=S.place.indexOf(id);if(j>=0)S.place[j]=null;S.place[k]=id;const nx=S.place.indexOf(null);S.sel=nx>=0?nx:null;q2Draw()};
    $$('#qc [data-drop]').forEach(b=>b.onclick=q2Cham(b=>{const k=+b.dataset.drop;S.place[k]=null;S.sel=k;q2Draw()}));
    $$('#dock [data-b]').forEach(b=>b.onclick=q2Cham(b=>{const k=S.sel!=null?S.sel:S.place.indexOf(null);if(k>=0)dat(+b.dataset.b,k)}));
    q2Keo((id,k)=>dat(+id,+k))},
  score:(q,S)=>{S.mark={};const wrong=[];let ok=0;const cau=S.place.map(id=>(S.blocks.find(b=>b.id===id)||{}).t||'?').join(' ').replace(/\s+/g,' '),khac=(q.khac||[]).includes(cau); // \cachkhac: thứ tự khác cũng đúng
    S.place.forEach((id,k)=>{const B=S.blocks.find(b=>b.id===id),good=B&&(khac||B.t===q.steps[k].t);S.mark[k]=good?'ok':'no';if(good)ok++;
      else wrong.push(`Chỗ trống ${k+1}: <span class="q2b">${B?tex(B.t):'?'}</span> chưa đúng.`)});
    return {ok,tot:q.steps.length,wrong,right:dnRight(q)+dnKhac(q),ans:S.place.map((id,k)=>(k+1)+') '+((S.blocks.find(b=>b.id===id)||{}).t||'?')).join('; ')}},
  right:q=>dnRight(q)+dnKhac(q)+(q.bad||[]).map(b=>`<div class="va">Thẻ nhiễu: ${tex(b.t)}</div>`).join('')};
// Vẽ lại phần đề của câu điền thẻ (chỗ trống nằm ngay trong đề)
function dnStem(q){const S=G.q2,st=$('#qc .stem'),mk=S.mark||{};if(!st)return;
  st.innerHTML=`<div class="dn-de">${dnHTML(q,k=>{const B=S.place[k]!=null?S.blocks.find(b=>b.id===S.place[k]):null;
    return `<button class="dn-o ${B?'full':'empty'} ${mk[k]||''}${!G.done&&S.sel===k?' sel':''}" data-drop="${k}">${B?tex(B.t):'?'}</button>`})}</div>`
  // trạm luyện bóng chat (client/app.js cbTach): hình đã đặt ngoài bóng, không vẽ lại trong câu lệnh
  if($('#qc .cbfig'))st.querySelectorAll('.hb,img.fig,.figmiss').forEach(e=>e.parentNode.closest('.hb')||e.replaceWith())}

const FBS={don:'ô',dung:'Đáp số đúng:',
  init:q=>({vals:q.cells.map(()=>''),sel:0}),
  full:(q,S)=>S.vals.every(v=>v!==''),
  area:(q,S,mk)=>`<div class="fbs">${q.cells.map((c,i)=>`<button class="fbs-o ${mk[i]||''}${!G.done&&S.sel===i?' sel':''}" data-o="${i}"><span class="l">${tex(c.l)}</span><span class="v">${esc(S.vals[i])||'&nbsp;'}</span></button>`).join('')}</div>`,
  dock:()=>`<div class="pad">${['7','8','9','⌫','4','5','6','−','1','2','3','/','0',','].map(k=>`<button data-k="${k}">${k}</button>`).join('')}</div>`,
  bind:(q,S)=>{$$('#q2a [data-o]').forEach(b=>b.onclick=q2Cham(b=>{S.sel=+b.dataset.o;q2Draw()}));
    $$('#dock [data-k]').forEach(b=>b.onclick=q2Cham(b=>{const k=b.dataset.k,v=S.vals[S.sel]||'';S.vals[S.sel]=k==='⌫'?v.slice(0,-1):v.length<12?v+k:v;q2Draw()}))},
  score:(q,S)=>{S.mark={};const wrong=[];let ok=0;q.cells.forEach((c,i)=>{const good=c.ans.some(a=>same(S.vals[i],a));S.mark[i]=good?'ok':'no';if(good)ok++;else wrong.push(`${tex(c.l)} ${esc(S.vals[i])} chưa đúng.`)});
    return {ok,tot:q.cells.length,wrong,right:FBS.right(q),ans:q.cells.map((c,i)=>c.l+' '+S.vals[i]).join('; ')}},
  right:q=>`<div class="fbs">${q.cells.map(c=>`<div class="fbs-o ok"><span class="l">${tex(c.l)}</span><span class="v">${tex(c.ans[0])}</span></div>`).join('')}</div>`};

const uocN=x=>Number(String(x).replace(',','.').replace('−','-'));
const uocF=(x,q)=>String(Math.round(x*1e6)/1e6).replace('.',',')+(q.thanh.dv?(q.thanh.dv==='°'?'':' ')+q.thanh.dv:'');
const UOC={don:'',dung:'',
  init:q=>({v:null}),
  full:(q,S)=>S.v!=null,
  area:(q,S,mk)=>{const T=q.thanh,lo=uocN(T.lo),hi=uocN(T.hi),v=S.v!=null?S.v:lo+Math.round((hi-lo)/uocN(T.st)/2)*uocN(T.st);
    return `<div class="uoc ${mk.v||''}"><div class="uoc-v">${S.v!=null?uocF(S.v,q):'Kéo thanh để chọn'}</div><input type="range" min="${lo}" max="${hi}" step="${uocN(T.st)}" value="${v}" ${G.done?'disabled':''} aria-label="Giá trị ước lượng"><div class="uoc-m"><span>${uocF(lo,q)}</span><span>${uocF(hi,q)}</span></div></div>`},
  dock:()=>'<p class="tip">Kéo nút trên thanh tới giá trị em ước lượng.</p>',
  bind:(q,S)=>{const r=$('#q2a input[type=range]');if(!r)return;r.oninput=()=>{S.v=+r.value;$('#q2a .uoc-v').textContent=uocF(S.v,q);const c=$('#q2chk');if(c)c.disabled=false;if(G.mode==='rank'&&typeof rkBar==='function')rkBar()}},
  score:(q,S)=>{const d=uocN(q.thanh.da),e=uocN(q.thanh.ss),good=Math.abs(S.v-d)<=e+1e-9;S.mark={v:good?'ok':'no'};
    return {ok:good?1:0,tot:1,wrong:good?[]:[`Em chọn ${uocF(S.v,q)}, cách đáp án ${uocF(Math.abs(S.v-d),q)}.`],right:UOC.right(q),ans:uocF(S.v,q)}},
  right:q=>`<div class="va y">Đáp án: ${uocF(uocN(q.thanh.da),q)}${uocN(q.thanh.ss)?` (chấp nhận từ ${uocF(uocN(q.thanh.da)-uocN(q.thanh.ss),q)} đến ${uocF(uocN(q.thanh.da)+uocN(q.thanh.ss),q)})`:''}</div>`};

const Q2X={expl:PL,exld:PL,exloi:LOI,exdien:DN,exfbs:FBS,exuoc:UOC};
// CSS các dạng này (client/q2.css): build thay chuỗi dưới bằng nội dung file
(()=>{if(document.getElementById('q2css'))return;const st=document.createElement('style');st.id='q2css';st.textContent='@@Q2CSS@@';document.head.appendChild(st)})();
