window.__cherryUp=1;
/*@@KHO-BAI@@*/
/* ===================== BẢN APP THẬT: dữ liệu qua máy chủ ===================== */
let SERVERP=null,SESS=null,FIGS={},CANNHO={}; // CANNHO: khối trạm cũ cho "Cần nhớ" (lib/topics.js cannhoRefs)
// keepalive: gửi được cả khi trang đang đóng (trình duyệt giới hạn khoảng 64 KB, gói lớn hơn thì gửi thường)
const api=async(path,body,method,keepalive)=>{const data=body?JSON.stringify(body):undefined;const r=await fetch(path,{method:method||(body?'POST':'GET'),headers:body?{'content-type':'application/json'}:{},body:data,credentials:'same-origin',keepalive:!!keepalive&&!!data&&data.length<60000});
  let j=null;try{j=await r.json()}catch(e){}if(!r.ok)throw Object.assign(new Error((j&&j.error)||('Lỗi kết nối ('+r.status+')')),{status:r.status,data:j});return j};
const wrapDoc=x=>({id:x.id,exists:true,data:()=>x});
let topicVersion = '', lastCatalog = 0, lastSync = 0, lastPlayers = 0, syncSequence = 0;
// Kho bài lưu trên máy (client/kho-bai.js), chỉ cho học sinh: KHO_ID tài khoản, KHO_RAW bài (có chữ), KHO_AT lúc tải đầy đủ gần nhất
let KHO_ID = '', KHO_RAW = null, KHO_AT = 0, khoDay = false;
// Danh sách người chơi (bảng xếp hạng, bạn bè, theo dõi) là phần nặng nhất: học sinh 30 phút tải lại một lần,
// giáo viên 10 phút (trang Theo dõi). Thao tác của giáo viên (giao bài, sửa bài…) vẫn tải lại ngay (after()).
const PLAYERS_EVERY = () => (TEACHER ? 10 : 30) * 60000;
// Làm mới dữ liệu chung (bài, bài giao, mốc) khi app đang mở: học sinh 5 phút, giáo viên 1 phút
// (trước 30/11/2026 là 1 phút cho mọi máy: Vercel tạm dừng app, Supabase cảnh báo).
const REFRESH_EVERY = () => (TEACHER ? 1 : 5) * 60000;
async function loadAll(force = false) {
  const sequence = ++syncSequence;
  // Phiên bản bài đã gồm cả hình đã dịch, nên chỉ tải lại kho bài khi bài hoặc hình thật sự đổi.
  // Dự phòng: 3 giờ tải lại hẳn một lần, phòng khi bài bị sửa thẳng trên Supabase mà không đổi updated_at.
  // Học sinh có kho bài đã lưu trên máy (client/kho-bai.js): lúc mở app cũng chỉ hỏi phiên bản, không tải lại cả kho.
  const version = (!force || KHO_RAW) && Date.now() - lastCatalog < 3 * 3600000 ? topicVersion : '';
  const withPlayers = force || Date.now() - lastPlayers >= PLAYERS_EVERY();
  const co = KHO_RAW && !khoDay ? dauKho(KHO_RAW) : '';
  const q = [version ? 'topics=' + encodeURIComponent(version) : '', co ? 'co=' + co : '', withPlayers ? '' : 'players=0'].filter(Boolean).join('&');
  const j = await api('/api/sync' + (q ? '?' + q : ''));
  if (sequence !== syncSequence) return;
  specialAccess = j.specialAccess === true;
  if (Array.isArray(j.topics)) {
    const ds = co ? ghepKho(j.topics, KHO_RAW) : j.topics;
    if (!ds) { khoDay = true; try { return await loadAll(force); } finally { khoDay = false; } } // kho trên máy thiếu bài: tải đầy đủ
    TOPICS = ds.map(t => fromDoc(wrapDoc(t)));
    FIGS = j.figs || {};
    CANNHO = j.cannho || {};
    topicVersion = j.topicVersion || '';
    lastCatalog = Date.now();
    if (KHO_ID) {
      KHO_RAW = ds;
      const v = { acc: KHO_ID, v: topicVersion, at: co && KHO_AT ? KHO_AT : Date.now(), topics: ds, figs: FIGS, cannho: CANNHO };
      KHO_AT = v.at;
      setTimeout(() => khoGhi(v), 1500); // ghi sau, không chen vào lúc app đang vẽ
    }
  }
  ASG=j.assignments||[];if(typeof hwReward==='function')setTimeout(hwReward,0); MOC=j.moc||{}; BAI_CHAT_KHOI=chatGrades(j.chatGrades);
  if (Array.isArray(j.players)) { PLAYERS=j.players; TIER_DEM=j.tierDem||null; KHOI_TUAN=j.khoiTuan||null; ACCS=j.accounts||[]; ACCS_DEL=j.removed||[]; REPS=j.reports||[]; lastPlayers = Date.now(); }
  if (j.seen) { setSeen(j.seen); if (!TEACHER) lastSeenPing = Date.now(); } // đồng bộ cũng là một lần báo "còn đây"
  lastSync = Date.now();
}
/* Hồ sơ đầy đủ một bạn (trang cá nhân, thành tích): đồng bộ chỉ có thẻ gọn (lib/xep-hang.js). Tải khi mở, giữ 5 phút. */
const HS_AT={};
function taiHoSo(id,lai){if(!id||(ACC&&id===ACC.id))return;const p=PLAYERS.find(x=>x.id===id),t=HS_AT[id]||0;
  if(p&&p._full&&Date.now()-t<300000)return;if(Date.now()-t<5000)return;HS_AT[id]=Date.now();
  api('/api/player?id='+encodeURIComponent(id)).then(j=>{gopPL([...(j.ban||[]),j.player]);lai&&lai()}).catch(()=>{})}
