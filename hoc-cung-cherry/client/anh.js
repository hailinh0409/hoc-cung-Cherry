/* ---------- Môn Tiếng Anh: vỏ khối 6–9 (thầy giao 12/12/2026) ----------
   File này ghép vào public/moi.js (scripts/gv-nguon.mjs moiNguon). Thiết kế đồng bộ với Toán:
   1. Chọn khối dạng danh sách (anhKhoi, màn #anh): mỗi khối một hàng như màn chọn khối Toán.
   2. Trang chủ Tiếng Anh của khối (anhTrang, màn #anhu): danh sách 12 Unit, chia Học kì I / II; Unit nào cũng mở (học tự do),
      Unit đang học có nút "Học tiếp". Bấm Unit: trang Unit một trang (client/duong-man.js bmtMo) như trang bài Toán:
      dải tên phần (trạm) + mỗi bài micro là một ô tròn, làm LẦN LƯỢT, phiếu tổng kết có "Màn tiếp ›".
   3. Nội dung: mỗi Unit là một chủ đề ltt_topics phan='anh', chuong='a<khối>-u<số Unit>', grade=khối (không lẫn vào bản đồ Toán,
      không vào Thi đấu). Trạm có \tienganh; mỗi \mannho{tên} là một bài micro 12–15 câu (2–3 phút), không chèn màn Trộn nhanh.
      Dạng câu dùng chung với Toán: ex (trắc nghiệm 4 phương án), exmatch (ghép từ và nghĩa), exdien (sắp xếp thành câu, điền từ),
      extf (đúng/sai), expl (phân loại). Mẫu: docs/tieng-anh/mau-unit.tex.
   13/12/2026: mở cho học sinh đăng kí môn Anh. Em đăng nhập vào màn chọn môn (client/app.js vaoHoc), chọn Tiếng Anh thì vào thẳng
   danh sách Unit khối của em (anhVao); chỉ thấy Unit thầy đã duyệt (visible), Unit nháp hiện "Đang soạn". Trong app không nhắc tên sách. */
const ANH_C={c:'#3aa8e0',d:'#2584b8'};
const ANH_HK2=7; // Unit 7–12 là học kì II
const ANH_U={
  '6':['My New School','My House','My Friends','My Neighbourhood','Natural Wonders of Viet Nam','Our Tet Holiday','Television','Sports and Games','Cities of the World','Our Houses in the Future','Our Greener World','Robots'],
  '7':['Hobbies','Healthy Living','Community Service','Music and Arts','Food and Drink','A Visit to a School','Traffic','Films','Festivals around the World','Energy Sources','Travelling in the Future','English-speaking Countries'],
  '8':['Leisure Time','Life in the Countryside','Teenagers','Ethnic Groups of Viet Nam','Our Customs and Traditions','Lifestyles','Environmental Protection','Shopping','Natural Disasters','Communication in the Future','Science and Technology','Life on Other Planets'],
  '9':['Local Community','City Life','Healthy Living for Teens','Remembering the Past','Our Experiences','Vietnamese Lifestyle: Then and Now','Natural Wonders of the World','Tourism','World Englishes','Planet Earth','Electronic Devices','Career Choices']};
const isAnh=t=>!!t&&t.phan==='anh';
const anhMa=(k,n)=>`a${k}-u${n}`;
const anhSo=t=>{const m=/^a\d+-u(\d+)$/.exec(t&&t.chuong||'');return m?+m[1]:0};
// Unit n của khối k: bản đã duyệt trước, rồi bản nháp (giáo viên thấy)
const anhT=(k,n)=>TOPICS.filter(t=>isAnh(t)&&t.khoi===k&&t.chuong===anhMa(k,n)&&visible(t)).sort((a,b)=>(a.status!=='giao')-(b.status!=='giao'))[0]||null;
const anhCo=(k,n)=>{const t=anhT(k,n);return t&&hasQ(t)&&hasTram(t)?t:null};
const anhDem=k=>{let st=0,mx=0,co=0;(ANH_U[k]||[]).forEach((_,i)=>{const t=anhCo(k,i+1);if(t){co++;st+=topicStars(t);mx+=nMan(t)*3}});return {st,mx,co}};

