/* ---------- Bài tập cuối chương (thầy chốt 02/12/2026) ----------
   Một ô cuối mỗi chương, luôn mở. App tự phân loại, học sinh không phải chọn:
   - em đã qua mọi trạm của chương → bài là ÔN TẬP;
   - em còn trạm chưa qua → bài là HỌC VƯỢT: làm đạt thì các trạm chưa qua được tính là đã qua (P.vuot[mã bài|i]),
     bài sau, chương sau mở ra; không được sao, không mở rương (vẫn có lý do quay lại học từng trạm).
   Đề: mỗi trạm của chương (bài và Luyện tập chung) một câu lấy sao, ưu tiên câu có tham số (mỗi lần làm ra số khác).
   Đạt: đúng từ 80% số câu và bài nào cũng đúng ít nhất một nửa. Mỗi ngày làm tối đa 2 lần.
   Câu hỏi lấy từ bài đã soạn, thầy không phải soạn thêm. Kết quả lưu P.cc[k8-c1] = {ngay, lan, pc, ok, vuot}. */
const CC_DAT=0.8,CC_LUOT_NGAY=2;
const ccKey=(k,n)=>`k${k}-c${n}`;
// Các trạm của chương n: bài và Luyện tập chung có trạm, có câu (đọc tóm tắt máy chủ, chưa phải đọc bài)
function ccTrams(k,n){const out=[];for(const x of mapItems(k)){if(!x.t||!x.L||!x.L.ch||x.L.ch.n!==n||!hasTram(x.t)||!hasQ(x.t))continue;for(let i=0;i<nMan(x.t);i++)out.push({t:x.t,i,L:x.L})}return out}
const ccCo=(k,n)=>ccTrams(k,n).length>0;
function ccTT(k,n){const ds=ccTrams(k,n),chua=ds.filter(x=>!quaOf(x.t,x.i)),r=(P&&P.cc&&P.cc[ccKey(k,n)])||{},hn=r.ngay===vnDay()?r.lan||0:0;
  return {ds,chua,vuot:chua.length>0,r,hn,het:!GV()&&hn>=CC_LUOT_NGAY}}
const ccTen=x=>(x.L.lt?x.L.title:(soBai(x.L)||x.L.title))+' · Trạm '+(x.i+1);
function ccMo(n){const k=curK,S=ccTT(k,n),ch=(chapsOf(k).find(c=>c.ch&&c.ch.n===n)||{}).ch||{title:''};
  overlay(`<p style="margin:0">${ch.n?esc(chLab(ch)):''}</p><div class="num">ÔT</div><h2 style="font-size:26px">${ch.moi?'Ôn tập cuối chủ đề':'Bài tập cuối chương'}</h2>
    <p>${S.vuot?`<b>Học vượt.</b> Em còn ${S.chua.length} trạm chưa qua. Đúng từ ${Math.round(CC_DAT*100)}% và bài nào cũng đúng ít nhất một nửa thì các trạm ấy được mở.`:'<b>Ôn tập.</b> Em đã qua mọi trạm của chương. Làm để ôn lại cả chương nhé!'}</p>
    <p style="font-size:14px">${S.ds.length} câu, mỗi trạm một câu, không có gợi ý.${S.r.pc!=null?` Lần trước: ${S.r.pc}%.`:''}</p>
    ${S.het?'<p class="tnote">Hôm nay em đã làm 2 lần. Mai quay lại nhé!</p>':''}
    <button class="btn" id="ccGo"${S.het?' disabled':''}>Bắt đầu</button><button class="btn alt" id="ccX">Để sau</button>`);
  $('#ccGo').onclick=()=>{sfx.tap();closeOvl();ccStart(k,n)};$('#ccX').onclick=()=>{sfx.tap();closeOvl()}}
