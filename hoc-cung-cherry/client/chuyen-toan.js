/* Khu Chuyên Toán (thầy chốt 12/12/2026): tối giản, hai mục.
   Đề thi: danh sách đề Chuyên Toán (phan='on-tap'), chia nhóm Thi vào 10 chuyên / Học sinh giỏi theo tên đề (có "HSG" hoặc "học sinh giỏi").
   Chuyên đề (thầy chốt 12/12): danh sách chuyên đề có mã (CT_CD); bấm một chuyên đề ra các đề nhỏ NN1, NN2… (4–5 câu trích từ đề thi thật,
   đã lọc trùng), đánh số theo thứ tự thời gian, đề xong có dấu ✓. Đề nhỏ là chủ đề phan='chuyen-de', tên đúng bằng mã + số (vd "NN3").
   Số 0 (vd "NN0") là thẻ Phương pháp của chuyên đề: khối \begin{lythuyet} (\quytac, \congthuc, \luuy, \vidu…), đóng sẵn, bấm mới mở.
   Bấm một đề thi: hiện toàn bộ đề, mỗi câu có nút Xem lời giải đang ẩn, không chat (thầy chốt 02/01/2027, ctDeGiay).
   Bấm một đề nhỏ Chuyên đề có kịch bản: mục lục ý, chat từng ý với Cherry (tlDe, client/app.js). Kho làm đầy dần.
   Gói trong public/moi.js (scripts/gv-nguon.mjs moiNguon); onTap() (client/app.js) gọi ctTrang khi curK là Chuyên Toán. */
