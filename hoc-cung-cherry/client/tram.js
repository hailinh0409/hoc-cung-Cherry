/* ---------- Bản đồ trạm kỹ năng (thầy duyệt bản thử 29/11/2026) ----------
   Bài có khối \begin{tram} (lib/latex.js → t.trams) hiện trên bản đồ thành một "vùng đất":
   biển "Bài N" + chấm tiến độ, chuỗi trạm (đồng xu nhỏ), rương bài ở đỉnh.
   - Mọi bài có trạm luôn xòe ra, không thu gọn (thầy chốt 29/11): em thấy ngay cả đường đi; app tự cuộn tới trạm đang học.
   - Chạm trạm: vào thẳng chat với Cherry của trạm; 2–3 câu lấy sao nằm ngay cuối đoạn chat (startTram, 30/11).
   - Tiến độ: P.best[mã bài|i] như các chặng cũ; trạm kế mở khi qua trạm trước; bài kế mở khi qua trạm cuối.
   - Rương bài: qua hết các trạm lần đầu được TRAM_CHEST_XP (P.tch[mã bài] = ngày mở). */
const TRAM_CHEST_XP=50;
const TR_SIGN=104,TR_STEP=84,TR_CHEST=84;
const tramH=t=>TR_SIGN+nMan(t)*TR_STEP+TR_CHEST;
function tramDots(t){return `<span class="tdots" aria-hidden="true">${Array.from({length:nMan(t)},(_,i)=>`<i class="${bestOf(t,i)>0?'on':quaOf(t,i)?'weak':''}"></i>`).join('')}</span>`}
// Vẽ một bài đã xòe ra. y: mép dưới của khối (bản đồ vẽ từ dưới lên). Trả về html, các điểm của đường đi, trạm hiện tại.
// Bản đồ chỉ cần tên trạm: lấy từ tóm tắt máy chủ khi bài chưa được đọc (client/app.js tomOf)
const tramTen=t=>{const m=tomOf(t);return m&&m.ten?m.ten.map(name=>({name})):t.trams};
// Rương trộn (\ruong, thầy chốt 10/12/2026): trạm cuối bài, ô vẽ hình rương thay cho số
const isRuong=(t,i)=>{const m=tomOf(t);return m&&m.ten?!!m.ru&&i===m.ten.length-1:!!(t.trams&&t.trams[i]&&t.trams[i].ruong)};
function tramRows(t,L,ts,y,W,ni){const j=ts.indexOf(t),n=nMan(t),done=topicDone(t);let html='',pts=[],cur=null,curName='';
  const bot=y,sy=y-TR_SIGN/2;pts.push([W/2,sy]);
  html+=`<div class="tsign" style="top:${sy}px"><button type="button" class="tsgo" data-tg="${esc(t.id)}" aria-label="Mục tiêu ${soBai(L)||esc(L&&L.title||t.title)}"><span class="stag">${soBai(L)||'Mục tiêu'}</span>${GV()&&t.status!=='giao'?'<span class="tsoon">Bản thử · chỉ thầy thấy</span>':''}${tramDots(t)}<b class="sname">${esc(L&&L.title||t.title)}</b></button></div>`;
  y-=TR_SIGN;
  tramTen(t).forEach((tr,i)=>{const side=[.3,.7,.62,.38][ni++%4],x=side*W,ny=y-TR_STEP/2,b=bestOf(t,i),open=tramOpen(ts,j,i),st=b>0?'done':quaOf(t,i)?'weak':open?'open':'lock';pts.push([x,ny]); // weak: đã đi qua, 0 sao
    if(st==='open'&&!cur){cur={x,y:ny};curName=tr.name}
    html+=`<button type="button" class="tnode tram ${st}" data-tr="${j}:${i}" style="left:${x}%;top:${ny}px" aria-label="Trạm ${i+1}: ${esc(tr.name)}"><span class="coin">${st==='lock'?lockSVG:isRuong(t,i)?chestSVG(b>0,26):i+1}</span>${b>0?stars(b):''}</button>`;
    y-=TR_STEP});
  const cy=y-TR_CHEST/2;pts.push([W/2,cy]);
  html+=`<button type="button" class="tmchest" data-tc="${esc(t.id)}" style="top:${cy}px">${chestSVG(done,56)}<small>${done?'Đã mở':`${topicPassed(t)}/${n} trạm`}</small></button>`;
  y-=TR_CHEST;
  html=`<div class="tisland" style="top:${y+6}px;height:${bot-y-12}px"></div>`+html;
  // Không ghi tên trạm trên bản đồ (ít chữ): Cherry đứng cạnh trạm đang học là đủ; tên trạm hiện ở thanh trên khi vào trạm.
  return {html,pts,cur,ni,h:bot-y}}
