// Xem lại bài làm Thi đấu và câu Thi đấu đã lưu (tách khỏi client/app.js 04/12/2026 cho app nhẹ).
// scripts/build-app.mjs gói thành public/xem-lai.js; client/app.js loadXL() tải rồi chạy bằng eval trong khối mã của app
// (thấy mọi biến của app), các hàm cấp ngoài cùng được gắn lên window. Gọi từ app: rankReview() → rvXem(), viewSaved → xemTd.
// TẠM ẨN ĐÁP ÁN (thầy chốt 16/12/2026): học sinh xem lại chỉ thấy câu mình đúng hay sai, không thấy đáp án, lời giải
// (tránh chép cho bạn). Giáo viên vẫn xem. Muốn mở lại cho học sinh: đổi TD_AN_DA thành false rồi dựng lại app.
const TD_AN_DA=true,moDA=m=>!!m&&(!TD_AN_DA||!!(ACC&&ACC.teacher));
// Đáp án đúng và lời giải (chỉ gọi sau khi nộp; Đấu 1–1 sau khi cả hai nộp)
function rightAnsHTML(q){let a='';
  if(q.type==='ex'){const i=(q.opts||[]).findIndex(o=>o.ok);a=i>=0?`<b>${'ABCDEF'[i]}.</b> ${tex(q.opts[i].t)}`:''}
  else if(q.type==='extf')a=(q.items||[]).map((it,i)=>`<b>${'abcdef'[i]}) ${it.ok?'Đúng':'Sai'}</b>`).join(' &nbsp; ');
  else if(q.type==='exfb')a=`<b>${tex(String((q.ans||[])[0]??''))}</b>`;
  else if(q.type==='exmatch')a=(q.pairs||[]).map(p=>`${tex(p[0])} ⟶ ${tex(p[1])}`).join('<br>');
  return `<div class="loi"><b>Đáp án đúng:</b> ${a}${q.sol?`<div style="margin-top:6px"><b>Lời giải:</b> ${tex(noiCT(q.sol))}</div>`:''}</div>`}
let rvOnlyWrong=false;
// Phần em đã trả lời, không lộ đáp án: trắc nghiệm hiện các phương án và tô phương án em chọn; dạng khác hiện câu trả lời của em
function myAnsHTML(q,ans){if(ans==null)return '<div class="va">Em chưa trả lời câu này.</div>';
  if(q.type==='ex')return (q.opts||[]).map((o,i)=>`<div class="va${o.t===ans?' me':''}">${'ABCDEF'[i]}. ${tex(o.t)}${o.t===ans?' <b>← em chọn</b>':''}</div>`).join('');
  if(q.type==='extf'){const a=String(ans).split('; ');return (q.items||[]).map((o,i)=>`<div class="va">${'abcdef'[i]}) ${tex(o.t)} — em chọn <b>${esc((a[i]||'').replace(/^[a-f]\) /,''))}</b></div>`).join('')}
  if(q.type==='exfb')return `<div class="va me">Em ghi: <b>${tex(String(ans))}</b></div>`;
  return `<div class="va me">Em trả lời: ${String(ans).split('; ').map(x=>tex(x)).join('<br>')}</div>`}
const okMark=x=>x.ok?'<b class="y">✅ Đúng</b>':x.part?'<b class="n">❌ Đúng một phần</b>':x.ans==null?'<b class="n">❌ Chưa làm</b>':'<b class="n">❌ Sai</b>';
async function rvXem(){const L=rankLast();if(!L)return ranked();redoRv=true;show('redo');
  if(L.phong&&!L.mo){$('#redoBody').innerHTML='<div class="empty"><p>Đang mở bài làm…</p></div>'; // Đấu 1–1: hỏi phòng xem bạn đã nộp chưa
    try{const s=await api((L.lop?'/api/phong-lop?id=':'/api/phong?id=')+encodeURIComponent(L.phong)); /* phòng lớp: cả lớp đã nộp */if(s&&(s.tt==='xong'||s.tt==='mat')){rankMo(L.phong);L.mo=true}}catch(e){}
    if(!redoRv||!$('#redo').classList.contains('on'))return}
  const nOk=L.log.filter(x=>x.ok).length,nCu=L.log.filter(x=>x.cu).length;
  const no=({x,i})=>x.q._no||i+1,rows=L.log.map((x,i)=>({x,i})).sort((a,b)=>no(a)-no(b)).filter(({x})=>!rvOnlyWrong||!x.ok); // số câu như thanh số câu trong trận (qNav)
  $('#redoBody').innerHTML=`<div class="phead" style="--c:#7c5cff;--d:#5a3fd6"><b>Xem lại bài làm</b><span>${esc(L.name)} · ${new Date(L.at).toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})} · ${nOk}/${L.log.length} câu đúng.${nCu?` ${nCu} câu đã gặp trước đây, không tính điểm.`:''} ${moDA(L.mo)?'Xem đáp án và lời giải từng câu; vẫn chưa hiểu thì lưu câu rồi bấm Hỏi thầy.':TD_AN_DA?'Chưa hiểu câu nào thì lưu câu rồi bấm Hỏi thầy.':(L.lop?'Đáp án hiện khi cả lớp đã nộp bài.':'Đáp án hiện khi bạn đấu cùng cũng đã nộp bài.')}</span></div>
   <div class="seg"><button data-rw="0" class="${rvOnlyWrong?'':'on'}">Tất cả (${L.log.length})</button><button data-rw="1" class="${rvOnlyWrong?'on':''}">Chỉ câu sai (${L.log.length-nOk})</button></div>
   ${rows.length?rows.map(({x,i})=>`<div class="tbox rvq"><div class="row2"><b>Câu ${no({x,i})}</b>${okMark(x)}</div><span class="tag tt">${esc(x.q.title||'')}</span>${x.cu?' <span class="tag">Đã gặp · không tính điểm</span>':''}
     <div class="stem">${tex(noiCT(x.q.stem))}</div><div class="vans">${myAnsHTML(x.q,x.ans)}</div>${moDA(L.mo)?rightAnsHTML(x.q):''}
     <div class="srow"><button class="btn alt sv" data-rs="${i}">${bookmark(tdSaved(x.q))} ${tdSaved(x.q)?'Đã lưu':'Lưu câu này'}</button></div></div>`).join('')
     :'<div class="empty"><p>Em đúng hết, không có câu sai nào. Giỏi lắm!</p></div>'}
   <button class="btn" id="rvB">Về thi đấu</button>`;
  typeset($('#redoBody'));
  $$('#redoBody [data-rw]').forEach(b=>b.onclick=()=>{sfx.tap();rvOnlyWrong=b.dataset.rw==='1';rvXem()});
  $$('#redoBody [data-rs]').forEach(b=>b.onclick=()=>{sfx.tap();const x=L.log[+b.dataset.rs];tdToggle(x,L.mo);b.innerHTML=bookmark(tdSaved(x.q))+' '+(tdSaved(x.q)?'Đã lưu':'Lưu câu này')});
  $('#rvB').onclick=()=>{sfx.tap();ranked()}}