/* Tìm bạn: máy chủ tìm theo tên/nickname. Trả true khi đang chờ kết quả lần tìm này. */
let TIM={k:'',xong:false};
function timBanMay(q,k,lai){const key=plain(q)+'|'+k;if(TIM.k===key)return !TIM.xong;TIM={k:key,xong:false};
  api('/api/players?q='+encodeURIComponent(q)+'&k='+encodeURIComponent(k||'')).then(j=>{if(TIM.k!==key)return;gopPL(j.players);TIM.xong=true;lai&&lai()}).catch(()=>{if(TIM.k===key){TIM.xong=true;lai&&lai()}});return true}
/* Giáo viên, trang Theo dõi khối: tiến độ đầy đủ của học sinh một khối (đồng bộ chỉ gửi thẻ gọn). Giữ 10 phút. */
const GV_DU={};
function gvDu(kh,lai){const g=GV_DU[kh];if(g&&g.at&&Date.now()-g.at<600000){gopPL(g.ds);return true}
  if(!g||!g.dang){GV_DU[kh]={dang:1};api('/api/admin/players?khoi='+encodeURIComponent(kh)).then(j=>{GV_DU[kh]={at:Date.now(),ds:j.players||[]}},e=>{console.error(e);GV_DU[kh]={at:Date.now(),ds:[]}})
    .then(()=>{try{lai&&lai()}catch(e){console.error(e)}})}return false}
/* Giáo viên: Elo từng câu của một khối (lib/elo.js; học sinh không nhận). Trả bảng đang có ngay, tải xong thì gọi lai. Giữ 10 phút. */
const ELO_Q={};
function eloQ(kh,lai){const g=ELO_Q[kh];if(g&&g.at&&Date.now()-g.at<600000)return g.q;
  if(!g||!g.dang){ELO_Q[kh]={dang:1,q:(g&&g.q)||{}};api('/api/admin/elo?khoi='+encodeURIComponent(kh)).then(j=>{ELO_Q[kh]={at:Date.now(),q:j.q||{}}},e=>{console.error(e);ELO_Q[kh]={at:Date.now(),q:{}}})
    .then(()=>{try{lai&&lai()}catch(e){console.error(e)}})}return ELO_Q[kh].q}
