/* ---------- Trang bài một trang + màn nhỏ (micro learning, thầy chốt 11/12/2026) ----------
   File này ghép vào public/moi.js (scripts/gv-nguon.mjs moiNguon).
   Trạm luyện có \mannho{tên} (lib/latex.js chiaMan) chia thành các màn nhỏ khoảng 1 phút: màn kĩ năng, màn ⚡ Trộn nhanh,
   màn 🏆 giải trọn. Vào bài là thấy HẾT trạm (dải tên trạm) và các màn nhỏ bên dưới trên MỘT trang (thầy chê cây thư mục sâu).
   - Học sinh không thấy số câu; giáo viên thấy số câu từng trạm, từng màn.
   - ĐI THẲNG (thầy chốt 12/12/2026, thay cho "luôn quay ra trang bài"): Học tiếp ở Trang chủ vào thẳng màn kế (bmtDi);
     phiếu tổng kết màn/trạm có nút "Màn tiếp ›" đi liền sang màn sau, hết bài thì sang bài sau; "Về bài" là nút phụ.
   - Thầy chốt 12/12: GIỮ tên trạm (dải trạm); BỎ tên màn nhỏ: mỗi màn chỉ là ô tròn (số/biểu tượng + sao), bấm ô mới hiện bảng
     giữa màn (tên màn, sao, nút Vào học), bấm ra ngoài thì tắt.
   Thầy mở cho học sinh 12/12/2026 (trước chỉ giáo viên). Số câu chỉ giáo viên thấy.
   Tiến độ: P.man[key(t,i)] = [{s: sao, c: câu đúng, n: số câu, t: giây, m: chuỗi dài nhất}] theo thứ tự màn.
   Sao màn theo tỉ lệ câu đúng (saoTiLe, client/app.js): 100% 3 sao, trên 80% 2, 50–80% 1, dưới 50% qua với 0 sao; giữ mức cao nhất. */