let CT_TAB='de',CT_MO=''; // CT_MO: mã chuyên đề đang mở ('' = danh sách chuyên đề)
// Danh mục chuyên đề: mã (đầu tên đề nhỏ) và tên
const CT_CD=[['BT','Biểu thức đại số'],['PT','Phương trình, hệ phương trình'],['NN','Phương trình nghiệm nguyên'],['SH','Số học'],['BĐT','Bất đẳng thức và cực trị'],['HH','Hình học phẳng'],['TH','Tổ hợp và xác suất']];
const ctMa=t=>{const m=String(t.title).trim().match(/^([A-ZĐ]{1,4})(\d+)$/);return m?[m[1],+m[2]]:null};
const ctHSG=t=>/\bHSG\b|học sinh giỏi/i.test(t.title);
// Số ý của đề: mỗi \cau trong huongdan là một ý; câu chưa có kịch bản tính một ý (như otlYs, client/on-tu-luan.js)
const ctSoY=t=>t.levels.flatMap(l=>l.qs).reduce((s,q)=>s+Math.max(1,(String(q.guide||'').match(/\\cau\s*\{/g)||[]).length),0);
const ctSoCau=t=>t.levels.reduce((s,l)=>s+l.qs.length,0);
const ctXong=t=>{const o=(P.otl||{})[t.id];return o&&o.y?Object.keys(o.y).length:0};
function ctTrang(){
  try{const v=localStorage.getItem('ltt-ct');if(v==='de'||v==='cd')CT_TAB=v}catch(e){}
  const B=$('#ontapBody'),gv=GV(),ds=deXep(gradeTopics(CHUYEN_TOAN)),de=ds.filter(t=>t.phan!=='chuyen-de'),cd0=ds.filter(t=>t.phan==='chuyen-de'),cd=cd0.filter(t=>(ctMa(t)||[0,1])[1]>0);
  const tab=(de,cd)=>`<div class="phead" style="--c:#4679c1;--d:#325d9b"><b>Chuyên Toán</b></div><div class="tc-tabs ct-tabs">${tab1('de','Đề thi',de)}${tab1('cd','Chuyên đề',cd)}</div>`;
  const dem=L=>L.length?`${L.filter(deDone).length}/${L.length}`:'';
  const tab1=(k,n,L)=>`<button type="button" class="tc-tab${k===CT_TAB?' on':''}" data-ct="${k}" aria-pressed="${k===CT_TAB}"><span><b>${n}</b><small>${dem(L)}</small></span></button>`;
  const hang=(t,i)=>{const xong=deDone(t),g=asgFor(t),ga=g&&!asgStatus(g,myPt).complete;
    const sub=gv&&t.status!=='giao'?({an:'Ẩn'})[t.status]||'Nháp':ga?'Thầy giao':'';
    return `<div class="tc-bai${xong?' xong':' chua'}" data-ctd="${esc(t.id)}" role="button" tabindex="0"><span class="tc-so">${i+1}</span>`+
      `<div class="tc-bt"><b>${esc(ctChu(t.title))}</b>${sub?`<small>${sub}</small>`:''}</div><span class="ct-y">${xong?'✓':`${ctSoCau(t)}<small>câu</small>`}</span></div>`};
  const nhom=(ten,L)=>L.length?(ten?`<p class="ct-nh">${ten}</p>`:'')+L.map(hang).join(''):'';
  const rong=s=>`<div class="tc-bai cho"><div class="tc-bt"><b>${s}</b></div></div>`;
  let body;
  if(CT_TAB==='cd'){const nhoCua=m=>cd.filter(t=>(ctMa(t)||[])[0]===m).sort((a,b)=>ctMa(a)[1]-ctMa(b)[1]),M=CT_CD.find(x=>x[0]===CT_MO);
    if(M)return ctChuyenDe(B,M,nhoCua(M[0]),tab(de,cd),cd0.find(t=>t.title.trim()===M[0]+'0'));CT_MO='';
    const L=CT_CD.map(([m,n])=>[m,n,nhoCua(m)]).filter(x=>gv||x[2].length);
    body=L.length?L.map(([m,n,ds],i)=>`<div class="tc-bai${ds.length&&ds.every(deDone)?' xong':ds.some(t=>deDone(t)||ctXong(t))?'':' chua'}" data-cm="${m}" role="button" tabindex="0"><span class="tc-so ct-ma">${m}</span>`+
      `<div class="tc-bt"><b>${n}</b></div><span class="ct-y">${ds.filter(deDone).length}/${ds.length}<small>đề</small></span></div>`).join(''):rong('Chuyên đề đang được bổ sung dần.')}
  else{const hs=de.filter(ctHSG),c10=de.filter(t=>!ctHSG(t));
    body=de.length?nhom(hs.length?'Thi vào 10 chuyên':'',c10)+nhom('Học sinh giỏi',hs):rong('Đề thi đang được bổ sung dần.')}
  if(gv&&CT_TAB==='de')body+=`<button type="button" class="tc-bai dan" id="ctNew"><div class="tc-bt"><b>+ Thêm đề</b></div></button>`;
  B.innerHTML=`<div class="ct">${tab(de,cd)}${body}</div>`;
  ctTabs(B);
  ctBam(B,'[data-ctd]',b=>{const t=ds.find(x=>x.id===b.dataset.ctd);if(t){sfx.tap();ctMoDe(t)}});
  ctBam(B,'[data-cm]',b=>{sfx.tap();CT_MO=b.dataset.cm;ctTrang();B.scrollTop=0});
  const n=$('#ctNew');if(n)n.onclick=()=>{sfx.tap();bankNewDe(CHUYEN_TOAN,d=>{closeOvl();sfx.ok();BANKON=false;curT=d;qedit(d)})}}
const ctBam=(B,sel,f)=>B.querySelectorAll(sel).forEach(b=>{b.onclick=()=>f(b);b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f(b)}}});
function ctTabs(B){B.querySelectorAll('[data-ct]').forEach(b=>b.onclick=()=>{if(b.dataset.ct===CT_TAB&&!CT_MO)return;sfx.tap();CT_TAB=b.dataset.ct;CT_MO='';try{localStorage.setItem('ltt-ct',CT_TAB)}catch(e){}ctTrang()})}
// Một chuyên đề: các đề nhỏ dạng ô tròn (deTile như Ôn tập), xong có ✓. Thầy: nút thêm đề nhỏ kế tiếp (mã + số tiếp theo).
function ctChuyenDe(B,[m,n],L,dau,t0){const gv=GV(),so=L.reduce((x,t)=>Math.max(x,ctMa(t)[1]),0)+1,ly=t0&&t0.theory||[];
  B.innerHTML=`<div class="ct">${dau}<div class="ct-cd"><button type="button" class="ct-lui" data-lui aria-label="Quay lại">‹</button><span class="tc-so ct-ma">${m}</span><b>${n}</b></div>`+
    (ly.length?`<details class="ct-pp"><summary><span>📘 Phương pháp</span><small>${ly.filter(x=>x.k!=='vidu'&&x.k!=='hinhbuoc').length} kĩ thuật</small></summary><div class="ct-ppb">${theoryHTML(ly)}${gv?`<button type="button" class="btn sm alt" id="ctPpSua">✎ Sửa phương pháp ${m}0${t0.status!=='giao'?' (nháp)':''}</button>`:''}</div></details>`:
      gv?`<button type="button" class="tc-bai dan ct-ppm" id="ctPpMoi"><div class="tc-bt"><b>+ ${t0?`Soạn phương pháp ${m}0`:`Thêm phương pháp ${m}0`}</b></div></button>`:'')+
    (L.length?`<div class="dluoi">${L.map((t,i)=>deTile(t,t.title.trim(),i)).join('')}</div>`:`<div class="tc-bai cho"><div class="tc-bt"><b>Chưa có đề nào.</b></div></div>`)+
    (gv?`<button type="button" class="tc-bai dan" id="ctNew"><div class="tc-bt"><b>+ Thêm đề ${m}${so}</b></div></button>`:'')+`</div>`;
  ctTabs(B);B.querySelector('[data-lui]').onclick=()=>{sfx.tap();CT_MO='';ctTrang()};typeset(B);
  const ps=$('#ctPpSua');if(ps)ps.onclick=()=>{sfx.tap();editTheory(t0)};
  const pm=$('#ctPpMoi');if(pm)pm.onclick=async()=>{sfx.tap();if(t0)return editTheory(t0);pm.disabled=true;const title=m+'0';
    try{const r=await DB.collection('topics').doc().set({title,khoi:CHUYEN_TOAN,phan:'chuyen-de',text:`\\chude{${title}}\n\n\\begin{lythuyet}\n\\quytac{Tên kĩ thuật}{Cách làm, một hai dòng.}\n\\end{lythuyet}\n`});const d=r&&TOPICS.find(t=>t.id===r.id);sfx.ok();
      if(d)editTheory(d);else ctTrang()}catch(e){pm.disabled=false;msgBox('Chưa tạo được',esc(e&&e.message||'Lỗi kết nối'))}};
  B.querySelectorAll('[data-de]').forEach(b=>b.onclick=()=>{const t=L.find(x=>x.id===b.dataset.de);if(t){sfx.tap();ctMoDe(t)}});
  const nw=$('#ctNew');if(nw)nw.onclick=async()=>{sfx.tap();nw.disabled=true;const title=m+so;
    try{const r=await DB.collection('topics').doc().set({title,khoi:CHUYEN_TOAN,phan:'chuyen-de',text:`\\chude{${title}}\n\n\\man{1}{Đề}\n${QT.extl}\n`});const d=r&&TOPICS.find(t=>t.id===r.id);sfx.ok();
      if(d){BANKON=false;curT=d;qedit(d)}else ctTrang()}catch(e){nw.disabled=false;msgBox('Chưa tạo được',esc(e&&e.message||'Lỗi kết nối'))}}}