function anhVao(){if(GV())return anhKhoi();if(!ANH_U[ACC.khoi]){sfx.cham();return toast('Tiếng Anh khối '+ACC.khoi+' đang soạn, sắp có nhé!')}window.ANH_K=ACC.khoi;anhTrang()}
// 1. Chọn khối (dạng danh sách như Toán). Chỉ thầy; học sinh quay lại thì về màn chọn môn
function anhKhoi(){if(!GV())return subjects();window.MON_ANH=1;show('anh');
  const G=gradeTiles().filter(g=>ANH_U[g.k]);
  $('#anhBody').innerHTML=`<h2 class="tc-h anh-h">Tiếng Anh</h2>${GV()?'<p class="anh-gv">Học sinh chỉ thấy Unit đã duyệt</p>':''}<div class="ggrid anh-g">${G.map(g=>{const lock=gradeLocked(g.k),so=`<span class="gn">${g.k}</span>`;
    if(lock)return `<button class="gtile off" data-k="${g.k}" aria-disabled="true" style="--c:${g.c};--d:${g.d};--t:#fff">${so}<span class="gt"><b>Khối ${g.k}</b><span class="gm">Đã khoá</span></span><i class="mlock">${lockSVG}</i></button>`;
    const D=anhDem(g.k),me=ACC.khoi===g.k;
    return `<button class="gtile${me?' mine':''}" data-k="${g.k}" style="--c:${g.c};--d:${g.d};--t:${g.dark?'#4a3300':'#fff'}">${so}<span class="gt"><b>Khối ${g.k}${me?'<span class="gme">Khối của em</span>':''}</b><span class="gm">12 Unit</span></span><span class="gs">${star(1)} <span class="grade-stars">${D.st}/${D.mx}</span></span></button>`}).join('')}</div>`;
  $$('#anhBody .gtile').forEach(b=>b.onclick=()=>{if(gradeLocked(b.dataset.k)){sfx.no();return toast('Em chỉ học được khối '+ACC.khoi+' nhé!')}sfx.tap();window.ANH_K=b.dataset.k;anhTrang()})}