const bmtCo=t=>!!(t&&hasTram(t)&&t.trams.some(tr=>tr.mans&&tr.mans.length));
const bmtGio=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
// trạm em đã qua theo kiểu cũ (trước khi chia màn, chưa có P.man): coi mọi màn đã xong, giữ số sao cũ
const bmtRec=(t,i)=>{const a=P.man&&P.man[key(t,i)];if(a)return a;const b=bestOf(t,i),M=b>0&&chiaMan(t.trams[i]);return M?M.map(()=>({s:b})):[]};
const bmtXong=(a,n)=>n>0&&Array.from({length:n},(_,x)=>!!a[x]).every(Boolean); // màn đã qua (kể cả 0 sao: đúng dưới một nửa)
const BMT_ICO={tron:'<svg viewBox="0 0 24 24" width="24" height="24"><path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="#fff"/></svg>',
  cup:'<svg viewBox="0 0 64 64" width="28" height="28"><path d="M18 8h28v14a14 14 0 01-28 0z" fill="#ffd23f"/><path d="M18 12H8a10 10 0 0010 12M46 12h10a10 10 0 01-10 12" stroke="#ffd23f" stroke-width="4" fill="none"/><rect x="28" y="36" width="8" height="10" fill="#e0b020"/><rect x="18" y="46" width="28" height="8" rx="3" fill="#c99a08"/></svg>',
  ok:'<svg viewBox="0 0 24 24" width="24" height="24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
function bmtTs(t){const L=lessonOf(t),m=tcMach(L&&L.ch);return (TC_DS&&TC_DS[m]&&TC_DS[m].includes(t))?TC_DS[m]:[t]}
// opt: {moi: số trạm vừa mở (dải thành thẻ vàng "Trạm tiếp theo"), vua: true khi vừa xong một màn}
function bmtMo(t,opt={}){let s=$('#bmt');
  if(!s){s=document.createElement('section');s.className='scr';s.id='bmt';
    s.innerHTML='<div class="bmt-top"><button type="button" class="bmt-ve" aria-label="Quay lại">‹</button><div class="bmt-tt"></div></div><div class="scrollv bmt-body" id="bmtBody"></div>';
    $('#app').insertBefore(s,$('#ovl'));s.querySelector('.bmt-ve').onclick=()=>{sfx.tap();journey()}}
  const L=lessonOf(t),B=tcBaiTen(L,t,0),X=isAnh(t)?ANH_C:TC_MACH[tcMach(L&&L.ch)],ts=bmtTs(t),n=nMan(t),gv=GV(); // Unit Tiếng Anh (client/anh.js) dùng chung trang này
  s.style.setProperty('--c',X.c);s.style.setProperty('--d',X.d);
  s.querySelector('.bmt-tt').innerHTML=`<small>${isAnh(t)?'Unit '+anhSo(t)+' · Tiếng Anh '+esc(t.khoi):B.so?'Bài '+B.so+(L&&L.ch?' · '+esc(L.ch.title):''):''}</small><b>${esc(B.ten||t.title)}</b>${gv?'<em class="bmt-gv">Chỉ thầy thấy số câu</em>':''}`;
  let html='',cur=null;
  for(let i=0;i<n;i++){const tr=t.trams[i],st=tcO(t,i,ts),lock=st==='lock',MN=chiaMan(tr),moi=opt.moi===i;
    const ten=isRuong(t,i)?'Tổng hợp':tr.name;
    html+=`<div class="bmt-tr${lock?' khoa':''}" id="bmt-${i}"><div class="bmt-band"><b>${esc(ten)}${gv?` <em>${tr.qs.length} câu</em>`:''}</b></div><div class="bmt-ms">`;
    if(MN){const a=bmtRec(t,i);let mo=!lock;
      MN.forEach((m,j)=>{const xs=!!a[j],dang=mo&&!xs&&cur==null;if(dang)cur=`${i}:${j}`;
        const k=lock||!mo?'khoa':xs?'xong':dang?'dang':'mo';
        const o=xs&&m.loai==='kn'?BMT_ICO.ok:m.loai==='tron'?BMT_ICO.tron:m.loai==='cup'?BMT_ICO.cup:String(MN.slice(0,j+1).filter(x=>x.loai==='kn').length);
        html+=`<button type="button" class="bmt-m ${k} l-${m.loai}" data-m="${i}:${j}" aria-label="${esc(m.ten)}"><i class="bmt-o">${o}</i><span class="bmt-mt">${xs?stars(a[j].s):''}</span></button>`;
        if(!xs&&!gv)mo=false})} // giáo viên mở mọi màn để duyệt (thầy 14/12)
    else{const b=bestOf(t,i),dang=st==='open'&&cur==null;if(dang)cur=`${i}`;
      html+=`<button type="button" class="bmt-m ${lock?'khoa':b>0?'xong':dang?'dang':'mo'} l-${isRuong(t,i)?'ruong':'kn'}" data-tr="${i}"><i class="bmt-o">${isRuong(t,i)?chestSVG(b>0,30):b>0?BMT_ICO.ok:i+1}</i><span class="bmt-mt"><b>${esc(ten)}</b>${b>0?stars(b):''}</span>${dang?'<em class="bmt-hoc">Học</em>':''}</button>`}
    html+='</div></div>'}
  if(gv)html+=`<button type="button" class="tc-sua bmt-sua" id="bmtSua">✎ Sửa bài · Dán bản mới${t.status!=='giao'?' (bản thử)':''}</button>`;
  const body=$('#bmtBody');body.innerHTML=html;show('bmt');
  body.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const [i,j]=b.dataset.m.split(':').map(Number);
    if(b.classList.contains('khoa')){sfx.truot();b.animate([{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:260});
      return toast(tcO(t,i,ts)==='lock'?'Qua trạm trước để mở trạm này nhé.':'Xong màn trước để mở màn này nhé.')}
    sfx.tap();bmtPop(t,i,j)});
  body.querySelectorAll('[data-tr]').forEach(b=>b.onclick=()=>{const i=+b.dataset.tr;
    if(b.classList.contains('khoa')){sfx.truot();return toast('Qua trạm trước để mở trạm này nhé.')}sfx.tap();tcVao(t,i)});
  const su=$('#bmtSua');if(su)su.onclick=()=>{sfx.tap();tOpts(t)};
  // Cuộn tới trạm vừa mở, hoặc tới màn đang học
  const el=opt.moi!=null?$('#bmt-'+opt.moi):cur?body.querySelector(`[data-m="${cur}"],[data-tr="${cur}"]`):null;
  if(el)setTimeout(()=>{body.scrollTop=Math.max(0,el.getBoundingClientRect().top-body.getBoundingClientRect().top+body.scrollTop-body.clientHeight*.3)},0);
  if(opt.vua)toast('✓ Xong màn');
  typeset(body)}
