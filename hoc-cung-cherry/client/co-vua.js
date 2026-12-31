/* ---------- Cờ vua trong mục Thử thách (thầy yêu cầu 31/12/2026; máy chủ: lib/co-vua.js, app/api/co-vua) ----------
   Màn đầu có ba mục (thầy chốt 31/12/2026): Chơi với bạn, Chơi với máy (ba mức), Đố thế cờ. Chạm quân rồi chạm ô đến.
   Đố thế cờ: chiếu hết trong 1, 2, 3 nước (client/co-vua-the.js); đã giải thế nào lưu ở P.tt.tc, đi theo tài khoản.
   Qua mạng: không có Realtime nên hỏi máy chủ 1,5 giây một lần lúc chờ bạn đi, 4 giây lúc tới lượt em, chỉ khi đang ở màn cờ.
   Chơi với máy: chạy ngay trên máy em (lib/co-vua-may.js), ván dở giữ trong máy.
   File riêng public/co-vua.js (scripts/build-app.mjs gói cùng lib/co-vua-luat.js, lib/co-vua-may.js, bộ quân), tải khi em mở (client/thu-thach.js ttCoVua). */
let CO=null; // {kieu:'nha'|'sanh'|'mang'|'may'|'do', id, s: trạng thái máy chủ, lech, tm, nuoc, la:'w'|'b', D: thế cờ dựng lại, chon, gui, muc}
let CO_TK=null;
const CO_HOI=1500,CO_HOI_EM=4000,CO_MUC=['','Dễ','Vừa','Khó'];
const CO_LY={'chieu-het':'Chiếu hết',thua:'Đầu hàng','het-gio':'Hết giờ',vang:'Rời bàn cờ',pat:'Hết nước đi',lap:'Lặp lại thế cờ ba lần','50':'50 nước không ăn quân',thieu:'Không đủ quân để chiếu hết','dong-y':'Hai bạn đồng ý hòa'};
const coSvg=p=>`<svg viewBox="0 0 45 45">${CO_QUAN[p]}</svg>`;
const coTen=t=>esc((t&&(t.nick||t.name))||'Bạn');
const coAva=(t,sz)=>`<span class="coava" style="width:${sz}px;height:${sz}px">${avatarOf(t||{},sz)}</span>`;
const coLoi=e=>msgBox('Chưa được',esc((e&&e.message)||'Lỗi kết nối'));
const coGoi=(act,o)=>api('/api/co-vua',{act,...o});
const coOn=()=>!!$('#covua.on');
const coKho=()=>'co-may-'+(ACC?ACC.id:'');
function coDung(){if(CO){clearTimeout(CO.tm);clearInterval(CO.dh);CO=null}}
function coMan(){let s=$('#covua');if(!s){s=document.createElement('section');s.className='scr';s.id='covua';
    s.innerHTML='<div class="scrollv" id="coBody"></div>';$('#app').insertBefore(s,$('#ovl'));
    window.addEventListener('resize',()=>{if(coOn()&&CO)coCo()});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden&&coOn()&&CO&&CO.id){clearTimeout(CO.tm);coHoi()}})}
  show('covua');return $('#coBody')}

/* ----- Màn đầu: ba mục ----- */
const coDau=t=>`<div class="tthd"><button type="button" class="ttlui" id="coLui" aria-label="Quay lại">‹</button><h2>${t}</h2></div>`;
function coNha(){coDung();const el=coMan(),st=CO={kieu:'nha'},gv=ACC.teacher,tong=[1,2,3].reduce((a,n)=>a+CO_THE[n].length,0),giai=[1,2,3].reduce((a,n)=>a+coDaGiai(n),0);
  const muc=(id,p,t,m,c,d)=>`<button type="button" class="ttg" id="${id}" style="--c:${c};--d:${d}"><i>${p}</i><span><b>${t}</b><em>${m}</em></span><u>›</u></button>`;
  el.innerHTML=coDau('Cờ vua')+`<div class="ttgs conha">${muc('coBanBe',coSvg('K')+coSvg('k'),'Chơi với bạn',gv?'Dành cho tài khoản học sinh':'Nối mạng hai máy','#ff8a4c','#d9642a')}
   ${muc('coVoiMay',coSvg('n'),'Chơi với máy','Dễ · Vừa · Khó','#4c8fe0','#2f6cb8')}${muc('coDoThe',coSvg('q'),'Đố thế cờ',`Đã giải ${giai}/${tong}`,'#2fb787','#1f8a63')}</div>`;
  $('#coLui').onclick=()=>{sfx.tap();coDung();ttDs()};
  $('#coBanBe').onclick=()=>{sfx.tap();if(gv)return msgBox('Chơi với bạn','Chơi qua mạng dành cho tài khoản học sinh. Thầy cô chơi với máy hoặc Đố thế cờ nhé.');coSanh()};
  $('#coVoiMay').onclick=()=>{sfx.tap();coChonMay()};$('#coDoThe').onclick=()=>{sfx.tap();coDoMuc()};
  if(!gv)coHoiSanh(st)}