function softRefresh(){const on=$$('.scr.on')[0]?.id;if($('#ovl').classList.contains('on')||on==='play')return;
  if(BANKON&&!QE&&on==='track'){if(document.activeElement&&document.activeElement.id==='bkQ')return;return bank(true)}
  if(QE&&on==='track'){const t=TOPICS.find(x=>x.id===QE);if(t)qedit(t);return}
  if(on==='track'&&$('#trTitle').textContent.startsWith('Tài khoản'))return accounts();if(on==='track'&&$('#trTitle').textContent.startsWith('Câu báo lỗi'))return reportsPage();if(on==='track'&&$('#trTitle').textContent.startsWith('Câu học sinh hỏi'))return reportsPage(true);if(on==='track'&&$('#trTitle').textContent.startsWith('Theo dõi'))return track();refresh()}
const after=p=>p.then(r=>{lastPlayers=0;loadAll().then(softRefresh).catch(()=>{});return r});
DB={doc:path=>{const i=path.indexOf('/'),c=path.slice(0,i),id=path.slice(i+1);return {
    update:v=>c==='settings'?after(api('/api/admin/settings',{action:id==='chat'?CHAT_SETTING_KEY:'moc',...v})):c==='reports'?after(api('/api/admin/report',v)):c==='topics'?after(api('/api/admin/topic',{id,...v})):c==='accounts'?after(v.motram?api('/api/admin/accounts',{action:'motram',id,k:v.motram}):v.restore?api('/api/admin/accounts',{action:'restore',id}):v.mon?api('/api/admin/accounts',{action:'mon',id,mon:v.mon}):('ph' in v)&&v.isDefault?api('/api/admin/accounts',{action:'reset',id}):Promise.resolve()):Promise.resolve(),
    set:(v,o)=>c==='players'?api('/api/me/save',{doc:v},undefined,o&&o.keepalive):Promise.resolve(),
    delete:()=>c==='topics'?after(api('/api/admin/topic',{action:'delete',id})):c==='assignments'?after(api('/api/admin/assign?id='+encodeURIComponent(id),null,'DELETE')):c==='players'?after(api('/api/admin/samples',{id})):c==='accounts'?after(api('/api/admin/accounts',{action:'remove',id})):Promise.resolve()}},
  collection:c=>({doc:()=>({set:v=>c==='reports'?api('/api/report',v):c==='topics'?api('/api/admin/topic',{action:'create',...v}).then(async r=>{await loadAll();return r}):c==='assignments'?after(api('/api/admin/assign',v)):c==='accounts'?after(api('/api/admin/accounts',{action:'create',name:v.name,khoi:v.khoi,mon:v.mon})):Promise.resolve()})})};
/* đối chiếu với máy chủ sau khi lưu: phần máy chủ không chấp nhận thì bỏ */
function reconcile(sent,r){if(!r||!P)return;if(r.xp<sent.xp)P.xp-=sent.xp-r.xp;if(r.lp<sent.lp)P.lp=Math.max(0,P.lp-(sent.lp-r.lp));
  for(const id of Object.keys(sent.own||{}))if(!r.own[id]){delete P.own[id];for(const [k,v] of Object.entries(P.eq))if(v===id)delete P.eq[k]}
  // gói tin chỉ gồm phần đã đổi (client/app.js pushMine): không gửi spent thì không chỉnh
  if('spent' in sent)P.spent=r.spent+Math.max(0,(P.spent||0)-(sent.spent||0));
  // Quả Cherry vàng: phần máy chủ chưa nhận (xô quả) thì trừ lại; số thưởng do máy chủ tính thì lấy của máy chủ
  if('gc' in sent&&r.gc!=null&&r.gc<sent.gc)P.gc=Math.max(0,(P.gc||0)-(sent.gc-r.gc));for(const f of ['gc0','gcm','gcL','gcH','fzm'])if(r[f]!=null)P[f]=r[f];if(r.fz!=null&&P.st&&r.fz<(P.st.shields??1))P.st.shields=r.fz;save()}
