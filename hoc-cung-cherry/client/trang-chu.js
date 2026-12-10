/* ---------- Thanh dưới 4 mục + Trang chủ dạng lưới (thầy yêu cầu 10/12/2026; bản thử CHỈ TÀI KHOẢN GIÁO VIÊN) ----------
   File này ghép vào public/gv.js (scripts/gv-nguon.mjs), nên máy học sinh không tải và không thấy gì khác.
   1. Thanh dưới cố định: Trang chủ · Nhiệm vụ · Thi đấu · Luyện tập. Có ở mọi màn, chỉ ẩn khi vào bài làm (play, trạm, lý thuyết, đấu…).
      Một phần tử #gnav, mỗi lần show() thì chuyển vào cuối màn đang mở (client/app.js show gọi gnavOn).
   2. Bấm là vào thẳng trang; riêng Luyện tập mở bảng chọn (ltPanel của public/luyen-tap.js).
   3. Trang chủ = các trạm kĩ năng của khối, dạng lưới: hai mạch Đại số và Hình học chạy song song (mỗi mạch một trang cuộn dọc,
      chọn bằng hai thẻ màu ở đầu trang). Mỗi chủ đề: dải màu + mỗi bài một hàng ô vuông chỉ có số + rương bài.
      Bấm ô: hộp giữa màn (tên trạm, sao, "Vào học"); bấm ra ngoài thì tắt. Trạm mở theo thứ tự TRONG từng mạch.
      Thống kê & Xác suất nằm trong mạch Đại số (dải màu cam riêng).
   Khi thầy chốt cho học sinh: bỏ điều kiện GV() ở gnavOn và trangChu, đưa CSS vào app (xem docs/tien-do/claude-project-thread-056pzl.md). */
const GN_HIEN=['subj','grades','area','journey','nvu','ranked','board','ontap','redo','thidx','friends','shop','profile','achv','track'];
const GN_THE={subj:'home',grades:'home',area:'home',journey:'home',nvu:'nv',track:'nv',ranked:'rk',board:'rk',ontap:'lt',redo:'lt'};
const GN_ICO={
  home:'<svg viewBox="0 0 24 24" width="28" height="28"><path d="M3 11.5L12 4l9 7.5" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 10.5V20h13v-9.5" fill="#fff"/><rect x="10" y="14" width="4" height="6" rx="1" fill="#2c91a5"/></svg>'};
let GN_LT=false;
function gnavOn(id){const app=$('#app');let el=$('#gnav');app.classList.toggle('gvn',GV());
  if(!GV()||!GN_HIEN.includes(id)){if(el)el.remove();return}
  if(!el){el=document.createElement('nav');el.id='gnav';el.className='bnav gnav'}
  $('#'+id).appendChild(el);GN_LT=false;gnavVe(id);
  // Thanh Học | Cá nhân cũ ẩn khi có thanh mới: chạm ảnh đại diện ở thanh trên để vào Trang cá nhân (có Đăng xuất)
  const me=$('#'+id+' [data-ubar] .me');if(me&&!me.dataset.gn){me.dataset.gn=1;me.setAttribute('role','button');me.setAttribute('aria-label','Trang cá nhân');me.onclick=()=>{sfx.tap();meGo('profile')}}}