function coSoBan(ds){const b=$('#coBanBe'),m=ds.some(x=>x.moi);if(!b)return;b.classList.toggle('moi',m);
  b.querySelector('em').textContent=m?'💌 Có bạn mời em':ds.length?ds.length+' bạn đang chờ':'Nối mạng hai máy'}
function coChonMay(){coDung();const el=coMan(),do0=store.get(coKho(),null);CO={kieu:'nha'};
  el.innerHTML=coDau('Chơi với máy')+`<div class="comuc">${[1,2,3].map(m=>`<button type="button" data-may="${m}">${coSvg('pnq'[m-1])}<b>${CO_MUC[m]}</b></button>`).join('')}</div>
   ${do0&&do0.nuoc?`<button type="button" class="btn alt" id="coDo">Chơi tiếp ván dở (máy ${CO_MUC[do0.muc]})</button>`:''}`;
  $('#coLui').onclick=()=>{sfx.tap();coNha()};
  $$('#coBody [data-may]').forEach(b=>b.onclick=()=>{sfx.tap();coMay(+b.dataset.may)});
  if($('#coDo'))$('#coDo').onclick=()=>{sfx.tap();coMay(do0.muc,do0)}}

/* ----- Chơi với bạn: sảnh ----- */
function coSanh(){coDung();const el=coMan(),st=CO={kieu:'sanh'};
  el.innerHTML=coDau('Chơi với bạn')+`<button type="button" class="btn big" id="coTao">+ Tạo bàn</button><p id="coTk" class="cotk"></p><div id="coDs" class="cods"></div>`;
  coTk();
  $('#coLui').onclick=()=>{sfx.tap();coNha()};
  $('#coTao').onclick=async()=>{const b=$('#coTao');if(b.disabled)return;b.disabled=true;sfx.tap();
    try{const r=await coGoi('tao');if(CO===st)coVan(r.id)}catch(e){b.disabled=false;coLoi(e)}};
  coHoiSanh(st)}
function coTk(){const el=$('#coTk');if(el&&CO_TK&&CO_TK.w+CO_TK.d+CO_TK.l)el.textContent=`Thắng ${CO_TK.w} · Hòa ${CO_TK.d} · Thua ${CO_TK.l}`}
async function coHoiSanh(st){let r=null;if(CO!==st||!coOn())return;
  if(!document.hidden)try{r=await api('/api/co-vua'+(st.lan?'':'?lan=1'))}catch(e){}
  if(CO!==st||!coOn())return;
  if(r){st.lan=1;if(r.tk){CO_TK=r.tk;coTk()}if(r.cua)return coVan(r.cua); // ván đang chơi dở: vào lại luôn
    const k=JSON.stringify(r.ds);if(st.ve!==k){st.ve=k;if(st.kieu==='nha')coSoBan(r.ds);else{
      $('#coDs').innerHTML=r.ds.map(x=>`<button type="button" class="coban${x.moi?' moi':''}" data-ban="${esc(x.id)}">${coAva(x.chu,44)}<span><b>${coTen(x.chu)}</b><em>${x.moi?'💌 Mời em chơi':'Đang chờ bạn'}</em></span><u>Vào ›</u></button>`).join('');
      $$('#coDs [data-ban]').forEach(b=>b.onclick=()=>{sfx.tap();coVao('vao',b.dataset.ban)})}}}
  st.tm=setTimeout(()=>coHoiSanh(st),4000)}
async function coVao(act,id){const st=CO;if(st.vao)return;st.vao=1;try{const r=await coGoi(act,{id});if(CO===st)coVan(r.id)}catch(e){st.vao=0;coLoi(e)}}

