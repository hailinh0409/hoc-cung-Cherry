/* Khu Chuyên Toán (thầy chốt 12/12/2026): tối giản, hai mục.
   Đề thi: danh sách đề Chuyên Toán (phan='on-tap'), chia nhóm Thi vào 10 chuyên / Học sinh giỏi theo tên đề (có "HSG" hoặc "học sinh giỏi").
   Chuyên đề: danh sách chuyên đề (phan='chuyen-de'); mỗi chuyên đề là một đề tự luận gồm các câu trích từ đề thi thật, đã lọc trùng.
   Bấm một hàng là mở đề: mục lục ý, chat từng ý với Cherry (tlDe, client/app.js). Kho làm đầy dần.
   Gói trong public/moi.js (scripts/gv-nguon.mjs moiNguon); onTap() (client/app.js) gọi ctTrang khi curK là Chuyên Toán. */
let CT_TAB='de';
const ctHSG=t=>/\bHSG\b|học sinh giỏi/i.test(t.title);
// Số ý của đề: mỗi \cau trong huongdan là một ý; câu chưa có kịch bản tính một ý (như otlYs, client/on-tu-luan.js)
const ctSoY=t=>t.levels.flatMap(l=>l.qs).reduce((s,q)=>s+Math.max(1,(String(q.guide||'').match(/\\cau\s*\{/g)||[]).length),0);
const ctXong=t=>{const o=(P.otl||{})[t.id];return o&&o.y?Object.keys(o.y).length:0};
function ctTrang(){
  try{const v=localStorage.getItem('ltt-ct');if(v==='de'||v==='cd')CT_TAB=v}catch(e){}
  const B=$('#ontapBody'),gv=GV(),ds=deXep(gradeTopics(CHUYEN_TOAN)),de=ds.filter(t=>t.phan!=='chuyen-de'),cd=ds.filter(t=>t.phan==='chuyen-de');
  const dem=L=>L.length?`${L.filter(deDone).length}/${L.length}`:'';
  const tab=(k,n,L)=>`<button type="button" class="tc-tab${k===CT_TAB?' on':''}" data-ct="${k}" aria-pressed="${k===CT_TAB}"><span><b>${n}</b><small>${dem(L)}</small></span></button>`;
  const hang=(t,i)=>{const n=ctSoY(t),a=Math.min(ctXong(t),n),xong=deDone(t),g=asgFor(t),ga=g&&!asgStatus(g,myPt).complete;
    const sub=gv&&t.status!=='giao'?({an:'Ẩn'})[t.status]||'Nháp':ga?'Thầy giao':'';
    return `<div class="tc-bai${xong?' xong':a?'':' chua'}" data-ctd="${esc(t.id)}" role="button" tabindex="0"><span class="tc-so">${i+1}</span>`+
      `<div class="tc-bt"><b>${esc(t.title)}</b>${sub?`<small>${sub}</small>`:''}</div><span class="ct-y">${xong?'✓':`${a}/${n}`}<small>ý</small></span></div>`};
  const nhom=(ten,L)=>L.length?(ten?`<p class="ct-nh">${ten}</p>`:'')+L.map(hang).join(''):'';
  const rong=s=>`<div class="tc-bai cho"><div class="tc-bt"><b>${s}</b></div></div>`;
  let body;
  if(CT_TAB==='cd')body=cd.length?nhom('',cd):rong('Chuyên đề đang được bổ sung dần.');
  else{const hs=de.filter(ctHSG),c10=de.filter(t=>!ctHSG(t));
    body=de.length?nhom(hs.length?'Thi vào 10 chuyên':'',c10)+nhom('Học sinh giỏi',hs):rong('Đề thi đang được bổ sung dần.')}
  if(gv)body+=`<button type="button" class="tc-bai dan" id="ctNew"><div class="tc-bt"><b>+ ${CT_TAB==='cd'?'Thêm chuyên đề':'Thêm đề'}</b></div></button>`;
  B.innerHTML=`<div class="ct"><div class="phead" style="--c:#4679c1;--d:#325d9b"><b>Chuyên Toán</b></div>`+
    `<div class="tc-tabs ct-tabs">${tab('de','Đề thi',de)}${tab('cd','Chuyên đề',cd)}</div>${body}</div>`;
  B.querySelectorAll('[data-ct]').forEach(b=>b.onclick=()=>{if(b.dataset.ct===CT_TAB)return;sfx.tap();CT_TAB=b.dataset.ct;try{localStorage.setItem('ltt-ct',CT_TAB)}catch(e){}ctTrang()});
  B.querySelectorAll('[data-ctd]').forEach(b=>{const mo=()=>{const t=ds.find(x=>x.id===b.dataset.ctd);if(t){sfx.tap();ctMo(t)}};
    b.onclick=mo;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();mo()}}});
  const n=$('#ctNew');if(n)n.onclick=()=>{sfx.tap();bankNewDe(CHUYEN_TOAN,d=>{closeOvl();sfx.ok();BANKON=false;curT=d;qedit(d)},CT_TAB==='cd'?'chuyen-de':'')}}
// Học sinh: bấm là vào thẳng mục lục ý (học sinh chuyên tự giác, bớt một bước). Thầy: bảng Mở / Sửa / Cài đặt.
function ctMo(t){const lab=t.phan==='chuyen-de'?'Chuyên đề':'Đề';
  if(!GV())return tlDe(t,lab);
  overlay(`<h2>${esc(t.title)}</h2><p>${ctSoY(t)} ý · ${({giao:'Đang giao cho học sinh',an:'Đang ẩn'})[t.status]||'Nháp, học sinh chưa thấy'}</p>`+
    `<button class="btn" id="dGo">Mở</button><button class="btn alt" id="dEd">Sửa đề</button><button class="btn alt" id="dSet">Cài đặt đề</button><button class="btn alt" id="dNo">Để sau</button>`);
  $('#dGo').onclick=()=>{closeOvl();tlDe(t,lab)};$('#dEd').onclick=()=>{closeOvl();BANKON=false;curT=t;qedit(t)};
  $('#dSet').onclick=()=>{closeOvl();tOpts(t)};$('#dNo').onclick=closeOvl}
