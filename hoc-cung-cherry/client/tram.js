/* ---------- Bản đồ trạm kỹ năng (thầy duyệt bản thử 29/11/2026) ----------
   Bài có khối \begin{tram} (lib/latex.js → t.trams) hiện trên bản đồ thành một "vùng đất":
   biển "Bài N" + chấm tiến độ, chuỗi trạm (đồng xu nhỏ), rương bài ở đỉnh.
   - Bài đang học (đã mở, chưa xong) tự xòe ra; bài khác thu gọn thành một nút như cũ, chạm để xòe.
   - Chạm trạm: vào thẳng chat với Cherry của trạm, học xong làm 2–3 câu chấm sao (startLevel(i)).
   - Tiến độ: P.best[mã bài|i] như các chặng cũ; trạm kế mở khi qua trạm trước; bài kế mở khi qua trạm cuối.
   - Rương bài: qua hết các trạm lần đầu được TRAM_CHEST_XP (P.tch[mã bài] = ngày mở). */
const TRAM_CHEST_XP=50;
const JEXP=new Set(),JFOLD=new Set(); // bài thầy/em tự xòe ra hoặc tự thu gọn trong phiên này
const TR_SIGN=84,TR_STEP=84,TR_CHEST=84;
function tramExp(t,ts){if(JEXP.has(t.id))return true;if(JFOLD.has(t.id))return false;
  const j=ts.indexOf(t);return j>=0&&topicOpen(ts,j)&&!topicDone(t)}
const tramH=t=>TR_SIGN+nMan(t)*TR_STEP+TR_CHEST;
function tramDots(t){return `<span class="tdots" aria-hidden="true">${t.trams.map((_,i)=>`<i class="${bestOf(t,i)>0?'on':''}"></i>`).join('')}</span>`}
// Vẽ một bài đã xòe ra. y: mép dưới của khối (bản đồ vẽ từ dưới lên). Trả về html, các điểm của đường đi, trạm hiện tại.
function tramRows(t,L,ts,y,W,ni){const j=ts.indexOf(t),n=nMan(t),done=topicDone(t);let html='',pts=[],cur=null,curName='';
  const bot=y,sy=y-TR_SIGN/2;pts.push([W/2,sy]);
  html+=`<div class="tsign" style="top:${sy}px"><button type="button" class="tsgo" data-tg="${esc(t.id)}" aria-label="Mục tiêu ${L&&L.num?'Bài '+L.num:esc(t.title)}"><span class="stag">${L&&L.num?'Bài '+L.num:'Bài'}</span>${tramDots(t)}</button>
    <button type="button" class="tfold" data-tf="${esc(t.id)}" aria-label="Thu gọn">⌃</button></div>`;
  y-=TR_SIGN;
  t.trams.forEach((tr,i)=>{const side=[.3,.7,.62,.38][ni++%4],x=side*W,ny=y-TR_STEP/2,b=bestOf(t,i),open=tramOpen(ts,j,i),st=b>0?'done':open?'open':'lock';pts.push([x,ny]);
    if(st==='open'&&!cur){cur={x,y:ny};curName=tr.name}
    html+=`<button type="button" class="tnode tram ${st}" data-tr="${j}:${i}" style="left:${x}%;top:${ny}px" aria-label="Trạm ${i+1}: ${esc(tr.name)}"><span class="coin">${st==='lock'?lockSVG:i+1}</span>${b>0?stars(b):''}</button>`;
    y-=TR_STEP});
  const cy=y-TR_CHEST/2;pts.push([W/2,cy]);
  html+=`<button type="button" class="tmchest" data-tc="${esc(t.id)}" style="top:${cy}px">${chestSVG(done,56)}<small>${done?'Đã mở':`${topicPassed(t)}/${n} trạm`}</small></button>`;
  y-=TR_CHEST;
  html=`<div class="tisland" style="top:${y+6}px;height:${bot-y-12}px"></div>`+html;
  if(cur)html+=`<div class="tbub" style="left:calc(${cur.x}% + ${cur.x<W/2?66:-66}px);top:${cur.y-64}px">${esc(curName)}</div>`;
  return {html,pts,cur,ni,h:bot-y}}
