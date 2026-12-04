/* ---------- Đấu 1–1 (thầy chốt 04/12/2026; máy chủ: lib/phong.js, app/api/phong) ----------
   Sảnh: phòng đang chờ của bạn cùng khối, chạm là vào; Tạo phòng. Phòng chờ: hai em đối mặt (VS); chủ phòng bấm Bắt đầu,
   người vào có nút Thoát, chủ có nút mời ra. Bắt đầu: đếm ngược 5 giây rồi mỗi em làm bài như trận Thi đấu riêng
   (thứ tự câu riêng, đổi số riêng, máy chủ chấm), thêm dải nhỏ cho biết bạn đã nộp chưa. Cả hai nộp xong mới công bố.
   Điểm bậc, Quả Cherry vàng theo bài của riêng em; thắng/thua/hòa chỉ để vui (P.dk, trang cá nhân).
   Không có Realtime: hỏi máy chủ khoảng 2 giây một lần, chỉ khi đang ở màn đấu. */
let DAU=null; // {id, st, lech: giờ máy chủ − giờ máy, tm: hẹn giờ hỏi phòng, dem, cho: id chủ phòng muốn vào lại (Đấu lại)}
const DAU_HOI=2000,DAU_HOI_TRAN=5000; // đang làm bài thì 5 giây hỏi một lần (chỉ để biết bạn đã nộp chưa): đỡ lượt gọi máy chủ
const dauNhip=id=>G&&G.phong===id&&!G.over&&G.started?DAU_HOI_TRAN:DAU_HOI;
const dauOn=()=>$('#dau')&&$('#dau').classList.contains('on');
function dauDung(){if(DAU){clearTimeout(DAU.tm);clearInterval(DAU.dem)}}
const dauAva=(t,sz,cls)=>`<span class="dava ${cls||''}" style="width:${sz}px;height:${sz}px">${avatarOf(t||{},sz)}</span>`;
const dauTen=t=>esc((t&&(t.nick||t.name))||'Bạn');
const dauLoi=e=>msgBox('Chưa được',esc((e&&e.message)||'Lỗi kết nối'));

/* Sảnh */
function dauSanh(cho){if(!ACC||ACC.teacher)return;dauDung();DAU={cho:cho||null};show('dau');sfx.tap();
  $('#dauBody').innerHTML=`<div class="dtop"><button class="ico" id="dBack" aria-label="Quay lại">‹</button><b>Đấu 1–1 · Khối ${esc(ACC.khoi)}</b><span></span></div>
   <div class="dsanh"><button class="btn big" id="dTao">+ Tạo phòng</button>
    <p class="dnote">${cho?'Đang chờ bạn mở phòng mới…':'Phòng đang chờ'}</p><div id="dDs" class="dds"><div class="dtrong">Đang tải…</div></div>
    <p class="dkline">Đối kháng: ${dkTxt(P.dk)}</p></div>`;
  $('#dBack').onclick=()=>{dauDung();DAU=null;ranked()};
  $('#dTao').onclick=async()=>{const b=$('#dTao');if(b.disabled)return;b.disabled=true;
    try{const r=await api('/api/phong',{act:'tao'});dauPhong(r.id)}catch(e){b.disabled=false;dauLoi(e)}};
  dauHoiSanh()}
async function dauHoiSanh(){if(!DAU||!dauOn()||DAU.id)return;let r;
  try{r=await api('/api/phong'+(DAU.lan?'':'?lan=1'))}catch(e){r=null}
  if(r&&DAU)DAU.lan=1;
  if(!DAU||!dauOn()||DAU.id)return;
  if(r){if(r.cua)return dauPhong(r.cua); // em đang ở một phòng (mở lại app giữa chừng)
    const me=DAU.cho&&r.ds.find(x=>x.chu&&x.chu.id===DAU.cho);if(me)return dauVao(me.id);
    const el=$('#dDs');if(el)el.innerHTML=r.ds.length?r.ds.map(x=>`<button class="dphong${x.moi?' moi':''}" data-ph="${esc(x.id)}">${dauAva(x.chu,44,'cam')}<span class="dtx"><b>${dauTen(x.chu)}</b><small>${x.moi?'💌 Mời em vào trận':TIERS[(x.chu&&x.chu.tier)||0].n}</small></span><i>Vào ›</i></button>`).join('')
      :`<div class="dtrong">Chưa có phòng nào. Em tạo phòng rồi rủ bạn vào nhé!</div>`;
    $$('#dDs [data-ph]').forEach(b=>b.onclick=()=>{sfx.tap();dauVao(b.dataset.ph)})}
  DAU.tm=setTimeout(dauHoiSanh,4000)} // sảnh: 4 giây một lần