/* ----- Ván qua mạng ----- */
function coVan(id){coDung();coMan().innerHTML='<p class="cochu cogiua">Đang mở bàn cờ…</p>';CO={kieu:'mang',id,lech:0};coHoi()}
async function coHoi(){const st=CO;if(!st||!st.id||!coOn())return;let s=null;const lan=st.lan=(st.lan||0)+1;
  if(!st.gui)try{s=await api('/api/co-vua?id='+encodeURIComponent(st.id))}catch(e){}
  if(CO!==st||st.lan!==lan)return; // đã có lượt hỏi mới hơn
  if(s&&!st.gui)coNhan(s);
  if(CO!==st)return;clearTimeout(st.tm);
  const t=st.s;if(t&&t.tt==='xong'&&(t.lai||(st.sau=(st.sau||0)+1)>60))return; // xong ván: chờ thêm lời mời đấu lại khoảng 3 phút
  st.tm=setTimeout(coHoi,t&&t.tt==='xong'?3000:t&&t.tt==='dang'&&coLuot()?CO_HOI_EM:CO_HOI)}
const coLuot=()=>!!(CO&&CO.D&&!CO.xong&&CO.D.s.t===CO.la);
function coNhan(s){const st=CO;
  if(s.tt==='mat'||s.tt==='huy'){const da=st.s&&st.s.tt==='dang';coSanh();msgBox(da?'Ván cờ không tính':'Bàn cờ đã đóng',da?'Một bạn đã rời đi khi ván chưa bắt đầu.':'Em tạo bàn mới nhé.');return}
  if(st.s&&s.so<st.s.so)return; // câu trả lời đến muộn
  const cu=st.s;st.s=s;st.lech=s.now-Date.now();
  if(s.tt==='cho')return coVeCho(s);
  st.la=s.la;st.xong=s.tt==='xong';
  if(!st.D||st.nuoc!==s.nuoc||!$('#coBan')){st.nuoc=s.nuoc;st.D=cvDung(s.nuoc);st.chon=null;if($('#ovl.on #coPhong'))closeOvl();coVeVan()}
  coVeBen();
  if(s.hoa==='ban'&&(!cu||cu.hoa!=='ban')){overlay(`<h2>${coTen(s.ban)} xin hòa</h2><button class="btn" id="coDongY">Đồng ý</button><button class="btn alt" id="coKhong">Để sau</button>`);
    $('#coDongY').onclick=()=>{closeOvl();coLam('hoa')};$('#coKhong').onclick=()=>{closeOvl();coLam('khong-hoa')}}
  if(st.xong){if(!st.het){st.het=1;coHet(s.kq,CO_LY[s.ly]||'',cu&&cu.tt==='dang')}
    const b=$('#coLai');if(b&&s.lai){b.textContent='Bạn chờ em đấu lại';b.classList.add('conhip')}}}
async function coLam(act,o){const st=CO;try{const s=await coGoi(act,{id:st.id,...o});if(CO===st)coNhan(s)}catch(e){if(CO===st)coLoi(e)}}

/* Phòng chờ */
function coVeCho(s){const k=JSON.stringify(s.moi);if(CO.ve===k)return;CO.ve=k;
  const da=s.moi.map(id=>PLAYERS.find(x=>x.id===id)).filter(Boolean).map(coTen);
  $('#coBody').innerHTML=`<div class="tthd"><button type="button" class="ttlui" id="coLui" aria-label="Quay lại">‹</button><h2>Cờ vua</h2></div>
   <div class="cocho"><div>${coAva(s.em,96)}<b>${coTen(s.em)}</b></div><i>${coSvg('n')}</i><div><span class="coava trong" style="width:96px;height:96px">?</span><b>Đang chờ…</b></div></div>
   ${s.rieng?'<p class="cochu">Chờ bạn bấm Đấu lại…</p>':`<button type="button" class="btn big" id="coMoi">💌 Mời bạn</button><p class="cochu">${da.length?'Đã mời '+da.join(', '):'Bạn nào mở Cờ vua cũng thấy bàn của em.'}</p>`}`;
  $('#coLui').onclick=()=>{sfx.tap();coGoi('dong',{id:s.id}).catch(()=>{});coSanh()};
  if($('#coMoi'))$('#coMoi').onclick=()=>{sfx.tap();coMoiBan(s.id)}}
