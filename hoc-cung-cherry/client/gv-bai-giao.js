// Theo dõi từng bài đã giao (thầy yêu cầu 30/12/2026). Ghép sau client/gv.js vào public/gv.js (scripts/gv-nguon.mjs gvSource): chỉ máy giáo viên tải.
// Vào từ: Theo dõi khối (mục "Bài đã giao", đầu cột bảng tổng hợp) và hộp Giao bài. Bấm một bài → bgMo(a): ai xong, ai đang làm, ai chưa làm,
// kết quả từng em (sao từng trạm, tỉ lệ đúng ngay lần đầu), câu cả lớp hay sai. Bấm một em → bgEm: đúng/sai từng câu.
// Chỉ đọc hồ sơ có sẵn của học sinh, không ghi gì:
//   best['<bài>|<trạm>'] = {st, s, t}: sao, điểm, lúc qua lần đầu · rev[mã câu] = {wrong_count, last_ok}: từng câu (Thi đấu không ghi vào đây)
//   lvt['<bài>|<trạm>'] = {n, s}: số lượt, tổng giây · deh: từng lần làm đề · otl[bài].y: từng ý đề tự luận.

// Lúc qua một trạm; '1970' = đã qua nhưng bản cũ không ghi giờ
const bgPt=v=>k=>{const b=v.best&&v.best[k];return b&&(b.st>0||b.t)?(b.t||'1970'):null};
// Học sinh phải làm bài này: tài khoản đang mở, đúng khối và có học môn của bài. Em chưa mở app lần nào vẫn có tên (hồ sơ trống).
const bgHs=a=>ACCS.filter(x=>(a.khoi===CHUYEN_TOAN||String(x.khoi)===String(a.khoi))&&monOf(x).includes(asgMon(a)))
  .map(x=>({...(PLAYERS.find(p=>p.id===x.id)||{}),id:x.id,name:x.name,khoi:x.khoi})).sort((x,y)=>(x.name||'').localeCompare(y.name||'','vi'));
// Phần thầy giao: bài có trạm thì mỗi trạm một phần (đủ số trạm đã giao), bài/đề khác là một phần
function bgPhan(a,t){const need=Math.max(1,Math.min(a.levels,nMan(t)));
  if(!hasTram(t))return [{k:key(t,0),ten:t.title,qs:t.levels.flatMap(l=>l.qs).filter(q=>q.key&&q.type!=='extl')}];
  return t.trams.slice(0,need).map((tr,i)=>({k:key(t,i),ten:tr.ruong?'Tổng hợp':tr.name,qs:(tr.qs||[]).filter(q=>q.key)}))}
// Một câu của một em: 0 chưa làm · 1 đúng ngay lần đầu · 2 từng sai, sau đó đã đúng · 3 sai, chưa làm đúng lại
function bgCau(v,k){const r=(v.rev||{})[k];if(!r)return 0;if(!r.wrong_count)return 1;return r.in_notebook===false||r.last_ok&&r.due&&r.last_ok>=addDays(r.due,-1)?2:3} // lúc sai: due = hôm sau (lib/srs.js), last_ok từ hôm đó trở đi là đã làm đúng lại
function bgDem(v,qs){const d=[0,0,0,0];qs.forEach(q=>d[bgCau(v,q.key)]++);return {lam:d[1]+d[2]+d[3],dung:d[1],sua:d[2],sai:d[3],n:qs.length}}
// Kết quả một em ở bài giao. nhom: 'chua' | 'dang' | 'xong' (xong muộn vẫn là xong, s.late)
function bgKq(a,t,v,PH){const s=asgStatus(a,bgPt(v)),d=bgDem(v,PH.flatMap(p=>p.qs)),y=Object.values(((v.otl||{})[t.id]||{}).y||{});
  return {v,s,d,y,nhom:s.complete?'xong':s.passed||d.lam||y.length?'dang':'chua'}}