/* ---------- Bài chưa có nội dung trạm: hiện khung trạm đã thiết kế (client/khung-tram.js) ----------
   Biển "Bài N" + các trạm nét đứt "đang soạn"; nếu bài có câu hỏi kiểu cũ thì thêm nút "Luyện tập bài"
   ở cuối chuỗi (vẫn là chặng cũ: P.best[mã|0], mở bài kế như trước). */
const khungOf=L=>L&&L.id&&typeof KHUNG_TRAM==='object'&&KHUNG_TRAM[L.id]||null;
const hasPlan=x=>!!(x.L&&khungOf(x.L)&&!(x.t&&hasTram(x.t)));
const PL_PRAC=TR_STEP+28;
const planH=x=>TR_SIGN+khungOf(x.L).length*TR_STEP+(x.t&&hasQ(x.t)?PL_PRAC:0);
function planRows(x,ts,y,W,ni){const L=x.L,t=x.t,K=khungOf(L);let html='',pts=[],cur=null;
  const bot=y,sy=y-TR_SIGN/2;pts.push([W/2,sy]);
  html+=`<div class="tsign plan" style="top:${sy}px"><button type="button" class="tsgo" data-pg="${esc(L.id)}" aria-label="Các trạm của ${soBai(L)||esc(L.title)}"><span class="stag">${soBai(L)||'Mục tiêu'}</span><span class="tsoon">${K.length} trạm · đang soạn</span><b class="sname">${esc(L.title)}</b></button></div>`;
  y-=TR_SIGN;
  K.forEach((k,i)=>{const side=[.3,.7,.62,.38][ni++%4],xx=side*W,ny=y-TR_STEP/2;pts.push([xx,ny]);
    html+=`<button type="button" class="tnode tram plan" data-pl="${esc(L.id)}:${i}" style="left:${xx}%;top:${ny}px" aria-label="Trạm ${i+1}: ${esc(k[0])} (đang soạn)"><span class="coin">${i+1}</span></button>`;
    y-=TR_STEP});
  if(t&&hasQ(t)){const side=[.3,.7,.62,.38][ni++%4],xx=side*W,ny=y-PL_PRAC/2,j=ts.indexOf(t),lo=topicOpen(ts,j),b=bestOf(t,0),st=!lo?'lock':b?'done':'open';pts.push([xx,ny]);
    if(st==='open')cur={x:xx,y:ny};
    html+=`<button class="tnode ${st}${xx<W/2?' l':' r'}" data-t="${j}" style="left:${xx}%;top:${ny}px"><span class="coin">${st==='lock'?lockSVG:pencilSVG}</span><span class="tlab"><b>Luyện tập bài</b><i>${soBai(L)||esc(L.title)}</i></span>${stars(b)}</button>`;
    y-=PL_PRAC}
  html=`<div class="tisland plan" style="top:${y+6}px;height:${bot-y-12}px"></div>`+html;
  return {html,pts,cur,ni,h:bot-y}}
function planGoal(id){const L=currOf(curK).find(x=>x.id===id),K=khungOf(L);if(!K)return;
  overlay(`<p class="tkick">${soBai(L)?soBai(L).toUpperCase()+' · ':''}CÁC TRẠM SẮP CÓ</p><h2 style="font-size:24px">${esc(L.title)}</h2>
    <ol class="tgoal">${K.map(k=>`<li><b>${esc(k[0])}</b><span>${esc(k[1])}</span></li>`).join('')}</ol>
    <p class="tnote">Thầy đang soạn nội dung các trạm này. Trong lúc chờ, em làm <b>Luyện tập bài</b> ở cuối chặng nhé.</p>
    ${GV()?`<p class="tnote">Mã yêu cầu cần đạt: ${[...new Set(K.flatMap(k=>k[2].split(',')))].join(', ')} (docs/ban-do-tram/khung-tram).</p>`:''}
    <button class="btn alt" id="pgX">Đóng</button>`);
  $('#pgX').onclick=closeOvl}
function bindPlanMap(){
  $$('#tmap [data-pl]').forEach(b=>b.onclick=()=>{sfx.cham();const [id,i]=b.dataset.pl.split(':'),L=currOf(curK).find(x=>x.id===id),k=khungOf(L)[+i];
    toast(`Trạm ${+i+1} · ${k[0]}: đang soạn, sắp có nhé!`)});
  $$('#tmap [data-pg]').forEach(b=>b.onclick=()=>{sfx.cham();planGoal(b.dataset.pg)})}