// Mời bạn: bạn bè hai chiều đang online, khối nào cũng được (như dauMoiBan ở client/dau.js)
function coMoiBan(id){const fo=(P&&P.follow)||{};
  const ve=()=>{const el=$('#coMoiDs');if(!el)return;const moi=(CO&&CO.s&&CO.s.moi)||[],L=PLAYERS.filter(p=>p.id!==ACC.id&&!p.mau&&fo[p.id]&&p.follow&&p.follow[ACC.id]&&onlNow(SEEN[p.id]));
    el.innerHTML=L.length?L.map(p=>`<div class="comoi">${onlAva(p,40)}<b>${coTen(p)}</b><button class="btn sm${moi.includes(p.id)?' alt':''}" data-mb="${esc(p.id)}"${moi.includes(p.id)?' disabled':''}>${moi.includes(p.id)?'Đã mời ✓':'Mời'}</button></div>`).join('')
      :'<p class="tnote">Chưa có bạn nào đang online.<br>Chỉ hiện bạn bè (hai em theo dõi nhau).</p>';
    $$('#coMoiDs [data-mb]').forEach(b=>b.onclick=async()=>{b.disabled=true;sfx.tap();
      try{const r=await coGoi('moi',{id,ban:b.dataset.mb});if(CO&&CO.id===id&&CO.s)coNhan({...CO.s,moi:r.moi});ve()}catch(e){coLoi(e)}})};
  overlay(`<h2>Mời bạn chơi cờ</h2><div id="coMoiDs"></div><button class="btn alt" id="coMoiX">Đóng</button>`);$('#coMoiX').onclick=closeOvl;ve();
  if(typeof pingSeen==='function')pingSeen(true).then(ve)}

/* ----- Chơi với máy ----- */
function coMay(muc,cu){coDung();coMan();CO={kieu:'may',muc,nuoc:cu?cu.nuoc:'',la:cu?cu.la:Math.random()<.5?'w':'b'};CO.D=cvDung(CO.nuoc);coVeVan();coVeBen();coMayNghi()}
function coMaySau(){const st=CO;st.D=cvDung(st.nuoc);st.chon=null;const h=st.D.het;store.set(coKho(),h?null:{nuoc:st.nuoc,la:st.la,muc:st.muc});coVeVan();coVeBen();
  if(h){st.xong=1;coHet(h.thang?(h.thang===st.la?'thang':'thua'):'hoa',CO_LY[h.ly],1)}else coMayNghi()}
function coMayNghi(){const st=CO;if(st.xong||st.D.s.t===st.la)return;st.nghi=1;
  st.tm=setTimeout(()=>{if(CO!==st)return;const m=cvMayDi(st.D.s,st.muc);st.nghi=0;st.nuoc+=(st.nuoc?' ':'')+cvViet(m);coMaySau()},450)}
function coDiLai(){const st=CO,a=st.nuoc?st.nuoc.split(' '):[];if(st.nghi||st.xong)return; // về trước nước gần nhất của em
  const n=a.length-2;if(n<0)return;st.nuoc=a.slice(0,n).join(' ');coMaySau()}

/* ----- Đố thế cờ ----- */
const coTc=()=>{const t=ttData();if(!t.tc||typeof t.tc!=='object')t.tc={};return t.tc};
const coGiaiRoi=(n,i)=>(coTc()[n]||'')[i]==='1';
const coDaGiai=n=>CO_THE[n].filter((_,i)=>coGiaiRoi(n,i)).length;
const coKeTiep=(n,tu)=>{const L=CO_THE[n].length;for(let k=0;k<L;k++){const i=(tu+k)%L;if(!coGiaiRoi(n,i))return i}return tu%L}; // giải hết rồi thì chơi lại lần lượt
function coDoMuc(){coDung();const el=coMan();CO={kieu:'nha'};
  el.innerHTML=coDau('Đố thế cờ')+`<div class="ttgs">${[1,2,3].map(n=>{const g=coDaGiai(n),L=CO_THE[n].length;return `<button type="button" class="codo" data-do="${n}"><i>${n}</i><span><b>Chiếu hết trong ${n} nước</b><s><u style="width:${g*100/L}%"></u></s></span><em>${g}/${L}</em></button>`}).join('')}</div>`;
  $('#coLui').onclick=()=>{sfx.tap();coNha()};$$('#coBody [data-do]').forEach(b=>b.onclick=()=>{sfx.tap();coDo(+b.dataset.do,coKeTiep(+b.dataset.do,0))})}