// Hết một màn nhỏ (gọi từ finish() ở client/app.js khi G.man != null)
function manKet(t,i,pass,st,sec,nOk,nQ){const j=G.man,N=G.manN,ten=G.manTen,k=key(t,i),tm=`<div><b>${bmtGio(sec)}</b>thời gian</div>`;
  if(!pass){save();sfx.truot&&sfx.truot();
    overlay(`<div style="width:90px;margin:0 auto">${cherrySVG('co-len')}</div><h2>Thử lại nhé!</h2><p>${esc(ten)}</p><div class="stat"><div><b>${nOk}/${nQ}</b>đúng</div>${tm}</div>
      <button class="btn" id="m1">Làm lại màn này</button><button class="btn alt" id="m2">Về bài</button>`);
    $('#m1').onclick=()=>{closeOvl();curT=t;startLevel(i,undefined,j)};$('#m2').onclick=()=>{closeOvl();bmtMo(t)};return}
  P.man=P.man||{};const a=bmtRec(t,i).slice(0,N),truoc=bmtXong(a,N),o=a[j];
  a[j]={s:Math.max(st,o&&o.s||0),c:Math.max(0,nOk),n:nQ,t:sec,m:G.maxC||0};P.man[k]=a;const xong=bmtXong(a,N);
  if(!xong||truoc){ // xong một màn: tổng kết màn rồi quay ra trang bài
    if(xong){const avg=Math.round(a.reduce((x,y)=>x+y.s,0)/N);if(avg>bestOf(t,i))passLevel(t,i,true,avg,0,sec,true,true)}
    save();syncMine();sfx.ket(st);confetti(70,.35);
    overlay(`<div style="width:90px;margin:0 auto">${cherrySVG(st===3?'an-mung':'khen')}</div><h2>${st?'Xong màn!':'Qua màn'}</h2><p>${esc(ten)}</p>
      <div class="bigstars">${[1,2,3].map(x=>star(x<=st)).join('')}</div><div class="stat"><div><b>${Math.max(0,nOk)}/${nQ}</b>đúng</div>${tm}</div>
      ${st<3?`<p class="tnote">${saoNhac(st,nQ)}</p>`:''}<button class="btn" id="m1">Màn tiếp ›</button>${st<3?'<button class="btn alt" id="m2">Làm lại màn này</button>':''}<button class="btn alt" id="m3">Về bài</button>`);
    $('#m1').onclick=()=>{closeOvl();bmtDi(t)};$('#m3').onclick=()=>{closeOvl();bmtMo(t,{vua:true})};$('#m2')&&($('#m2').onclick=()=>{closeOvl();curT=t;startLevel(i,undefined,j)});return}
  // Xong cả trạm: tổng kết trạm (đúng, thời gian, chuỗi, quả, sao từng màn), sao trạm = trung bình sao các màn
  const gc0=P.gc||0,avg=Math.round(a.reduce((x,y)=>x+y.s,0)/N),s=passLevel(t,i,true,avg,0,a.reduce((x,y)=>x+y.t,0),true,true);
  const qua=(P.gc||0)-gc0,chest=tramChest(t),MN=chiaMan(t.trams[i])||[],sum=f=>a.reduce((x,y)=>x+(y[f]||0),0),ke=i+1<nMan(t)?i+1:null;
  avg>=3?sfx.ket3():sfx.ket(avg);confetti(140,.3);if(chest){sfx.win();confetti(160,.3)}
  overlay(`<div style="width:90px;margin:0 auto">${cherrySVG('an-mung')}</div><h2>${avg===3?'Hoàn hảo!':'Qua trạm!'}</h2>
    <div class="bigstars">${[1,2,3].map(x=>star(x<=avg)).join('')}</div>
    <div class="stat bmt-st"><div><b>${sum('c')}/${sum('n')}</b>đúng</div><div><b>${bmtGio(sum('t'))}</b>thời gian</div><div><b>🔥 ${Math.max(...a.map(x=>x.m||0))}</b>chuỗi</div>${qua>0?`<div><b>+${qua}</b>quả</div>`:''}</div>
    <div class="bmt-kq">${a.map((x,m)=>`<div><span>${esc(MN[m]?MN[m].ten:'Màn '+(m+1))}</span>${stars(x.s)}</div>`).join('')}</div>${streakLine(s)}
    ${chest?`<div class="tramchest">${chestSVG(true,64)}<p><b>Mở rương ${soBai(lessonOf(t))||'bài'}!</b> Em qua hết ${nMan(t)} trạm!</p></div>`:''}
    <button class="btn" id="m1">Màn tiếp ›</button><button class="btn alt" id="m3">Về bài</button>`);
  $('#m1').onclick=()=>{closeOvl();bmtDi(t)};$('#m3').onclick=()=>{closeOvl();bmtMo(t,ke!=null?{moi:ke}:{})}}