function tramGoal(t){const L=lessonOf(t);
  overlay(`<p class="tkick">${soBai(L)?soBai(L).toUpperCase()+' · ':''}MỤC TIÊU</p><h2 style="font-size:24px">${esc(L?L.title:t.title)}</h2>
    <ol class="tgoal">${t.trams.map((tr,i)=>`<li class="${bestOf(t,i)>0?'on':''}"><b>${esc(tr.name)}</b><span>${tex(tr.goal)}</span>${bestOf(t,i)>0?stars(bestOf(t,i)):''}</li>`).join('')}</ol>
    ${GV()&&t.trams.some(tr=>tr.yc)?`<details class="tyc"><summary>Yêu cầu cần đạt (CT GDPT 2018)</summary><ul>${[...new Set(t.trams.map(tr=>tr.yc).filter(Boolean))].map(y=>`<li>${tex(y)}</li>`).join('')}</ul></details>`:''}
    ${GV()?'<button class="btn alt" id="tgE">Cài đặt & sửa câu hỏi</button>':''}<button class="btn alt" id="tgX">Đóng</button>`);
  $('#tgX').onclick=closeOvl;$('#tgE')&&($('#tgE').onclick=()=>{closeOvl();tOpts(t)})}
function bindTramMap(ts){
  $$('#tmap [data-tr]').forEach(b=>b.onclick=()=>{const [j,i]=b.dataset.tr.split(':').map(Number),t=ts[j];sfx.cham();
    if(!tramOpen(ts,j,i)){sfx.truot();b.animate([{transform:'translate(-50%,-50%) translateX(-6px)'},{transform:'translate(-50%,-50%) translateX(6px)'},{transform:'translate(-50%,-50%)'}],{duration:300});
      return toast(topicOpen(ts,j)?'Qua trạm trước để mở trạm này nhé.':'Qua bài trước để mở bài này nhé.')}
    startTram(t,i)});
  $$('#tmap [data-tg]').forEach(b=>b.onclick=()=>{sfx.cham();const t=TOPICS.find(x=>x.id===b.dataset.tg);if(t)tramGoal(t)});
  $$('#tmap [data-tc]').forEach(b=>b.onclick=()=>{sfx.cham();const t=TOPICS.find(x=>x.id===b.dataset.tc);if(!t)return;
    toast(topicDone(t)?'Em đã mở rương bài này rồi!':`Mỗi trạm có ít nhất 1 sao là mở được rương nhé.`)})}
// Vào trạm: chat với Cherry của trạm; câu lấy sao nằm ngay cuối đoạn chat (thầy chốt 30/11/2026), không qua màn câu hỏi riêng.
// Thang sao: saoThang (client/chat.js). Chưa đủ ★ thì chưa qua trạm, làm lượt mới (thầy chốt 02/12/2026; trước đó 0 sao vẫn qua, P.tq
// cũ vẫn được tính). Không qua 3 lượt: vào "Em cần giúp" của thầy, thầy mở trạm hộ (P.mo, chỉ máy chủ ghi). Ghi kết quả bằng passLevel.
// Sai lần đầu: chỉ nhắc, tự làm lại một lần (cùng câu hoặc câu tương tự), xong mới hiện đáp án (client/chat.js).
// Làm lại trạm thì ưu tiên câu chưa gặp. Không còn câu mới (kể cả câu đổi số) thì không cho "Làm lại lấy 3 sao":
// làm lại câu đã xem đáp án không đo được gì (thầy chỉ ra 30/11/2026).
const TRAM_SAO_N=4; // 4 câu lấy sao mỗi lượt, có ít nhất 1 câu điền số nếu trạm có (thầy chốt 02/12/2026, chống bấm bừa)
// Màn theo bước (thầy duyệt 01/12/2026): trạm hiện từng màn thay cho chat cuộn. Tạm bật cho 5 bài mẫu;
// mở cho mọi bài thì đổi manBuoc thành t=>true.
/* "Cần nhớ" (thầy chốt 01/12/2026): \cannho{k6-b6:3}{nhãn} trỏ tới trạm của bài cũ (thường khối dưới, em không nhận bài đó).
   Máy chủ gửi kèm khối trạm ấy (CANNHO, lib/topics.js cannhoRefs); đọc một lần rồi nhớ. Không có thì null (ẩn chip, nút Ôn lại). */
const CN_DOC={};
function cnTram(ma){if(ma in CN_DOC)return CN_DOC[ma];const r=typeof CANNHO==='object'&&CANNHO&&CANNHO[ma];let tr=null;
  if(r)try{tr=parseBank('\\chude{'+r.bai+'}\n'+r.tex).trams[0]||null;if(tr)tr.bai=r.bai}catch(e){tr=null}
  if(r)CN_DOC[ma]=tr;return tr}
// Học lại cả trạm cũ (từ Ôn nhanh hoặc danh sách cần học lại): chat theo bước của trạm ấy, không có câu lấy sao; đóng hay xong thì back()
function hocLaiCN(ma,back){const tr=cnTram(ma),body=$('#thBody');if(!tr)return toast('Chưa mở được trạm này.');
  body._lectureDispose?.();body.classList.remove('lstep-host');body.classList.add('chat-host');show('theory');
  renderChatInApp(body,{id:'cannho~'+ma,title:tr.name,chat:{...tr.chat,onLai:true}},{title:'Học lại · '+tr.bai,buoc:true,
    onClose:()=>{sfx.tap();back()},finish:()=>{sfx.tap();if(P.hl&&P.hl[ma]){delete P.hl[ma];save()}back()},finishLabel:'Xong, học tiếp ›'})}