// Học sinh: bấm là vào thẳng đề (học sinh chuyên tự giác, bớt một bước). Thầy: bảng Mở / Sửa / Cài đặt.
function ctMoDe(t){const c=ctMa(t),M=c&&CT_CD.find(x=>x[0]===c[0]),lab=t.phan==='chuyen-de'?(M?M[1]:'Chuyên đề'):'Đề';
  if(!GV())return tlDe(t,lab);
  overlay(`<h2>${esc(t.title)}</h2><p>${t.phan==='chuyen-de'?ctSoY(t)+' ý':ctSoCau(t)+' câu'} · ${({giao:'Đang giao cho học sinh',an:'Đang ẩn'})[t.status]||'Nháp, học sinh chưa thấy'}</p>`+
    `<button class="btn" id="dGo">Mở</button>${t.status==='giao'&&hasQ(t)?'<button class="btn alt" id="dGb">Giao bài</button>':''}<button class="btn alt" id="dEd">Sửa đề</button><button class="btn alt" id="dSet">Cài đặt đề</button><button class="btn alt" id="dNo">Để sau</button>`);
  $('#dGo').onclick=()=>{closeOvl();tlDe(t,lab)};$('#dEd').onclick=()=>{closeOvl();BANKON=false;curT=t;qedit(t)};
  $('#dSet').onclick=()=>{closeOvl();tOpts(t)};const gb=$('#dGb');if(gb)gb.onclick=()=>{closeOvl();curK=CHUYEN_TOAN;asgForm(t.id)};$('#dNo').onclick=closeOvl}
/* Đề thi hiện trọn trên một trang (thầy chốt 02/01/2027): học sinh tự học, làm vào vở; mỗi câu một nút "Xem lời giải" đang ẩn.
   Lời giải lấy từ \loigiai; câu chưa có \loigiai mà có kịch bản huongdan cũ thì ghép các \buocgiai. CT_GIAI: câu đang mở lời giải. */
const CT_GIAI=new Set();
// Dấu nháy, gạch nối kiểu LaTeX ngoài công thức: ``đẹp'' → “đẹp”, 2025--2026 → 2025–2026
const ctChu=s=>String(s||'').split(TL_MATH).map((p,i)=>i%2?p:p.replace(/``/g,'“').replace(/''/g,'”').replace(/(\d)--(?=\d)/g,'$1–')).join('');
function ctDong(s){const H=[];return tlDong(ctChu(String(s).replace(TIKZ_RE,c=>`@@TK${H.push(c)-1}@@`))).map(l=>{
  const m=l.t.match(/^((?:\d{1,2}\.\s*)?[a-hA-H]\)|\d{1,2}[.)])\s+/),x=m?l.t.slice(m[0].length):l.t;
  return `<p>${m?`<b class="tl-lab">${m[1]}</b> `:''}${tex(noiCT(x)).replace(/@@TK(\d+)@@/g,(_,i)=>tex(H[i]))}</p>`}).join('')}