/* hình TikZ đã dịch */
const TIKZ_RE=/\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g;
// Hình từng bước (\begin{hinhbuoc}): mỗi bước là một khung đã dịch, khóa trong FIGS là hbFrame(tikz,k) (lib/latex.js).
// HBS chỉ sống trong một lần gọi tex(): figSwap ghi, figImg đọc ngay sau đó.
let HBS=[];
const figSwap=s=>{HBS=[];return String(s??'').replace(HINHBUOC,(_,b)=>{const h=parseHinhBuoc(b);HBS.push({hs:h.frames.map(f=>FIGS[f]),caps:h.caps});return `@@HB:${HBS.length-1}@@`})
  .replace(TIKZ_RE,c=>{const k=c.replace(/(^|[^\\])%.*$/gm,'$1'),h=FIGS[k];return h?`@@FIG:${h}@@`:'@@FIG:none@@'})};
const hbHTML=x=>{if(!x||!x.caps.length)return '';const n=x.caps.length;
  if(x.hs.some(h=>!h))return '<span class="figmiss">Hình từng bước chưa dịch xong</span>';
  return `<div class="hb"><div class="hb-pic" role="button" tabindex="0" aria-label="Chạm để xem bước tiếp theo">${x.hs.map((h,i)=>`<img class="fig${i?'':' on'}" src="/hinh/${h}" alt="Hình bước ${i+1}">`).join('')}<span class="hb-hint">chạm để tiếp ›</span></div>`+
    `<div class="hb-dots" aria-hidden="true">${x.caps.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</div>`+
    `<div class="hb-cap" aria-live="polite"><b>Bước 1/${n}</b><span>${brOut(esc(x.caps[0]))}</span></div>${x.caps.map(c=>`<template>${brOut(esc(c))}</template>`).join('')}`+
    `<div class="hb-btns"><button type="button" class="hb-prev" disabled>‹ Lùi</button><button type="button" class="hb-next">Tiếp ›</button></div></div>`};
const figImg=s=>s.replace(/@@HB:(\d+)@@/g,(_,i)=>hbHTML(HBS[+i])).replace(/@@FIG:([0-9a-f]{40}|none)@@/g,(_,h)=>h==='none'?'<span class="figmiss">Hình chưa dịch</span>':`<img class="fig" src="/hinh/${h}" alt="Hình vẽ" loading="lazy">`);
function hbGo(w,k){const imgs=[...w.querySelectorAll('.hb-pic img')],n=imgs.length;k=(k+n)%n;w.dataset.k=k;
  imgs.forEach((im,i)=>im.classList.toggle('on',i===k));[...w.querySelectorAll('.hb-dots i')].forEach((d,i)=>d.classList.toggle('on',i<=k));
  const cap=w.querySelector('.hb-cap');cap.querySelector('b').textContent=`Bước ${k+1}/${n}`;cap.querySelector('span').innerHTML=w.querySelectorAll('template')[k].innerHTML;typeset(cap);
  w.querySelector('.hb-prev').disabled=k===0;w.querySelector('.hb-next').textContent=k===n-1?'Xem lại từ đầu ↺':'Tiếp ›';w.querySelector('.hb-hint').hidden=k===n-1}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.hb-pic,.hb-next,.hb-prev');if(!b)return;const w=b.closest('.hb'),k=Number(w.dataset.k||0),n=w.querySelectorAll('.hb-pic img').length;
  if(b.classList.contains('hb-prev'))return k>0&&hbGo(w,k-1);if(b.classList.contains('hb-pic')&&k===n-1)return;sfx.tap();hbGo(w,k+1)});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('hb-pic')){e.preventDefault();e.target.click()}});