const MAN_BUOC=new Set(['k6-b1','k6-b2','k6-b3','k6-b4','k6-b5','k6-b6','k6-b7','k6-c1-lt1','k6-c1-lt2','k6-b8','k6-b9','k6-b10','k6-c2-lt1','k6-b11','k6-b12','k6-c2-lt2','k6-b13','k6-b14','k6-b15','k6-c3-lt1','k6-b16','k6-b17','k6-c3-lt2','k6-b18','k6-b19','k6-b20','k6-c4-lt1','k6-b21','k6-b22','k6-c5-lt1','k6-b23','k7-b1','k7-b2','k7-b12','k7-b18','k8-b8','k8-b1','k8-b2','k8-b3','k8-b4','k8-b5','k8-c1-lt1','k8-c1-lt2']);
const THE_CHINH=['dinhnghia','quytac','tinhchat','dinhly','congthuc'];
const manBuoc=t=>MAN_BUOC.has(t.chuong||ALIAS[t.id]); // mã bài (k7-b12…), như ô chọn bài khi sửa câu hỏi
const saoSeenKey=(t,i)=>'ltt-sao:'+(ACC&&ACC.id||'gv')+':'+t.id+':'+i;
function saoPick(t,i){const tr=t.trams[i],all=tr.qs.map((_,k)=>k);let seen=[];try{seen=JSON.parse(localStorage.getItem(saoSeenKey(t,i))||'[]')}catch(e){}
  const fresh=shuffle(all.filter(k=>!seen.includes(k))),old=shuffle(all.filter(k=>seen.includes(k)));
  const pref=ks=>[...shuffle(ks.filter(k=>!seen.includes(k))),...shuffle(ks.filter(k=>seen.includes(k)))]; // ưu tiên câu chưa gặp
  const easy=all.filter(k=>tr.qs[k].vuasuc),N=Math.min(TRAM_SAO_N,all.length);let pick;
  if(easy.length){
    // câu 1 là câu \vuasuc (cùng dạng Thử ngay), các câu sau ưu tiên câu thường (khó hơn)
    const first=pref(easy)[0];pick=[first,...pref(all.filter(k=>!tr.qs[k].vuasuc)),...pref(easy.filter(k=>k!==first))].slice(0,N);
  }else{
    // chưa đánh dấu: câu 1 không là câu Đúng/Sai (phải đúng ≥ 3/4 ý, dễ trượt nhất), còn lại giữ thứ tự trong bài
    const tfLast=k=>tr.qs[k].type==='extf'?1:0;
    pick=[...fresh,...old].slice(0,N).sort((a,b)=>tfLast(a)-tfLast(b)||a-b);
  }
  // ít nhất một câu điền đáp số (không đoán được): thay câu cuối nếu lượt chưa có. Câu "tốt" là câu có tham số (mỗi lượt đổi số)
  // hoặc câu chưa gặp; câu không tham số đã gặp thì em có thể nhớ đáp án (soát cuối k8-b1, 02/12/2026), chỉ dùng khi không còn câu khác.
  const coTS=k=>!!(tr.qs[k].params&&Object.keys(tr.qs[k].params).length),fbTot=k=>tr.qs[k].type==='exfb'&&(coTS(k)||!seen.includes(k));
  if(!pick.some(fbTot)){const ngoai=k=>tr.qs[k].type==='exfb'&&!pick.includes(k);
    const fb=[...pref(all.filter(k=>ngoai(k)&&coTS(k))),...pref(all.filter(k=>ngoai(k)&&!coTS(k)))].filter(k=>fbTot(k)||!pick.some(j=>tr.qs[j].type==='exfb'));
    if(fb.length&&pick.length){const j=pick.findIndex(k=>tr.qs[k].type==='exfb');pick[j>=0?j:pick.length-1]=fb[0]}}
  const seen2=[...new Set([...seen,...pick])];
  try{localStorage.setItem(saoSeenKey(t,i),JSON.stringify(seen2))}catch(e){}
  return {pick,canFresh:tr.qs.some(q=>q.params&&Object.keys(q.params).length)||all.some(k=>!seen2.includes(k))}}