const bg2=n=>String(n).padStart(2,'0');
const bgGio=x=>!x||x<'1971'?'':(d=>`${bg2(d.getHours())}:${bg2(d.getMinutes())} ngày ${bg2(d.getDate())}/${bg2(d.getMonth()+1)}`)(new Date(x));
const bgPc=d=>d.lam?Math.round(d.dung/d.lam*100):null;
const bgHan=a=>a.due?(Date.parse(a.due)<Date.now()?'Hết hạn ':'Hạn ')+fmtDue(a.due):'Không hạn';
const BG_NHAN={chua:'Chưa làm',dang:'Đang làm',xong:'Đã xong'};

/* ---------- Danh sách bài đã giao (đầu trang Theo dõi khối) ---------- */
let BG_HET=false;
function bgList(kh){const A=ASG.filter(a=>a.khoi===kh||a.khoi===CHUYEN_TOAN&&bgHs(a).some(v=>v.khoi===kh)).filter(a=>TOPICS.some(t=>t.id===a.topicId)).sort((x,y)=>(y.created||'').localeCompare(x.created||''));
  bgCss();if(!A.length)return '<h2 class="sect">Bài đã giao</h2><div class="tbox"><p class="tnote">Khối này chưa có bài nào được giao.</p></div>';
  return `<h2 class="sect">Bài đã giao</h2><div class="tbox bg-ds">${(BG_HET?A:A.slice(0,6)).map(a=>{const t=TOPICS.find(x=>x.id===a.topicId),H=bgHs(a).filter(v=>v.khoi===kh),n=H.filter(v=>asgStatus(a,bgPt(v)).complete).length;
    return `<button type="button" class="bg-bai" data-bg="${a.id}"><span class="bg-t"><b>${esc(t.title)}</b><small>${asgMon(a)==='anh'?'Tiếng Anh · ':a.khoi===CHUYEN_TOAN?'Chuyên Toán · ':''}${bgHan(a)}</small><i class="bg-bar"><i style="width:${H.length?Math.round(n/H.length*100):0}%"></i></i></span><span class="bg-so"><b>${n}/${H.length}</b><small>đã xong</small></span><span class="bg-mui" aria-hidden="true">›</span></button>`}).join('')}
    ${A.length>6&&!BG_HET?`<button type="button" class="btn sm alt" id="bgHet">Xem cả ${A.length} bài</button>`:''}</div>`}
// Gắn nút mở bài giao trong một vùng (danh sách, đầu cột bảng, hộp Giao bài)
function bgGan(goc,ve){$$(goc+' [data-bg]').forEach(b=>b.onclick=()=>{const a=ASG.find(x=>x.id===b.dataset.bg);if(!a)return;sfx.tap();closeOvl();bgMo(a,ve)});
  const h=$('#bgHet');if(h)h.onclick=()=>{sfx.tap();BG_HET=true;track()}}

/* ---------- Trang một bài giao ---------- */
const BG_TEN='Tiến độ bài giao'; // không bắt đầu bằng "Theo dõi": softRefresh (client/real.js) sẽ vẽ lại bảng chung
let BG=null; // {a, ve, loc: nhóm đang lọc, tab: 'hs'|'cau'}
async function bgTai(a){const K=a.khoi===CHUYEN_TOAN?[...new Set(bgHs(a).map(v=>v.khoi))]:[a.khoi];
  const R=await Promise.all(K.map(k=>api('/api/admin/players?khoi='+encodeURIComponent(k))));
  R.forEach((j,i)=>{gopPL(j.players);if(typeof GV_DU!=='undefined')GV_DU[K[i]]={at:Date.now(),ds:j.players||[]}})} // bảng chung dùng luôn số liệu vừa tải