// 2. Trang chủ Tiếng Anh của khối: danh sách Unit (mở tự do), Unit đang học có "Học tiếp"
function anhTrang(){const k=window.ANH_K;if(!k||!ANH_U[k])return anhKhoi();window.MON_ANH=1;let s=$('#anhu');
  if(!s){s=document.createElement('section');s.className='scr';s.id='anhu';
    s.innerHTML='<div class="ubar" data-ubar></div><div class="scrollv anhu-body" id="anhuBody"></div>';
    $('#app').insertBefore(s,$('#ovl'))}
  s.style.setProperty('--c',ANH_C.c);s.style.setProperty('--d',ANH_C.d);
  const D=anhDem(k);
  // Unit "Học tiếp": Unit đang dở (đã làm ít nhất một bài, chưa xong) đầu tiên; không có thì Unit chưa xong đầu tiên
  const U=ANH_U[k].map((ten,i)=>({n:i+1,ten,t:anhCo(k,i+1),T:anhT(k,i+1)}));
  const dang=t=>t&&!topicDone(t)&&(topicQua(t)>0||!!(P.man&&Object.keys(P.man).some(x=>x.startsWith(t.id+'|'))));
  const cur=(U.find(u=>dang(u.t))||U.find(u=>u.t&&!topicDone(u.t))||{}).n;
  let html='';
  for(const u of U){
    if(u.n===1||u.n===ANH_HK2){const hk=u.n===1?U.slice(0,ANH_HK2-1):U.slice(ANH_HK2-1),st=hk.reduce((a,x)=>a+(x.t?topicStars(x.t):0),0),mx=hk.reduce((a,x)=>a+(x.t?nMan(x.t)*3:0),0);
      html+=`<div class="tc-cdh anh-hk"><div class="tc-cdt"><small>Tiếng Anh ${k}</small><b>Học kì ${u.n===1?'I':'II'}</b></div>${mx?`<span class="tc-st">${star(1)}${st}/${mx}</span>`:''}</div>`}
    const dau=`<span class="tc-so">${u.n}</span><div class="tc-bt"><small>Unit ${u.n}</small><b>${esc(u.ten)}</b></div>`,t=u.t;
    if(t){const sv=topicStars(t),sao=`<span class="tc-sao${sv?'':' k'}">${star(sv>0)}${sv}/${nMan(t)*3}</span>`,nhap=GV()&&t.status!=='giao'?'<i class="anh-nhap">Nháp</i>':'';
      if(u.n===cur)html+=`<div class="tc-bai cur" data-u="${u.n}" role="button" tabindex="0">${dau}${nhap}${sao}<button type="button" class="btn tc-tiep" data-u="${u.n}">Học tiếp</button></div>`;
      else html+=`<div class="tc-bai${topicDone(t)?' xong':' chua'}" data-u="${u.n}" role="button" tabindex="0">${dau}${nhap}${sao}</div>`}
    else if(GV()&&!u.T)html+=`<div class="tc-bai dan" data-dan="${u.n}" role="button" tabindex="0">${dau}<span class="tc-ic">+ Dán bài</span></div>`;
    else if(GV()&&u.T)html+=`<div class="tc-bai dan" data-sua="${u.n}" role="button" tabindex="0">${dau}<span class="tc-ic">Chưa có câu · Sửa</span></div>`;
    else html+=`<div class="tc-bai cho" data-cho="1" role="button" tabindex="0">${dau}<span class="tc-ic">Đang soạn</span></div>`}
  const B=$('#anhuBody');B.innerHTML=html;show('anhu');
  const on=(sel,f)=>B.querySelectorAll(sel).forEach(b=>{b.onclick=e=>{e.stopPropagation();f(b)};if(b.getAttribute('role')==='button')b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f(b)}}});
  on('[data-u]',b=>{const t=anhCo(k,+b.dataset.u);if(!t)return;sfx.tap();bmtMo(t)});
  on('[data-cho]',()=>{sfx.cham();toast('Unit này đang soạn, sắp có nhé!')});
  on('[data-dan]',b=>{sfx.tap();anhDan(k,+b.dataset.dan)});
  on('[data-sua]',b=>{sfx.tap();const t=anhT(k,+b.dataset.sua);if(t)tOpts(t)});
  const c=B.querySelector('.tc-bai.cur');if(c)setTimeout(()=>{B.scrollTop=Math.max(0,c.getBoundingClientRect().top-B.getBoundingClientRect().top+B.scrollTop-B.clientHeight*.35)},0)}

