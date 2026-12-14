// Bảng Luyện tập (thầy chốt 05/12/2026): file riêng, app tải sẵn khi bản đồ hiện (client/app.js loadLT).
// Dùng các hàm chung của app: ltInfo, ltw, ltAsg, ltTL, ltWeak, LT_TEN, CV_LT, CV_LT_MUC, JICO…
Object.assign(JICO,{"ontap":"<svg viewBox=\"0 0 24 24\" width=\"28\" height=\"28\"><path d=\"M5 4h10l4 4v12H5z\" fill=\"#fff\"/><path d=\"M15 4v4h4\" fill=\"#d9d2ff\"/><path d=\"M8 11h8M8 14h8M8 17h5\" stroke=\"#6a57e0\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>","redo":"<svg viewBox=\"0 0 24 24\" width=\"28\" height=\"28\"><path d=\"M19 12a7 7 0 11-2.05-4.95\" stroke=\"#fff\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M19 4v5h-5\" stroke=\"#fff\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>","star":"<svg viewBox=\"0 0 24 24\" width=\"28\" height=\"28\"><path d=\"M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.8z\" fill=\"#fff\"/></svg>"});
(function(){const st=document.createElement('style');st.textContent=".ltp{background:#fff8ec;border-radius:22px;padding:14px 12px 12px;display:flex;flex-direction:column;gap:10px;box-shadow:0 10px 30px #0005}.ltp h3{margin:0 0 2px 4px;font:900 22px/1.1 var(--gd);color:#0a3d4a}.ltrow,.ltwk,.ltli{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;border:0;border-radius:16px;background:#fff;padding:10px 12px;min-height:72px;text-align:left;box-shadow:0 3px 0 #e3d9c6;color:#17323a;font-family:inherit}.ltwk{background:#0a3d4a;color:#fff;box-shadow:none;min-height:64px}.ltwk .ltmid b{color:#fff}.ltwk .ltbar{background:#ffffff26}.ltwk .ltbar i{background:#ffd23f}.ltwki{flex:none;display:flex}.ltic{position:relative;flex:none;width:46px;height:46px;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center}.ltic em{position:absolute;top:-5px;right:-7px;min-width:22px;height:22px;border-radius:11px;background:#e63946;color:#fff;font:900 12px/18px var(--gd);font-style:normal;text-align:center;padding:0 5px;box-sizing:border-box;border:2px solid #fff}.ltmid{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}.ltmid b{font:900 16px/1.15 var(--gd);color:#0a3d4a}.ltmid small{font:700 13px/1.2 var(--gd);color:#4d6670}.ltbar{display:block;height:7px;border-radius:4px;background:#eee4d3;overflow:hidden}.ltbar i{display:block;height:100%;border-radius:4px;background:#2fb787}.ltq{flex:none;display:inline-flex;align-items:center;gap:3px;font:900 15px var(--gd);font-style:normal;color:#7a4b00;background:#fff3c4;border-radius:12px;padding:5px 8px}.ltq.ok{color:#13634a;background:#e3f3ec;font-size:13px}.ltgo{flex:none;font:900 14px var(--gd);color:#5b48d6}.ltopen{flex:none;display:inline-flex;align-items:center;gap:3px;border:0;border-radius:12px;background:#ffd23f;color:#0a3d4a;font:900 15px var(--gd);padding:8px 12px;min-height:40px;animation:pulse 1.6s infinite}.ltlist{display:flex;flex-direction:column;gap:8px;margin:10px 0 14px;max-height:55vh;overflow-y:auto;text-align:left}.ltli{min-height:60px}.ltli>span:first-child{flex:1;display:flex;flex-direction:column;gap:2px}.ltli b{font-weight:800;font-size:15px}.ltli small{font-size:13px;color:#4d6670}.ltli .stars svg{width:16px;height:16px}";document.head.appendChild(st)})();
// Bài thầy giao em chưa làm xong (khối của em)
function ltAsg(k){return ASG.filter(a=>a.khoi===k&&(!ACC||ACC.teacher||hasMon(asgMon(a)))&&TOPICS.some(t=>t.id===a.topicId)&&!asgStatus(a,myPt).complete).sort((a,b)=>(a.due||'9').localeCompare(b.due||'9'))}
// Bài tự luận cuối chương đã mở mà em chưa làm trọn
function ltTL(k){const out=[];for(const c of chapsOf(k)){const n=c.ch&&c.ch.n;if(!n)continue;for(const t of tlLive(k,n))if(bmOpen(t)&&!tlDone((P.bm||{})[t.id]))out.push({n,t})}return out}
// Trạm/màn đã qua mà chưa 3★, và trạm đã trượt mà chưa qua
function ltWeak(k){const out=[];for(const t of routeTopics(k)){if(!hasQ(t))continue;const tr=hasTram(t);for(let i=0;i<nMan(t);i++){const kk=key(t,i),b=P.best[kk]||0,f=(P.fails||{})[kk]||0;
  if((b>0&&b<3)||(tr&&!b&&f>0))out.push({t,i,b})}}return out}