async function dauVao(id){try{await api('/api/phong',{act:'vao',id});dauPhong(id)}catch(e){dauLoi(e);if(DAU)DAU.cho=null}}

/* Phòng chờ → đếm ngược → vào trận */
function dauPhong(id){dauDung();DAU={id,st:null,lech:0};show('dau');
  $('#dauBody').innerHTML='<div class="dphongw"><div class="dtrong" style="margin-top:40vh">Đang vào phòng…</div></div>';dauHoi()}
async function dauHoi(){if(!DAU||!DAU.id)return;const id=DAU.id;let s;
  if(!dauOn()&&!(G&&G.phong===id&&$('#play').classList.contains('on'))){dauDung();return} // rời màn đấu: thôi hỏi phòng
  try{s=await api('/api/phong?id='+encodeURIComponent(id))}catch(e){s=null}
  if(!DAU||DAU.id!==id)return;
  if(s){DAU.lech=s.now-Date.now();DAU.st=s;
    if(s.tt==='mat'||s.tt==='huy'){const la=DAU.st;dauDung();DAU=null;if(dauOn()){msgBox(s.tt==='huy'?'Phòng đã đóng':'Em đã ra khỏi phòng',s.tt==='huy'?'Chủ phòng đã đóng phòng này.':'Chủ phòng đã mời em ra. Em vào phòng khác nhé.');dauSanh()}return}
    if(G&&G.phong===id&&!G.over){dauDoiVe(s)}
    else if(s.tt==='cho'&&dauOn())dauVeCho(s);
    else if(s.tt==='dang'&&s.qs&&dauOn()){if(!DAU.dem)dauDemNguoc(s)}
    else if(s.tt==='dang'&&dauOn()&&G&&G.phong===id&&G.over)dauVeChoNop(s);
    else if(s.tt==='dang'&&dauOn()&&!s.qs){ // vào lại app giữa trận: bài trên máy đã mất, nộp như thoát giữa trận rồi chờ bạn
      if(s.tran&&!DAU.nopLai){DAU.nopLai=1;api('/api/tran/submit',{id:s.tran,ans:[],quit:true}).catch(()=>{DAU.nopLai=0})}
      dauVeChoNop(s)}
    else if(s.tt==='xong'){if(dauOn())return dauVeKetQua(s)}}
  if(DAU&&DAU.id===id&&DAU.st&&DAU.st.tt!=='xong')DAU.tm=setTimeout(dauHoi,dauNhip(id))}
function dauVeCho(s){const ta=s.la,ban=ta==='chu'?'khach':'chu',T=s[ta]&&s[ta].the,B=s[ban]&&s[ban].the,chu=ta==='chu',n=(s.mix||[]).reduce((a,b)=>a+b,0);
  const moi=s.moi||[];DAU.moi=moi;
  const k=JSON.stringify([s.tt,B&&B.id,chu,moi]);if(DAU.ve===k)return;DAU.ve=k;
  const daMoi=moi.map(id=>{const p=PLAYERS.find(x=>x.id===id);return p?dauTen(p):null}).filter(Boolean);
  const ben=(t,cls,nhan,tre)=>`<div class="dben">${t?dauAva(t,92,cls+' nhip'+(tre?' tre':'')):`<span class="dava trong" style="width:92px;height:92px">?</span>`}<b>${t?dauTen(t):'Đang chờ…'}</b><small>${t?TIERS[t.tier||0].n:'&nbsp;'}</small>${nhan?`<span class="dchip">${nhan}</span>`:''}</div>`;
  $('#dauBody').innerHTML=`<div class="dphongw"><div class="dtop"><button class="ico" id="dX" aria-label="Rời phòng">✕</button><b>Phòng của ${dauTen(s.chu.the)}</b><span></span></div>
   <div class="darena"><div class="dtia"></div>${ben(chu?T:B,'cam',chu?'Em · chủ phòng':'Chủ phòng')}<div class="dvs nhip">VS</div>${ben(chu?B:T,'tim',B||!chu?(chu?'✓ Sẵn sàng':'Em · ✓ Sẵn sàng'):'',true)}</div>
   <div class="dtt"><div><b>${n||10}</b>câu</div><div><b>Khối ${esc(ACC.khoi)}</b>cùng đề</div><div><b>${TIERS[Math.round((((s.chu.the||{}).tier||0)+(((s.khach||{}).the||{}).tier||0))/2)].n}</b>độ khó</div></div>
   <div class="dday">${chu?(B?`<button class="btn big nhip" id="dGo">Bắt đầu</button><button class="btn dphu" id="dMoi">Mời ${dauTen(B)} ra khỏi phòng</button>`:`<button class="btn big" id="dMoiBan">💌 Mời bạn vào trận</button><p class="dnote">${daMoi.length?`Đã mời ${daMoi.join(', ')}. Chờ bạn vào phòng…`:'Chờ bạn vào phòng… Bạn cùng khối mở Đấu 1–1 là thấy phòng của em.'}</p>`)
     :`<p class="dnote">Chờ ${dauTen(B)} bấm Bắt đầu…</p><button class="btn dphu" id="dRa">Thoát phòng</button>`}</div></div>`;
  $('#dX').onclick=()=>dauRoi();$('#dRa')&&($('#dRa').onclick=()=>dauRoi());
  $('#dMoiBan')&&($('#dMoiBan').onclick=()=>{sfx.tap();dauMoiBan(s.id)});
  $('#dMoi')&&($('#dMoi').onclick=async()=>{sfx.tap();try{await api('/api/phong',{act:'moi-ra',id:s.id});DAU.ve=null}catch(e){dauLoi(e)}});
  $('#dGo')&&($('#dGo').onclick=async()=>{const b=$('#dGo');if(b.disabled)return;b.disabled=true;sfx.tap();
    try{await api('/api/phong',{act:'bat-dau',id:s.id});clearTimeout(DAU.tm);dauHoi()} // máy chủ rút bộ câu
    catch(e){b.disabled=false;dauLoi(e)}})}