// Giáo viên: dán nội dung một Unit (tạo bản nháp, học sinh chưa thấy cho tới khi thầy duyệt)
const ANH_MAU_DAN=n=>`\\chude{...}\n\\begin{tram}{Từ vựng}\n\\tienganh\n\\mannho{Từ vựng 1}\n\\begin{ex} ... \\end{ex}\n...\n\\end{tram}`;
function anhDan(k,n,de){const ten=de?'Đề ôn tập '+n:ANH_U[k][n-1],ma=de?`a${k}-de${n}`:anhMa(k,n),ve=de?anhDe:anhTrang;
  overlay(`<h2 style="font-size:24px">Dán ${de?'đề':'Unit'} ${n}</h2><p class="tnote">${esc(ten)} · Tiếng Anh ${k}<br>${de?'Dán LaTeX của đề: <b>\\man{1}{Đề}</b> rồi các câu, như đề ôn tập Toán.':'Dán toàn bộ LaTeX của Unit. Mỗi <b>\\mannho</b> là một bài micro 12–15 câu; trạm có <b>\\tienganh</b>.'} Bài mới ở trạng thái <b>Nháp</b>.</p>
    <textarea class="code" id="pn" spellcheck="false" placeholder="${esc(de?'\\man{1}{Đề}\n\\begin{ex} ... \\end{ex}':ANH_MAU_DAN(n))}"></textarea><div id="pnErr"></div>
    <button class="btn" id="pnS">Kiểm tra và tạo bài nháp</button><button class="btn alt" id="pnC">Hủy</button>`);
  $('#pnC').onclick=closeOvl;
  $('#pnS').onclick=async()=>{let text=cleanPaste($('#pn').value);const er=m=>{$('#pnErr').innerHTML=`<div class="err">${m}</div>`};
    if(!text)return er('Thầy dán nội dung vào ô trên.');
    if(!/\\chude\s*\{/.test(text))text=`\\chude{${ten.replace(/[{}\\]/g,'')}}\n\n`+text;
    const R=parseTopic(text);if(R.errors.length)return er(R.errors.map(esc).join('<br>'));
    const nq=R.levels.reduce((s,l)=>s+l.qs.length,0);if(!nq)return er('Chưa thấy câu hỏi nào trong nội dung đã dán.');
    if(TOPICS.some(t=>isAnh(t)&&t.khoi===k&&t.chuong===ma))return er('Mục này vừa có bài (có thể do máy khác tạo). Thầy đóng hộp này để tải lại.');
    $('#pnS').disabled=true;
    try{await DB.collection('topics').doc().set({title:R.title||ten,khoi:k,phan:'anh',chuong:ma,text,thutu:(de?1000:0)+n*10,nguon:'Dán '+(de?'đề':'Unit')+' Tiếng Anh (giáo viên)'});
      closeOvl();sfx.ok();toast(`Đã tạo ${de?'đề':'Unit'} ${n} (nháp): ${nq} câu.`);ve()}
    catch(e){$('#pnS').disabled=false;er(esc(e&&e.message||'Lỗi kết nối'))}}}

// Nhiệm vụ ngày môn Tiếng Anh (thầy chốt 13/12/2026): bộ riêng trong P.dq.a; client/app.js qev chuyển sự kiện của bài Tiếng Anh sang đây
window.QUESTS_A=[{id:'abai',n:'Qua 1 bài Tiếng Anh',t:1},{id:'abai2',n:'Qua 2 bài Tiếng Anh',t:2},{id:'asao',n:'Đạt 3 sao ở một bài Tiếng Anh',t:1},{id:'adung',n:'Trả lời đúng 15 câu Tiếng Anh',t:15},{id:'achuoi',n:'Đúng liên tiếp 5 câu Tiếng Anh',t:5}];
window.QA_MAP={man:['abai','abai2'],sao3:['asao'],dung10:['adung'],chuoi5:['achuoi']};
function dqA(){const q=dq();if(!q.a){const pool=QUESTS_A.map(x=>x.id),ids=[];let h=13;for(const ch of q.d+ACC.id)h=(h*31+ch.charCodeAt(0))>>>0;while(ids.length<3){ids.push(pool.splice(h%pool.length,1)[0]);h=(Math.floor(h/7)+101)>>>0}q.a={ids,p:{},c:{},chest:false};save()}return q.a}
window.dqA=dqA;
// Đề ôn tập Tiếng Anh tính vào nhiệm vụ ngày Tiếng Anh (bộ riêng), không tính vào nhiệm vụ "Làm xong 1 đề ôn tập" của Toán
window.QA_MAP.de=[];

/* ---------- Đề ôn tập Tiếng Anh (thầy giao 13/12/2026): mục trong Luyện tập Tiếng Anh, nạp đề dần ----------
   Mỗi đề là một chủ đề phan='anh', chuong='a<khối>-de<số>' (vd a9-de1), grade=khối, câu trong \man{1}{Đề} như đề ôn tập Toán.
   File .tex nạp bằng script phải có đủ dòng %%% phan: anh và %%% chuong: a9-de1 (thiếu thì thành đề Toán). Thầy cũng dán được trong app (+ Dán đề).
   Làm đề dùng chung luồng đề Toán (startDe, chấm %, sao, câu sai vào Sửa câu sai Tiếng Anh). Học sinh chỉ thấy đề đã duyệt. */
const anhDeSo=t=>{const m=/^a\d+-de(\d+)$/.exec(t&&t.chuong||'');return m?+m[1]:0};
const anhDeDs=k=>TOPICS.filter(t=>isAnh(t)&&t.khoi===String(k)&&anhDeSo(t)&&visible(t)&&(GV()||hasQ(t))).sort((a,b)=>anhDeSo(a)-anhDeSo(b));
function anhDe(){const k=String(window.ANH_K||ACC.khoi);window.MON_ANH=1;let s=$('#anhde');
  if(!s){s=document.createElement('section');s.className='scr';s.id='anhde';
    s.innerHTML='<div class="ubar" data-ubar></div><div class="scrollv anhu-body" id="anhdeBody"></div>';$('#app').insertBefore(s,$('#ovl'))}
  const D=anhDeDs(k),lab=t=>deNhan(t,D,'Đề ');
  $('#anhdeBody').innerHTML=`<div class="phead" style="--c:${ANH_C.c};--d:${ANH_C.d}"><b>Đề ôn tập</b><span>Tiếng Anh ${k} · làm xong biết điểm ngay.</span></div>`+
    (D.length?`<div class="dluoi">${D.map((t,i)=>deTile(t,lab(t),i)).join('')}</div>`:`<div class="tbox dnone">${DBSTATE==='ok'?'Thầy đang soạn đề, sắp có nhé!':'Đang tải…'}</div>`)+
    (GV()?`<button class="btn alt" id="aDeNew" style="margin-top:14px">+ Dán đề mới</button>`:'');
  show('anhde');
  $$('#anhdeBody [data-de]').forEach(b=>b.onclick=()=>{sfx.tap();const t=D.find(x=>x.id===b.dataset.de);if(!t)return;
    const n=t.levels.reduce((a,l)=>a+l.qs.length,0),sc=P.score[key(t,0)];let qs=null;try{qs=deQs(t)}catch(e){}
    overlay(`<h2>${lab(t)} · ${esc(t.title)}</h2><p>${n} câu · không có gợi ý, không giới hạn tim. Làm xong mới xem điểm.${sc!=null?` Lần trước: <b>${sc}%</b>.`:''}</p><button class="btn" id="dGo" ${n?'':'disabled'}>Bắt đầu làm đề</button>${GV()?'<button class="btn alt" id="dSet">Cài đặt đề</button>':''}<button class="btn alt" id="dNo">Để sau</button>`);
    $('#dGo').onclick=()=>{closeOvl();startDe(t,qs)};if(qs&&n)choNut($('#dGo'),qs.map(({raw,...q})=>q));
    $('#dNo').onclick=closeOvl;$('#dSet')&&($('#dSet').onclick=()=>{closeOvl();tOpts(t)})});
  $('#aDeNew')&&($('#aDeNew').onclick=()=>{sfx.tap();const so=TOPICS.filter(t=>isAnh(t)&&t.khoi===k).reduce((m,t)=>Math.max(m,anhDeSo(t)),0)+1;anhDan(k,so,1)})}

/* ---------- Thi đấu Tiếng Anh (thầy giao 13/12/2026): tách khỏi Thi đấu Toán, chưa có nội dung nên hiện "Sắp có" ----------
   Thanh dưới ở môn Tiếng Anh: nút Thi đấu mở trang này (client/trang-chu.js gnavDi), không vào Thi đấu, Thử thách của Toán. */
const ANH_TD_ICO='<svg viewBox="0 0 24 24" width="30" height="30"><path d="M4 4l9.5 9.5M20 4l-9.5 9.5" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M6.5 14.5l3 3M17.5 14.5l-3 3M5 19l2.5-2.5M19 19l-2.5-2.5" stroke="#ffd23f" stroke-width="2.6" stroke-linecap="round"/></svg>';
const anhSapCo=(h,p)=>`<div class="anh-sap"><span class="anh-sapi">${ANH_TD_ICO}</span><b>${h}</b><p>${p}</p></div>`;
function anhThiDau(){window.MON_ANH=1;let s=$('#anhtd');
  if(!s){s=document.createElement('section');s.className='scr';s.id='anhtd';
    s.innerHTML='<div class="ubar" data-ubar></div><div class="scrollv anhu-body" id="anhtdBody"></div>';$('#app').insertBefore(s,$('#ovl'))}
  $('#anhtdBody').innerHTML=`<h2 class="tc-h">Thi đấu</h2>${anhSapCo('Thi đấu Tiếng Anh sắp có','Thầy đang chuẩn bị câu hỏi. Em học các Unit trước để sẵn sàng nhé!')}<button class="btn" id="anhTdHoc">Học tiếp</button>`;
  show('anhtd');$('#anhTdHoc').onclick=()=>{sfx.tap();anhTrang()}}
// Xếp hạng ở môn Tiếng Anh: mọi bảng riêng với Toán (15/12/2026: cả Chăm chỉ, theo wk.xa, client/trang-chu.js xepHang); Thi đấu và Thử thách chưa có
function anhXh(t){$('#xhBody').innerHTML=anhSapCo(t==='atd'?'Bảng Thi đấu Tiếng Anh sắp có':'Bảng Thử thách Tiếng Anh sắp có',`Bảng này riêng cho Tiếng Anh, không chung với Toán. Khi có ${t==='atd'?'Thi đấu':'Thử thách'} Tiếng Anh, tên các em sẽ hiện ở đây.`);xhTab(t);show('xhang')}
// Bài nghe (thầy chốt 14/12/2026): câu có \nghe{…} (lib/latex.js) phát file âm sinh sẵn /nghe/<ngheMa>.mp3 (scripts/sinh-nghe.mjs, giọng Kokoro).
// Nút loa to (tự đọc khi câu hiện) + nút rùa đọc chậm 0,75×; nghe lại không giới hạn. Vào bài là tải ngầm mọi file âm của bài (vài chục KB),
// public/sw.js lưu đệm /nghe/ nên làm lại không tải lại. Mở cho học sinh 14/12; nút "Không nghe được lúc này" (ngTat) bỏ câu nghe 15 phút.
let ngA=null,ngB=null;
const NG_LOA='<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const NG_RUA='<svg viewBox="0 0 32 24" width="30" height="22" aria-hidden="true"><ellipse cx="15" cy="13" rx="10" ry="7" fill="currentColor"/><circle cx="27" cy="12" r="3.2" fill="currentColor"/><path d="M8 19l-1 3M21 19l1 3M5 13H2" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
function ngheQ(q,qs){
  if(ngB!==qs){ngB=qs;ngTr=null;(qs||[]).forEach(x=>{if(x&&x.nghe)ngTai(ngheMa(x.nghe)).catch(()=>{})})}
  if(ngA){ngA.pause();ngA=null}
  if(!q||!q.nghe)return;
  // Đang tắt nghe: bỏ các câu nghe còn lại của bài; bài toàn câu nghe (Nghe hiểu) thì hiện chữ thay tiếng
  if(ngTat()&&ngBot())return renderQ();
  const m=ngheMa(q.nghe);
  const ch=document.querySelector('#qc .cbfig')||document.querySelector('#qc .stem');if(!ch)return;
  if(ngTat()){const p=document.createElement('p');p.className='ngchu';p.innerHTML=esc(q.nghe).replace(/\s*\|\s*/g,'<br>');return ch.classList.contains('cbfig')?ch.prepend(p):ch.after(p)}
  const a=ngA=new Audio();a.preload='auto';
  const w=document.createElement('div');w.className='nghe';
  w.innerHTML=`<button class="ngl" aria-label="Nghe">${NG_LOA}</button><button class="ngc" aria-label="Nghe chậm">${NG_RUA}</button>`;
  if(ch.classList.contains('cbfig'))ch.prepend(w);else ch.after(w);
  const L=w.querySelector('.ngl'),phat=r=>{if(a!==ngA||!a.src)return;a.pause();a.currentTime=0;a.playbackRate=r;L.classList.add('dang');a.play().catch(()=>L.classList.remove('dang'))};
  a.onended=a.onpause=()=>L.classList.remove('dang');
  a.onerror=()=>{L.classList.remove('dang');if(!w.querySelector('.ngloi'))w.insertAdjacentHTML('beforeend','<p class="ngloi">Chưa tải được bài nghe</p>')};
  L.onclick=()=>phat(1);w.querySelector('.ngc').onclick=()=>phat(.75);
  w.insertAdjacentHTML('beforeend','<button class="ngbo">Không nghe được lúc này</button>');
  w.querySelector('.ngbo').onclick=()=>{a.pause();localStorage.setItem('ltt:ngtat',Date.now()+9e5);renderQ()};
  // Đoạn nghe dài dùng chung nhiều câu (bài Nghe hiểu): chỉ tự đọc ở câu đầu của đoạn; có thanh tiến trình
  const tu=ngTr!==q.nghe;ngTr=q.nghe;
  // Rời màn làm bài (thoát, quay lại, sang trang khác) thì tắt tiếng (thầy báo 14/12: thoát app âm vẫn chạy)
  const b=q.nghe.split(' ').length>=40&&(w.insertAdjacentHTML('beforeend','<i class="ngtt"><b></b></i>'),w.querySelector('.ngtt b'));
  a.ontimeupdate=()=>{if(!w.isConnected||!w.closest('.scr.on')||document.hidden)return a.pause();if(b)b.style.width=(a.duration?a.currentTime/a.duration*100:0)+'%'}
  ngTai(m).then(u=>{if(a!==ngA)return;a.src=u;if(tu)setTimeout(()=>phat(1),300)},()=>a.onerror())}
let ngTr=null;
// "Không nghe được lúc này" (ở lớp, không tai nghe): tắt câu nghe 15 phút trên máy này
const ngTat=()=>+localStorage.getItem('ltt:ngtat')>Date.now();
function ngBot(){const r=G.qs.slice(G.k),c=r.filter(x=>!x.nghe);if(!c.length)return 0;G.qs.splice(G.k,r.length,...c);return 1}
// Ẩn app (về màn hình chính, khoá máy, chuyển ứng dụng) thì dừng bài nghe
for(const e of['visibilitychange','pagehide'])addEventListener(e,()=>{if((document.hidden||e==='pagehide')&&ngA)ngA.pause()});
// Bản sao y hệt lib/nghe-ma.js (tests/nghe.test.mjs kiểm khớp): tên file âm theo câu đọc + bộ giọng
function ngheMa(s){const str='k1:af_heart,am_michael|'+String(s).trim().replace(/\s+/g,' ');let h1=0x811c9dc5,h2=0x01000193;
  for(let i=0;i<str.length;i++){const c=str.charCodeAt(i);h1=Math.imul(h1^c,16777619);h2=Math.imul(h2^c,2246822519)}
  return (h1>>>0).toString(16).padStart(8,'0')+(h2>>>0).toString(16).padStart(8,'0')}
// Tải file âm thành blob (Safari không phát được âm do service worker trả về), nhớ trong phiên
const ngBo={};
function ngTai(m){return ngBo[m]||(ngBo[m]=fetch('/nghe/'+m+'.mp3').then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(b)).catch(e=>{delete ngBo[m];throw e}))}