function bgMo(a,ve){BG={a,ve,loc:'',tab:'hs'};show('track');$('#trTitle').textContent=BG_TEN;$('#trBack').onclick=()=>{sfx.tap();BG=null;ve()};bgLay()}
async function bgLay(){const b=BG;$('#trk').innerHTML='<div class="tbox"><p>Đang tải bài làm của học sinh…</p></div>';
  const con=()=>BG===b&&$$('.scr.on')[0]?.id==='track'&&$('#trTitle').textContent===BG_TEN;
  try{await bgTai(b.a);b.luc=new Date();if(con())bgVe()}
  catch(e){if(!con())return;$('#trk').innerHTML=`<div class="tbox"><p>Chưa tải được bài làm của học sinh. ${esc(e&&e.message||'')}</p><button class="btn sm" id="bgLai">Thử lại</button></div>`;$('#bgLai').onclick=()=>{sfx.tap();bgLay()}}}
function bgDong(a,t,x,PH){const {v,s,d,y}=x,tre=!s.complete&&s.overdue,pc=bgPc(d),de=isDe(t)&&!isTL(t),c=de?deCell(v,t):null,tl=isTL(t);
  const phan=PH.length>1?`<span class="bg-vach">${PH.map(p=>{const b=(v.best||{})[p.k],qua=!!bgPt(v)(p.k),m=bgDem(v,p.qs);return `<i class="${qua?'ok':m.lam?'do':''}"${!qua&&m.lam?` style="--p:${Math.max(12,Math.round(m.lam/m.n*100))}%"`:''} title="${esc(p.ten)}: ${qua?((b&&b.st)||0)+' sao':m.lam?m.lam+'/'+m.n+' câu':'chưa làm'}"></i>`}).join('')}</span>`:'';
  const cau=[PH.length>1?`${s.passed}/${s.need} trạm`:'',de&&c.txt!=='—'?`Điểm ${c.txt}${c.sub?' ('+c.sub+')':''}`:tl?(y.length?`Đã làm ${y.length} ý`:''):pc!=null?`Đúng ngay ${pc}% (${d.dung}/${d.lam} câu)`:'',s.complete&&bgGio(s.last)?bgGio(s.last):''].filter(Boolean).join(' · ');
  return `<button type="button" class="bg-hs" data-em="${v.id}"><span class="bg-t"><b>${esc(v.name||'?')}${v.mau?' <small>(mẫu)</small>':''}${a.khoi===CHUYEN_TOAN?` <small>khối ${esc(v.khoi)}</small>`:''}</b>${phan}${x.nhom==='chua'?'':`<small>${cau||'Đã bắt đầu'}</small>`}</span>
    <span class="bg-nh ${s.complete?(s.late?'muon':'xong'):tre?'tre':x.nhom}">${s.complete?(s.late?'Xong muộn':'Đã xong'):tre?'Quá hạn':BG_NHAN[x.nhom]}</span><span class="bg-mui" aria-hidden="true">›</span></button>`}