// Mời bạn (thầy 04/12/2026): chỉ bạn bè cùng khối ĐANG ONLINE (lib/online.js: hoạt động trong 5 phút). Học sinh chỉ được biết
// ai online trong số bạn bè hai chiều (lib/online-db.js), nên danh sách là bạn bè hai chiều. Không có ô gõ chữ.
function dauMoiBan(id){const fo=(P&&P.follow)||{};
  const ds=()=>PLAYERS.filter(p=>p.id!==ACC.id&&!p.mau&&String(p.khoi)===String(ACC.khoi)&&fo[p.id]&&p.follow&&p.follow[ACC.id]&&onlNow(SEEN[p.id]));
  const ve=()=>{const moi=(DAU&&DAU.moi)||[],el=$('#dMoiDs'),L=ds();if(!el)return;
    el.innerHTML=L.length?L.map(p=>{const da=moi.includes(p.id);return `<div class="dmoirow">${onlAva(p,40)}<span class="dtx"><b>${dauTen(p)}</b><small>${TIERS[tierOf(p.lp)].n}</small></span><button class="btn sm${da?' alt':''}" data-mb="${esc(p.id)}"${da?' disabled':''}>${da?'Đã mời ✓':'Mời'}</button></div>`}).join('')
      :'<div class="dtrong">Chưa có bạn nào đang online.<br><small>Chỉ hiện bạn bè cùng khối (hai em theo dõi nhau).</small></div>';
    $$('#dMoiDs [data-mb]').forEach(b=>b.onclick=async()=>{if(b.disabled)return;b.disabled=true;sfx.tap();
      try{const r=await api('/api/phong',{act:'moi-ban',id,ban:b.dataset.mb});if(DAU&&DAU.id===id){DAU.moi=r.moi;DAU.ve=null}ve()}
      catch(e){b.disabled=false;dauLoi(e)}})};
  overlay(`<h2>Mời bạn vào trận</h2><p class="tnote">Bạn bè đang online. Bạn được mời thấy phòng của em ở đầu sảnh Đấu 1–1.</p><div id="dMoiDs" class="dmoids"></div><button class="btn alt" id="dMoiX">Xong</button>`);
  $('#dMoiX').onclick=closeOvl;ve();
  if(typeof pingSeen==='function')pingSeen(true).then(ve)} // hỏi lại ai đang online ngay lúc mở