/* đăng nhập qua máy chủ */
function login(view='in',msg='',pre={}){show('login');const w=$('#lwrap');
  const head=`<div class="lhead"><div style="width:120px;margin:0 auto">${owlSVG}</div><h1>Học cùng Cherry</h1><div class="credit2">CLB Toán - Anh <b>NGỌC LINH</b></div></div>`;
  const nm=`<label>Họ và tên<input class="name" id="lName" autocomplete="name" placeholder="Ví dụ: Nguyễn Văn An" value="${esc(pre.name||'')}"></label>
     ${pre.choose?`<label>Có nhiều bạn trùng tên, em chọn khối<select class="name" id="lK">${pre.choose.map(k=>`<option value="${k}" ${k===pre.khoi?'selected':''}>Khối ${k}</option>`).join('')}</select></label>`:''}`;
  const err=msg?`<div class="err">${msg}</div>`:'';
  if(view==='in')w.innerHTML=`${head}<form id="lf" class="lform">${nm}<label>Mật khẩu (4 chữ số)${pinInput('lPin')}</label>${err}
     <button class="btn" type="submit">Vào học</button><div class="llinks"><button type="button" id="lChg">Đổi mật khẩu</button><button type="button" id="lForgot">Quên mật khẩu</button></div>
     <button type="button" class="gvlink" id="lGv">Giáo viên đăng nhập</button></form>`;
  if(view==='chg')w.innerHTML=`${head}<form id="lf" class="lform"><h2>Đổi mật khẩu</h2>${nm}
     <label>Mật khẩu cũ${pinInput('lOld')}</label><label>Mật khẩu mới (4 chữ số)${pinInput('lNew','')}</label><label>Nhập lại mật khẩu mới${pinInput('lNew2','')}</label>${err}
     <button class="btn" type="submit">Đổi mật khẩu</button><button type="button" class="btn alt" id="lBack">Quay lại đăng nhập</button></form>`;
  if(view==='forgot')w.innerHTML=`${head}<form id="lf" class="lform"><h2>Quên mật khẩu</h2><p class="lnote">Nhập họ và tên, app sẽ báo thầy. Thầy đặt lại mật khẩu về <b>0000</b> rồi em đăng nhập và đổi mật khẩu mới.</p>${nm}${err}
     <button class="btn" type="submit">Báo thầy</button><button type="button" class="btn alt" id="lBack">Quay lại đăng nhập</button></form>`;
  if(view==='gv')w.innerHTML=`${head}<form id="lf" class="lform"><h2>Giáo viên</h2><label>Tên đăng nhập<input class="name" id="gU" autocomplete="username" autocapitalize="off"></label>
     <label>Mật khẩu<input class="name" id="gP" type="password" autocomplete="current-password"></label>${err}<button class="btn" type="submit">Đăng nhập</button><button type="button" class="btn alt" id="lBack">Quay lại</button></form>`;
  bindPins();
  $('#lChg')&&($('#lChg').onclick=()=>login('chg','',{name:$('#lName').value}));$('#lForgot')&&($('#lForgot').onclick=()=>login('forgot','',{name:$('#lName').value}));
  $('#lBack')&&($('#lBack').onclick=()=>login('in'));$('#lGv')&&($('#lGv').onclick=()=>login('gv'));
  if($('#lName'))$('#lName').oninput=()=>{const k=$('#lK');if(k)k.parentNode.remove()};
  const btn=$('#lf button[type=submit]');
  $('#lf').onsubmit=async e=>{e.preventDefault();if(btn.disabled)return;btn.disabled=true;btn.textContent='Đang kiểm tra…';
    const name=$('#lName')?.value.trim(),khoi=$('#lK')?.value,P0={name,khoi};
    try{
      if(view==='gv'){const r=await api('/api/auth/teacher',{username:$('#gU').value,password:$('#gP').value});return onLogin(r)}
      if(!name)return login(view,'Em nhập họ và tên.');
      if(view==='forgot'){const r=await api('/api/auth/forgot',{name,khoi});if(r.choose)return login(view,'',{...P0,choose:r.choose});msgBox('Đã báo thầy','Khi thầy đặt lại, mật khẩu của em là <b>0000</b>.');return login('in','',P0)}
      if(view==='chg'){const o=$('#lOld').value,n1=$('#lNew').value,n2=$('#lNew2').value;
        if(!pinOk(o)||!pinOk(n1))return login('chg','Mật khẩu gồm đúng 4 chữ số.',P0);if(n1!==n2)return login('chg','Hai lần nhập mật khẩu mới chưa khớp.',P0);
        const r=await api('/api/auth/pin',{name,khoi,old:o,pin:n1});if(r.choose)return login('chg','Có nhiều bạn trùng tên, em chọn khối rồi nhập lại.',{...P0,choose:r.choose});
        sfx.ok();msgBox('Đã đổi mật khẩu','Lần sau em đăng nhập bằng mật khẩu mới.');return login('in','',P0)}
      const pin=$('#lPin').value;if(!pinOk(pin))return login('in','Mật khẩu gồm đúng 4 chữ số.',P0);
      const r=await api('/api/auth/login',{name,khoi,pin});if(r.choose)return login('in','Có nhiều bạn trùng tên, em chọn khối rồi nhập lại mật khẩu.',{...P0,choose:r.choose});
      onLogin(r)
    }catch(err){sfx.no();login(view,esc(err.message),{...P0,choose:$('#lK')?[...$('#lK').options].map(o=>o.value):undefined})}}}
