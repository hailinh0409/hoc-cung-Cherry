/* ---------- Thanh dưới 4 mục + Trang chủ dạng lưới (thầy yêu cầu 10/12/2026; mở cho học sinh 11/12/2026) ----------
   File này ghép vào public/moi.js (scripts/gv-nguon.mjs moiNguon), mọi tài khoản tải lúc đăng nhập.
   1. Thanh dưới cố định: Trang chủ · Nhiệm vụ · Thi đấu · Luyện tập. Có ở mọi màn, chỉ ẩn khi vào bài làm (play, trạm, lý thuyết, đấu…).
      Một phần tử #gnav, mỗi lần show() thì chuyển vào cuối màn đang mở (client/app.js show gọi gnavOn).
   2. Bấm là vào thẳng trang; riêng Luyện tập mở bảng chọn (ltPanel của public/luyen-tap.js).
   3. Trang chủ = các trạm kĩ năng của khối, dạng DANH SÁCH: hai mạch Đại số và Hình học chạy song song (mỗi mạch một trang cuộn dọc,
      chọn bằng nút gạt ở đầu trang). Mỗi chủ đề: thanh màu dính trên + mỗi bài một hàng + hàng Ôn chủ đề.
      Bấm hàng bài: bảng các trạm; bấm ra ngoài thì tắt. Trạm mở theo thứ tự TRONG từng mạch.
      Thống kê & Xác suất nằm trong mạch Đại số.
 */
const GN_HIEN=['ttds','anh','anhu','anhde','anhtd','xhang','bmt','subj','grades','area','journey','nvu','ranked','board','ontap','redo','thidx','friends','shop','profile','achv','track'];
const GN_THE={ttds:'home',anh:'home',anhu:'home',anhde:'lt',anhtd:'rk',bmt:'home',subj:'home',grades:'home',area:'home',journey:'home',nvu:'nv',track:'nv',ranked:'rk',board:'xh',ontap:'lt',redo:'lt',xhang:'xh'};
const GN_ICO={
  home:'<svg viewBox="0 0 24 24" width="28" height="28"><path d="M3 11.5L12 4l9 7.5" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 10.5V20h13v-9.5" fill="#fff"/><rect x="10" y="14" width="4" height="6" rx="1" fill="#2c91a5"/></svg>',
  xh:'<svg viewBox="0 0 24 24" width="28" height="28"><path d="M7 3.5h10v5.2a5 5 0 01-10 0z" fill="#fff"/><path d="M7 5H3.8v1.6A3.6 3.6 0 007.6 10.2M17 5h3.2v1.6a3.6 3.6 0 01-3.8 3.6" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M10.6 13.4h2.8l.5 3.6h-3.8z" fill="#fff"/><rect x="7.5" y="17" width="9" height="3.6" rx="1.2" fill="#ffd23f"/><path d="M12 5.2l.8 1.6 1.7.25-1.25 1.2.3 1.7L12 9.1l-1.55.85.3-1.7L9.5 7.05l1.7-.25z" fill="#f0577d"/></svg>'};
let GN_LT=false;
function gnavOn(id){const app=$('#app');let el=$('#gnav');app.classList.add('gvn');
  if(!GN_HIEN.includes(id)){if(el)el.remove();return}
  if(!el){el=document.createElement('nav');el.id='gnav';el.className='bnav gnav'}
  $('#'+id).appendChild(el);GN_LT=false;gnavVe(id);
  // Thanh Học | Cá nhân cũ ẩn khi có thanh mới: chạm ảnh đại diện ở thanh trên để vào Trang cá nhân (có Đăng xuất)
  const me=$('#'+id+' [data-ubar] .me');if(me&&!me.dataset.gn){me.dataset.gn=1;me.setAttribute('role','button');me.setAttribute('aria-label','Trang cá nhân');me.onclick=()=>{sfx.tap();meGo('profile')}}}