function ccStart(k,n){const S=ccTT(k,n);if(S.het||!S.ds.length)return;
  const coTS=q=>!!(q.params&&Object.keys(q.params).length);let items=[];
  try{items=S.ds.map(x=>{const qs=x.t.trams[x.i].qs,ts=qs.filter(coTS),q=(ts.length?ts:qs)[Math.random()*(ts.length||qs.length)|0];
    return inst(q,{tid:x.t.id,level:0,title:x.t.title,_cc:{tid:x.t.id,i:x.i,ten:ccTen(x),bai:x.L.id||x.t.id}})})}catch(e){return msgBox('Câu hỏi lỗi',esc(e.message))}
  if(!GV()){P.cc=P.cc||{};const key=ccKey(k,n),r=P.cc[key]||{};P.cc[key]={...r,ngay:vnDay(),lan:(r.ngay===vnDay()?r.lan||0:0)+1};save()}
  newG('cc',items,{ccK:k,ccN:n,vuot:S.vuot}); /* không dùng tên k: G.k là số thứ tự câu */hud();show('play');renderQ()}
// Chấm: qs[i] = {_ok, _cc:{bai, ten}}. Đạt khi đúng từ 80% và bài nào cũng đúng ít nhất một nửa.
function ccCham(qs){const N=qs.length,nOk=qs.filter(q=>q._ok).length,bai={};
  qs.forEach(q=>{const b=bai[q._cc.bai]||(bai[q._cc.bai]={n:0,ok:0,ten:q._cc.ten.split(' · Trạm')[0]});b.n++;if(q._ok)b.ok++});
  const deuBai=Object.values(bai).every(b=>b.ok*2>=b.n);
  return {N,nOk,pc:N?Math.round(nOk/N*100):0,bai,deuBai,dat:N>0&&nOk>=CC_DAT*N&&deuBai}}
// Chấm cả bài (gọi từ finish() trong client/app.js)
function ccKet(tm){const k=G.ccK,n=G.ccN,qs=G.qs,{N,nOk,pc,bai,deuBai,dat}=ccCham(qs),key=ccKey(k,n),S=ccTT(k,n);
  let mo=0;
  if(!GV()){P.cc=P.cc||{};const r=P.cc[key]||{};P.cc[key]={...r,pc,ok:!!(r.ok||dat)};
    if(dat&&S.chua.length){P.vuot=P.vuot||{};for(const x of S.chua){P.vuot[key_(x)]=vnDay();mo++}P.cc[key].vuot=vnDay()}
    bumpStreak();save();syncMine();checkAch()}
  if(dat){sfx.win();confetti(120,.3)}
  const sai=qs.filter(q=>!q._ok).map(q=>q._cc.ten);
  overlay(`<h2>${dat?(mo?(TEN[curK]?'Vượt chủ đề!':'Vượt chương!'):'Ôn tập tốt lắm!'):'Chưa đạt rồi'}</h2><p>${esc(chLab(chOf(curK,n)))}</p>
    <div class="stat"><div><b>${pc}%</b>đúng</div><div><b>${nOk}/${N}</b>câu</div>${tm}</div>
    ${dat&&mo?`<p>Em đã mở <b>${mo} trạm</b> chưa học. Muốn lấy sao thì quay lại học từng trạm nhé.</p>`:''}
    ${!dat?`<p style="font-size:14px">Cần đúng từ ${Math.round(CC_DAT*100)}% và bài nào cũng đúng ít nhất một nửa.${!deuBai?' Bài còn yếu: '+Object.values(bai).filter(b=>b.ok*2<b.n).map(b=>esc(b.ten)).join(', ')+'.':''}</p>`:''}
    ${sai.length?`<p class="tnote">Trạm nên học lại: ${sai.slice(0,6).map(esc).join('; ')}${sai.length>6?'…':''}</p>`:''}
    <p style="font-size:14px">Câu sai đã vào <b>Làm lại câu sai</b>.</p><button class="btn" id="ccOk">Về bản đồ</button>`);
  $('#ccOk').onclick=()=>{sfx.tap();closeOvl();journey()}}
const key_=x=>key(x.t,x.i);