async function dauRoi(){sfx.tap();const id=DAU&&DAU.id;dauDung();DAU=null;if(id)api('/api/phong',{act:'ra',id}).catch(()=>{});dauSanh()}
// Đếm ngược tới giờ phát câu của máy chủ (hai máy cùng một mốc); 5 → 1 rồi vào trận
// Đếm ngược: lấy đề ngay từ đầu rồi tải sẵn hình, vẽ sẵn công thức (thầy 04/12/2026: vào trận không còn mã LaTeX).
// Đồng hồ trận trên máy chủ tính từ hết đếm ngược; máy chậm tải quá thì vào trễ, đồng hồ đã chạy phần trễ đó.
function dauDemNguoc(s){const t0=Date.parse(s.bat_dau),A=s.chu.the,B=(s.khach||{}).the;
  $('#dauBody').innerHTML=`<div class="dphongw"><div class="ddoimat">${dauAva(A,60,'cam')}${dauAva(B,60,'tim')}</div><div class="dvong"><b id="dSo"></b></div><p class="dchuan" id="dTai">Đang tải đề…</p></div>`;
  const tai=p=>{const e=$('#dTai');if(e)e.textContent=p>=1?'Đề đã sẵn sàng ✓':'Đang tải đề… '+Math.round(p*100)+'%'};
  const san=dauChuanBi(s,tai);
  let cu=null;const tick=()=>{const con=t0-(Date.now()+DAU.lech),so=Math.max(1,Math.ceil(con/1000));
    if(con>0&&so!==cu){cu=so;const e=$('#dSo');if(e){e.textContent=so;e.classList.remove('nay');void e.offsetWidth;e.classList.add('nay')}sfx.tap()}
    if(con<=0){clearInterval(DAU.dem);const e=$('#dTai');if(e&&!/✓/.test(e.textContent))e.textContent='Đang tải nốt đề…';
      san.then(ok=>{if(ok&&DAU&&DAU.id===s.id)dauVaoTran(s)})}};
  DAU.dem=setInterval(tick,100);tick()}
async function dauChuanBi(s,tai){const by=rankKho(ACC.khoi); // câu do máy chủ rút: tìm trong mọi chủ đề đã giao của khối
  const picks=shuffle(s.qs.map(x=>by.get(x.tid+'|'+x.key))),thoi=(t,m)=>{dauDung();msgBox(t,m);dauSanh();return false};
  if(picks.some(x=>!x))return thoi('Chưa vào được trận','Máy em chưa có đủ bài của trận này. Em tải lại app rồi vào lại nhé.');
  newG('rank',[],{used:0,picks,phong:s.id});
  try{const r=await api('/api/tran/start',{kind:'rank',phong:s.id,qs:picks.map(x=>({tid:x.t.id,key:x.q.key}))});
    let pk=picks;if(r.qs){pk=r.qs.map(x=>by.get(x.tid+'|'+x.key));if(pk.some(x=>!x))throw new Error('Máy em chưa có đủ bài của trận này.');G.picks=pk} // tải lại lúc đếm ngược: đúng thứ tự cũ
    G.tranId=r.id;G.qs=pk.map((x,i)=>rankInst(x,r.seeds[i]));G.tot=G.qs.reduce((a,q)=>a+qLim(q),0)}
  catch(e){G=null;return thoi('Chưa vào được trận',esc(e.message||'Lỗi kết nối'))}
  await taiTruoc(G.qs.map(({raw,...q})=>q),{han:20000,tienDo:tai});tai(1);return true}
function dauVaoTran(s){if(!G||G.phong!==s.id)return;
  show('play');$('#stage').innerHTML='';$('#dock').innerHTML='';G.started=true;
  G.used=Math.min(G.tot-1000,Math.max(0,Date.now()+DAU.lech-Date.parse(s.bat_dau)-1000)); // vào trễ thì đồng hồ đã chạy phần trễ (cho 1 giây)
  rankSeen(G.qs);save();dauDoiVe(s);renderQ();clearTimeout(DAU.tm);DAU.tm=setTimeout(dauHoi,DAU_HOI_TRAN)}
// Dải nhỏ trong màn làm bài: bạn đang làm / đã nộp (không lộ đúng sai)
function dauDoiVe(s){const ban=s.la==='chu'?'khach':'chu',b=s[ban]||{},t=b.the;let el=$('#dauDoi');
  if(!el){$('#play .meta').insertAdjacentHTML('beforebegin','<div id="dauDoi" class="ddoi"></div>');el=$('#dauDoi')}
  el.classList.toggle('xong',!!b.nop);
  el.innerHTML=`${dauAva(t,30,'tim')}<span class="dtx"><b>${dauTen(t)}</b><small>${b.nop?'Đang chờ em':'Đang làm bài'}</small></span>${b.nop?'<i class="dnop">✓ Đã nộp</i>':'<i class="dcham"><i></i><i></i><i></i></i>'}`}
function dauBoDoi(){const el=$('#dauDoi');if(el)el.remove()}

