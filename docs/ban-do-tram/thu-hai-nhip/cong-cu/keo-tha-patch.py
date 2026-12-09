import sys
CSS='''/* keo-tha */
.kt{display:flex;flex-direction:column;gap:10px;margin-bottom:6px}
.khay2{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:56px;padding:8px;border:2px dashed var(--line);border-radius:16px}
.khay2 .rong2{color:var(--mute);font-size:14px;align-self:center}
.bins{display:grid;grid-template-columns:1fr 1fr;gap:8px}.bins.ba{grid-template-columns:1fr 1fr 1fr}
.bins.doc{grid-template-columns:1fr}.bins.doc .bin{display:flex;align-items:center;gap:8px;min-height:58px}.bins.doc .bin{flex-wrap:nowrap}.bins.doc .bin-t{width:auto;flex:0 0 40%;text-align:left;margin:0}
.bin{min-height:74px;border:2px solid var(--line);border-radius:16px;padding:6px;background:var(--card);display:flex;flex-wrap:wrap;gap:6px;align-content:flex-start;justify-content:center}
.bin-t{width:100%;font-weight:900;font-size:14.5px;color:var(--mute);text-align:center;margin-bottom:2px}
.tk{padding:8px 12px;border:2px solid var(--line);border-bottom-width:4px;border-radius:12px;background:#fff;font-weight:800;font-size:15.5px;touch-action:none;user-select:none;cursor:grab}
.tk.sel{border-color:var(--gold);background:var(--yelbg)}.tk.good{border-color:var(--ok);background:var(--okbg)}.tk.bad{border-color:var(--red);background:var(--redbg)}
.tk.keo{position:relative;z-index:9;box-shadow:0 8px 18px rgba(0,0,0,.18);cursor:grabbing}
.slots{display:flex;flex-direction:column;gap:6px}.slot{display:flex;align-items:center;gap:8px;min-height:50px;border:2px dashed var(--line);border-radius:14px;padding:4px 8px}
.slot .so2{flex:0 0 26px;height:26px;border-radius:50%;background:var(--line);display:grid;place-items:center;font-weight:900;font-size:14px}.slot .tk{flex:1;text-align:left}
.goiy2{font-size:13px;color:var(--mute);text-align:center}
'''
FN='''/* keo-tha: khay (phân loại, ghép cặp) và sx (sắp xếp) */
function theK(m,a,i,cls){return `<button class="tk${cls?' '+cls:''}" data-th="${i}">${md(m.loai==='sx'?m.the[i]:m.the[i][0])}</button>`}
function veKhay(m,a,d,xong){const lo=i=>xong&&!S.ok?m.the[i][1]:a.dat[i],sai=(S.kq&&S.kq.sai)||[],cl=i=>d?((S.ok||xong||!sai.includes(i))?'good':'bad'):a.keo===i?'sel':'';
 const tr=a.ordT.filter(i=>lo(i)==null).map(i=>theK(m,a,i,cl(i))).join('');
 return `<div class="kt">${d?'':`<div class="khay2" data-khay="1">${tr||'<span class="rong2">Đã xếp hết thẻ</span>'}</div><div class="goiy2">Kéo thẻ vào ô, hoặc chạm thẻ rồi chạm ô.</div>`}<div class="bins${m.ghep?' doc':m.nhom.length>2?' ba':''}">${m.nhom.map((t,k)=>`<div class="bin" data-bin="${k}"><div class="bin-t">${md(t)}</div>${a.ordT.filter(i=>lo(i)===k).map(i=>theK(m,a,i,cl(i))).join('')}</div>`).join('')}</div></div>`}
function veSx(m,a,d,xong){const n=m.the.length,dau=S.kq&&S.kq.dau!=null?S.kq.dau:n,o=j=>xong&&!S.ok?j:a.xep[j];let h='<div class="kt"><div class="slots">';
 for(let j=0;j<n;j++){const i=o(j);h+=`<div class="slot" data-slot="${j}"><span class="so2">${j+1}</span>${i==null?'':theK(m,a,i,d?((S.ok||xong||j<dau)?'good':'bad'):'')}</div>`}
 h+='</div>';if(!d){const tr=a.ordT.filter(i=>!a.xep.includes(i)).map(i=>theK(m,a,i,'')).join('');h+=`<div class="khay2" data-khay="1">${tr||'<span class="rong2">Đã xếp hết thẻ</span>'}</div><div class="goiy2">Chạm lần lượt từng thẻ theo đúng thứ tự. Chạm thẻ đã xếp để lấy ra.</div>`}
 return h+'</div>'}
function ganKeo(a,M){const m=S.m;if(m.loai!=='khay'&&m.loai!=='sx')return;
 const cham=i=>{if(m.loai==='khay')a.keo=a.keo===i?null:i;else a.xep=a.xep.includes(i)?a.xep.filter(x=>x!==i):a.xep.concat(i);ve()};
 const tha=(i,t)=>{const b=t&&t.closest('[data-bin]'),k=t&&t.closest('[data-khay]'),sl=t&&t.closest('[data-slot]');
  if(m.loai==='khay'){if(b)a.dat[i]=+b.dataset.bin;else if(k)delete a.dat[i];a.keo=null}
  else{a.xep=a.xep.filter(x=>x!==i);if(sl)a.xep.splice(Math.min(+sl.dataset.slot,a.xep.length),0,i)}ve()};
 M.querySelectorAll('[data-th]').forEach(e=>{e.onpointerdown=ev=>{const i=+e.dataset.th,x0=ev.clientX,y0=ev.clientY;let mv=false;try{e.setPointerCapture(ev.pointerId)}catch(_){}
  e.onpointermove=q=>{const dx=q.clientX-x0,dy=q.clientY-y0;if(!mv&&Math.hypot(dx,dy)>8){mv=true;e.classList.add('keo')}if(mv)e.style.transform=`translate(${dx}px,${dy}px)`};
  e.onpointerup=q=>{e.onpointermove=e.onpointerup=null;if(mv){e.style.visibility='hidden';const t=document.elementFromPoint(q.clientX,q.clientY);e.style.visibility='';tha(i,t)}else cham(i)};
  e.onpointercancel=()=>{e.onpointermove=e.onpointerup=null;ve()}}});
 if(m.loai==='khay'){M.querySelectorAll('[data-bin]').forEach(b=>b.onclick=ev=>{if(ev.target.closest('[data-th]')||a.keo==null)return;a.dat[a.keo]=+b.dataset.bin;a.keo=null;ve()});
  const k=M.querySelector('[data-khay]');if(k)k.onclick=ev=>{if(ev.target.closest('[data-th]')||a.keo==null)return;delete a.dat[a.keo];a.keo=null;ve()}}}
'''
R=[("function ready(){const m=S.m,a=S.st;","function ready(){const m=S.m,a=S.st;if(m.loai==='khay')return m.the.every((_,i)=>a.dat[i]!=null);if(m.loai==='sx')return a.xep.length===m.the.length;"),
("function kiemTra(){const m=S.m,a=S.st;","function kiemTra(){const m=S.m,a=S.st;\n if(m.loai==='khay'){const sai=m.the.map((_,i)=>i).filter(i=>a.dat[i]!==m.the[i][1]);if(!sai.length)return{ok:true};const t=m.the[sai[0]];return{ok:false,sai,msg:(m.goi&&m.goi(t[0],m.nhom[a.dat[sai[0]]],m.nhom[t[1]]))||`Thẻ **${t[0]}** chưa đúng ô.`+(m.meo?' '+m.meo:'')}}\n if(m.loai==='sx'){let dau=0;while(dau<m.the.length&&a.xep[dau]===dau)dau++;return dau===m.the.length?{ok:true}:{ok:false,dau,msg:(m.meo?m.meo+' ':'')+`Từ thẻ thứ ${dau+1} chưa đúng thứ tự.`}}"),
(" if(m.pha===6&&!d)h+=`<p class=\"note\">"," if(m.loai==='khay')h+=veKhay(m,a,d,xong);if(m.loai==='sx')h+=veSx(m,a,d,xong);\n if(m.pha===6&&!d)h+=`<p class=\"note\">"),
("act:0,ord:","act:0,dat:{},xep:[],keo:null,ordT:m.the?mix(m.the.map((_,k)=>k)):null,ord:"),
("M.querySelectorAll('[data-c]').forEach(e=>e.onclick=()=>{a.sel=+e.dataset.c;ve()})}","M.querySelectorAll('[data-c]').forEach(e=>e.onclick=()=>{a.sel=+e.dataset.c;ve()});ganKeo(a,M)}"),
("kq=kiemTra(),dt=Date.now()-S.shown;","kq=kiemTra(),dt=Date.now()-S.shown;S.kq=kq;"),
("if(m.loai==='dien'){a.v=a.v.map(()=>'');a.act=0}else a.sel=null;","if(m.loai==='dien'){a.v=a.v.map(()=>'');a.act=0}else if(m.loai==='khay'){(S.kq&&S.kq.sai||[]).forEach(i=>delete a.dat[i]);a.keo=null}else if(m.loai==='sx'){a.xep=a.xep.slice(0,S.kq&&S.kq.dau||0)}else a.sel=null;"),
("function noiDung(){",FN+"function noiDung(){"),
("</style>",CSS+"</style>")]
for p in sys.argv[1:]:
  s=open(p).read()
  if '/* keo-tha' in s: print('skip',p);continue
  ok=True
  for o,n in R:
    if s.count(o)!=1: print('MISS',p,o[:50],s.count(o));ok=False;break
    s=s.replace(o,n)
  if ok: open(p,'w').write(s);print('patched',p)