// Luyện tập môn Tiếng Anh (thầy chốt 13/12/2026): Sửa câu sai Tiếng Anh + Luyện lại bài micro chưa đủ 3★
Object.assign(LT_TEN,{asua:'Sửa câu sai',asao:'Luyện lại bài',ade:'Đề ôn tập'}); // ade: Đề ôn tập Tiếng Anh (13/12/2026, client/anh.js anhDe)
function ltAnhWeak(){const k=String(window.ANH_K||curK),out=[];for(const t of TOPICS.filter(x=>x.phan==='anh'&&String(x.khoi)===k&&hasTram(x)))for(let i=0;i<nMan(t);i++){const MN=chiaMan(t.trams[i]);if(!MN)continue;const a=(P.man||{})[key(t,i)]||[];
  MN.forEach((m,j)=>{const r=a[j];if(r&&(r.s||0)<3)out.push({t,i,j,s:r.s||0,ten:t.trams[i].name+' · '+(m.ten||'Bài '+(j+1))})})}return out}
function ltAnhList(){const W=ltAnhWeak();if(!W.length)return toast('Em chưa có bài nào cần luyện lại. Giỏi quá!');
  overlay(`<h2>Luyện lại bài</h2><div class="ltlist">${W.slice(0,40).map((x,j)=>`<button type="button" class="ltli" data-j="${j}"><span><b>${esc(x.ten)}</b><small>${x.s?stars(x.s):'0 sao'}</small></span><span class="ltgo">Lượt mới ›</span></button>`).join('')}</div><button class="btn alt" id="ltC">Đóng</button>`);
  $('#ltC').onclick=closeOvl;$$('#panel .ltli').forEach(b=>b.onclick=()=>{sfx.tap();closeOvl();const x=W[+b.dataset.j];curT=x.t;startLevel(x.i,undefined,x.j)})}
function ltInfo(mine){if(window.MON_ANH){const nb=nbList().filter(([k])=>{const x=qNhe()[k];return x&&x.t.phan==='anh'}).length,weak=mine?ltAnhWeak():[],de=window.anhDeDs?anhDeDs(window.ANH_K||curK).length:0;return {anh:1,mine,nb,weak,de,badge:nb+weak.length}}
  const k=curK,W=ltw(),asg=mine?ltAsg(k):[],nb=counts().nb,tl=mine?ltTL(k):[],weak=mine?ltWeak(k):[];
  const p=id=>Math.min(CV_LT_MUC[id],W.p[id]||0),xong=id=>id==='giao'?!asg.length:p(id)>=CV_LT_MUC[id];
  const ids=['giao','sua','tl','sao','de'],nDone=ids.filter(xong).length;
  return {mine,W,asg,nb,tl,weak,p,xong,nDone,ids,badge:asg.length+nb+tl.length+weak.length}}
function ltPanel(L){if(L.anh)return ltPanelA(L);const muc=CV_LT_MUC,rw=n=>`<span class="ltq">+${n}${cvIco(16)}</span>`,da='<span class="ltq ok">Đã nhận</span>';
  const row=(id,ico,c,badge,sub,pc,tail)=>`<button type="button" class="ltrow" data-lt="${id}" style="--c:${c}"><span class="ltic">${ico}${badge?`<em>${badge>99?'99+':badge}</em>`:''}</span>
    <span class="ltmid"><b>${LT_TEN[id]}</b>${L.mine?`<small>${sub}</small><i class="ltbar"><i style="width:${Math.round(pc*100)}%"></i></i>`:''}</span>${L.mine?tail:'<span class="ltgo">›</span>'}</button>`;
  const nv=(id,txt)=>[`${txt} · ${L.p(id)}/${muc[id]}`,L.p(id)/muc[id],L.W.c[id]?da:rw(CV_LT[id])];
  const chest=L.mine?`<div class="ltwk"><span class="ltwki">${chestSVG(!!L.W.r,40)}</span><span class="ltmid"><b>Tuần này ${L.nDone}/5 nhiệm vụ</b><i class="ltbar"><i style="width:${L.nDone*20}%"></i></i></span>${
    L.W.r?'<span class="ltq ok">Đã mở</span>':L.nDone>=5?`<button type="button" class="ltopen" id="ltChest">Mở +${CV_LT.ruong}${cvIco(16)}</button>`:rw(CV_LT.ruong)}</div>`:'';
  return `<div class="ltp"><h3>Luyện tập</h3>${chest}
    ${row('giao',JICO.asg,'#2584b8',L.asg.length,L.asg.length?`${L.asg.length} bài chưa làm`:'Không có bài cần làm',L.asg.length?0:1,L.asg.length?rw(CV.giao):'<span class="ltq ok">Xong</span>')}
    ${row('sua',JICO.redo,'#ff7a59',L.nb,...nv('sua','Sửa 5 câu'))}
    ${row('tl',JICO.luyen,'#1f8a63',L.tl.length,...nv('tl','Làm trọn 1 bài'))}
    ${row('sao',JICO.star,'#e09b00',L.weak.length,...nv('sao','Nâng 2 bài lên 3★'))}
    ${row('de',JICO.ontap,'#7a67ef',0,...nv('de','Làm 1 đề'))}</div>`}