function gnavVe(id){const el=$('#gnav');if(!el)return;id=id||($('.scr.on')||{}).id;const cur=GN_THE[id]||'',T=TIERS[tierMe()];
  const mine=!ACC.teacher&&curK===ACC.khoi,q=mine?dq():null,qleft=q?q.ids.filter(k=>!q.c[k]).length:0,LT=window.__ltOK?ltInfo(mine):{badge:0};
  const it=[{k:'home',n:'Trang chủ',ico:GN_ICO.home,c:'#2c91a5',d:'#1a697b'},{k:'nv',n:'Nhiệm vụ',ico:chestSVG(q&&q.chest,32),c:'#ffb703',d:'#d98e00',badge:qleft},
    {k:'rk',n:'Thi đấu',ico:emblem(tierMe(),36),c:'#20374a',d:'#120f24',bd:T.c},{k:'lt',n:'Luyện tập',ico:JICO.luyen,c:'#8d7bff',d:'#6a57e0',badge:LT.badge}];
  el.innerHTML=(GN_LT?`<div class="jshade" data-gx></div><div class="jpanel gnlt"><button class="jx" data-gx aria-label="Đóng bảng Luyện tập">×</button>${window.__ltOK?ltPanel(LT):'<div class="tbox">Đang tải…</div>'}</div>`:'')+
    it.map(x=>`<button type="button" class="jbtn${(GN_LT?x.k==='lt':x.k===cur)?' on':''}" data-gn="${x.k}" style="--c:${x.c};--d:${x.d}${x.bd?';--b:'+x.bd:''}" aria-label="${x.n}"><i class="jico">${x.ico}</i><small>${x.n}</small>${x.badge?`<em>${x.badge>99?'99+':x.badge}</em>`:''}</button>`).join('');
  el.querySelectorAll('[data-gn]').forEach(b=>b.onclick=()=>{sfx.tap();gnavDi(b.dataset.gn,id)});
  el.querySelectorAll('[data-gx]').forEach(b=>b.onclick=()=>{sfx.tap();GN_LT=false;gnavVe(id)});
  if(GN_LT){if(window.__ltOK){bindLuyen(LT);el.querySelectorAll('[data-lt]').forEach(b=>b.addEventListener('click',()=>{GN_LT=false;const p=el.querySelector('.gnlt');if(p)gnavVe()}))}
    else loadLT().then(()=>{if(GN_LT)gnavVe(id)}).catch(()=>toast('Chưa tải được, thầy thử lại nhé.'))}}
function gnavDi(k,id){if(k==='lt'){GN_LT=!GN_LT;return gnavVe(id)}GN_LT=false;
  if(k==='home'){if(!curK||curK===CHUYEN_TOAN||gradeLocked(curK))return grades();return journey()}
  if(k==='nv')return nhiemVu();if(k==='rk')return ranked()}

/* ---------- Trang Nhiệm vụ (một trang riêng thay cho bảng bật lên) ---------- */
function nhiemVu(){if(!$('#nvu')){const s=document.createElement('section');s.className='scr';s.id='nvu';
    s.innerHTML='<div class="ubar" data-ubar></div><div class="scrollv" id="nvBody"></div>';$('#app').insertBefore(s,$('#ovl'))}
  const mine=!ACC.teacher;
  $('#nvBody').innerHTML=`<h2 class="tc-h">Nhiệm vụ</h2>${GV()?`<div class="tc-gv"><button type="button" class="ptile" data-nv="asg" style="--c:#3aa8e0;--d:#2584b8"><span class="tc-gi">${JICO.asg}</span><div><b>Giao bài</b><span>Giao bài cho học sinh</span></div></button>
    <button type="button" class="ptile" data-nv="track" style="--c:#2fb787;--d:#1f8a63"><span class="tc-gi">${JICO.track}</span><div><b>Theo dõi</b><span>Tiến độ từng em</span></div></button></div>
    <p class="tc-note">Học sinh thấy:</p>`:''}<div class="tc-nv">${questCard()}${mine?classCard():''}</div>`;
  show('nvu');
  $$('#nvBody [data-nv]').forEach(b=>b.onclick=()=>{sfx.tap();b.dataset.nv==='asg'?asgForm():track()});
  $$('#nvBody [data-claim]').forEach(b=>b.onclick=()=>{const q=dq(),id=b.dataset.claim;if(q.c[id]||ACC.teacher)return;q.c[id]=1;addXP(30);sfx.ok();floatText('+30 XP',b);save();syncMine();setTimeout(nhiemVu,500)})}