function coDo(n,i){coDung();coMan().innerHTML='';const dau=cvFen(CO_THE[n][i][0]);
  CO={kieu:'do',n,i,dau,con:n,nuoc:'',la:dau.t,D:cvDung('',dau)};coVeVan();$('#coTt').textContent=`Chiếu hết trong ${n} nước`;coDoTb(`Thế ${i+1} · Em cầm quân ${dau.t==='w'?'trắng':'đen'}`)}
function coDoTb(t,c){const e=$('#coTb');if(e){e.textContent=t;e.className='cotb '+(c||'')}}
function coDoDi(m){const st=CO,x=cvDi(st.D.s,m),dung=st.nuoc?(st.con>1||cvChieu(x))&&cvBiHet(x,st.con):cvViet(m)===CO_THE[st.n][st.i][1];
  const them=y=>{st.nuoc+=(st.nuoc?' ':'')+cvViet(y);st.D=cvDung(st.nuoc,st.dau);st.chon=null;st.goi=null};
  if(!dung){sfx.sai();st.chon=null;st.sai=(st.sai||0)+1;coVeVan();coDoTb('Chưa đúng, em thử nước khác','sai');return}
  st.tuDi=1;them(m);coVeVan();
  if(!st.D.ds.length){st.xong=1;const t=coTc(),L=CO_THE[st.n].length,a=(t[st.n]||'').padEnd(L,'0').split('');a[st.i]='1';t[st.n]=a.join('');save();syncMine();
    sfx.win();confetti(60,.3);coDoTb('Chiếu hết!','dung');$('#coNut').innerHTML='<button type="button" class="btn" id="coTiep">Thế tiếp theo</button>';$('#coTiep').onclick=()=>{sfx.tap();coDo(st.n,coKeTiep(st.n,st.i+1))};return}
  sfx.dung();st.con--;st.nghi=1;coDoTb('Đúng rồi!','dung');
  st.tm=setTimeout(()=>{if(CO!==st)return;st.nghi=0;them(cvDo(st.D.s,st.con));coVeVan();coDoTb(`Còn ${st.con} nước`)},700)}
// Gợi ý: tô quân cần đi
function coGoiY(){const st=CO;if(st.xong||st.nghi)return;
  const m=st.nuoc?st.D.ds.find(y=>{const x=cvDi(st.D.s,y);return (st.con>1||cvChieu(x))&&cvBiHet(x,st.con)}):cvDoc(CO_THE[st.n][st.i][1]);st.goi=m.f;st.chon=null;coVeVan();coDoTb('Đi quân đang sáng')}

/* ----- Bàn cờ ----- */
function coVeVan(){const st=CO,may=st.kieu==='may',doT=st.kieu==='do';
  if(!$('#coBan')){
    $('#coBody').innerHTML=`<div class="covan"><div class="tthd"><button type="button" class="ttlui" id="coLui" aria-label="Quay lại">‹</button><h2 id="coTt"></h2></div>
     ${doT?'':'<div class="coben" id="coTren"></div>'}<div class="cobang${doT?' do':''}" id="coBan"></div>${doT?'<p class="cotb" id="coTb"></p>':'<div class="coben" id="coDuoi"></div>'}
     <div class="conut" id="coNut">${doT?'<button type="button" id="coGoi">Gợi ý</button><button type="button" id="coBo">Thế khác</button>':may?'<button type="button" id="coDiLai">Đi lại</button><button type="button" id="coMoiVan">Ván mới</button>':'<button type="button" id="coHoa">Xin hòa</button><button type="button" id="coThua">Đầu hàng</button>'}</div></div>`;
    $('#coLui').onclick=()=>{sfx.tap();if(doT){guiNgay();return coDoMuc()}if(may)return coChonMay();if(CO.xong)return coSanh();coHoiThua('Rời ván cờ?')};
    if(doT){$('#coGoi').onclick=()=>{sfx.tap();coGoiY()};$('#coBo').onclick=()=>{sfx.tap();coDo(CO.n,coKeTiep(CO.n,CO.i+1))}}
    else if(may){$('#coDiLai').onclick=()=>{sfx.tap();coDiLai()};$('#coMoiVan').onclick=()=>{sfx.tap();coMay(CO.muc)}}
    else{$('#coHoa').onclick=()=>{sfx.tap();coLam('hoa')};$('#coThua').onclick=()=>{sfx.tap();coHoiThua('Đầu hàng?')};CO.dh=setInterval(coGio,250)}
    $('#coBan').onclick=e=>{const o=e.target.closest&&e.target.closest('[data-o]');if(o)coCham(+o.dataset.o)}}
  const b=st.D.s.b,lat=st.la==='b',a=st.nuoc?st.nuoc.split(' '):[],cuoi=a.length?cvDoc(a[a.length-1]):null,vua=st.D.chieu?b.indexOf(st.D.s.t==='w'?'K':'k'):-1;
  const toi=st.chon==null?[]:st.D.ds.filter(m=>m.f===st.chon).map(m=>m.t);
  let h='';for(let v=0;v<64;v++){const i=lat?63-v:v,p=b[i],r=v>>3,c=v&7;
    h+=`<div data-o="${i}" class="${(r+c)&1?'x':'s'}${cuoi&&(cuoi.f===i||cuoi.t===i)?' vua':''}${st.chon===i||st.goi===i?' chon':''}${vua===i?' chieu':''}${toi.includes(i)?(p?' an':' toi'):''}">${c===0?`<small>${8-(i>>3)}</small>`:''}${r===7?`<small class="d">${'abcdefgh'[i&7]}</small>`:''}${p?coSvg(p):''}</div>`}
  $('#coBan').innerHTML=h;coCo();
  // quân vừa đi trượt từ ô cũ tới ô mới (một lần cho mỗi nước)
  if(cuoi&&st.truot!==a.length&&st.truot!=null&&!st.tuDi){const vi=i=>lat?63-i:i,x=(vi(cuoi.f)&7)-(vi(cuoi.t)&7),y=(vi(cuoi.f)>>3)-(vi(cuoi.t)>>3),q=$(`#coBan [data-o="${cuoi.t}"] svg`);
    if(q){q.style.transform=`translate(${x*100/.9}%,${y*100/.9}%)`;void q.getBoundingClientRect();q.style.transition='transform .22s ease-out';q.style.transform='none'}}
  st.truot=a.length;st.tuDi=0}