function gnavVe(id){const el=$('#gnav');if(!el)return;id=id||($('.scr.on')||{}).id;const cur=GN_THE[id]||'',T=TIERS[tierMe()];
  const mine=!ACC.teacher&&curK===ACC.khoi,q=mine?qNow():null,qleft=q?q.ids.filter(k=>!q.c[k]).length:0,LT=window.__ltOK?ltInfo(mine):{badge:0};
  const it=[{k:'home',n:'Trang chủ',ico:GN_ICO.home,c:'#2c91a5',d:'#1a697b'},{k:'nv',n:'Nhiệm vụ',ico:chestSVG(q&&q.chest,32),c:'#ffb703',d:'#d98e00',badge:qleft},
    {k:'rk',n:'Thi đấu',ico:window.MON_ANH?ANH_TD_ICO:emblem(tierMe(),36),c:'#20374a',d:'#120f24',bd:window.MON_ANH?0:T.c},{k:'lt',n:'Luyện tập',ico:JICO.luyen,c:'#8d7bff',d:'#6a57e0',badge:LT.badge},{k:'xh',n:'Xếp hạng',ico:GN_ICO.xh,c:'#f0577d',d:'#c4345a'}];
  el.innerHTML=(GN_LT?`<div class="jshade" data-gx></div><div class="jpanel gnlt"><button class="jx" data-gx aria-label="Đóng bảng Luyện tập">×</button>${window.__ltOK?ltPanel(LT):'<div class="tbox">Đang tải…</div>'}</div>`:'')+
    it.map(x=>`<button type="button" class="jbtn${(GN_LT?x.k==='lt':x.k===cur)?' on':''}" data-gn="${x.k}" style="--c:${x.c};--d:${x.d}${x.bd?';--b:'+x.bd:''}" aria-label="${x.n}"><i class="jico">${x.ico}</i><small>${x.n}</small>${x.badge?`<em>${x.badge>99?'99+':x.badge}</em>`:''}</button>`).join('');
  el.querySelectorAll('[data-gn]').forEach(b=>b.onclick=()=>{sfx.tap();gnavDi(b.dataset.gn,id)});
  el.querySelectorAll('[data-gx]').forEach(b=>b.onclick=()=>{sfx.tap();GN_LT=false;gnavVe(id)});
  if(GN_LT){if(window.__ltOK){bindLuyen(LT);el.querySelectorAll('[data-lt]').forEach(b=>b.addEventListener('click',()=>{GN_LT=false;const p=el.querySelector('.gnlt');if(p)gnavVe()}))}
    else loadLT().then(()=>{if(GN_LT)gnavVe(id)}).catch(()=>toast('Chưa tải được, em thử lại nhé.'))}}
function gnavDi(k,id){if(k==='lt'){GN_LT=!GN_LT;return gnavVe(id)}GN_LT=false;
  if(k==='home'){if(!hasMon('toan')&&!window.MON_ANH)return subjects();if(!curK||curK===CHUYEN_TOAN||gradeLocked(curK))return grades();return journey()}
  if(k==='nv')return nhiemVu();if(k==='rk')return window.MON_ANH?anhThiDau():ranked(); // Thi đấu Tiếng Anh tách khỏi Toán (client/anh.js, 13/12/2026)
  if(k==='xh'){xhMon=window.MON_ANH?'anh':'toan';return xepHang('cc')}}

/* ---------- Trang Nhiệm vụ (một trang riêng thay cho bảng bật lên) ---------- */
function nhiemVu(){if(!$('#nvu')){const s=document.createElement('section');s.className='scr';s.id='nvu';
    s.innerHTML='<div class="ubar" data-ubar></div><div class="scrollv" id="nvBody"></div>';$('#app').insertBefore(s,$('#ovl'))}
  const mine=!ACC.teacher;
  $('#nvBody').innerHTML=`<h2 class="tc-h">Nhiệm vụ</h2>${GV()?`<div class="tc-gv"><button type="button" class="ptile" data-nv="asg" style="--c:#3aa8e0;--d:#2584b8"><span class="tc-gi">${JICO.asg}</span><div><b>Giao bài</b><span>Giao bài cho học sinh</span></div></button>
    <button type="button" class="ptile" data-nv="track" style="--c:#2fb787;--d:#1f8a63"><span class="tc-gi">${JICO.track}</span><div><b>Theo dõi</b><span>Tiến độ từng em</span></div></button></div>
    <p class="tc-note">Học sinh thấy:</p>`:''}<div class="tc-nv">${questCard()}${mine?classCard():''}</div>`;
  show('nvu');
  $$('#nvBody [data-nv]').forEach(b=>b.onclick=()=>{sfx.tap();b.dataset.nv==='asg'?asgForm():track()});
  // Nhiệm vụ Thử thách chưa làm: nút Chơi mở danh sách trò (31/12/2026)
  if(!window.MON_ANH&&ttMo()){const q=qNow(),i=q.ids.indexOf('tt'),x=i<0?null:$$('#nvBody .qrow2')[i].querySelector('small');
    if(x){const b=document.createElement('button');b.type='button';b.className='btn sm';b.id='nvTt';b.textContent='Chơi';b.onclick=()=>{sfx.tap();ttDs()};x.replaceWith(b)}}
  bindQuest();$$('#nvBody [data-claim]').forEach(b=>b.onclick=()=>{const q=qNow(),id=b.dataset.claim;if(q.c[id]||ACC.teacher)return;q.c[id]=1;addXP(30);sfx.ok();floatText('✓',b);save();syncMine();setTimeout(nhiemVu,500)})}