// Học lại trạm (thầy chốt 02/12/2026): trạm chưa qua mà đã trượt từ 2 lượt, vào từ bản đồ thì học lại phần chat từ đầu
// (mode 'lai'), trừ khi em đã bắt đầu học lại sau lần trượt gần nhất (P.hlt[mã|i] = số lượt trượt lúc bắt đầu học lại): khi đó học tiếp.
const canHocLaiTram=(t,i)=>{if(GV()||quaOf(t,i))return false;const k=key(t,i),f=(P.fails&&P.fails[k])||0;return f>=2&&((P.hlt&&P.hlt[k])||0)<f};
/* Lý thuyết bậc thang (thầy chốt 06/12/2026, PR #134): bài có file hoc-cung-cherry/ly-thuyet/<mã bài>.js thì phần học của trạm chạy
   bộ máy client/bac-thang.js (public/bac-thang.js, tải khi cần), nội dung public/ly/<mã>.json; học xong vào câu lấy sao như cũ (mode 'sao').
   LY_CO do scripts/build-app.mjs điền: {mã bài: {v: mã băm, t: [trạm có bài mới, đếm từ 0], hs: học sinh thấy}}. hs false: chỉ thầy thấy.
   Tải lỗi thì chạy phần học kiểu cũ (mode 'cu'). */
const LY_CO=/*@@LY@@*/{},LY_D={};let BT_P=null;
const LUOT_XP=5; // XP mỗi lượt lý thuyết xong lần đầu (lượt ngắn, 07/12/2026)
const lyCo=(t,i)=>{const c=LY_CO[t.chuong||ALIAS[t.id]];return !!(c&&c.t.indexOf(i)>=0&&(c.hs||GV()))};
function loadBT(){if(window.__btOK)return Promise.resolve();
  return BT_P||(BT_P=fetch('/bac-thang.js?v=@@BTV@@').then(r=>{if(!r.ok)throw new Error('Chưa tải được');return r.text()}).then(src=>{eval(src+'\n//# sourceURL=bac-thang.js')}).catch(e=>{BT_P=null;throw e}))}
function batLy(t,i){const ma=t.chuong||ALIAS[t.id],c=LY_CO[ma],body=$('#thBody'),L=lessonOf(t);
  body._lectureDispose?.();body.classList.remove('lstep-host');body.classList.add('chat-host');thT=null;curT=t;show('theory');
  body.innerHTML='<p style="text-align:center;padding:40px 0;color:#5b7077">Đang tải bài…</p>';
  Promise.all([loadBT(),LY_D[ma]||(LY_D[ma]=fetch('/ly/'+ma+'.json?v='+c.v).then(r=>{if(!r.ok)throw new Error('Chưa tải được');return r.json()}))])
    .then(([,d])=>{const h=bacThang(body,{tram:d.trams[i+1],bai:ma,i,kick:`${soBai(L)?soBai(L)+' · ':''}Trạm ${i+1}/${nMan(t)}`,ten:GV()?'An':ACC&&ACC.name,acc:ACC&&ACC.id,gv:GV(),
      // Lượt ngắn (thầy duyệt làm thử 07/12/2026): P.btl[trạm] = số lượt đã xong (vào lại học tiếp), P.btx[trạm] = số lượt cao nhất đã
      // xong (XP chỉ cộng lần đầu xong mỗi lượt, học lại không cộng nữa). Thầy: không cộng XP, vẫn hiện để xem thử.
      luot:(P.btl&&P.btl[key(t,i)])||0,
      onLuot:k=>{const kk=key(t,i);P.btl=P.btl||{};P.btx=P.btx||{};P.btl[kk]=k;let xp=0;
        if(k>(P.btx[kk]||0)){P.btx[kk]=k;xp=LUOT_XP;if(!GV())addXP(xp)}save();return xp},
      onHocLai:()=>{P.btl=P.btl||{};P.btl[key(t,i)]=0;save();batLy(t,i)},
      onClose:()=>{sfx.tap();journey()},onXong:()=>startTram(t,i,'sao')});body._lectureDispose=()=>{h.huy();body._lectureDispose=null}})
    .catch(()=>{LY_D[ma]=null;startTram(t,i,'cu')})}
/* Lượt câu lấy sao đang làm dở (sửa 08/12/2026: học sinh Android bấm Back/tắt app giữa lúc làm thì mất bài).
   Bộ câu đã sinh số của lượt lưu trên máy (ltt-saodo:…); mở lại trạm thì dùng lại đúng bộ câu đó, client/chat.js giữ các câu
   đã trả lời (cùng saoId). Chấm xong lượt (saoDone) hoặc "Học lại trạm" (lai) thì xoá, lượt sau bốc câu mới như cũ.
   Thầy (GV) không lưu. raw (câu gốc để sinh câu tương tự) không lưu, lấy lại từ tr.qs. */
const saoDoKey=(t,i)=>'ltt-saodo:'+(ACC&&ACC.id||'gv')+':'+t.id+':'+i;
function saoLuot(t,i,moi){const tr=t.trams[i],k=saoDoKey(t,i),meta={tid:t.id,level:0,title:t.title};
  if(moi||GV())store.del(k);
  else{const d=store.get(k,null);
    if(d&&d.q&&d.q.length&&d.q.every((q,j)=>(j=tr.qs[d.pick[j]])&&j.key===q.key))
      return {S:{canFresh:d.cf},saoId:d.id,qs:d.q.map((q,j)=>(j=tr.qs[d.pick[j]],{...q,raw:j.params?j:null}))}}
  const S=saoPick(t,i),saoId=GV()?'':Math.random().toString(36).slice(2);let qs=[];try{qs=S.pick.map(p=>inst(tr.qs[p],meta))}catch(e){}
  if(saoId)store.set(k,{id:saoId,pick:S.pick,cf:S.canFresh,q:qs.map(({raw,...q})=>q)});
  return {S,qs,saoId}}