// Cạnh bàn cờ: vừa chiều ngang, và chừa chỗ cho hai hàng tên với hàng nút
function coCo(){const b=$('#coBan');if(!b)return;const W=$('#coBody').clientWidth-16,H=$('#covua').clientHeight-272,n=Math.floor(Math.max(240,Math.min(W,H,640))/8);
  b.style.width=b.style.height=n*8+'px';$('.covan').style.setProperty('--rong',n*8+'px')}
// Quân đã ăn được và chênh lệch lực lượng
function coAn(mau){const G={p:1,n:3,b:3,r:5,q:9},D={p:8,n:2,b:2,r:2,q:1},b=CO.D.s.b;let hon=0,ds='';
  for(const k of 'qrbnp'){const em=mau==='w'?k.toUpperCase():k,kia=mau==='w'?k:k.toUpperCase(),n=b.filter(x=>x===kia).length;hon+=(b.filter(x=>x===em).length-n)*G[k];ds+=coSvg(kia).repeat(Math.max(0,D[k]-n))}
  return `<span class="coan">${ds}${hon>0?`<em>+${hon}</em>`:''}</span>`}
function coVeBen(){const st=CO,s=st.s,may=st.kieu==='may',kia=st.la==='w'?'b':'w';if(!$('#coBan'))return;
  const ben=(t,ten,m)=>`${t}<div><b>${ten}</b>${coAn(m)}</div>${may?'':`<time data-gio="${m}"></time>`}`;
  const em=may?P:s.em;
  $('#coTren').innerHTML=may?ben(`<span class="coava" style="width:40px;height:40px">${coSvg(kia==='w'?'N':'n')}</span>`,`Máy · ${CO_MUC[st.muc]}`,kia):ben(coAva(s.ban,40),coTen(s.ban),kia);
  $('#coDuoi').innerHTML=ben(coAva(em,40),may?'Em':coTen(s.em),st.la);
  const l=st.D.s.t===st.la;$('#coTren').classList.toggle('luot',!st.xong&&!l);$('#coDuoi').classList.toggle('luot',!st.xong&&l);
  if(!st.xong)$('#coTt').textContent=!may&&s.vang>25000?'Bạn mất kết nối…':l?(st.D.chieu?'Em bị chiếu!':'Lượt em'):may?'Máy đang nghĩ…':'Chờ bạn đi…';
  if(!may&&!st.xong){const h=$('#coHoa');h.textContent=s.hoa==='em'?'Đã xin hòa':'Xin hòa';h.disabled=s.hoa==='em'||!s.xinDuoc||s.so<2}
  coGio()}