/* ---------- Bảng xếp hạng Chăm chỉ tuần (thầy chốt 11/12/2026) ----------
   Nút "Xếp hạng" ở thanh dưới. MỘT bảng xếp theo XP kiếm trong tuần (P.wk.xp, làm mới thứ Hai) từ MỌI hoạt động:
   trạm, luyện tập, thi đấu, thử thách. Thầy cho hiện XP tuần trên bảng (ghi là XP, ít số thống kê; XP ẩn ở mọi chỗ khác).
   Học sinh thấy top 10 + 2 bạn trên, 2 bạn dưới mình (kèm điểm); thầy thấy toàn bộ danh sách (thầy chốt 11/12/2026). Một bảng chung toàn CLB, không chia khối (thầy chốt 11/12).
   Dữ liệu: thẻ gọn trong PLAYERS (lib/xep-hang.js danhSachHs gửi top 50 tuần theo wk_xp toàn CLB).
   Cân điểm (client/app.js recordQ, thu-thach.js ttHet): câu đúng 10, câu Thi đấu 2× điểm câu (20–60), Thử thách 3 mỗi điểm;
   một câu chỉ tính lần đúng đầu trong ngày; máy chủ chặn điểm tuần tăng nhanh hơn XP (lib/validate.js). Bảng Thi đấu riêng vẫn ở trang Thi đấu. */
// Hai tab trong mục Xếp hạng (thầy chốt 11/12/2026): Chăm chỉ (mặc định khi bấm Xếp hạng) | Thi đấu (bảng bậc Thi đấu, client/app.js board,
// chuyển từ trang Thi đấu sang đây). board() gọi xhTab('board') để chèn đầu trang và tab.
// Toán và Tiếng Anh là hai bảng riêng (thầy chốt 15/12/2026): xhMon chọn môn, mặc định môn đang học (bấm Xếp hạng ở môn nào thì mở bảng môn đó).
// Em học cả hai môn (và thầy) có thêm hàng "Toán | Tiếng Anh" để chuyển; em học một môn chỉ thấy bảng môn đó.
let xhMon='toan';
const xhMonOf=()=>!hasMon('anh')?'toan':!hasMon('toan')?'anh':xhMon;
function xhTab(id){const B=id==='board'?$('#boardBody'):$('#xhBody');if(!B)return;
  if(id==='board'||id==='tt')xhMon='toan';else if(id==='atd'||id==='att')xhMon='anh';
  const anh=xhMonOf()==='anh',hai=hasMon('anh')&&hasMon('toan');
  if(id==='board'&&!$('#board [data-ubar]')){const u=document.createElement('div');u.className='ubar';u.dataset.ubar='';$('#board').insertBefore(u,B);ubar(u)}
  // Tab thứ ba (thầy chốt 12/12/2026): top 10 Thử thách (client/thu-thach.js ttXh); còn một trò thì tab mang tên trò (Nối nhanh)
  // Tiếng Anh (13/12/2026): Thi đấu, Thử thách là bảng riêng (client/anh.js anhXh, chưa có nội dung)
  const H=anh?[[0,{n:'Thử thách'}]]:ttMo()?ttHien():[],cur=id==='board'||id==='atd'?'td':id==='tt'||id==='att'?'tt':'cc',on=x=>cur===x?'on':'';
  B.insertAdjacentHTML('afterbegin',`<h2 class="tc-h">Xếp hạng</h2>${hai?`<div class="seg xh-mon"><button type="button" data-xm="toan" class="${anh?'':'on'}">Toán</button><button type="button" data-xm="anh" class="${anh?'on':''}">Tiếng Anh</button></div>`:''}<div class="seg xh-tab"><button type="button" data-xt="cc" class="${on('cc')}">Chăm chỉ</button><button type="button" data-xt="td" class="${on('td')}">Thi đấu</button>${H.length?`<button type="button" data-xt="tt" class="${on('tt')}">${H.length>1?'Thử thách':H[0][1].n}</button>`:''}</div>`);
  const di=x=>{sfx.tap();if(xhMonOf()==='anh')return xepHang(x==='cc'?'cc':'a'+x);if(x==='td'){boardT=null;return board()}xepHang(x)};
  B.querySelectorAll('[data-xt]').forEach(b=>b.onclick=()=>{if(b.classList.contains('on'))return;di(b.dataset.xt)});
  B.querySelectorAll('[data-xm]').forEach(b=>b.onclick=()=>{if(b.classList.contains('on'))return;xhMon=b.dataset.xm;di(cur==='tt'&&xhMon==='toan'&&!H.length?'cc':cur)})}