function bgVe(){const {a}=BG,t=TOPICS.find(x=>x.id===a.topicId);if(!t)return void($('#trk').innerHTML='<div class="tbox"><p>Bài này đã bị xoá.</p></div>');bgCss();
  const PH=bgPhan(a,t),X=bgHs(a).map(v=>bgKq(a,t,v,PH)),N=k=>X.filter(x=>x.nhom===k).length,late=X.filter(x=>x.s.complete&&x.s.late).length;
  const tong=X.reduce((r,x)=>({lam:r.lam+x.d.lam,dung:r.dung+x.d.dung}),{lam:0,dung:0}),pc=bgPc(tong),nm=nMan(t);
  const L=['chua','dang','xong'].flatMap(k=>!BG.loc||BG.loc===k?X.filter(x=>x.nhom===k):[]),coCau=!isTL(t)&&PH.some(p=>p.qs.length);
  $('#trk').innerHTML=`<div class="tbox bg-dau"><b>${esc(t.title)}</b><p class="tnote">${bgHan(a)}${a.created?' · giao '+bgGio(a.created):''}${hasTram(t)?` · ${PH.length<nm?`giao ${PH.length}/${nm} trạm`:`cả ${nm} trạm`}`:''}${a.note?'<br>Ghi chú: '+esc(a.note):''}</p>
      <div class="bg-loc">${['chua','dang','xong'].map(k=>`<button type="button" class="bg-l ${k}${BG.loc===k?' on':''}" data-loc="${k}" aria-pressed="${BG.loc===k}"><b>${N(k)}</b><span>${BG_NHAN[k]}</span></button>`).join('')}</div>
      <p class="tnote">${X.length} em${late?` · ${late} em xong muộn`:''}${pc!=null?` · cả lớp đúng ngay lần đầu ${pc}%`:''}</p>
      <div class="bg-tai"><small>Số liệu lúc ${BG.luc.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})}</small><button type="button" class="btn sm alt" id="bgLai">Tải lại</button></div></div>
    ${coCau?`<div class="seg"><button data-tab="hs" class="${BG.tab==='hs'?'on':''}">Từng học sinh</button><button data-tab="cau" class="${BG.tab==='cau'?'on':''}">Câu hay sai</button></div>`:''}
    ${BG.tab==='cau'&&coCau?bgCauSai(X,PH):`<div class="tbox bg-ds">${L.length?L.map(x=>bgDong(a,t,x,PH)).join(''):`<p class="tnote">${X.length?'Không có em nào ở nhóm này.':'Chưa có học sinh nào học môn này ở khối.'}</p>`}</div>`}`;
  typeset($('#trk'));$('#bgLai').onclick=()=>{sfx.tap();bgLay()};
  $$('#trk [data-loc]').forEach(b=>b.onclick=()=>{sfx.tap();BG.loc=BG.loc===b.dataset.loc?'':b.dataset.loc;BG.tab='hs';bgVe()});
  $$('#trk [data-tab]').forEach(b=>b.onclick=()=>{sfx.tap();BG.tab=b.dataset.tab;bgVe()});
  $$('#trk [data-em]').forEach(b=>b.onclick=()=>{sfx.tap();bgEm(a,t,X.find(x=>x.v.id===b.dataset.em),PH)})}
// Câu nhiều em làm sai lần đầu nhất trong bài, kèm tên các em
function bgCauSai(X,PH){const C=[];PH.forEach(p=>p.qs.forEach(q=>{const lam=X.filter(x=>bgCau(x.v,q.key)),sai=lam.filter(x=>bgCau(x.v,q.key)>1);if(sai.length)C.push({p,q,lam,sai})}));
  C.sort((x,y)=>y.sai.length-x.sai.length||y.sai.length/y.lam.length-x.sai.length/x.lam.length);
  if(!C.length)return '<div class="tbox"><p class="tnote">Chưa có câu nào bị làm sai.</p></div>';
  return C.slice(0,10).map(({p,q,lam,sai})=>`<div class="tbox hq"><div class="hqh"><span class="chip nhap">${sai.length}/${lam.length} em sai</span>${PH.length>1?`<small>${esc(p.ten)}</small>`:''}</div>${bgDe(q)}<p class="tnote"><b>Em làm sai:</b> ${sai.map(x=>esc(x.v.name)).join(', ')}</p></div>`).join('')}
function bgDe(q){let q2=q;try{q2=instantiate(q)}catch(e){}return `<div class="stem">${tex(q2.stem)}</div><div class="vans">${answerHTML(q2)}</div>`}