/* ---------- Trang chủ dạng lưới ---------- */
const TC_MACH={ds:{n:'Đại số',c:'#3aa8e0',d:'#2584b8',ico:'<svg viewBox="0 0 32 32" width="30" height="30"><text x="16" y="23" text-anchor="middle" font-size="19" font-weight="900" font-family="\'Baloo 2\',Nunito,sans-serif" fill="#fff">x²</text></svg>'},
  hh:{n:'Hình học',c:'#2fb787',d:'#1f8a63',ico:'<svg viewBox="0 0 32 32" width="30" height="30"><path d="M5 26L14 7l9 19z" fill="none" stroke="#fff" stroke-width="2.8" stroke-linejoin="round"/><circle cx="23" cy="20" r="6" fill="none" stroke="#fff" stroke-width="2.6"/></svg>'}};
const tcMach=ch=>ch&&ch.phan==='hinh-hoc'?'hh':'ds';
let TC_DS=null; // danh sách chủ đề có câu hỏi theo từng mạch (để mở trạm theo thứ tự trong mạch)
// Gom bản đồ của khối thành hai mạch: [{ch, hk2, bai:[{L,t}], tl, cc}]
function tcGom(k){const M={ds:[],hh:[]},hk={ds:false,hh:false};let ch=null;
  for(const x of withTL(k,mapItems(k))){
    if(x.hk){hk.ds=hk.hh=true;continue} // dải "Học kì II": ở chủ đề đầu tiên sau mốc của từng mạch
    if(x.ch&&!x.L){const m=tcMach(x.ch);ch={ch:x.ch,hkMoc:hk[m],bai:[]};hk[m]=false;M[m].push(ch);continue}
    if(!ch)continue;if(x.tl)ch.tl=x.tl;else if(x.cc)ch.cc=x.cc;else if(x.L)ch.bai.push(x)}
  return M}
const tcKey=()=>'ltt-tc:'+(ACC&&ACC.id||'')+':'+curK;
function tcO(t,i,ts){const j=ts.indexOf(t),b=bestOf(t,i);return b>0?'done':quaOf(t,i)?'weak':(hasTram(t)?tramOpen(ts,j,i):topicOpen(ts,j))?'open':'lock'}
function trangChu(){const J=$('#journey');if(!GV()){J.classList.remove('tc');return false}
  J.classList.add('tc');show('journey');const oh=$('#tcHop');if(oh)oh.remove();
  let B=$('#tchu');if(!B){B=document.createElement('div');B.id='tchu';B.className='tchu';J.insertBefore(B,$('#tmap'))}
  const M=tcGom(curK),m=(()=>{try{const v=localStorage.getItem(tcKey());if(v==='ds'||v==='hh')return v}catch(e){}return M.ds.length||!M.hh.length?'ds':'hh'})();
  TC_DS={};for(const k of ['ds','hh'])TC_DS[k]=M[k].flatMap(c=>c.bai.filter(x=>x.t&&hasQ(x.t)).map(x=>x.t));
  const dem=k=>{let a=0,n=0;for(const t of TC_DS[k]){n+=nMan(t);a+=topicPassed(t)}return n?`${a}/${n}`:''};
  const tab=k=>{const X=TC_MACH[k];return `<button type="button" class="tc-tab${k===m?' on':''}" data-tm="${k}" style="--c:${X.c};--d:${X.d}" aria-pressed="${k===m}"><i>${X.ico}</i><span><b>${X.n}</b><small>${dem(k)}</small></span></button>`};
  B.innerHTML=`<div class="tc-tabs">${tab('ds')}${tab('hh')}</div><div class="tc-body" id="tcBody"></div>`;
  B.querySelectorAll('[data-tm]').forEach(b=>b.onclick=()=>{if(b.dataset.tm===m)return;sfx.tap();try{localStorage.setItem(tcKey(),b.dataset.tm)}catch(e){}trangChu()});
  tcVe(M[m],TC_DS[m],m);return true}