const XH_TOP=10,XH_QUANH=2,XH_MAX=50; // XH_MAX: máy chủ chỉ gửi top 50 tuần (lib/xep-hang.js TOP_N), dưới đó không đánh số
let xhT='cc'; // tab đang mở trong mục Xếp hạng: cc Chăm chỉ | tt Thử thách; bảng làm mới (app.js onSnapshot) thì giữ tab
function xepHang(t){if(t)xhT=t;if(!$('#xhang')){const s=document.createElement('section');s.className='scr';s.id='xhang';
    s.innerHTML='<div class="ubar" data-ubar></div><div class="scrollv" id="xhBody"></div>';$('#app').insertBefore(s,$('#ovl'))}
  const anh=xhMonOf()==='anh';
  if(!hasMon('toan')&&xhT==='att')xhT='tt'; // em chỉ học Tiếng Anh cũng chơi Thử thách ở màn chọn môn (31/12/2026) nên xem được bảng chung
  if(xhT[0]==='a'){if(anh)return anhXh(xhT);xhT='cc'} // atd/att: bảng Thi đấu, Thử thách riêng của Tiếng Anh
  if(anh&&xhT==='tt'&&hasMon('toan'))xhT='cc';
  if(xhT==='tt'&&ttMo()&&ttHien().length)return ttXh();
  const me=ACC.id,w=weekId(),diem=p=>p.wk&&p.wk.w===w?Math.max(0,Math.floor(anh?p.wk.xa||0:(p.wk.xp||0)-(p.wk.xa||0))):0; // XP tuần theo môn: wk.xa phần Tiếng Anh (client/app.js addXP)
  const meDoc={...(PLAYERS.find(p=>p.id===me)||{}),id:me,name:ACC.name,khoi:ACC.khoi,nick:P.nick,avatar:P.avatar,eq:P.eq,wk:wkE()};
  const all=[...PLAYERS.filter(p=>p.id!==me),...(ACC.teacher?[]:[meDoc])];
  const rows=all.filter(p=>diem(p)>0).sort((a,b)=>diem(b)-diem(a)||(a.nick||a.name||'').localeCompare(b.nick||b.name||'','vi'));
  const hang=rows.findIndex(p=>p.id===me),toi=diem(meDoc);
  if(!ACC.teacher&&hang===0&&toi>=300&&!P.stats.weekTop){P.stats.weekTop=1;save();syncMine()}
  const con=Math.max(1,Math.round((Date.parse(addDays(w,7))-Date.parse(vnDay()))/864e5));
  const row=(p,i)=>`<button type="button" class="brow xhr${p.id===me?' me':''}${i<3?' top'+i:''}" data-p="${p.id}"><span class="bno">${i<3?['🥇','🥈','🥉'][i]:i<XH_MAX||ACC.teacher?i+1:''}</span>${avatarOf(p,36)}<span class="bn"><b>${esc(p.id===me?'Em':p.nick||p.name||'?')}</b><small>Khối ${esc(p.khoi||'?')}</small></span><b class="blp">${diem(p)}<small> XP</small></b></button>`;
  // Thầy chốt 11/12: ghi là XP, ít số: chỉ một dòng mục tiêu gần (vượt bạn ngay trên mình)
  const the=ACC.teacher||hang===0?'':`<p class="xh-muc">${!toi?'Làm đúng một câu để vào bảng!':`Thêm <b>${diem(rows[hang-1])-toi+1} XP</b> là vượt ${esc(rows[hang-1].nick||rows[hang-1].name||'bạn trên')}`}</p>`;
  // Học sinh: top 10, rồi ⋯ và 2 bạn trên, 2 bạn dưới mình; thầy: toàn bộ
  const hien=ACC.teacher?rows.map((_,i)=>i):[...new Set([...rows.slice(0,XH_TOP).map((_,i)=>i),...(hang>=0?rows.map((_,i)=>i).slice(Math.max(0,hang-XH_QUANH),hang+XH_QUANH+1):[])])],ds=[];
  hien.forEach((i,n)=>{if(n&&i>hien[n-1]+1)ds.push('<div class="xh-cach">⋯</div>');ds.push(row(rows[i],i))});
  $('#xhBody').innerHTML=`<p class="xh-sub">${anh?'Học Tiếng Anh':'Học Toán'} để có XP. Làm mới sau ${con} ngày.</p>${the}
    <div class="xh-ds">${rows.length?ds.join(''):'<div class="tempty">Tuần này chưa ai có điểm. Em mở màn đầu tiên nhé!</div>'}</div>`;
  xhTab('xhang');show('xhang');
  $$('#xhBody [data-p]').forEach(b=>b.onclick=()=>{sfx.tap();profFrom='xh';profile(b.dataset.p)})}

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
  // Hàng "Ôn tập" (Luyện tập chung của khung cũ) xếp cuối chủ đề, sau bài cuối, trước Ôn chủ đề (thầy thấy 11/12 nó chen giữa Bài 2 và Bài 3)
  for(const k of ['ds','hh'])for(const c of M[k])c.bai=[...c.bai.filter(x=>!tcLT(x)),...c.bai.filter(tcLT)];
  return M}