function ctLoiGiai(q){if(q.sol)return ctDong(q.sol);if(!q.guide)return '';
  return parseGiaiMau(q.guide,true).items.map(x=>x.k==='cau'?`<p><b class="tl-lab">${tex(x.title||'')}</b></p>`:x.k==='buocgiai'?ctDong(x.body):'').join('')}
function ctDeGiay(t,lab){
  const body=$('#tlBody'),gv=GV(),k=key(t,0),done=P.pt&&P.pt[k],a=asgFor(t),as=a&&asgStatus(a,myPt),qs=tlQs(t);
  const dangMo=$('#tlde').classList.contains('on')&&tlT?.id===t.id,dau=[t.id,t.raw,done,a&&a.id,gv].join('|');
  if(dangMo&&body._ct===dau&&body.querySelector('.ct-de'))return; // app tự làm mới mỗi phút: nội dung không đổi thì không vẽ lại
  const st=dangMo?body.scrollTop:0;if(!dangMo)CT_GIAI.clear();
  body._tlChat?.dispose();body._tlChat=null;body._ct=dau;body.classList.remove('chat-host');tlT=t;if(lab)tlLab=lab;show('tlde');
  body.innerHTML=`<div class="ct-de"><header class="tl-exam-head"><h1>${esc(ctChu(t.title))}</h1></header>`+
    (a?`<aside class="tl-assignment"><b>Thầy giao · ${dueLabel(a,as)}</b>${a.note?`<span>${esc(a.note)}</span>`:''}</aside>`:'')+
    `<div class="tl-exam-paper">${qs.map((q,i)=>{const s=tlStem(/tikzpicture/.test(q.stem)?q.stem:ctChu(q.stem)),co=q.sol||q.guide;
      return `<section class="tl-question" aria-labelledby="ctq${i}"><h2 id="ctq${i}">Câu ${i+1}</h2>${s.pts?`<span class="tl-pts">${s.pts}</span>`:''}<div class="stem tl-question-text">${s.html}</div>`+
        `<div class="tl-question-actions">${co?`<button type="button" class="ct-xem" data-g="${i}" aria-expanded="false" aria-controls="ctg${i}"><span>Xem lời giải</span></button>`:'<small>Chưa có lời giải</small>'}${canReport({...q,tid:t.id})?`<div class="tlrp">${repBtn(q,'rpT'+i)}</div>`:''}</div>`+
        (co?`<div class="tl-annotation tl-solution ct-giai" id="ctg${i}" hidden></div>`:'')+`</section>`}).join('')||'<p class="tl-empty">Đề chưa có câu hỏi.</p>'}</div>`+
    `<footer class="tl-exam-footer">${gv?'<button class="btn alt" id="tlEd">Sửa đề này</button>':done?`<p class="tl-completed">✓ Đã làm xong ngày ${new Date(done).toLocaleDateString('vi-VN')}</p>`:qs.length?'<button class="btn" id="tlOk">Em đã làm xong</button>':''}</footer></div>`;
  // Lời giải chỉ dựng (và vẽ công thức) khi bấm mở, để đề dài vẫn mở nhanh
  const mo=(b,on)=>{const i=+b.dataset.g,g=$('#ctg'+i);b.setAttribute('aria-expanded',on);b.firstElementChild.textContent=on?'Ẩn lời giải':'Xem lời giải';g.hidden=!on;
    if(on){CT_GIAI.add(qs[i].key);if(!g.innerHTML){g.innerHTML=ctLoiGiai(qs[i]);typeset(g)}}else CT_GIAI.delete(qs[i].key)};
  body.querySelectorAll('[data-g]').forEach(b=>{if(CT_GIAI.has(qs[+b.dataset.g].key))mo(b,true);b.onclick=()=>{sfx.tap();mo(b,b.getAttribute('aria-expanded')!=='true')}});
  body.scrollTop=st;typeset(body);
  body.querySelectorAll('.rpb').forEach(b=>{const q=qs.find(x=>x.key===b.dataset.k);if(q)b.onclick=e=>reportQ({...q,tid:t.id,title:t.title},e.currentTarget)});
  const ed=$('#tlEd');if(ed)ed.onclick=()=>{sfx.tap();BANKON=false;curT=t;qedit(t)};
  const ok=$('#tlOk');if(ok)ok.onclick=()=>{sfx.ok();P.pt[k]=new Date().toISOString();if(P.best[k]==null)P.best[k]=0;save();syncMine();ctDeGiay(t)}}