// Bố cục liền mạch (thầy chọn 10/12, sau khi chê bản cũ rối mắt): cả chủ đề một lưới ô số liên tục, không tên bài (tên bài hiện trong hộp khi bấm ô), một rương cuối chủ đề
// Đường uốn lượn (thầy chọn 10/12, thay lưới liền mạch vì "thiếu hấp dẫn"): mỗi chủ đề một con đường ngoằn ngoèo 4 ô một hàng,
// ô đã xong tô màu + sao, ô đang học sáng và nhún có Cherry đứng cạnh, ô chưa mở mờ + khoá; rương bài nằm giữa đường; dòng "Hôm nay: 2 trạm".
const TC_MUC_NGAY=2,TC_HANG=4,TC_CAO=96;
function tcHomNay(){const d=new Date().toDateString();let n=0;for(const k in (P&&P.pt)||{}){const v=P.pt[k];if(v&&v.length>4&&new Date(v).toDateString()===d)n++}return n}
// Một con đường liền cho cả mạch (thầy chốt 10/12 chiều): tiêu đề chủ đề nằm chen giữa đường, không chặn đường;
// bỏ Tự luận; cuối mỗi chủ đề một rương to (bấm: vào Ôn chủ đề nếu có).
const TC_DAU=54;
function tcDuong(items,W){const pts=[],heads=[];let y=0,r=0,c=0;const u=W/TC_HANG*.42;
  for(const it of items){
    if(it.head!=null){if(c>0){r++;c=0;y+=TC_CAO}heads.push([y,it.head]);y+=TC_DAU;continue}
    const cc=r%2?TC_HANG-1-c:c;pts.push([W*(.5+cc)/TC_HANG,y+TC_CAO/2,it.h,it.p]);if(++c===TC_HANG){r++;c=0;y+=TC_CAO}}
  const H=y+(c>0?TC_CAO:0);let d=pts.length?`M${pts[0][0]} ${pts[0][1]}`:'';
  for(let i=1;i<pts.length;i++){const [a,b]=pts[i-1],[x,e]=pts[i];
    d+=b===e?` L${x} ${e}`:Math.abs(a-x)<2&&(a<W/4||a>W*3/4)?` C${a+(a>W/2?u:-u)} ${b} ${x+(x>W/2?u:-u)} ${e} ${x} ${e}`:` C${a} ${(b+e)/2} ${x} ${(b+e)/2} ${x} ${e}`}
  const ci=items.cur;
  return `<div class="tc-duong" style="height:${H}px"><svg width="${W}" height="${H}" aria-hidden="true"><path d="${d}" stroke="#ffffff1f" stroke-width="16" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#ffd23f" stroke-width="5" fill="none" stroke-dasharray="1 12" stroke-linecap="round" opacity=".6"/></svg>`+
    heads.map(([hy,h])=>`<div class="tc-dau" style="top:${hy+6}px">${h}</div>`).join('')+
    pts.map(([x,yy,h,p])=>h.replace('<button ',`<button style="left:${x}px;top:${yy}px${p?`;--c:${p.c};--d:${p.d}`:''}" `)).join('')+
    (ci!=null&&pts[ci]?`<div class="tc-cherry" style="left:${pts[ci][0]+(pts[ci][0]>W/2?-62:20)}px;top:${pts[ci][1]-78}px">${owlSVG}</div>`:'')+'</div>'}