function startTram(t,i,mode=false){const tr=t.trams[i],L=lessonOf(t),body=$('#thBody'),n=nMan(t),t0=Date.now();
  if(tr.luyen){curT=t;return startLevel(i)} // trạm luyện: chỉ câu hỏi, chạy ở màn câu hỏi (client/app.js startLevel)
  if(mode==='cu')mode=false;else if(mode!=='sao'&&lyCo(t,i))return batLy(t,i);
  if(mode===false&&canHocLaiTram(t,i))mode='lai';
  if(mode==='lai'&&!GV()){P.hlt=P.hlt||{};P.hlt[key(t,i)]=(P.fails&&P.fails[key(t,i)])||0;save()}
  body._lectureDispose?.();body.classList.remove('lstep-host');body.classList.add('chat-host');thT=null;curT=t;show('theory');if(GV())gvSuaNut(t,i);
  const {S,qs,saoId}=saoLuot(t,i,mode==='lai');
  G={mode:'man',qs,t,i,k:0,miss:0,score:0,combo:0,hu:0,htot:0}; // recordQ đọc G.mode
  let go=null,retryGo=null; // nút chính (finish) và nút phụ (retry) của màn kết trạm
  // Tải trước (client/tai-truoc.js): màn giới thiệu chờ tải xong trạm này (mọi màn, câu lấy sao đã sinh số) mới cho Bắt đầu;
  // không có màn giới thiệu (chat kiểu cũ, đang học dở, "Làm lại lấy 3 sao") thì tải ngầm, không chặn. Trạm kế tải ngầm sau đó.
  const TN=nguonTram(t,i,qs.map(({raw,...q})=>q));
  // Xong phần trạm này thì tải ngầm phần trạm kế: hình, ảnh (taiNgam) và hình mẫu có thao tác (client/hinh-mau-bang.js)
  const chuanBi=btn=>choNut(btn,TN.chinh,btn?{}:{han:0}).then(()=>{if(TN.ke.length)taiNgam(TN.ke,1500,true);if(t.trams[i+1])taiHinhMau(hmCan(t.trams[i+1].chat)).catch(()=>{})});
  renderChatInApp(body,{id:t.id+'~tram'+i,title:tr.name,chat:tr.chat},{title:`${soBai(L)?soBai(L)+' · ':''}Trạm ${i+1}/${n}`,sao:qs,saoId,startAtSao:mode==='sao',fresh:mode==='lai',buoc:manBuoc(t),
    intro:manBuoc(t)?chatIntro(t.trams,i,L,mode):null, // màn giới thiệu bài (trạm 1) / trạm (trạm 2+), không có khi "Làm lại lấy 3 sao"
    chuanBi,
    // "Cần nhớ" (thầy chốt 01/12/2026): kĩ năng nền ở trạm cũ, mở Ôn nhanh; sai hết thì vào danh sách cần học lại (P.hl)
    cannho:tr.cannho||[],cannhoTram:cnTram,
    canHocLai:(ma,nhan)=>{if(GV())return;P.hl=P.hl||{};const o=cnTram(ma);P.hl[ma]={nhan,bai:o&&o.bai||'',at:vnDay()};save()},
    daOn:ma=>{if(P.hl&&P.hl[ma]){delete P.hl[ma];save()}},
    onHocLai:ma=>hocLaiCN(ma,()=>startTram(t,i)),
    onClose:()=>{sfx.tap();journey()},
    // bấm Kiểm tra quá nhanh (client/chat.js SAO_NHANH_MS): đếm theo trạm để thầy thấy ở Theo dõi
    onNhanh:()=>{if(GV())return;P.nh=P.nh||{};const k=key(t,i);P.nh[k]=(P.nh[k]||0)+1;save()},
    onSaoAnswer:(q,ok)=>{G={mode:'man',qs,t,i,k:0,miss:0,score:0,combo:0,hu:0,htot:0};recordQ(q,ok);ok?(sfx.dung(),window.quaDung&&quaDung(q)):(sfx.sai(),window.quaSai&&quaSai(),navigator.vibrate&&navigator.vibrate(120))},
    // câu tương tự cho lần làm thứ hai (câu không có tham số thì chat cho làm lại chính câu đó, gạch đáp án đã chọn sai)
    variant:q=>{try{return q.raw?inst(q.raw,{tid:t.id,level:0,title:t.title}):q}catch(e){return q}},
    /* Thang sao (thầy chốt 02/12/2026, chống bấm bừa; thay thang 30/11): chỉ tính câu đúng ngay lần đầu (saoThang).
       Lần làm lại sau lời nhắc vẫn có để em học, không tính sao. Chưa đủ ★: chưa qua, nút chính là "Làm lượt mới" (câu khác/số khác);
       mỗi lượt chưa qua cộng P.fails, từ lượt thứ 3 thầy thấy em trong "Em cần giúp". Rương bài cần mọi trạm ≥ 1 sao. res: [{ok, fixed}]. */
    saoDone:res=>{store.del(saoDoKey(t,i));const nOk=res.filter(r=>r.ok).length,sec=Math.round((Date.now()-t0)/1000),k=key(t,i);
      const st=saoThang(nOk,res.length),mb=manBuoc(t),gc0=P.gc||0;
      let lan=0;const daQua=quaOf(t,i); // đã qua từ trước (sao cũ, thầy mở hộ): lượt này chưa đạt vẫn đi tiếp được
      if(st)passLevel(t,i,true,st,100*nOk,sec,true,mb); // màn theo bước: âm mừng do màn tổng kết phát (to hơn khi 3 sao)
      else{passLevel(t,i,false,0,0,sec,true);if(!GV()&&!daQua){P.fails=P.fails||{};lan=P.fails[k]=(P.fails[k]||0)+1;save();syncMine()}}
      const chest=tramChest(t);if(chest){if(!mb)sfx.vang();confetti(160,.3)}
      const qua=st>0||daQua;
      // Hết bài (trạm cuối) thì về bản đồ để em tự chọn bài tiếp theo, không nối thẳng sang bài kế (thầy chốt 02/12/2026)
      // Chưa qua (thầy chốt 02/12/2026): lần 1 nút chính "Làm lượt mới", nút phụ "Học lại trạm"; từ lần 2 đổi chỗ hai nút:
      // học lại phần chat từ đầu rồi mới làm lượt câu lấy sao tiếp theo. Lần 3 thầy đã thấy em trong "Em cần giúp".
      const hocLai=!qua&&lan>=2,luot=()=>startTram(t,i,'sao'),lai=()=>startTram(t,i,'lai');
      go=!qua?(hocLai?lai:luot):i+1<n?()=>startTram(t,i+1):()=>journey();
      retryGo=!qua?(hocLai?luot:lai):luot;
      const say=st===3?'Hoàn hảo, \\ten!':st===2?'Giỏi lắm, \\ten!':st===1?'Qua trạm rồi, \\ten!':daQua?'Lượt này chưa đạt, \\ten. Ôn lại thẻ nhé!':
        lan>=3?'Trạm này khó, tớ đã báo thầy rồi. Mình học lại cùng nhau nhé, \\ten!':hocLai?'Mình học lại trạm này cùng nhau nhé, \\ten!':'Chưa qua trạm, \\ten. Ôn lại thẻ rồi làm lượt mới nhé!';
      // Chưa qua: nhắc lại ý chính của trạm ngay trong chat (chỉ xem).
      // Màn theo bước chỉ nhắc thẻ chính (lưu ý xem ở nút Xem thẻ) để màn kết trạm không phải cuộn (01/12/2026)
      const recap=st?'':(tr.chat.parts[0]?.screens||[]).filter(s=>s.type==='read'&&(!manBuoc(t)||THE_CHINH.includes(s.kind))).map(s=>`<div class="chat-knowledge"><h2>${tex(s.title||'')}</h2><div>${tex(s.body||'')}</div></div>`).join('');
      return {say,html:(st?`<div class="bigstars">${[1,2,3].map(x=>star(x<=st)).join('')}</div>`:'')+ // chưa qua: không hiện ba sao trống
          (chest?`<div class="tramchest">${chestSVG(true,56)}<p><b>Mở rương ${soBai(L)||'bài'}!</b> +${CV.ruong} ${cvIco(18)}</p></div>`:''),
        after:recap,
        label:!qua?(hocLai?'Học lại trạm':'Làm lượt mới'):i+1<n?`Trạm ${i+2} ›`:'Về bản đồ',
        retry:!qua?(hocLai?'Làm lượt mới':'Học lại trạm'):st&&st<3&&S.canFresh?'Làm lại lấy 3 sao':'',ket:mb?tramKet(t,i,st,(P.gc||0)-gc0,chest):null}},
    retry:()=>{sfx.tap();(retryGo||(()=>startTram(t,i,'sao')))()},
    finish:()=>{sfx.tap();(go||journey)()}})}