/* Sau khi em nộp: client/app.js finish() (trận có G.phong) gọi; điểm bậc, quả đã cộng như trận thường */
function dauSauNop(o){dauBoDoi();rankKeep('Đấu 1–1');G.dauKq=o;show('dau');if(!DAU||DAU.id!==G.phong)DAU={id:G.phong,st:null,lech:0};
  $('#dauBody').innerHTML='<div class="dphongw"><div class="dtrong" style="margin-top:40vh">Đang xem bạn đã nộp chưa…</div></div>';
  clearTimeout(DAU.tm);dauHoi()}
function dauVeChoNop(s){const ban=s.la==='chu'?'khach':'chu',T=s[s.la].the,B=(s[ban]||{}).the;
  if(DAU.ve==='nop')return;DAU.ve='nop';
  $('#dauBody').innerHTML=`<div class="dphongw"><div class="ddoimat cach">${dauAva(T,74,'cam')}${dauAva(B,74,'tim nhip')}</div>
   <div class="ddoimat cach nho"><span class="dchip">✓ Đã nộp</span><span class="dchip tim">Đang làm <i class="dcham"><i></i><i></i><i></i></i></span></div>
   <h2 class="dcho">Chờ ${dauTen(B)} nộp bài</h2><p class="dnote">Cả hai nộp xong mới công bố kết quả.</p></div>`}
// Thắng nhờ số câu đúng / thời gian (bằng điểm trận): một dòng giải thích để các em khỏi thắc mắc
function dauLyDo(s){const a=s.chu.kq,b=s.khach&&s.khach.kq;if(!a||!b||s.thang==='hoa'||a.score!==b.score)return '';
  const w=s.thang==='chu'?s.chu:s.khach,ten=s.thang===s.la?'em':dauTen(w.the);
  if(a.nOk!==b.nOk)return `<p class="dlydo">Bằng điểm, ${ten} đúng nhiều câu hơn.</p>`;
  const g=Math.abs((a.giay||0)-(b.giay||0)),m=Math.floor(g/60),gi=g%60;
  return `<p class="dlydo">Bằng điểm, ${ten} nộp bài nhanh hơn ${m?m+' phút':''}${m&&gi?' ':''}${gi?gi+' giây':''}.</p>`}
function dauVeKetQua(s){dauDung();rankMo(s.id);const ta=s.la,ban=ta==='chu'?'khach':'chu',me=s[ta],bn=s[ban]||{},o=(G&&G.phong===s.id&&G.dauKq)||null;
  const kq=s.thang===null?'khong':s.thang==='hoa'?'hoa':s.thang===ta?'thang':'thua';
  if(kq!=='khong'){P.dk={w:0,d:0,l:0,...(P.dk||{})};if(!P.dkDa||P.dkDa!==s.id){P.dk[kq==='thang'?'w':kq==='hoa'?'d':'l']++;P.dkDa=s.id;save()}}
  if(kq==='thang'){sfx.win();confetti(140,.3)}
  const the=(x,cls,em)=>`<div class="dkq ${cls}${em?' em':''}">${dauAva(x.the,54,cls)}<b>${dauTen(x.the)}</b>${x.kq?`<div class="dd">${x.kq.score}</div><small>${x.kq.nOk}/${x.kq.n} câu đúng${x.kq.giay!=null?' · '+fmtT(x.kq.giay*1000):''}</small>`:'<div class="dd">–</div><small>Chưa nộp bài</small>'}</div>`;
  $('#dauBody').innerHTML=`<div class="dphongw"><h1 class="dtieu ${kq}">${{thang:'CHIẾN THẮNG!',hoa:'HÒA!',thua:'THUA RỒI',khong:'TRẬN KHÔNG TÍNH'}[kq]}</h1>
   <div class="dbang">${the(me,'cam',1)}${the(bn,'tim')}</div>${dauLyDo(s)}
   ${o?`<div class="dthuong"><span>${o.d>=0?'+':''}${o.d} thanh bậc</span>${o.cv?`<span class="cvp">+${o.cv}${cvIco(16)}</span>`:''}</div>`:''}
   <p class="dkline">Đối kháng: ${dkTxt(P.dk)}</p>
   <div class="dday"><button class="btn big" id="dLai">Đấu lại</button><button class="btn dphu" id="dRv">Xem lại bài làm</button><button class="btn dphu" id="dVe">Về sảnh</button></div></div>`;
  const chuId=s.chu.the&&s.chu.the.id;
  $('#dLai').onclick=async()=>{sfx.tap();if(ta==='chu'){try{const r=await api('/api/phong',{act:'tao'});dauPhong(r.id)}catch(e){dauLoi(e)}}else dauSanh(chuId)};
  $('#dRv').onclick=()=>{sfx.tap();DAU=null;rankReview()};$('#dVe').onclick=()=>{DAU=null;dauSanh()}}