/* ---------- Bài làm của một em ---------- */
function bgEm(a,t,x,PH){const {v,s,d,y}=x,pt=bgPt(v),tl=isTL(t),de=isDe(t)&&!tl,M=PH.flatMap(p=>p.qs);
  const phan=(p,i)=>{const b=(v.best||{})[p.k]||{},qua=pt(p.k),l=(v.lvt||{})[p.k],f=(v.fails||{})[p.k],m=bgDem(v,p.qs),g=bgGio(qua);
    const tt=[qua?'Qua'+(g?' lúc '+g:''):m.lam?`Đang làm ${m.lam}/${m.n} câu`:'Chưa làm',l&&l.s?`${Math.max(1,Math.round(l.s/60))} phút`:'',f&&!qua?`chưa qua ${f} lượt`:''].filter(Boolean).join(' · ');
    const nen=M.indexOf(p.qs[0]);
    return `<div class="bg-ph"><div class="bg-pt"><b>${PH.length>1?`${i+1}. ${esc(p.ten)}`:'Từng câu'}</b>${qua&&!de&&!tl?stars(b.st||0):''}</div><small>${tt}${m.lam?` · đúng ngay ${m.dung}/${m.lam}`:''}</small>
      ${m.lam?`<div class="bg-o">${p.qs.map((q,j)=>{const c=bgCau(v,q.key);return `<button type="button" class="c${c}" data-c="${nen+j}" aria-label="Câu ${j+1}: ${['chưa làm','đúng ngay','sai rồi làm đúng','chưa làm đúng'][c]}">${j+1}</button>`}).join('')}</div>`:''}</div>`};
  const thieu=!tl&&PH.some(p=>pt(p.k)&&p.qs.length&&!bgDem(v,p.qs).lam);
  const h=(v.deh&&v.deh[key(t,0)])||[];
  overlay(`<h2 style="font-size:24px;margin-bottom:2px">${esc(v.name)}</h2><p class="tnote">${esc(t.title)} · ${s.complete?(s.late?'xong muộn':'đã xong'):s.overdue?'quá hạn, chưa xong':BG_NHAN[x.nhom].toLowerCase()}</p>
    <div class="viewq bg-em">${de&&h.length?h.map((r,i)=>`<div class="row2"><span>Lần ${i+1} <small>${bgGio(r.at)} · ${Math.max(1,Math.round((r.sec||0)/60))} phút</small></span><b>${r.pc}% (${r.c}/${r.n} câu)</b></div>`).join(''):''}
      ${tl?`<p>${y.length?`Đã làm ${y.length} ý, được ${y.reduce((n,r)=>n+(r&&r.xp||0),0)}/${y.reduce((n,r)=>n+(r&&r.max||0),0)} ⭐.`:s.complete?'Em đã báo làm xong. Bài làm trong vở.':'Em chưa làm ý nào.'}</p>`:PH.map(phan).join('')}
      ${!tl&&d.lam?'<div class="bg-chu"><span><i class="c1"></i>Đúng ngay</span><span><i class="c2"></i>Sai rồi sửa đúng</span><span><i class="c3"></i>Chưa làm đúng</span><span><i class="c0"></i>Chưa gặp</span></div><p class="tnote">Bấm số câu để xem đề và đáp án.</p>':''}${thieu?'<p class="tnote">Phần đã qua mà không hiện từng câu: em làm từ bản cũ của bài, app không còn kết quả từng câu.</p>':''}</div><button class="btn" id="bgX">Đóng</button>`);
  $('#bgX').onclick=closeOvl;
  $$('#panel [data-c]').forEach(b=>b.onclick=()=>{sfx.tap();const q=M[+b.dataset.c],r=(v.rev||{})[q.key];$$('#panel [data-c]').forEach(z=>z.classList.toggle('on',z===b));
    let o=$('#bgCau');if(!o){o=document.createElement('div');o.id='bgCau'}b.closest('.bg-ph').appendChild(o); // đề hiện ngay dưới các ô của trạm đó
    $('#bgCau').innerHTML=`<div class="bg-cau"><b>Câu ${b.textContent}</b> <small>${r?r.wrong_count?`sai ${r.wrong_count} lần${bgCau(v,q.key)===2?', sau đó đã làm đúng':', chưa làm đúng lại'}`:'đúng ngay lần đầu':'em chưa gặp câu này'}${q.params?' · số trong câu mỗi lần một khác':''}</small>${bgDe(q)}</div>`;
    typeset($('#bgCau'));$('#bgCau').scrollIntoView({block:'nearest'})})}