async function onLogin(r){TEACHER=r.acc.role==='teacher';SERVERP=r.data||null;
  topicVersion=''; lastCatalog=0; KHO_ID=TEACHER?'':String(r.acc.id||''); KHO_RAW=null; KHO_AT=0;
  if(KHO_ID){const c=await khoDoc(KHO_ID);if(c){KHO_RAW=c.topics;KHO_AT=c.at;FIGS=c.figs||{};CANNHO=c.cannho||{};TOPICS=c.topics.map(t=>fromDoc(wrapDoc(t)));topicVersion=c.v||'';lastCatalog=c.at}}
  try{await Promise.race([Promise.all([loadAll(true),loadMoi().catch(()=>{}),TEACHER?loadGV():null]),new Promise((_,no)=>setTimeout(()=>no(new Error('Mạng chậm quá, em tải lại trang thử nhé.')),30000))])}catch(e){return msgBox('Chưa tải được dữ liệu',esc(e.message))}DBSTATE='ok'; // thầy: tải thêm công cụ giáo viên (public/gv.js)
  if(TEACHER)enter({id:'gv',name:r.acc.name||'Giáo viên',khoi:'8',teacher:true});else{enter(r.acc,r.isDefault);setTimeout(pushMine,3e3)}} // mở app: gửi ngay tiến độ máy này còn chưa gửi được (21/12/2026)
function start(){started=true;if(SESS){const s=SESS;SESS=null;onLogin(s)}else login()}
(async()=>{try{const me=await henGio(api('/api/me'),10000,null);if(me&&me.acc)SESS=me}catch(e){}DBSTATE='ok';if(!started)start();else if(!ACC&&SESS){const s=SESS;SESS=null;onLogin(s)}})();
let refreshing = false;
async function refreshVisible() {
  if (!ACC || document.hidden || refreshing || Date.now() - lastSync < REFRESH_EVERY() - 15000) return;
  refreshing = true;
  const account = ACC;
  try { await loadAll(); if (ACC === account) softRefresh(); }
  catch (e) { if (e.status === 401 && ACC === account) { ACC=null; P=null; login('in','Phiên đăng nhập đã hết, em đăng nhập lại nhé.'); } }
  finally { refreshing = false; }
}
setInterval(refreshVisible, 60000);
document.addEventListener('visibilitychange', refreshVisible);