// Câu Thi đấu đã lưu: giữ cả câu (để gửi thầy khi Hỏi thầy); hiện đáp án, lời giải nếu lúc lưu đã được xem (mo).
const tdEntry=q=>Object.entries(P.saved||{}).find(([,s])=>s.td&&s.k===q.key&&s.q.stem===q.stem);
const tdSaved=q=>!!tdEntry(q);
function tdToggle(x,mo){const ex=tdEntry(x.q);if(ex){delete P.saved[ex[0]];save();syncMine();return}
  if(Object.keys(P.saved||{}).length>=60)return toast('Đã lưu tối đa 60 câu. Em bỏ bớt câu cũ nhé.');
  P.saved[(x.q.key||'q')+'-'+Date.now().toString(36)]={k:x.q.key,title:x.q.title||'',q:x.q,td:1,...(mo?{mo:1}:{}),ok:x.ok,part:x.part,ans:x.ans,at:new Date().toISOString()};
  save();syncMine();toast(`${bookmark(true)}<span>Đã lưu vào <b>Làm lại câu sai › Đã lưu</b>. Mở câu đó để bấm <b>Hỏi thầy</b>.</span>`)}
function xemTd(id){const s=P.saved[id];if(!s)return;
  overlay(`<div class="viewq"><span class="tag tt">Thi đấu · ${esc(s.title)}</span><div class="row2" style="margin-top:6px"><span></span>${okMark(s)}</div><div class="stem">${tex(noiCT(s.q.stem))}</div><div class="vans">${myAnsHTML(s.q,s.ans)}</div>${moDA(s.mo)?rightAnsHTML(s.q):''}
    <p class="tnote">${s.asked?'Em đã hỏi thầy câu này, thầy sẽ chữa trên lớp.':'Chưa hiểu thì bấm <b>Hỏi thầy</b>, thầy sẽ giải thích.'}</p>
    ${s.asked?'':`<textarea class="name ta" id="hqN" maxlength="300" placeholder="Em vướng ở đâu? (không bắt buộc)"></textarea>`}</div>
    ${s.asked?'':'<button class="btn" id="hqS">Hỏi thầy</button>'}<button class="btn alt" id="vD">Bỏ lưu</button><button class="btn alt" id="vC">Đóng</button>`);
  $('#vC').onclick=closeOvl;$('#vD').onclick=()=>{delete P.saved[id];save();syncMine();closeOvl();redo()};
  $('#hqS')&&($('#hqS').onclick=async()=>{const b=$('#hqS');if(b.disabled)return;sfx.tap();b.disabled=true;b.textContent='Đang gửi…';
    const {raw,...q}=s.q,snap={...q,my:s.ans,ok:s.ok,thidau:1}; // my: câu trả lời của em (ans là đáp số đúng của câu điền số)
    try{await DB.collection('reports').doc().set({tid:q.tid,qkey:q.key,kind:'khac',hoi:true,note:$('#hqN').value,snap});s.asked=new Date().toISOString();save();syncMine();closeOvl();sfx.ok();toast('Đã gửi câu hỏi cho thầy. Thầy sẽ giải thích cho em!');redo()}
    catch(e){b.disabled=false;b.textContent='Hỏi thầy';toast(esc(e.message||'Chưa gửi được, em thử lại.'))}})}