/* Dữ liệu màn tổng kết trạm (màn theo bước, client/chat.js showKet; thầy góp 01/12/2026). Chỉ đọc kết quả đã chấm:
   sao lần này, Quả Cherry vàng vừa nhận (chênh P.gc trước/sau khi chấm, gồm cả rương), tiêu đề thẻ chính, chấm tiến độ bài.
   Trạm cuối: thêm tổng sao cả bài và rương (nếu vừa mở). */
function tramKet(t,i,st,cv,chest){const L=lessonOf(t),n=nMan(t),tr=t.trams[i],last=i+1>=n;
  const tong=t.trams.reduce((s,_,k)=>s+(bestOf(t,k)||0),0);
  return {st,kick:`${st?'Hoàn thành ':''}Trạm ${i+1}/${n} · ${tr.name}`,
    sao:st?[1,2,3].map(x=>star(x<=st)).join(''):'',
    qua:(cv>0?`<span class="mb-kcv">+${cv} ${cvIco(22)} <small>Quả Cherry vàng</small></span>`:'')+
      (chest?`<span class="mb-kchest">${chestSVG(true,44)}<b>Mở rương ${soBai(L)||'bài'}!</b></span>`:''),
    hoc:chatKetHoc(tr),mini:tramMini(t,i,st),dots:t.trams.map((_,k)=>bestOf(t,k)>0?'on':quaOf(t,k)?'weak':''),cur:i,
    dotsLabel:`${topicPassed(t)}/${n} trạm`+(last?` · cả bài ${tong}/${3*n} sao`:''),homeLabel:'Về bản đồ'}}