/* ---------- ai đang online (lib/online.js, app/api/me/seen) ----------
   Học sinh đang mở app, tab đang hiện: khoảng 2 phút báo "còn đây" một lần (lần đồng bộ /api/sync cũng tính),
   nhận lại lần cuối hoạt động của bạn bè hai chiều. Tab ẩn thì không báo. */
let lastSeenPing = 0, seenBusy = false, seenT = null;
// Vẽ lại danh sách bạn bè khi nhãn đổi (có bạn vừa online, hay "Đang online" thành "5 phút trước")
const seenSig = m => JSON.stringify(Object.keys(m).sort().map(k => [k, (onlNhan(m[k]) || {}).txt]));
function setSeen(m) {
  const old = seenSig(SEEN); SEEN = m || {};
  if (old === seenSig(SEEN) || $$('.scr.on')[0]?.id !== 'friends' || frTab === 'search' || $('#ovl').classList.contains('on')) return;
  const y = $('#frBody').scrollTop; friends(); $('#frBody').scrollTop = y;
}
async function pingSeen(force) {
  if (!ACC || TEACHER || seenBusy || document.visibilityState !== 'visible') return;
  if (!force && Date.now() - lastSeenPing < ONL_PING - 10000) return;
  seenBusy = true; const account = ACC;
  try { const r = await api('/api/me/seen', {}); lastSeenPing = Date.now(); if (ACC === account) setSeen(r.seen); }
  catch (e) {} finally { seenBusy = false; }
}
// Vừa theo dõi / bỏ theo dõi: gửi ngay phần theo dõi đã đổi (không đợi gom 20 giây), lưu xong thì hỏi lại danh sách online
function seenSoon() { clearTimeout(seenT); seenT = setTimeout(() => { flushMine(); wq.finally(() => pingSeen(true)); }, 1500); }
setInterval(() => pingSeen(), 30000);
document.addEventListener('visibilitychange', () => pingSeen());
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
/* sw.js báo app có bản mới (đã lưu sẵn): hiện nút nhỏ, chạm là tải lại để dùng bản mới. Tắt nút thì lần mở sau tự có bản mới. */
function banMoiNut(){if(document.getElementById('banMoi'))return;const b=document.createElement('div');b.id='banMoi';
 b.innerHTML='<button class="bm-ok">✨ Có bản mới · Chạm để cập nhật</button><button class="bm-x" aria-label="Để sau">×</button>';
 b.querySelector('.bm-ok').onclick=()=>location.reload();b.querySelector('.bm-x').onclick=()=>b.remove();document.body.appendChild(b)}
if('serviceWorker' in navigator){navigator.serviceWorker.addEventListener('message',e=>{if(e.data==='ban-moi')banMoiNut()});
 navigator.serviceWorker.ready.then(r=>r.active&&r.active.postMessage('hoi-ban-moi')).catch(()=>{})}
document.head.insertAdjacentHTML('beforeend',`<style>#banMoi{position:fixed;left:50%;bottom:calc(76px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9000;display:flex;align-items:center;gap:2px;background:#123c45;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.3);padding:3px;animation:bmVao .35s ease-out}
#banMoi button{border:0;background:none;color:#fff;font-weight:700;font-size:14px;line-height:1;font-family:inherit;cursor:pointer}#banMoi .bm-ok{background:var(--sun,#ffd34d);color:#12343b;border-radius:999px;padding:10px 16px}#banMoi .bm-x{padding:8px 10px;font-size:18px;opacity:.8}
@keyframes bmVao{from{opacity:0;transform:translate(-50%,12px)}to{opacity:1;transform:translateX(-50%)}}</style>`);

/* đổi mật khẩu trong app: máy chủ kiểm tra mật khẩu cũ */
async function changePin(o,n){await api('/api/me/pin',{old:o,pin:n})}