const tcLT=x=>!!(x.L&&x.L.lt);
const tcKey=()=>'ltt-tc:'+(ACC&&ACC.id||'')+':'+curK;
function tcO(t,i,ts){const j=ts.indexOf(t),b=bestOf(t,i);return b>0?'done':quaOf(t,i)?'weak':(hasTram(t)?tramOpen(ts,j,i):topicOpen(ts,j))?'open':'lock'}
function trangChu(){if(window.MON_ANH&&window.anhTrang){anhTrang();return true} // đang ở môn Tiếng Anh (client/anh.js): Trang chủ là danh sách Unit
  const J=$('#journey');if(ACC.teacher)store.set('ltt:k',curK); // mở app lần sau vào thẳng khối này (vaoHoc, client/app.js)
  
  J.classList.add('tc');show('journey');const oh=$('#tcHop');if(oh)oh.remove();
  setTimeout(()=>{if(!window.__ltOK)loadLT().then(()=>gnavVe()).catch(()=>{});loadCN().catch(()=>{})},1500); // như journey(): tải sẵn Luyện tập, Trang cá nhân
  let B=$('#tchu');if(!B){B=document.createElement('div');B.id='tchu';B.className='tchu';J.insertBefore(B,$('#tmap'))}
  const M=tcGom(curK),m=(()=>{try{const v=localStorage.getItem(tcKey());if(v==='ds'||v==='hh')return v}catch(e){}return M.ds.length||!M.hh.length?'ds':'hh'})();
  TC_DS={};for(const k of ['ds','hh'])TC_DS[k]=M[k].flatMap(c=>c.bai.filter(x=>x.t&&hasQ(x.t)).map(x=>x.t));
  const dem=k=>{let a=0,n=0;for(const t of TC_DS[k]){n+=nMan(t);a+=topicPassed(t)}return n?`${a}/${n}`:''};
  const tab=k=>{const X=TC_MACH[k];return `<button type="button" class="tc-tab${k===m?' on':''}" data-tm="${k}" style="--c:${X.c};--d:${X.d}" aria-pressed="${k===m}"><i>${X.ico}</i><span><b>${X.n}</b><small>${dem(k)}</small></span></button>`};
  B.innerHTML=`<div class="tc-tabs">${tab('ds')}${tab('hh')}</div><div class="tc-body" id="tcBody"></div>`;
  B.querySelectorAll('[data-tm]').forEach(b=>b.onclick=()=>{if(b.dataset.tm===m)return;sfx.tap();try{localStorage.setItem(tcKey(),b.dataset.tm)}catch(e){}trangChu()});
  tcVe(M[m],TC_DS[m],m);return true}
/* Dạng danh sách (thầy chọn 10/12 tối, thay đường uốn lượn vì "rối mắt", dặn đừng giống Duolingo quá):
   cây Chủ đề → Bài → Trạm. Mỗi chủ đề một thanh màu dính trên đầu (nút ≡ mở danh sách chủ đề);
   mỗi bài MỘT KHỐI NỔI (thầy chốt 11/12): ô số bài (không chữ "Bài") + tên bài + đếm sao; bỏ chấm trạm và rương.
   Ô số theo tiến độ (thầy chốt 11/12): bài xong ô đậm viền vàng có dấu tích, bài đang học sáng nhất, bài chưa tới xám xanh nhạt.
   Bài đang học viền vàng, có nút "Học tiếp"; cuối chủ đề một hàng Ôn chủ đề có cúp. Bấm khối: danh sách trạm của bài. */