function ltPanelA(L){const go='<span class="ltgo">›</span>',row=(id,ico,c,n,sub)=>`<button type="button" class="ltrow" data-lt="${id}" style="--c:${c}"><span class="ltic">${ico}${n?`<em>${n>99?'99+':n}</em>`:''}</span><span class="ltmid"><b>${LT_TEN[id]}</b>${L.mine?`<small>${sub}</small>`:''}</span>${go}</button>`;
  return `<div class="ltp"><h3>Luyện tập Tiếng Anh</h3>${row('asua',JICO.redo,'#ff7a59',L.nb,L.nb?L.nb+' câu sai cần sửa':'Chưa có câu sai')}${row('asao',JICO.star,'#e09b00',L.weak.length,L.weak.length?L.weak.length+' bài chưa đủ 3★':'Bài đã làm đều 3★')}${row('ade',JICO.ontap,'#7a67ef',0,L.de?L.de+' đề':'Sắp có đề')}</div>`}
function bindLuyen(L){
  $$('#jdock [data-lt],#gnav [data-lt]').forEach(b=>b.onclick=()=>{sfx.tap();JOPEN='';const id=b.dataset.lt;if(id==='asua')return redo();if(id==='asao')return ltAnhList();if(id==='ade')return anhDe();
    if(id==='giao')return GV()?asgForm():ltGiao();if(id==='sua')return redo();if(id==='de')return onTap();if(id==='sao')return ltWeakList();
    const x=ltTL(curK)[0];if(x)return bmList(x.n);const ch=chapsOf(curK).filter(c=>c.ch&&c.ch.n&&tlLive(curK,c.ch.n).length).pop();
    if(ch)return bmList(ch.ch.n);jdock();toast('Khối này chưa có bài Rèn trình bày.')});
  const c=$('#ltChest');if(c)c.onclick=()=>{const W=ltw();if(W.r||ltInfo(true).nDone<5)return;W.r=1;const g=addCV(CV_LT.ruong);save();syncMine();sfx.win();confetti(140,.35);
    overlay(`${chestSVG(true,110)}<h2>Rương Luyện tập!</h2><p>Em xong cả 5 nhiệm vụ tuần này.${g?` Em nhận được <b>+${g}</b> ${cvIco(20)}`:''}</p><button class="btn" id="ltOk">Tuyệt!</button>`);
    $('#ltOk').onclick=()=>{closeOvl();jdock()}}}
// Mở một bài thầy giao: đề ôn tập vào mục Ôn tập; bài trên bản đồ vào thẳng trạm/màn chưa qua đầu tiên
function ltOpenTopic(t){if(isDe(t))return onTap();curK=t.khoi;curT=t;journey();const n=nMan(t);let i=0;while(i<n-1&&P.best[key(t,i)]>0)i++;
  if(hasTram(t))return startTram(t,i);if(hasTheory(t)&&!thDone(t))return lessonPick(t);startLevel(i)}
function ltGiao(){const A=ltAsg(curK);if(!A.length){jdock();return toast('Em đã làm xong mọi bài thầy giao!')}
  overlay(`<h2>Bài thầy giao</h2><div class="ltlist">${A.map((a,j)=>{const t=TOPICS.find(x=>x.id===a.topicId),s=asgStatus(a,myPt);
    return `<button type="button" class="ltli" data-j="${j}"><span><b>${esc(t.title)}</b><small>${s.passed}/${s.need} · ${dueLabel(a,s)}</small></span><span class="ltq">+${CV.giao}${cvIco(16)}</span></button>`}).join('')}</div><button class="btn alt" id="ltC">Đóng</button>`);
  $('#ltC').onclick=closeOvl;$$('#panel .ltli').forEach(b=>b.onclick=()=>{sfx.tap();closeOvl();ltOpenTopic(TOPICS.find(x=>x.id===A[+b.dataset.j].topicId))})}
function ltWeakList(){const W=ltWeak(curK);if(!W.length){jdock();return toast('Em chưa có bài nào cần luyện lại. Giỏi quá!')}
  const nm=x=>{const L=lessonOf(x.t),tr=hasTram(x.t)&&x.t.trams[x.i];return `${L&&L.num?'Bài '+L.num+' · ':''}${esc(tr?tr.name:nMan(x.t)>1?x.t.title+' · màn '+(x.i+1):x.t.title)}`};
  overlay(`<h2>Luyện lại kỹ năng</h2><div class="ltlist">${W.slice(0,40).map((x,j)=>`<button type="button" class="ltli" data-j="${j}"><span><b>${nm(x)}</b><small>${x.b?stars(x.b):'Chưa qua'}</small></span><span class="ltgo">${x.b?'Lượt mới':'Học lại'} ›</span></button>`).join('')}</div><button class="btn alt" id="ltC">Đóng</button>`);
  $('#ltC').onclick=closeOvl;$$('#panel .ltli').forEach(b=>b.onclick=()=>{sfx.tap();closeOvl();const x=W[+b.dataset.j];curT=x.t;if(hasTram(x.t))return startTram(x.t,x.i,x.b?'sao':false);startLevel(x.i)})}