/* ---------- thông báo bài tập (Web Push) ----------
   Học sinh bấm "Bật thông báo" ở màn chọn môn → máy gửi địa chỉ nhận thông báo lên /api/push.
   Máy chủ báo ngay khi thầy giao bài (app/api/admin/assign) và nhắc mỗi tối nếu chưa làm (scripts/nhac-bai.mjs). */
const pushOK=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const isIOS=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
// an: không hiện gì · ios: iPhone chưa thêm app vào Màn hình chính · hoi: chưa bật · chan: em đã chặn · bat: đã bật
function pushState(){if(!ACC||ACC.teacher)return 'an';if(!pushOK())return isIOS()&&!standalone()?'ios':'an';const p=Notification.permission;return p==='granted'?'bat':p==='denied'?'chan':'hoi'}
const b64u=s=>{const r=atob((s+'='.repeat((4-s.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(r,c=>c.charCodeAt(0))};
const sameKey=(a,b)=>{if(!a)return false;a=new Uint8Array(a);return a.length===b.length&&a.every((x,i)=>x===b[i])};
async function pushSubscribe(){const reg=await navigator.serviceWorker.ready,{publicKey}=await api('/api/push'),key=b64u(publicKey);
  let sub=await reg.pushManager.getSubscription();
  if(sub&&!sameKey(sub.options&&sub.options.applicationServerKey,key)){await sub.unsubscribe().catch(()=>{});sub=null}
  if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
  await api('/api/push',{sub:sub.toJSON()});return sub}
async function pushOn(){if(Notification.permission!=='granted'&&await Notification.requestPermission()!=='granted')return false;await pushSubscribe();return true}
// Đăng nhập lại trên máy đã bật: cập nhật để thông báo về đúng tài khoản đang dùng máy này.
function pushRefresh(){if(pushState()==='bat')pushSubscribe().catch(()=>{})}
// Đăng xuất: máy này thôi nhận thông báo của tài khoản vừa thoát.
async function pushForget(){try{if(!pushOK())return;const reg=await navigator.serviceWorker.getRegistration(),sub=reg&&await reg.pushManager.getSubscription();if(sub)await api('/api/push',{endpoint:sub.endpoint},'DELETE')}catch(e){}}
function pushCard(){const s=pushState();
  if(s==='hoi')return `<div class="pushcard"><span class="pushico" aria-hidden="true">🔔</span><span><b>Bật thông báo bài tập</b><small>Cherry báo ngay khi thầy giao bài và nhắc em nếu chưa làm.</small></span><button class="btn" id="pushOn">Bật</button></div>`;
  if(s==='ios')return `<div class="pushcard"><span class="pushico" aria-hidden="true">🔔</span><span><b>Nhận thông báo bài tập trên iPhone</b><small>Mở app bằng Safari, bấm nút Chia sẻ <b>⬆︎</b> → <b>Thêm vào MH chính</b>. Sau đó mở app từ biểu tượng Cherry và bấm Bật thông báo.</small></span></div>`;
  if(s==='chan')return `<div class="pushcard off"><span class="pushico" aria-hidden="true">🔕</span><span><b>Thông báo đang bị chặn</b><small>Em vào Cài đặt của máy (hoặc biểu tượng ổ khóa cạnh địa chỉ web) để cho phép thông báo từ Học cùng Cherry.</small></span></div>`;
  return ''}
function bindPushCard(){const b=$('#pushOn');if(!b)return;b.onclick=async()=>{sfx.tap();b.disabled=true;
  try{if(await pushOn()){sfx.ok();toast('Đã bật thông báo. Thầy giao bài là máy em sẽ báo!')}else toast('Em chưa cho phép thông báo.')}
  catch(e){b.disabled=false;return msgBox('Chưa bật được thông báo','Máy em chưa kết nối được dịch vụ thông báo. Em kiểm tra mạng rồi bấm Bật lại nhé.')}
  const c=b.closest('.pushcard');if(c)c.outerHTML=pushCard()}}