// Đi thẳng (thầy chốt 12/12/2026): chỗ cần học tiếp của bài = màn chưa xong đầu tiên ở trạm đang mở đầu tiên; trạm không chia màn (rương) thì cả trạm.
function bmtCho(t){const ts=bmtTs(t);for(let i=0;i<nMan(t);i++){if(tcO(t,i,ts)==='lock')return null;const MN=chiaMan(t.trams[i]);
    if(MN){const a=bmtRec(t,i),j=MN.findIndex((_,x)=>!a[x]);if(j>=0)return {i,j}}else if(!(bestOf(t,i)>0))return {i}}return null}
// Vào thẳng chỗ cần học; bài xong thì sang bài kế trong mạch; không còn gì mở thì về Trang chủ
function bmtDi(t){for(const ts=bmtTs(t),k=ts.indexOf(t);;){const c=bmtCho(t);
    if(c){curT=t;return c.j!=null?startLevel(c.i,undefined,c.j):startTram(t,c.i)}
    const t2=ts[ts.indexOf(t)+1];if(!t2||k<0)return journey();
    if(!bmtCo(t2)){const i=Array.from({length:nMan(t2)},(_,x)=>x).find(x=>tcO(t2,x,ts)==='open');return i!=null?tcVao(t2,i):journey()}t=t2}}
// Bảng giữa màn khi bấm một màn nhỏ: tên màn, sao, Vào học; bấm ra ngoài thì tắt (thầy chốt 12/12/2026)
function bmtPop(t,i,j){const m=chiaMan(t.trams[i])[j],r=bmtRec(t,i)[j],s=$('#bmt'),o=$('#bmtPop');if(o)o.remove();
  const h=document.createElement('div');h.id='bmtPop';h.className='tc-hop';
  h.innerHTML=`<div class="tc-hc bmt-pc" style="--c:${s.style.getPropertyValue('--c')};--d:${s.style.getPropertyValue('--d')}"><button type="button" class="jx" aria-label="Đóng">×</button>
    <p class="tc-hk2">${esc(isRuong(t,i)?'Tổng hợp':t.trams[i].name)}</p><h2>${esc(m.ten)}</h2>${r?`<div class="bmt-ps">${stars(r.s)}</div>`:''}${GV()?`<p class="tnote">${m.loai==='tron'?'~':''}${m.qs.length} câu</p>`:''}
    <button type="button" class="btn" id="bmtVao">${r?'Học lại':'Vào học'}</button></div>`;
  s.appendChild(h);bkChan();const dong=()=>h.remove();
  h.onclick=e=>{if(e.target===h){sfx.tap();dong()}};h.querySelector('.jx').onclick=()=>{sfx.tap();dong()};
  $('#bmtVao').onclick=()=>{sfx.tap();dong();curT=t;startLevel(i,undefined,j)};typeset(h)}