const cupSVG=(on,sz=40)=>`<svg viewBox="0 0 64 64" width="${sz}" height="${sz}" aria-hidden="true"><path d="M18 8h28v14a14 14 0 01-28 0z" fill="${on?'#ffd23f':'#ffffff40'}"/><path d="M18 12H8a10 10 0 0010 12M46 12h10a10 10 0 01-10 12" stroke="${on?'#ffd23f':'#ffffff40'}" stroke-width="4" fill="none"/><rect x="28" y="36" width="8" height="10" fill="${on?'#e0b020':'#ffffff30'}"/><rect x="18" y="46" width="28" height="8" rx="3" fill="${on?'#c99a08':'#ffffff30'}"/><path d="M32 14l2 4.4 4.8.5-3.6 3.2 1 4.7L32 24.4l-4.2 2.4 1-4.7-3.6-3.2 4.8-.5z" fill="#fff"/></svg>`;
const tcBaiTen=(L,t,sub)=>{const ten=L&&L.id?L.title:t?t.title:'';return {so:L&&L.num?String(L.num):'',ten:ten+(sub?` (${sub})`:'')}};
let TC_CUR=null;
function tcVe(chs,ts,m){const el=$('#tcBody'),X=TC_MACH[m];el.className='tc-body tc-ds';TC_CUR=null;
  if(!chs.length){el.innerHTML=`<div class="empty dark"><div style="width:110px;margin:0 auto">${owlSVG}</div><p>Khối ${curK} chưa có bài ${X.n}.</p></div>`;return}
  let html='';
  for(const C of chs){const c=C.ch,has=C.bai.filter(x=>x.t&&hasQ(x.t)),cuoi=C.bai.filter(x=>!tcLT(x)).pop();
    const st=has.reduce((s,x)=>s+topicStars(x.t),0),mx=has.reduce((s,x)=>s+nMan(x.t)*3,0),soTay=C.bai.some(x=>x.t&&hasTheory(x.t));
    html+=`<section class="tc-cd" id="tcc-${c.n}" style="--c:${X.c};--d:${X.d}"><div class="tc-cdh" style="--c:${X.c};--d:${X.d}"><div class="tc-cdt"><small>${C.hkMoc?'<i class="tc-hkm">HK II</i>':''}${X.n} · Chủ đề ${c.n}</small><b>${esc(c.title)}</b></div>`+
      `${mx?`<span class="tc-st">${star(1)}${st}/${mx}</span>`:''}${soTay?`<button type="button" class="tc-ib" data-sotay="${c.n}" aria-label="Sổ tay ${esc(c.title)}">${bookSVG}</button>`:''}`+
      `<button type="button" class="tc-ib" data-ds aria-label="Danh sách chủ đề"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg></button></div>`;
    for(const x of C.bai){const L=x.L,t=x.t,B=tcBaiTen(L,t,x.sub),laCuoi=x===cuoi;
      const dau=`<span class="tc-so${B.so?'':' on'}">${B.so||'Ôn'}</span><div class="tc-bt"><b>${esc(B.ten)}</b></div>`;
      if(t&&hasQ(t)){const n=nMan(t);let ci=-1,mo=0;
        for(let i=0;i<n;i++){const s=tcO(t,i,ts);if(s!=='lock')mo++;if(s==='open'&&TC_CUR==null&&ci<0){ci=i;TC_CUR=t.id}}
        const sv=topicStars(t),sao=`<span class="tc-sao${sv?'':' k'}">${star(sv>0)}${sv}/${n*3}</span>`;
        if(ci>=0)html+=`<div class="tc-bai cur" data-bai="${esc(t.id)}" role="button" tabindex="0">${dau}${sao}<button type="button" class="btn tc-tiep" data-tiep="${esc(t.id)}:${ci}">Học tiếp</button></div>`;
        else html+=`<div class="tc-bai${mo?'':' khoa'}${topicDone(t)?' xong':' chua'}" data-bai="${esc(t.id)}" role="button" tabindex="0">${dau}${sao}</div>`}
      else if(t)html+=`<div class="tc-bai" data-ly="${esc(t.id)}" role="button" tabindex="0">${dau}<span class="tc-ic">${bookSVG}</span></div>`;
      else if(GV()&&L.id)html+=`<div class="tc-bai dan" data-dan="${esc(L.id)}" role="button" tabindex="0">${dau}<span class="tc-ic">+ Dán bài</span></div>`;
      else html+=`<div class="tc-bai cho" data-cho="1" role="button" tabindex="0">${dau}<span class="tc-ic">Đang soạn</span></div>`}
    const xong=has.length>0&&has.every(x=>topicDone(x.t));
    html+=`<button type="button" class="tc-bai tc-on${xong?' xong':''}" ${C.cc?`data-cc="${c.n}"`:`data-rc="${c.n}"`}><span class="tc-cup">${cupSVG(xong)}</span><div class="tc-bt"><b>Ôn chủ đề</b></div></button></section>`}
  el.innerHTML=html;
  const on=(sel,f)=>el.querySelectorAll(sel).forEach(b=>{b.onclick=e=>f(b,e);if(b.getAttribute('role')==='button')b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f(b,e)}}});
  const T=id=>TOPICS.find(x=>x.id===id);
  on('[data-tiep]',(b,e)=>{e.stopPropagation();sfx.tap();const [id,i]=b.dataset.tiep.split(':'),t=T(id);if(!t)return;if(window.bmtCo&&bmtCo(t))return bmtMo(t);tcVao(t,+i)}); // bài có màn nhỏ: mở trang màn, cuộn tới màn kế (thầy 12/12, em tự bấm màn để vào)
  on('[data-bai]',b=>{const t=T(b.dataset.bai);if(!t)return;if(b.classList.contains('khoa')){sfx.truot();b.animate([{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:260});return toast('Học xong bài trước để mở bài này nhé.')}sfx.cham();const tp=b.querySelector('[data-tiep]');if(tp)return tp.click();tcBai(t,ts)}); // bài đang học: chạm cả hàng cũng vào thẳng trạm kế như nút Học tiếp (thầy 12/12)
  on('[data-ly]',b=>{sfx.tap();const t=T(b.dataset.ly);if(t)theory(t)});
  on('[data-cho]',()=>{sfx.cham();toast('Bài này đang soạn, sắp có nhé!')});
  on('[data-dan]',b=>{sfx.tap();const L=currOf(curK).find(c=>c.id===b.dataset.dan);if(L)pasteNew(L)});
  on('[data-sotay]',(b,e)=>{e.stopPropagation();sfx.tap();soTay(+b.dataset.sotay)});
  on('[data-cc]',b=>{sfx.tap();ccMo(+b.dataset.cc)});
  on('[data-rc]',()=>{sfx.cham();toast('Học xong các bài của chủ đề là mở được Ôn chủ đề nhé!')});
  on('[data-ds]',(b,e)=>{e.stopPropagation();sfx.tap();tcDsCd(chs,ts,X)});
  const c=el.querySelector('.tc-bai.cur');if(c)setTimeout(()=>{const B=$('#tchu');B.scrollTop=Math.max(0,c.getBoundingClientRect().top-B.getBoundingClientRect().top+B.scrollTop-B.clientHeight*.35)},0);
  typeset(el)}