function coGio(){const st=CO;if(!st||!st.s||!st.s.gio)return;const s=st.s,l=st.D.s.t,qua=st.xong?0:Math.max(0,Date.now()+st.lech-s.now-s.chay);
  $$('#coBody [data-gio]').forEach(e=>{const m=e.dataset.gio,con=Math.max(0,s.gio[m]-(m===l&&!st.gui?qua:0)),g=Math.ceil(con/1000);e.textContent=Math.floor(g/60)+':'+String(g%60).padStart(2,'0');e.classList.toggle('gap',con<60000)})}
function coCham(i){const st=CO;if(st.xong||st.gui||st.nghi||!coLuot())return;const p=st.D.s.b[i];
  if(st.chon!=null){const ds=st.D.ds.filter(m=>m.f===st.chon&&m.t===i);if(ds.length)return ds.length>1?coPhong(ds):coDi(ds[0])}
  st.chon=p&&cvBen(p)===st.la&&st.chon!==i?i:null;coVeVan()}
function coPhong(ds){const st=CO;overlay(`<h2>Phong cấp</h2><div class="cophong" id="coPhong">${ds.map((m,k)=>`<button type="button" data-k="${k}">${coSvg(st.la==='w'?m.p.toUpperCase():m.p)}</button>`).join('')}</div><button class="btn alt" id="coPhongX">Đóng</button>`);
  $('#coPhongX').onclick=closeOvl;$$('#coPhong [data-k]').forEach(b=>b.onclick=()=>{closeOvl();if(CO===st)coDi(ds[+b.dataset.k])})}
function coDi(m){const st=CO,x=cvViet(m),cu=st.nuoc;st.nuoc=cu+(cu?' ':'')+x;st.tuDi=1;
  if(st.kieu==='may')return coMaySau();
  if(st.kieu==='do'){st.nuoc=cu;return coDoDi(m)}
  const so=st.s.so;st.gui=1;clearTimeout(st.tm);st.D=cvDung(st.nuoc);st.chon=null;coVeVan();coVeBen(); // hiện nước đi ngay, máy chủ xác nhận sau
  const gui=async lan=>{let s=null,e=null;try{s=await coGoi('di',{id:st.id,so,nuoc:x})}catch(er){e=er}
    if(CO!==st)return;
    if(!s&&!(e.status>=400&&e.status<500&&e.status!==429)&&lan<20){$('#coTt').textContent='Đang nối lại mạng…';return setTimeout(()=>gui(lan+1),Math.min(4000,700*lan))}
    st.gui=0;if(s)coNhan(s);else{st.nuoc=null;coLoi(e)} // máy chủ không nhận: lấy lại thế cờ đúng
    if(CO===st){clearTimeout(st.tm);st.tm=setTimeout(coHoi,s?CO_HOI:0)}};
  gui(1)}
function coHoiThua(t){overlay(`<h2>${t}</h2><p>Em sẽ thua ván này.</p><button class="btn" id="coO">Quay lại chơi tiếp</button><button class="btn alt" id="coDh">Đầu hàng</button>`);
  $('#coO').onclick=closeOvl;$('#coDh').onclick=()=>{closeOvl();coLam('thua')}}
// Hết ván: giữ bàn cờ để xem thế cuối, hàng nút đổi thành Đấu lại / Về sảnh
function coHet(kq,ly,vui){const may=CO.kieu==='may';$('#coTt').innerHTML=`<span class="cokq ${kq}">${{thang:'Em thắng!',thua:'Em thua',hoa:'Hòa'}[kq]}</span>`;
  if($('#ovl').classList.contains('on'))closeOvl();
  if(vui){if(kq==='thang'){sfx.win();confetti(120,.3)}else if(kq==='thua')sfx.sai()}
  $('#coNut').innerHTML=`<p class="cochu">${ly}</p><button type="button" class="btn" id="coLai">${may?'Ván mới':'Đấu lại'}</button>`;
  $('#coLai').onclick=()=>{sfx.tap();if(may)coMay(CO.muc);else coVao('lai',CO.id)}}
// Mở từ danh sách Thử thách, hoặc từ thông báo lời mời (bàn = mã bàn cờ)
function coVuaMo(ban){if(ban&&!ACC.teacher){coSanh();coVao('vao',ban)}else coNha()}