/* Bản đồ mini ở màn tổng kết trạm (thầy cho làm thử 03/12/2026): đường đi qua các trạm của bài, rương cuối đường.
   Trạm vừa qua bật lên (mm-just), đoạn đường tới trạm kế sáng dần (mm-new), trạm kế nhấp nháy chờ (mm-next).
   Hiệu ứng chỉ transform/opacity (máy cũ phải mượt). Dòng dưới: trạm kế tiếp tên gì, hoặc cả bài được bao nhiêu sao. */
function tramMini(t,i,st){const n=nMan(t),W=320,x0=26,dx=(W-2*x0)/n,Y=k=>k%2?54:30,X=k=>x0+k*dx;
  const done=k=>k<n?quaOf(t,k):topicDone(t),just=st>0?i:-1,nx=st>0?(i+1<n?i+1:-1):i,tong=t.trams.reduce((s,_,k)=>s+(bestOf(t,k)||0),0);
  let h='';
  for(let k=0;k<n;k++){const a=X(k),b=X(k+1),ya=Y(k),yb=Y(k+1),d=`M${a} ${ya}C${a+dx/2} ${ya} ${b-dx/2} ${yb} ${b} ${yb}`;
    h+=`<path d="${d}" class="mm-road"/>`;if(done(k))h+=`<path d="${d}" class="mm-lit${k===just?' mm-new':''}"/>`}
  for(let k=0;k<n;k++){const x=X(k),y=Y(k),b=bestOf(t,k)||0,c=k===just?' mm-just':k===nx?' mm-next':'';
    const cls=b>0?'on':done(k)?'weak':k===i?'cur':'';
    h+=`<g class="mm-st ${cls}${c}">${k===nx?`<circle class="mm-ring" cx="${x}" cy="${y}" r="15"/>`:''}<g class="mm-n"><circle cx="${x}" cy="${y}" r="14"/><text x="${x}" y="${y+5}">${k+1}</text></g>`;
    if(b>0)for(let j=0;j<3;j++)h+=`<g transform="translate(${x-13+j*13} ${y+(y<40?-27:21)}) scale(.42)"><path class="mm-s${j<b?' on':''}" style="animation-delay:${(k===just?.75:0)+j*.12}s" d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></g>`;
    h+='</g>'}
  const cx=X(n),cy=Y(n),mo=topicDone(t);
  h+=`<g class="mm-chest${mo?' on':''}${just===n-1?' mm-just':''}"><g class="mm-n">${chestSVG(mo,34).replace('<svg ',`<svg x="${cx-17}" y="${cy-17}" `)}</g></g>`;
  const cap=st>0&&i+1<n?`<b>Tiếp theo:</b> Trạm ${i+2} · ${esc(t.trams[i+1].name)}`:st>0?`<b>Xong cả bài!</b> ${tong}/${3*n} sao`:`Qua trạm ${i+1} để đi tiếp nhé!`;
  return `<div class="mm" role="img" aria-label="${topicPassed(t)}/${n} trạm"><svg viewBox="0 0 ${W} 88" class="mm-svg">${h}</svg><p class="mm-cap">${cap}</p></div>`}
// Rương bài: lần đầu qua hết các trạm thì mở, cộng XP. Trả về số XP vừa nhận (0 nếu chưa mở hoặc đã mở trước đó).
function tramChest(t){if(GV()||!topicDone(t))return 0;P.tch=P.tch||{};if(P.tch[t.id])return 0;
  P.tch[t.id]=vnDay();addXP(TRAM_CHEST_XP);addCV(CV.ruong);save();syncMine();return TRAM_CHEST_XP}