function tcVao(t,i){if(window.bmtCo&&bmtCo(t)&&t.trams[i]&&t.trams[i].mans)return bmtDi(t); // đi thẳng vào màn kế (client/duong-man.js)
  if(hasTram(t))return startTram(t,i);if(hasTheory(t)&&!GV())return lessonPick(t);curT=t;startLevel(i)}
// Bảng giữa màn (bấm ra ngoài thì tắt)
function tcBang(html,c){const J=$('#journey');let h=$('#tcHop');if(h)h.remove();h=document.createElement('div');h.id='tcHop';h.className='tc-hop';
  h.innerHTML=`<div class="tc-hc" style="--c:${c.c};--d:${c.d}"><button type="button" class="jx" data-hx aria-label="Đóng">×</button>${html}</div>`;
  J.appendChild(h);bkChan();const dong=()=>{const x=$('#tcHop');if(x)x.remove()};
  h.onclick=e=>{if(e.target===h){sfx.tap();dong()}};h.querySelector('[data-hx]').onclick=()=>{sfx.tap();dong()};typeset(h);return [h,dong]}
// Bấm một bài: các trạm của bài (tên, sao), bấm trạm là vào học
function tcBai(t,ts){if(window.bmtCo&&bmtCo(t))return bmtMo(t);const TR=hasTram(t),L=lessonOf(t),n=nMan(t),ten=TR?tramTen(t):null,B=tcBaiTen(L,t,0),X=TC_MACH[tcMach(L&&L.ch)];
  let li='';for(let i=0;i<n;i++){const s=tcO(t,i,ts),b=bestOf(t,i),nm=ten&&ten[i]?ten[i].name:n>1?`Màn ${i+1}`:t.title;
    li+=`<button type="button" class="tc-tr ${s}" data-tr="${i}"><i>${s==='lock'?lockSVG:i+1}</i><span>${esc(isRuong(t,i)?'Tổng hợp':nm)}</span>${stars(b)}</button>`}
  const [h,dong]=tcBang(`<p class="tc-hk2">${B.so?'Bài '+B.so+' · ':''}${esc(L&&L.ch?L.ch.title:'')}</p><h2>${esc(B.ten||t.title)}</h2><div class="tc-trs">${li}</div>${GV()?`<button type="button" class="tc-sua" id="tcSua">✎ Sửa bài · Dán bản mới${t.status!=='giao'?' (bản thử)':''}</button>`:''}`,X);
  h.querySelectorAll('[data-tr]').forEach(b=>b.onclick=()=>{const i=+b.dataset.tr;
    if(b.classList.contains('lock')){sfx.truot();return toast('Qua trạm trước để mở trạm này nhé.')}sfx.tap();dong();tcVao(t,i)});
  const s=$('#tcSua');if(s)s.onclick=()=>{sfx.tap();dong();tOpts(t)}}
// Nút ≡: danh sách chủ đề của mạch, bấm để nhảy tới
function tcDsCd(chs,ts,X){const li=chs.map(C=>{const has=C.bai.filter(x=>x.t&&hasQ(x.t)),a=has.reduce((s,x)=>s+topicPassed(x.t),0),n=has.reduce((s,x)=>s+nMan(x.t),0);
    return `<button type="button" class="tc-tr${n&&a>=n?' done':''}" data-cd="${C.ch.n}"><i>${C.ch.n}</i><span>${esc(C.ch.title)}</span><small>${n?`${a}/${n}`:''}</small></button>`}).join('');
  const [h,dong]=tcBang(`<p class="tc-hk2">${X.n}</p><h2>Các chủ đề</h2><div class="tc-trs">${li}</div>`,X);
  h.querySelectorAll('[data-cd]').forEach(b=>b.onclick=()=>{sfx.tap();dong();const s=$('#tcc-'+b.dataset.cd),B=$('#tchu');if(s&&B)B.scrollTop=s.offsetTop-$('.tc-tabs').offsetHeight})}