function tcVe(chs,ts,m){const el=$('#tcBody'),X=TC_MACH[m],W=Math.max(280,(el.clientWidth||366));let html='',cur=false;el.className='tc-body';
  if(!chs.length){el.innerHTML=`<div class="empty dark"><div style="width:110px;margin:0 auto">${owlSVG}</div><p>Khối ${curK} chưa có bài ${X.n}.</p></div>`;return}
  const hn=tcHomNay(),items=[];let so=0;let ph0=null;const nut=h=>items.push({h,p:ph0});
  html+=`<div class="tc-goal${hn>=TC_MUC_NGAY?' xong':''}">${flame(false,22)}<b>Hôm nay: ${TC_MUC_NGAY} trạm</b><span class="tc-gd">${Array.from({length:TC_MUC_NGAY},(_,i)=>`<i class="${i<hn?'on':''}">${i<hn?'✓':i+1}</i>`).join('')}</span></div>`;
  for(const C of chs){const c=C.ch,ph=PHAN[c.phan]||PHAN['dai-so'],has=C.bai.filter(x=>x.t&&hasQ(x.t));ph0=ph;so=0;
    const st=has.reduce((s,x)=>s+topicStars(x.t),0),mx=has.reduce((s,x)=>s+nMan(x.t)*3,0),soTay=C.bai.some(x=>x.t&&hasTheory(x.t));
    items.push({head:`${C.hkMoc?'<span class="tc-hkm">HK II</span>':''}<span class="tc-no" style="background:${ph.c}">${c.n||'+'}</span><b>${esc(c.title)}</b>${mx?`<span class="tc-st">${star(1)}${st}/${mx}</span>`:''}${soTay?`<button type="button" class="tc-book" data-sotay="${c.n}" aria-label="Sổ tay ${esc(c.title)}">${bookSVG}</button>`:''}`});
    // Bài cuối chủ đề không có rương nhỏ: rương to cuối chủ đề thay luôn (thầy dặn 10/12)
    let gop=false;const cuoi=C.bai[C.bai.length-1];
    for(const x of C.bai){const L=x.L,t=x.t,laCuoi=x===cuoi;
      if(t&&hasQ(t)){const n=nMan(t),TR=hasTram(t),ten=TR?tramTen(t):null;
        for(let i=0;i<n;i++){let s=tcO(t,i,ts);const b=bestOf(t,i),ru=isRuong(t,i),to=ru&&laCuoi;if(s==='open'&&!cur){cur=true;s+=' cur';items.cur=items.filter(z=>z.h).length}
          if(to)gop=true;
          nut(`<button type="button" class="tc-o ${s}${to?' ruong to':''}" data-o="${esc(t.id)}:${i}" aria-label="${ru?(to?'Rương '+esc(c.title):'Rương trộn'):(TR?'Trạm':'Màn')+' '+(i+1)}${!to&&ten&&ten[i]?': '+esc(ten[i].name):''}"><span>${s==='lock'?lockSVG:ru?chestSVG(b>0,to?70:30):++so}</span>${b>0?`<i class="tc-sao">${stars(b)}</i>`:''}</button>`)}
        if(!isRuong(t,n-1)&&!laCuoi)nut(`<button type="button" class="tc-o ruong" data-ru="${esc(t.id)}" aria-label="Rương bài">${chestSVG(topicDone(t),46)}</button>`)}
      else if(t)nut(`<button type="button" class="tc-o ly" data-ly="${esc(t.id)}" aria-label="Lý thuyết ${esc(t.title)}">${bookSVG}</button>`);
      else if(GV()&&L.id)nut(`<button type="button" class="tc-o dan" data-dan="${esc(L.id)}" aria-label="Dán bài mới">+</button>`);
      else(khungOf(L)||[0]).forEach((k,i)=>nut(`<button type="button" class="tc-o cho" data-cho="${esc(L.id||'')}" aria-label="Trạm ${i+1} (đang soạn)"><span>${i+1}</span></button>`))}
    if(!gop)nut(`<button type="button" class="tc-o ruong to" ${C.cc?`data-cc="${c.n}"`:`data-rc="${c.n}"`} aria-label="Rương ${esc(c.title)}">${chestSVG(has.length>0&&has.every(x=>topicDone(x.t)),70)}</button>`)}
  html+=tcDuong(items,W);
  el.innerHTML=html;
  el.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const [id,i]=b.dataset.o.split(':'),t=TOPICS.find(x=>x.id===id);if(!t)return;
    if(b.classList.contains('lock')){sfx.truot();b.animate([{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:260});return toast('Qua trạm trước để mở trạm này nhé.')}
    sfx.cham();tcHop(t,+i,ts)});
  el.querySelectorAll('[data-ru]').forEach(b=>b.onclick=()=>{sfx.cham();const t=TOPICS.find(x=>x.id===b.dataset.ru);if(t)toast(topicDone(t)?'Em đã mở rương bài này rồi!':'Mỗi trạm có ít nhất 1 sao là mở được rương nhé.')});
  el.querySelectorAll('[data-ly]').forEach(b=>b.onclick=()=>{sfx.tap();const t=TOPICS.find(x=>x.id===b.dataset.ly);if(t)theory(t)});
  el.querySelectorAll('[data-cho]').forEach(b=>b.onclick=()=>{sfx.cham();toast('Trạm này đang soạn, sắp có nhé!')});
  el.querySelectorAll('[data-dan]').forEach(b=>b.onclick=()=>{sfx.tap();const L=currOf(curK).find(c=>c.id===b.dataset.dan);if(L)pasteNew(L)});
  el.querySelectorAll('[data-sotay]').forEach(b=>b.onclick=()=>{sfx.tap();soTay(+b.dataset.sotay)});
  el.querySelectorAll('[data-tl]').forEach(b=>b.onclick=()=>{sfx.tap();bmList(+b.dataset.tl)});
  el.querySelectorAll('[data-cc]').forEach(b=>b.onclick=()=>{sfx.tap();ccMo(+b.dataset.cc)});
  el.querySelectorAll('[data-rc]').forEach(b=>b.onclick=()=>{sfx.cham();toast('Qua hết các trạm của chủ đề là mở được rương to nhé!')});
  const c=el.querySelector('.tc-o.cur');if(c)setTimeout(()=>{const B=$('#tchu');B.scrollTop=Math.max(0,c.getBoundingClientRect().top-B.getBoundingClientRect().top+B.scrollTop-B.clientHeight*.45)},0);
  typeset(el)}