// Kiểu dáng để ở đây (không vào app.html): máy học sinh không tải. Mọi thứ nằm trên thẻ sáng .tbox/.panel nên dùng chung cho nền sáng và tối.
function bgCss(){if($('#bgCss'))return;const s=document.createElement('style');s.id='bgCss';s.textContent=`
.bg-ds{padding:4px 12px}.bg-ds>.btn{margin:10px 0}.bg-ds>.tnote{margin:10px 0}
.bg-bai,.bg-hs{display:flex;align-items:center;gap:10px;width:100%;padding:11px 0;text-align:left;color:#12313a;border-bottom:1px solid #d9e6e6;min-height:52px}
.bg-bai:last-child,.bg-hs:last-child{border-bottom:0}
.bg-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}.bg-t>b{font-size:16px;line-height:1.25}.bg-t small{font-size:13px;color:#4d6f77;font-weight:400}
.bg-bar{display:block;height:6px;border-radius:6px;background:#dbe8e8;overflow:hidden}.bg-bar>i{display:block;height:100%;background:#1f9d63}
.bg-so{text-align:right;display:flex;flex-direction:column}.bg-so b{font-size:17px}.bg-so small{font-size:12px;color:#4d6f77}.bg-mui{color:#7a9399;font-size:22px}
.bg-dau>b{font-size:19px;line-height:1.25}.bg-loc{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
.bg-l{display:flex;flex-direction:column;align-items:center;padding:8px 4px;border-radius:12px;background:#eef4f4;color:#12313a}.bg-l b{font-size:24px;line-height:1.1}.bg-l span{font-size:13px}
.bg-l.xong{background:#dcfbe9;color:#0c6b3f}.bg-l.dang{background:#fff3c4;color:#6b4b00}.bg-l.on{box-shadow:inset 0 0 0 2.5px currentColor}
.bg-tai{display:flex;justify-content:space-between;align-items:center;margin-top:8px}.bg-tai small{color:#4d6f77;font-size:13px}.bg-tai .btn{margin:0;width:auto}
.bg-nh{flex:none;font-size:13px;font-weight:700;padding:4px 9px;border-radius:99px;background:#eef4f4;color:#3c5a62}
.bg-nh.xong{background:#dcfbe9;color:#0c6b3f}.bg-nh.dang{background:#fff3c4;color:#6b4b00}.bg-nh.muon{background:#ffe9cf;color:#8a4300}.bg-nh.tre{background:#ffe3e6;color:#a1202f}
.bg-vach{display:flex;gap:4px;max-width:220px}.bg-vach i{flex:1;height:7px;border-radius:4px;background:#dbe8e8;overflow:hidden}.bg-vach i.ok{background:#1f9d63}.bg-vach i.do:before{content:"";display:block;height:100%;width:var(--p);background:#f2b705}
.bg-ph{padding:10px 0;border-bottom:1px solid #d9e6e6}.bg-ph small,.bg-cau small{color:#4d6f77;font-size:13px}.bg-pt{display:flex;justify-content:space-between;gap:8px;align-items:center}.bg-pt .stars{flex:none;white-space:nowrap}.bg-pt .stars svg{width:18px;height:18px}
.bg-o{display:grid;grid-template-columns:repeat(auto-fill,minmax(38px,1fr));gap:6px;margin-top:8px}.bg-o button{height:38px;border-radius:9px;font-size:14px;font-weight:700}
.bg-em .c0{background:#e8efef;color:#4d6f77}.bg-em .c1{background:#c9f2da;color:#0c5a35}.bg-em .c2{background:#ffe99a;color:#5c4100}.bg-em .c3{background:#ffc9cf;color:#8a1524}.bg-o button.on{box-shadow:0 0 0 2.5px #12313a}
.bg-chu{display:flex;flex-wrap:wrap;gap:4px 12px;margin-top:10px;font-size:13px}.bg-chu span{display:inline-flex;align-items:center;gap:5px}.bg-chu i{width:14px;height:14px;border-radius:4px}
.bg-cau{margin-top:10px;padding:10px;border-radius:12px;background:#f4f8f8}`;document.head.appendChild(s)}