// Đầu màn trên iPhone liền màu (thầy hỏi 11/12/2026: đầu màn câu hỏi bị dải tối mờ). iPhone tô vùng giờ/pin theo nền trang; từ iOS 26 còn phủ lớp mờ dần
// ~105pt đầu màn, theme-color không tắt được. WebKit chỉ thay lớp mờ bằng màu liền khi có phần tử position:fixed rộng hết màn, cao >10px, nền đặc ở mép trên
// (github.com/rexdotsh/ios-pwa-top-blur). Nên: html, body, theme-color và dải #dauMan 12px lấy màu đầu màn đang mở; MutationObserver gọi lại khi đổi màn.
// Đặt ở đây (public/moi.js) vì app.html đã chạm trần dung lượng. Nền sáng (14/12/2026): màu đầu màn #app lấy từ biến --dau (client/sang.css).
let nenT;function nenTren(){clearTimeout(nenT);nenT=setTimeout(()=>{const D=document,r=D.documentElement;let e=D.elementFromPoint(innerWidth/2,1),c='',g='none';
  while(e&&e!==D.body&&e!==r){const S=getComputedStyle(e),b=S.backgroundColor;if(/^rgb\(/.test(b)){c=b;break}if(e.id==='app'){c=getComputedStyle(r).getPropertyValue('--dau').trim()||'#106577';g=S.backgroundImage;break}e=e.parentElement}
  c=c||getComputedStyle(r).getPropertyValue('--bg2').trim();r.style.backgroundColor=D.body.style.backgroundColor=c;
  let m=D.querySelector('meta[name=theme-color]'),d=D.getElementById('dauMan');if(!m){m=D.createElement('meta');m.name='theme-color';D.head.append(m)}m.content=c;
  if(!d){d=D.createElement('div');d.id='dauMan';d.style.cssText='position:fixed;top:0;left:0;right:0;height:12px;z-index:2147483647;pointer-events:none';D.body.append(d)}d.style.background=c;d.style.backgroundImage=g;d.style.backgroundSize='100% 100dvh'},120)}
new MutationObserver(nenTren).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});nenTren();

// Chuỗi ngày học + Đóng băng chuỗi (thầy chọn 12/12/2026, ý "sợ mất chuỗi" kiểu Duolingo). Bấm ô lửa ở thanh trên mở bảng này.
// Lỡ k ngày mà còn ≥ k đóng băng thì máy tự dùng (lib/srs.js nextStreak). Mua bằng Quả Cherry vàng (FZ_GIA), giữ tối đa FZ_MAX.
// Máy chủ thu quả và chặn số đóng băng vượt số đã trả (lib/validate.js). Đặt ở đây vì app.html đã chạm trần dung lượng.
function chuoiMo(){if(!P)return;const S=P.st||{},hom=vnDay(),sk=liveStreak(S,hom),co=Math.min(FZ_MAX,S.shields??1),vi=bal(),hoc=S.last_day===hom;
  const dong=sk&&!hoc&&S.last_day<addDays(hom,-1),thieu=FZ_GIA-vi,day=co>=FZ_MAX;
  overlay(`<div class="ch-bang"><div class="ch-so${hoc?'':dong?' bang':' off'}">${flame(!hoc,64)}<b>${sk}</b></div>
    <p class="ch-ng">${sk?'ngày liên tiếp':'Học 1 màn để bắt đầu chuỗi!'}</p>
    ${dong?`<p class="ch-tb">${bangSVG(22)} Chuỗi đang được đóng băng. Học hôm nay để giữ nhé!</p>`:''}
    <div class="ch-o">${Array.from({length:FZ_MAX},(_,i)=>`<i class="${i<co?'co':''}">${bangSVG(46,i>=co)}</i>`).join('')}</div>
    <p class="ch-gt">Lỡ một ngày, đóng băng tự giữ chuỗi.</p>
    ${ACC.teacher?'':day?'<button class="btn" disabled>Đã đủ đóng băng</button>':thieu>0?`<button class="btn" disabled>Thiếu ${thieu} ${cvIco(18)}</button>`:`<button class="btn" id="chMua">Mua đóng băng · ${FZ_GIA} ${cvIco(18)}</button>`}
    <button class="btn alt" id="chX">Đóng</button></div>`);
  $('#chX').onclick=()=>{sfx.tap();closeOvl()};
  const m=$('#chMua');if(m)m.onclick=()=>{if(bal()<FZ_GIA||(P.st&&Math.min(FZ_MAX,P.st.shields??1)>=FZ_MAX))return;P.fzm=(P.fzm||0)+1;P.st={...(P.st||{}),shields:co+1};
    save();syncMine();sfx.win();confetti(60,.3);$$('[data-ubar]').forEach(u=>{if(u.closest('.scr.on'))ubar(u)});if($('#shop.on'))shop();chuoiMo()}}