function tramGoal(t){const L=lessonOf(t);
  overlay(`<p class="tkick">${L&&L.num?'BÀI '+L.num+' · ':''}MỤC TIÊU</p><h2 style="font-size:24px">${esc(L?L.title:t.title)}</h2>
    <ol class="tgoal">${t.trams.map((tr,i)=>`<li class="${bestOf(t,i)>0?'on':''}"><b>${esc(tr.name)}</b><span>${tex(tr.goal)}</span>${bestOf(t,i)>0?stars(bestOf(t,i)):''}</li>`).join('')}</ol>
    ${GV()&&t.trams.some(tr=>tr.yc)?`<details class="tyc"><summary>Yêu cầu cần đạt (CT GDPT 2018)</summary><ul>${[...new Set(t.trams.map(tr=>tr.yc).filter(Boolean))].map(y=>`<li>${tex(y)}</li>`).join('')}</ul></details>`:''}
    ${GV()?'<button class="btn alt" id="tgE">Cài đặt & sửa câu hỏi</button>':''}<button class="btn alt" id="tgX">Đóng</button>`);
  $('#tgX').onclick=closeOvl;$('#tgE')&&($('#tgE').onclick=()=>{closeOvl();tOpts(t)})}
function bindTramMap(ts){
  $$('#tmap [data-tr]').forEach(b=>b.onclick=()=>{const [j,i]=b.dataset.tr.split(':').map(Number),t=ts[j];sfx.tap();
    if(!tramOpen(ts,j,i)){sfx.no();b.animate([{transform:'translate(-50%,-50%) translateX(-6px)'},{transform:'translate(-50%,-50%) translateX(6px)'},{transform:'translate(-50%,-50%)'}],{duration:300});
      return toast(topicOpen(ts,j)?'Qua trạm trước để mở trạm này nhé.':'Qua bài trước để mở bài này nhé.')}
    startTram(t,i)});
  $$('#tmap [data-tf]').forEach(b=>b.onclick=()=>{sfx.tap();JEXP.delete(b.dataset.tf);JFOLD.add(b.dataset.tf);journey()});
  $$('#tmap [data-tg]').forEach(b=>b.onclick=()=>{sfx.tap();const t=TOPICS.find(x=>x.id===b.dataset.tg);if(t)tramGoal(t)});
  $$('#tmap [data-tc]').forEach(b=>b.onclick=()=>{sfx.tap();const t=TOPICS.find(x=>x.id===b.dataset.tc);if(!t)return;
    toast(topicDone(t)?'Em đã mở rương bài này rồi!':`Qua cả ${nMan(t)} trạm để mở rương nhé.`)})}
// Chạm một bài có trạm đang thu gọn: xòe ra
function tramToggle(t,ts,j,n){if(!GV()&&!topicOpen(ts,j)){sfx.no();n.animate([{transform:'translate(-50%,-50%) translateX(-6px)'},{transform:'translate(-50%,-50%) translateX(6px)'},{transform:'translate(-50%,-50%)'}],{duration:300});return toast('Qua bài trước để mở bài này nhé.')}
  JFOLD.delete(t.id);JEXP.add(t.id);journey()}
// Vào trạm: chat với Cherry của trạm, xong thì làm câu chấm sao
function startTram(t,i){const tr=t.trams[i],L=lessonOf(t),body=$('#thBody');
  body._lectureDispose?.();body.classList.remove('lstep-host');body.classList.add('chat-host');thT=null;curT=t;show('theory');
  renderChatInApp(body,{id:t.id+'~tram'+i,title:tr.name,chat:tr.chat},{title:`${L&&L.num?'Bài '+L.num+' · ':''}Trạm ${i+1}/${nMan(t)}`,
    onClose:()=>{sfx.tap();journey()},finish:()=>{sfx.tap();curT=t;startLevel(i)},finishLabel:`Làm ${tr.qs.length} câu lấy sao`})}
// Rương bài: lần đầu qua hết các trạm thì mở, cộng XP. Trả về số XP vừa nhận (0 nếu chưa mở hoặc đã mở trước đó).
function tramChest(t){if(GV()||!topicDone(t))return 0;P.tch=P.tch||{};if(P.tch[t.id])return 0;
  P.tch[t.id]=vnDay();addXP(TRAM_CHEST_XP);save();syncMine();return TRAM_CHEST_XP}