// Hộp giữa màn khi bấm một ô: tên trạm, sao, Vào học. Bấm ra ngoài thì tắt.
function tcHop(t,i,ts){const TR=hasTram(t),L=lessonOf(t),ten=TR?(tramTen(t)[i]||{}).name:nMan(t)>1?`${t.title} · Màn ${i+1}`:t.title,b=bestOf(t,i);
  const J=$('#journey');let h=$('#tcHop');if(h)h.remove();h=document.createElement('div');h.id='tcHop';h.className='tc-hop';
  h.innerHTML=`<div class="tc-hc" style="--c:${TC_MACH[tcMach(L&&L.ch)].c};--d:${TC_MACH[tcMach(L&&L.ch)].d}"><button type="button" class="jx" data-hx aria-label="Đóng">×</button>
    <p class="tc-hk2">${L&&L.title?esc(L.title)+' · ':''}${TR?'Trạm':'Màn'} ${i+1}/${nMan(t)}</p><h2>${esc(ten||'')}</h2><div class="tc-hs">${stars(b)}</div>
    <button type="button" class="btn" id="tcVao">Vào học</button>${GV()?`<button type="button" class="tc-sua" id="tcSua">✎ Sửa bài · Dán bản mới${t.status!=='giao'?' (bản thử)':''}</button>`:''}</div>`;
  J.appendChild(h);bkChan();
  const dong=()=>{const x=$('#tcHop');if(x)x.remove()};
  h.onclick=e=>{if(e.target===h){sfx.tap();dong()}};h.querySelector('[data-hx]').onclick=()=>{sfx.tap();dong()};
  $('#tcVao').onclick=()=>{sfx.tap();dong();if(TR)return startTram(t,i);if(hasTheory(t)&&!GV())return lessonPick(t);curT=t;startLevel(i)};
  const s=$('#tcSua');if(s)s.onclick=()=>{sfx.tap();dong();tOpts(t)};
  typeset(h)}
