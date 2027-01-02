// Công cụ giáo viên: tách khỏi client/app.js (02/12/2026) để máy học sinh không phải tải.
// Chạy BÊN TRONG khối mã của app (xem loadGV trong client/app.js): dùng thẳng $, TOPICS, GV()… của app.
// Cuối file, scripts/build-app.mjs tự thêm dòng gắn các hàm lên window.
/* ---------- Dán bài mới (giáo viên): tạo chủ đề nháp cho bài chưa có câu hỏi ---------- */
// Nhận LaTeX do Gemini/Claude soạn; bỏ dấu ``` và các dòng %%% của file ngân hàng; thiếu \chude thì lấy tên bài SGK.
const cleanPaste=v=>String(v||'').replace(/\r/g,'').split('\n').filter(l=>!/^\s*```/.test(l)&&!/^\s*%%%/.test(l)).join('\n').trim();
function pasteNew(L){const k=curK,name=L.lt?lessonName(L):L.title;
  overlay(`<h2 style="font-size:24px">Dán bài mới</h2><p class="tnote">${esc(lessonName(L))} · Khối ${k}<br>Dán toàn bộ LaTeX của bài (lý thuyết và câu hỏi). Bài mới ở trạng thái <b>Nháp</b>; hình TikZ tự hiện sau khoảng 15 phút (muốn nhanh: bấm <b>Dịch hình ngay</b> trong Ngân hàng câu hỏi).</p>
    <textarea class="code" id="pn" spellcheck="false" placeholder="\\chude{${esc(name)}}"></textarea><div id="pnErr"></div>
    <button class="btn" id="pnS">Kiểm tra và tạo bài nháp</button><button class="btn alt" id="pnC">Hủy</button>`);
  $('#pnC').onclick=closeOvl;
  $('#pnS').onclick=async()=>{let text=cleanPaste($('#pn').value);const er=m=>{$('#pnErr').innerHTML=`<div class="err">${m}</div>`};
    if(!text)return er('Thầy dán nội dung bài vào ô trên.');
    if(!/\\chude\s*\{/.test(text))text=`\\chude{${name.replace(/[{}\\]/g,'')}}\n\n`+text;
    const P=parseTopic(text);if(P.errors.length)return er(P.errors.map(esc).join('<br>'));
    const nq=P.levels.reduce((s,l)=>s+l.qs.length,0);if(!nq&&!P.theory&&!P.chat)return er('Chưa thấy câu hỏi hay lý thuyết nào trong nội dung đã dán.');
    if(TOPICS.some(t=>t.khoi===k&&t.chuong===L.id))return er('Bài này vừa có chủ đề (có thể do máy khác tạo). Thầy đóng hộp này để tải lại bản đồ.');
    const nf=(text.match(/\\begin\{tikzpicture\}/g)||[]).length,idx=currOf(k).filter(c=>c.id).findIndex(c=>c.id===L.id);
    $('#pnS').disabled=true;
    try{await DB.collection('topics').doc().set({title:P.title||name,khoi:k,phan:L.ch.phan,chuong:L.id,text,thutu:(idx+1)*10,nguon:'Dán bài mới (giáo viên)'});
      closeOvl();sfx.ok();toast(`Đã tạo bài nháp: ${nq} câu${P.theory||P.chat?' + lý thuyết':''}${nf?` · ${nf} hình đang chờ dịch`:''}.`);journey()}
    catch(e){$('#pnS').disabled=false;er(esc(e&&e.message||'Lỗi kết nối'))}}}

/* Dán bản mới (thầy chốt 10/12/2026): dán là thay luôn nội dung bài học sinh đang học, không qua bản thử.
   Giữ id, slug nên giữ tiến độ học sinh theo số trạm và bài đã giao; bản cũ lưu ở ban_truoc (nút Hoàn tác trong Sửa câu hỏi). */
function pasteThu(t){overlay(`<h2 style="font-size:24px">Dán bản mới</h2><p class="tnote">${esc(t.title)} · Khối ${t.khoi}<br>Dán toàn bộ LaTeX của bản mới. Bản mới <b>thay ngay</b> bài học sinh đang học; tiến độ của các em giữ theo số trạm. Bản cũ được lưu để hoàn tác.</p>
    <textarea class="code" id="pn" spellcheck="false" placeholder="\\chude{...}"></textarea><div id="pnErr"></div>
    <button class="btn" id="pnS">Kiểm tra và thay bài</button><button class="btn alt" id="pnC">Hủy</button>`);
  $('#pnC').onclick=closeOvl;
  $('#pnS').onclick=async()=>{let text=cleanPaste($('#pn').value);const er=m=>{$('#pnErr').innerHTML=`<div class="err">${m}</div>`};
    if(!text)return er('Thầy dán nội dung bài vào ô trên.');
    if(!/\\chude\s*\{/.test(text))text=`\\chude{${t.title.replace(/[{}\\]/g,'')}}\n\n`+text;
    const P=parseTopic(text);if(P.errors.length)return er(P.errors.map(esc).join('<br>'));
    if(!P.levels.some(l=>l.qs.length)&&!P.theory&&!P.chat)return er('Chưa thấy câu hỏi nào trong nội dung đã dán.');
    $('#pnS').disabled=true;
    if(await saveText(t,text,'Đã thay bài bằng bản mới.')){try{await loadAll(true)}catch(e){}journey()}else $('#pnS')&&($('#pnS').disabled=false)}}

/* ---------- giáo viên: cài đặt chủ đề / đề ---------- */
function tOpts(t){overlay(`<h2 style="font-size:26px">${esc(t.title)}</h2><div class="form">
   <div><span class="chip ${t.status}">${({nhap:'Nháp',giao:'Đã duyệt',an:'Đã ẩn'})[t.status]}</span> <small>${t.levels.reduce((a,l)=>a+l.qs.length,0)} câu · ${t.levels.length} mức${t.nguon?' · '+esc(t.nguon):''}</small></div>
   ${t.errors.length?`<div class="err">${t.errors.map(esc).join('<br>')}</div>`:''}
   ${t.khoi===CHUYEN_TOAN?'':`<label>Thuộc phần<select class="name" id="oPh">${Object.entries(PHAN).map(([k,v])=>`<option value="${k}" ${k===t.phan?'selected':''}>${v.name}${k==='on-tap'?' (đề)':''}</option>`).join('')}</select></label>
   ${isKho(t)||isBM(t)?`<label>Chương<select class="name" id="oCh">${chapsOf(t.khoi).filter(c=>c.ch).map(c=>`<option value="k${t.khoi}-c${c.ch.n}" ${t.chuong===`k${t.khoi}-c${c.ch.n}`?'selected':''}>Chương ${c.ch.n}. ${esc(c.ch.title)}</option>`).join('')}</select></label>`:`<label>Bài trên bản đồ<select class="name" id="oCh"><option value="">Chủ đề bổ sung (cuối bản đồ)</option>${currOf(t.khoi).filter(c=>c.ch&&!c.id).map(c=>`<optgroup label="Chương ${c.ch.n}. ${esc(c.ch.title)}">${currOf(t.khoi).filter(x=>x.id&&x.ch===c.ch).map(x=>`<option value="${x.id}" ${(t.chuong||ALIAS[t.id])===x.id?'selected':''}>${esc(x.lt?'Luyện tập chung':'Bài '+(x.sgkNum||x.num)+'. '+(x.sgk||x.title))}</option>`).join('')}</optgroup>`).join('')}</select></label>`}
   `}
   <label>Thứ tự nếu nhiều chủ đề cùng một bài<input class="name" id="oOrd" type="number" value="${t.order}"></label>
   <button class="btn" id="oSave">Lưu</button>${t.status!=='giao'&&!thayDuoc(t)?`<button class="btn" id="oGiao" ${t.errors.length?'disabled':''}>Duyệt cho học sinh</button>`:''}${t.status!=='an'?`<button class="btn alt" id="oAn">Ẩn khỏi học sinh</button>`:''}${isDe(t)&&t.status!=='giao'?`<button class="btn alt dxoa" id="oXoa">Xóa đề</button>`:''}${t.status==='giao'&&t.chuong&&!isDe(t)&&!isKho(t)&&!isBM(t)?`<button class="btn alt" id="oThu">Dán bản mới (thay bài đang học)</button>`:''}${thayDuoc(t)?`<button class="btn" id="oThay" ${t.errors.length?'disabled':''}>${banThuTrung(t)?'Gộp vào bài cũ (bỏ bản trùng)':'Cho học sinh dùng bản này'}</button>`:''}
   <button class="btn" id="oQ">Sửa câu hỏi</button><button class="btn alt" id="oC">Đóng</button></div>`);
  const up=async v=>{try{const r=await DB.doc('topics/'+t.id).update({...v,capnhat:new Date().toISOString()});if(r&&r.updated_at)t.upd=r.updated_at;sfx.ok();closeOvl()}catch(e){msgBox('Chưa lưu được',esc(e&&e.message||'Lỗi kết nối'))}};
  $('#oSave').onclick=()=>up({...($('#oPh')?{phan:$('#oPh').value,chuong:$('#oCh').value}:{}),thutu:Number($('#oOrd').value)||0});
  $('#oGiao')&&($('#oGiao').onclick=()=>up({trangthai:'giao'}));$('#oAn')&&($('#oAn').onclick=()=>up({trangthai:'an'}));$('#oC').onclick=closeOvl;$('#oQ').onclick=()=>{closeOvl();qedit(t)};
  $('#oThu')&&($('#oThu').onclick=()=>{closeOvl();pasteThu(t)});
  // Bản thử (nháp cùng bài với chủ đề đang giao): thay nội dung bản đang giao, giữ tiến độ học sinh (máy chủ: action 'thay')
  $('#oThay')&&($('#oThay').onclick=()=>{overlay(`<h2>Cho học sinh dùng bản này?</h2><p>Nội dung <b>${esc(t.title)}</b> sẽ thay bản học sinh đang học ở bài này. Tiến độ của học sinh giữ nguyên theo số trạm. Bản cũ được lưu lại, thầy hoàn tác được ở Sửa câu hỏi của bài đó.</p><button class="btn" id="tYes">Thay cho học sinh</button><button class="btn alt" id="tNo">Thôi</button>`);
    $('#tNo').onclick=closeOvl;$('#tYes').onclick=async()=>{try{await DB.doc('topics/'+t.id).update({action:'thay'});const k=TOPICS.indexOf(t);if(k>=0)TOPICS.splice(k,1);sfx.ok();closeOvl();toast('Đã thay. Học sinh thấy bản mới khi mở lại app.');journey()}catch(e){msgBox('Chưa thay được',esc(e&&e.message||'Lỗi kết nối'))}}});
  /* xóa hẳn đề ôn tập nháp/ẩn (máy chủ từ chối đề đang giao); hỏi lại trước */
  $('#oXoa')&&($('#oXoa').onclick=()=>{overlay(`<h2>Xóa đề này?</h2><p><b>${esc(t.title)}</b> sẽ bị xóa hẳn, không lấy lại được. Bài thầy đã giao cho đề này cũng xóa theo.</p><button class="btn dxoa" id="xYes">Xóa hẳn</button><button class="btn alt" id="xNo">Thôi</button>`);
    $('#xNo').onclick=closeOvl;$('#xYes').onclick=async()=>{try{await DB.doc('topics/'+t.id).delete();const k=TOPICS.indexOf(t);if(k>=0)TOPICS.splice(k,1);sfx.ok();closeOvl();if(isDe(t))onTap()}catch(e){msgBox('Chưa xóa được',esc(e&&e.message||'Lỗi kết nối'))}}})}

/* ---------- giáo viên: chú ý, báo cáo phụ huynh, thời gian màn ---------- */
/* Bài kiểm tra thăng hạng 14 ngày gần nhất + em đang chờ thi (đầy thanh) */
function promoBox(st){const lim=Date.now()-14*864e5,dt=a=>new Date(a).toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
  const rows=[];for(const v of st)for(const h of (v.prh||[]))if(Date.parse(h.at)>lim)rows.push({v,h});rows.sort((a,b)=>b.h.at.localeCompare(a.h.at));
  const wait=st.filter(v=>barFull(tierP(v),v.lp));
  return `<h2 class="sect">Bài kiểm tra thăng hạng (14 ngày)</h2><div class="tbox">${wait.length?`<p class="tnote">Đầy thanh, đang chờ thi: ${wait.map(v=>`${esc(v.name)} (lên ${TIERS[tierP(v)+1].n})`).join(', ')}.</p>`:''}${rows.length?rows.slice(0,15).map(({v,h})=>`<div class="row2"><span>${esc(v.name)}<br><small>${dt(h.at)} · ${TIERS[h.from].n} → ${TIERS[h.to].n} · ${h.c}/${h.n} câu${h.n3?` · mức 3 đúng ${h.ok3}/${h.n3}`:''}</small></span><b class="${h.ok?'y':'n'}">${h.pc}% ${h.ok?'Đạt':'Trượt'}</b></div>`).join(''):'<p class="tnote">Chưa có em nào làm bài kiểm tra thăng hạng.</p>'}</div>`}
function teacherExtra(kh,st,ix){const today=vnDay(),real=st.filter(v=>!v.mau);
  const idle=real.map(v=>{const d=v.st&&v.st.last_day;return {v,d:d?dayDiff(d,today):999}}).filter(x=>x.d>=3).sort((a,b)=>b.d-a.d);
  const stuck=[];for(const v of real)for(const [k,n] of Object.entries(v.fails||{})){if(n<3)continue;const b=v.best&&v.best[k];if(b&&b.st>0)continue;const [tid,lv]=k.split('|'),t=TOPICS.find(x=>x.id===tid);if(t&&!hasTram(t))stuck.push({v,t,lv:+lv,n})} // trạm: xem "Em cần giúp"
  const tm={};for(const v of real)for(const [k,x] of Object.entries(v.lvt||{})){const g=tm[k]||(tm[k]={n:0,s:0});g.n+=x.n;g.s+=x.s}
  const tms=Object.entries(tm).map(([k,g])=>{const [tid,lv]=k.split('|'),t=TOPICS.find(x=>x.id===tid);return t&&t.khoi===kh?{t,lv:+lv,avg:g.s/g.n,n:g.n}:null}).filter(Boolean).sort((a,b)=>b.avg-a.avg);
  const mm=s=>`${Math.floor(s/60)}:${String(Math.round(s%60)).padStart(2,'0')}`;
  return promoBox(st)+`<h2 class="sect">Cần chú ý</h2><div class="tbox">${idle.length||stuck.length?
     idle.map(x=>`<div class="row2"><span>${esc(x.v.name)}</span><b class="n">${x.d>=999?'Chưa học lần nào':`Nghỉ ${x.d} ngày`}</b></div>`).join('')+
     stuck.map(x=>`<div class="row2"><span>${esc(x.v.name)}<br><small>${esc(x.t.title)}</small></span><b class="n">Hết tim ${x.n} lần</b></div>`).join('')
    :'<p class="tnote">Chưa có em nào nghỉ từ 3 ngày hoặc kẹt màn.</p>'}</div>
   <h2 class="sect">Thời gian trung bình mỗi bài</h2><div class="tbox">${tms.length?tms.slice(0,12).map(x=>`<div class="row2"><span>${esc(x.t.title)}<br><small>${x.n} lượt</small></span><b class="${x.avg>600?'n':''}">${mm(x.avg)}</b></div>`).join('')+'<p class="tnote">Đỏ: quá 10 phút, nên bớt câu hoặc chia nhỏ bài.</p>':'<p class="tnote">Chưa có dữ liệu.</p>'}</div>`}
/* ---------- điểm ôn tập cho giáo viên ---------- */
// Đề của khối có học sinh làm hoặc đã duyệt; nhãn TN1, TN2… / TL1, TL2… như màn Ôn tập của học sinh.
function deList(kh,st){const all=deTopics(kh),used=t=>t.status==='giao'||st.some(v=>v.best&&v.best[key(t,0)]);
  const tn=all.filter(t=>!isTL(t)),tl=all.filter(isTL);
  return [...tn.map((t,i)=>({t,lab:'TN'+(i+1)})),...tl.map((t,i)=>({t,lab:'TL'+(i+1)}))].filter(x=>used(x.t))}
// Một ô điểm của học sinh v ở đề t: điểm cao nhất, lần đầu, số lần làm (đề trắc nghiệm); đã làm/chưa (đề tự luận, học sinh tự báo)
function deCell(v,t){const k=key(t,0),b=v.best&&v.best[k],h=(v.deh&&v.deh[k])||[];
  if(!b)return {c:'part',txt:'—'};
  if(isTL(t))return {c:'ok',txt:'✓'};
  const best=b.s||0,first=h.length?h[0].pc:null,n=h.length;
  return {c:best>=80?'ok':best>=50?'late':'miss',txt:best+'%',sub:n>1?`đầu ${first}% · ${n} lần`:n===1?'1 lần':''}}
function deScores(kh,st){const D=deList(kh,st);
  if(!D.length)return `<h2 class="sect">Điểm ôn tập</h2><div class="tbox"><p class="tnote">Khối ${kh} chưa có đề ôn tập nào được duyệt.</p></div>`;
  const avg=x=>{const ps=st.map(v=>v.best&&v.best[key(x.t,0)]).filter(Boolean);return isTL(x.t)?`${ps.length}/${st.length} em`:ps.length?Math.round(ps.reduce((a,b)=>a+(b.s||0),0)/ps.length)+'% TB':'chưa ai làm'};
  return `<h2 class="sect">Điểm ôn tập</h2><div class="tbox"><div class="scrollx"><table class="trk de"><thead><tr><th>Học sinh</th>${D.map(x=>`<th>${x.lab}<div class="th2">${esc(x.t.title.slice(0,14))}</div></th>`).join('')}</tr></thead>
    <tbody>${st.map(v=>`<tr><td class="nm">${esc(v.name||'?')}${v.mau?' <small>(mẫu)</small>':''}</td>${D.map(x=>{const c=deCell(v,x.t);return `<td class="cell ${c.c}">${c.txt!=='—'&&!isTL(x.t)?`<button class="lnk dh" data-dh="${v.id}|${x.t.id}">${c.txt}</button>`:c.txt}${c.sub?`<div class="th2">${c.sub}</div>`:''}</td>`}).join('')}</tr>`).join('')}
    <tr class="avg"><td class="nm"><b>Cả khối</b></td>${D.map(x=>`<td class="th2">${avg(x)}</td>`).join('')}</tr></tbody></table></div>
    <p class="tnote">TN: điểm cao nhất (xanh ≥ 80%, vàng ≥ 50%, đỏ dưới 50%), dòng nhỏ là điểm lần đầu và số lần làm. Bấm điểm để xem từng lần. TL: ✓ là em đã bấm "Đã làm xong" (bài làm trong vở, thầy chấm trên lớp).</p></div>`}
function deHistBox(v,t){if(!v||!t)return;const h=(v.deh&&v.deh[key(t,0)])||[],b=(v.best||{})[key(t,0)]||{};
  const mm=s=>`${Math.floor((s||0)/60)}:${String((s||0)%60).padStart(2,'0')}`,dt=a=>{const d=new Date(a);return d.toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit'})+' '+d.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})};
  msgBox(esc(v.name),`<b>${esc(t.title)}</b><br>`+(h.length?h.map((x,i)=>`Lần ${i+1} · ${dt(x.at)}: <b>${x.pc}%</b> (${x.c}/${x.n} câu đúng${x.b?`, bỏ trống ${x.b}`:''}, ${mm(x.sec)})`).join('<br>'):`Điểm cao nhất <b>${b.s||0}%</b>. Em làm đề này trước khi app ghi lịch sử từng lần.`))}
function parentReport(v){const w=weekId(),wk=v.wk&&v.wk.w===w?v.wk:{xp:0,c:0,lv:0},today=vnDay(),A=ASG.filter(a=>(a.khoi===v.khoi||a.khoi===CHUYEN_TOAN)&&asgCho(a,v));
  const ptOf=k=>{const b=v.best&&v.best[k];return b&&(b.st>0||b.t)?(b.t||'1970'):null};
  const lines=[`BÁO CÁO TUẦN · Học cùng Cherry`,`Học sinh: ${v.name} (khối ${v.khoi})`,`Tuần từ ${w.split('-').reverse().join('/')}`,``,
    `• Điểm kinh nghiệm tuần này: ${wk.xp||0} XP (${wk.c||0} câu đúng, qua ${wk.lv||0} màn)`,
    `• Chuỗi ngày học: ${liveStreak(v.st||{},today)} ngày (kỷ lục ${(v.st||{}).best_streak||0})`,
    `• Thi đấu: bậc ${TIERS[tierP(v)].n} (${progTxt(tierP(v),v)})`,
    `• Câu sai cần làm lại: ${Object.values(v.rev||{}).filter(r=>r.in_notebook).length} câu`,
    ...(()=>{const D=deList(v.khoi,[v]).filter(x=>!isTL(x.t)&&v.best&&v.best[key(x.t,0)]);return D.length?[`• Đề ôn tập trắc nghiệm:`,...D.slice(-5).map(x=>{const c=deCell(v,x.t);return `   - ${x.lab} ${x.t.title}: ${c.txt}${c.sub?' ('+c.sub+')':''}`})]:[]})(),
    ...(A.length?[`• Bài thầy giao:`,...A.slice(-5).map(a=>{const t=TOPICS.find(x=>x.id===a.topicId),s=asgStatus(a,ptOf);return `   - ${t?t.title:'?'}: ${s.complete?(s.late?'xong (muộn)':'đã xong'):s.overdue?'quá hạn, chưa xong':`đang làm ${s.passed}/${s.need} màn`}`})]:[]),
    ``,`Nhận xét của thầy: `];
  overlay(`<h2 style="font-size:26px">Báo cáo phụ huynh</h2><p>Thầy sửa nhận xét rồi bấm sao chép để gửi qua Zalo.</p><textarea class="code light" id="rp">${esc(lines.join('\n'))}</textarea><button class="btn" id="rpC">Sao chép</button><button class="btn alt" id="rpX">Đóng</button>`);
  $('#rpX').onclick=closeOvl;$('#rpC').onclick=async()=>{const t=$('#rp');try{await navigator.clipboard.writeText(t.value);toast('Đã sao chép báo cáo.')}catch(e){t.select();document.execCommand&&document.execCommand('copy');toast('Đã chọn sẵn, thầy nhấn giữ để sao chép.')}}}

/* ---------- giáo viên ---------- */
function accounts(){show('track');$('#trTitle').textContent='Tài khoản học sinh';const req=ACCS.filter(a=>a.reset);
  $('#trk').innerHTML=`<div class="tbox"><b>Thêm học sinh</b><p class="tnote">Mỗi dòng: <b>Họ và tên; khối; môn</b>. Môn ghi <b>Toán</b>, <b>Anh</b> hoặc <b>Toán Anh</b>; bỏ trống là Toán. Mật khẩu mặc định 0000.</p>
     <textarea class="name ta" id="aLines" placeholder="Nguyễn Văn An; 8; Toán&#10;Trần Thị Bình; 8; Toán Anh&#10;Lê Minh; 7; Anh"></textarea><button class="btn sm" id="aAdd">Tạo tài khoản</button><div id="aMsg"></div></div>
   ${req.length?`<div class="tbox warn"><b>Xin đặt lại mật khẩu (${req.length})</b>${req.map(a=>`<div class="row2"><span>${esc(a.name)} · khối ${a.khoi}</span><button class="btn sm" data-reset="${a.id}">Đặt lại 0000</button></div>`).join('')}</div>`:''}
   ${KHOI.map(k=>{const L=ACCS.filter(a=>a.khoi===k).sort((a,b)=>a.name.localeCompare(b.name,'vi'));return L.length?`<div class="tbox"><b>Khối ${k} (${L.length})</b>${L.map(a=>`<div class="row2 acc"><span>${esc(a.name)}${a.isDefault!==false?' <small>(mật khẩu 0000)</small>':''}<span class="mtg">${Object.entries({...MON,[CHUYEN_TOAN]:{n:'Chuyên Toán',c:'#4679c1'}}).map(([m,x])=>`<button class="mt${monOf(a).includes(m)?' on':''}" data-acc="${a.id}" data-mon="${m}" style="--c:${x.c}">${x.n}</button>`).join('')}</span></span><span class="abtn"><button class="btn sm alt" data-reset="${a.id}">Đặt lại 0000</button><button class="btn sm del" data-del="${a.id}">Xoá</button></span></div>`).join('')}</div>`:''}).join('')}
   ${ACCS_DEL.length?`<details class="tbox adel"><summary><b>Tài khoản đã xoá (${ACCS_DEL.length})</b></summary><p class="tnote">Tiến độ của các em vẫn được giữ. Bấm Khôi phục nếu lỡ xoá nhầm.</p>${[...ACCS_DEL].sort((a,b)=>a.khoi-b.khoi||a.name.localeCompare(b.name,'vi')).map(a=>`<div class="row2"><span>${esc(a.name)} · khối ${esc(a.khoi)}</span><button class="btn sm alt" data-restore="${a.id}">Khôi phục</button></div>`).join('')}</details>`:''}`;
  $('#trBack').onclick=()=>{sfx.tap();subjects()};
  $('#aAdd').onclick=async()=>{const lines=$('#aLines').value.split('\n').map(s=>s.trim()).filter(Boolean);let ok=0,bad=[];
    for(const l of lines){const [n,k,mm]=l.split(/[;,\t]/).map(s=>(s||'').trim());const pm=plain(mm||''),mon=[...(!pm||/toan/.test(pm)?['toan']:[]),...(/anh/.test(pm)?['anh']:[]),...(/chuyen\s+toan/.test(pm)?[CHUYEN_TOAN]:[])];if(!mon.length){bad.push(l+' (môn?)');continue}if(!n||!/^(6|7|8|9|1[0-2])$/.test(k||'')){bad.push(l);continue}
      if(findAcc(n,k).some(a=>normName(a.name)===normName(n))){bad.push(l+' (đã có)');continue}
      const salt=Math.random().toString(36).slice(2,10);try{await DB.collection('accounts').doc().set({name:n.replace(/\s+/g,' '),khoi:k,salt,ph:await hashPin(salt,'0000'),isDefault:true,reset:false,mon,created:new Date().toISOString()});ok++}catch(e){bad.push(l)}}
    $('#aMsg').innerHTML=`<div class="okbox">Đã tạo ${ok} tài khoản.</div>${bad.length?`<div class="err">Không tạo được: ${bad.map(esc).join('; ')}</div>`:''}`};
  $$('#trk [data-mon]').forEach(b=>b.onclick=async()=>{const a=ACCS.find(x=>x.id===b.dataset.acc),m=b.dataset.mon,cur=monOf(a),nx=cur.includes(m)?cur.filter(x=>x!==m):[...cur,m];
    if(!nx.some(x=>x!==CHUYEN_TOAN))return toast('Mỗi tài khoản cần ít nhất một môn.');try{await DB.doc('accounts/'+a.id).update({mon:nx});sfx.tap()}catch(e){msgBox('Chưa lưu được',esc(e.message))}});
  $$('#trk [data-reset]').forEach(b=>b.onclick=async()=>{const a=ACCS.find(x=>x.id===b.dataset.reset);try{await DB.doc('accounts/'+a.id).update({ph:await hashPin(a.salt,'0000'),reset:false,isDefault:true});toast(`Đã đặt lại mật khẩu của ${esc(a.name)} về 0000`)}catch(e){msgBox('Chưa lưu được',esc(e.message))}});
  $$('#trk [data-del]').forEach(b=>b.onclick=()=>{const a=ACCS.find(x=>x.id===b.dataset.del);if(!a)return;sfx.tap();
    overlay(`<h2>Xoá tài khoản?</h2><p>Xoá tài khoản của <b>${esc(a.name)}</b> (khối ${esc(a.khoi)})? Em ấy sẽ không đăng nhập được nữa và không còn hiện trên bảng xếp hạng.</p><p class="tnote">Tiến độ vẫn được giữ; thầy khôi phục được ở mục <b>Tài khoản đã xoá</b> cuối trang.</p><button class="btn del" id="dY">Xoá tài khoản</button><button class="btn alt" id="dN">Huỷ</button>`);
    $('#dN').onclick=closeOvl;
    $('#dY').onclick=async()=>{const y=$('#dY');if(y.disabled)return;y.disabled=true;y.textContent='Đang xoá…';
      try{await DB.doc('accounts/'+a.id).delete();closeOvl();toast(`Đã xoá tài khoản của ${esc(a.name)}`)}catch(e){msgBox('Chưa xoá được',esc(e.message))}}});
  $$('#trk [data-restore]').forEach(b=>b.onclick=async()=>{const a=ACCS_DEL.find(x=>x.id===b.dataset.restore);if(!a||b.disabled)return;b.disabled=true;
    try{await DB.doc('accounts/'+a.id).update({restore:true});toast(`Đã khôi phục tài khoản của ${esc(a.name)}`)}catch(e){b.disabled=false;msgBox('Chưa khôi phục được',esc(e.message))}})}
/* báo lỗi câu hỏi: nhóm theo câu (nhiều bạn báo cùng một câu) */
// hoi=true: câu Thi đấu học sinh bấm "Hỏi thầy" (snap.hoi); còn lại là báo lỗi câu hỏi. Nhóm theo câu, sắp theo số em hỏi/báo.
const isHoi=r=>!!(r.snap&&r.snap.hoi);
function repGroups(done,hoi=false){const m=new Map();for(const r of REPS.filter(x=>!!x.done===done&&isHoi(x)===hoi)){const k=r.tid+'|'+r.qkey;if(!m.has(k))m.set(k,[]);m.get(k).push(r)}return [...m.values()]}
const vnTime=s=>{const d=new Date(s);return isNaN(d)?'':d.toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'})};
function reportsPage(hoi=false){show('track');$('#trTitle').textContent=hoi?'Câu học sinh hỏi':'Câu báo lỗi';const open=repGroups(false,hoi).sort((a,b)=>hoi?b.length-a.length:0),done=repGroups(true,hoi);
  const card=(g,gi)=>{const r0=g[0],s=r0.snap||{},t=TOPICS.find(x=>x.id===r0.tid),cnt={};g.forEach(r=>cnt[r.kind]=(cnt[r.kind]||0)+1);let ans='';try{ans=answerHTML(s)}catch(e){}
    return `<div class="tbox rpc"><div class="rph"><b>${esc(t?t.title:s.title||r0.tid)}</b><small>${[t?`Khối ${esc(t.khoi)}`:'',s.level!=null?`Mức ${s.level+1}`:''].filter(Boolean).join(' · ')}</small></div>
      <div class="rpchips">${hoi?`<span class="chip late">Thi đấu · ${g.length} em hỏi</span>`:Object.entries(cnt).map(([k,n])=>`<span class="chip late">${REPK[k]||k}${n>1?` ×${n}`:''}</span>`).join('')}</div>
      <div class="stem">${tex(s.stem||'')}</div>${ans?`<div class="vans">${ans}</div>`:''}${s.sol?`<details><summary>Lời giải</summary><div class="sol">${tex(s.sol)}</div></details>`:''}
      <div class="rpwho">${g.map(r=>`<div><b>${esc(r.name)}</b>${r.khoi?` · khối ${esc(r.khoi)}`:''} · <small>${vnTime(r.at)}</small>${r.snap&&(r.snap.my??(Array.isArray(r.snap.ans)?null:r.snap.ans))!=null?`<br><small>Em trả lời: ${tex(String(r.snap.my??r.snap.ans))}${r.snap.ok===true?' (đúng)':r.snap.ok===false?' (sai)':''}</small>`:''}${r.note?`<div class="rpn">“${esc(r.note)}”</div>`:''}</div>`).join('')}</div>
      <div class="rpbt">${hoi?'':`<button class="btn sm" data-rq="${gi}">✎ Sửa câu này</button>`}<button class="btn sm alt" data-rd="${gi}">✓ ${hoi?'Đã chữa':'Đã xử lý'}</button></div></div>`};
  $('#trk').innerHTML=hoi?(open.length?`<div class="tbox"><b>Học sinh hỏi ${open.length} câu Thi đấu</b><p class="tnote">Câu nhiều em hỏi nhất ở trên cùng. Học sinh không xem được đáp án câu Thi đấu, nên thầy chữa trên lớp rồi bấm <b>Đã chữa</b>.</p></div>`+open.map(card).join('')
    :`<div class="tbox"><b>Chưa có em nào hỏi.</b><p class="tnote">Sau trận Thi đấu, học sinh lưu câu chưa hiểu rồi bấm <b>Hỏi thầy</b>. Câu được hỏi sẽ hiện ở đây.</p></div>`)+
    (done.length?`<details class="tbox adel"><summary><b>Đã chữa gần đây (${done.length})</b></summary>${done.map((g,gi)=>{const r0=g[0],t=TOPICS.find(x=>x.id===r0.tid);
      return `<div class="row2"><span>${esc(t?t.title:r0.tid)}<br><small>${esc(String((r0.snap||{}).stem||'').replace(/\$/g,'').slice(0,70))}… · ${g.length} em hỏi</small></span><button class="btn sm alt" data-ro="${gi}">Mở lại</button></div>`}).join('')}</details>`:'')
   :(open.length?`<div class="tbox"><b>Học sinh báo ${open.length} câu</b><p class="tnote">Bấm <b>Sửa câu này</b> để sửa, xong bấm <b>Đã xử lý</b>. Câu không có lỗi cũng bấm <b>Đã xử lý</b>.</p></div>`+open.map(card).join('')
    :`<div class="tbox"><b>Chưa có câu nào bị báo lỗi.</b><p class="tnote">Học sinh bấm <b>Báo lỗi</b> ở bảng kết quả sau mỗi câu (hoặc dưới mỗi câu tự luận). Câu được báo sẽ hiện ở đây.</p></div>`)+
    (done.length?`<details class="tbox adel"><summary><b>Đã xử lý gần đây (${done.length})</b></summary>${done.map((g,gi)=>{const r0=g[0],t=TOPICS.find(x=>x.id===r0.tid);
      return `<div class="row2"><span>${esc(t?t.title:r0.tid)}<br><small>${esc(String((r0.snap||{}).stem||'').replace(/\$/g,'').slice(0,70))}… · ${g.length} lượt báo</small></span><button class="btn sm alt" data-ro="${gi}">Mở lại</button></div>`}).join('')}</details>`:'');
  typeset($('#trk'));$('#trBack').onclick=()=>{sfx.tap();subjects()};
  const act=async(g,action,msg,b)=>{if(b.disabled)return;b.disabled=true;try{await DB.doc('reports/'+g[0].id).update({action,ids:g.map(r=>r.id)});toast(msg)}catch(e){b.disabled=false;msgBox('Chưa lưu được',esc(e.message))}};
  $$('#trk [data-rd]').forEach(b=>b.onclick=()=>{sfx.tap();act(open[+b.dataset.rd],'done',hoi?'Đã đánh dấu đã chữa':'Đã đánh dấu xử lý xong',b)});
  $$('#trk [data-ro]').forEach(b=>b.onclick=()=>{sfx.tap();act(done[+b.dataset.ro],'reopen','Đã mở lại',b)});
  $$('#trk [data-rq]').forEach(b=>b.onclick=()=>{sfx.tap();const r0=open[+b.dataset.rq][0],t=TOPICS.find(x=>x.id===r0.tid);if(!t)return toast('Không tìm thấy bài này (có thể đã bị xoá).');
    const bs=qBlocks(t.raw),i=bs.findIndex(x=>!x.man&&parseOne(x.raw).q?.key===r0.qkey);
    if(i<0){toast('Câu này đã được sửa hoặc đổi nội dung. Mở danh sách câu của bài để tìm.');return qedit(t)}editQ(t,i)})}
// Bài giao theo môn (thầy chốt 14/12/2026): bài chủ đề phần 'anh' chỉ tính em học Anh, còn lại chỉ tính em học Toán.
// Máy học sinh đã chỉ nhận bài đúng môn (app/api/sync/route.js); trên máy thầy, Theo dõi khối và báo cáo phụ huynh lọc ở đây.
const asgMon=a=>a.khoi===CHUYEN_TOAN?CHUYEN_TOAN:a.mon||(((TOPICS.find(t=>t.id===a.topicId)||{}).phan)==='anh'?'anh':'toan');
const asgCho=(a,v)=>monOf(ACCS.find(y=>y.id===v.id)||v).includes(asgMon(a));
// Khu Chuyên Toán (16/12/2026): giao cho nhóm Chuyên Toán (mọi em được đánh dấu môn này), chỉ đề có câu (bỏ thẻ Phương pháp NN0). pre: đề chọn sẵn.
function asgForm(pre){const ct=curK===CHUYEN_TOAN,ts=gradeTopics(curK).filter(t=>t.status==='giao'&&!t.errors.length&&!isKho(t)&&!isBM(t)&&(!ct||hasQ(t)));const mine=ASG.filter(a=>a.khoi===curK).sort((a,b)=>(b.created||'').localeCompare(a.created||'')).slice(0,10);
  const d=new Date(Date.now()+3*864e5),p=x=>String(x).padStart(2,'0'),dv=`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}T21:00`;
  overlay(`<h2>Giao bài ${ct?'Chuyên Toán':'khối '+curK}</h2>${ts.length?`<div class="form">
    <label>Chủ đề<select class="name" id="fT">${ts.map(t=>`<option value="${t.id}"${t.id===pre?' selected':''}>${ct?'':esc(PHAN[t.phan].name)+' · '}${esc(t.title)}</option>`).join('')}</select></label>
    <label>Phải qua<select class="name" id="fL"></select></label>
    <label class="chkl"><input type="checkbox" id="fH" checked> Có hạn nộp</label>
    <label id="fDw">Hạn nộp<input class="name" type="datetime-local" id="fD" value="${dv}"></label>
    <label>Ghi chú<input class="name" id="fN" placeholder="Không bắt buộc"></label>
    <button class="btn" id="fS">Giao bài</button></div>`:`<p>${ct?'Chưa có đề nào đang giao cho học sinh (đề nháp phải duyệt trước).':'Khối này chưa có chủ đề nào đã duyệt.'}</p>`}
    ${mine.length?`<div class="cert" style="margin-top:12px">${mine.map(a=>`<div class="row"><span><button type="button" class="lnk" data-bg="${a.id}">${esc((TOPICS.find(t=>t.id===a.topicId)||{}).title||'?')}</button><br><small>${a.due?'Hạn '+fmtDue(a.due):'Không hạn'}</small></span><button class="btn sm alt" data-del="${a.id}">Xóa</button></div>`).join('')}</div>`:''}
    <button class="btn alt" id="fC">Đóng</button>`);
  const setL=()=>{const t=ts.find(x=>x.id===$('#fT').value),n=nMan(t);$('#fL').innerHTML=isDe(t)?'<option value="1">Làm đề 1 lần</option>':n===1?'<option value="1">Hoàn thành bài</option>':Array.from({length:n},(_,i)=>`<option value="${i+1}" ${i===n-1?'selected':''}>${i===n-1&&n>1?`Cả ${n} màn`:i?`Màn 1 → ${i+1}`:'Màn 1'}</option>`).join('')};
  if(ts.length){setL();$('#fT').onchange=setL;$('#fH').onchange=()=>{$('#fDw').style.display=$('#fH').checked?'':'none'};
    $('#fS').onclick=async()=>{try{await DB.collection('assignments').doc().set({khoi:curK,topicId:$('#fT').value,levels:+$('#fL').value,due:$('#fH').checked?new Date($('#fD').value).toISOString():null,note:$('#fN').value.trim(),created:new Date().toISOString()});sfx.ok();closeOvl();area()}catch(e){msgBox('Chưa lưu được',esc(e.message))}}}
  bgGan('#panel',()=>{area();asgForm()});
  $$('#panel [data-del]').forEach(b=>b.onclick=async()=>{try{await DB.doc('assignments/'+b.dataset.del).delete();asgForm()}catch(e){msgBox('Chưa lưu được',esc(e.message))}});
  $('#fC').onclick=closeOvl}
/* "Em cần giúp" (thầy chốt 30/11/2026, đổi 02/12/2026): trạm em làm từ 3 lượt trở lên mà chưa qua (P.fails, chưa có sao,
   thầy chưa mở hộ), cùng các trạm em đã đi qua với 0 sao theo luật cũ (P.tq). Gom theo trạm để thầy biết kỹ năng nào cả lớp
   đang vướng. Mỗi em có số lượt, số lần bấm Kiểm tra quá nhanh (P.nh) và nút Mở trạm hộ (P.mo, app/api/admin/accounts). */
function needHelp(kh,st){const by={};
  const add=(v,k,o)=>{if(((v.best||{})[k]||{}).st>0||(v.mo||{})[k])return;const [tid,i]=k.split('|'),t=TOPICS.find(x=>x.id===tid);if(!t||t.khoi!==kh||!hasTram(t))return;
    const r=by[k]||(by[k]={t,i:+i,who:[]});if(!r.who.some(w=>w.id===v.id))r.who.push({id:v.id,name:v.name||'?',k,nh:(v.nh||{})[k]||0,...o})};
  for(const v of st){for(const [k,n] of Object.entries(v.fails||{}))if(n>=3)add(v,k,{lan:n});for(const [k,day] of Object.entries(v.tq||{}))add(v,k,{day})}
  const rows=Object.values(by).sort((a,b)=>b.who.length-a.who.length);
  if(!rows.length)return '';
  const ghi=w=>esc(w.name)+' ('+(w.lan?w.lan+' lượt':'qua 0 sao '+esc(String(w.day).slice(5).split('-').reverse().join('/')))+(w.nh?', bấm nhanh '+w.nh+' lần':'')+')';
  return `<h2 class="sect">Em cần giúp</h2><div class="tbox">${rows.map(r=>{const L=lessonOf(r.t),tr=(r.t.trams||[])[r.i];
    return `<div class="row2"><span><b>${L&&L.num?'Bài '+L.num+' · ':''}Trạm ${r.i+1}${tr?': '+esc(tr.name):''}</b><br><small>${r.who.map(w=>ghi(w)+(w.lan?` <button class="btn sm alt" data-motram="${esc(w.id)}" data-k="${esc(w.k)}">Mở trạm</button>`:'')).join(' · ')}</small></span><span class="chip nhap">${r.who.length} em</span></div>`}).join('')}
    <p class="tnote">Em làm từ 3 lượt mà chưa qua trạm (cần đúng ngay ít nhất 2/4 câu). Thầy hỏi em rồi bấm Mở trạm để em đi tiếp. Em lấy được sao thì tự hết khỏi danh sách.</p></div>`}
// Chủ đề nháp cùng bài với đúng một chủ đề đang giao: thay được bản đang giao (bản thử trạm luyện, 09/12/2026)
// Thay bài cũ bằng bản này: bản nháp, hoặc (10/12/2026) bản thử đã lỡ "Duyệt cho học sinh" nên thành hai bài đang giao trùng nhau.
const banThuTrung=t=>t.status==='giao'&&/^Bản thử/.test(t.nguon||'');
const thayDuoc=t=>(t.status!=='giao'||banThuTrung(t))&&!isDe(t)&&!!t.chuong&&TOPICS.filter(x=>x!==t&&x.khoi===t.khoi&&x.chuong===t.chuong&&x.status==='giao').length===1;
function bindNeedHelp(){$$('[data-motram]').forEach(b=>b.onclick=async()=>{b.disabled=true;try{await DB.doc('accounts/'+b.dataset.motram).update({motram:b.dataset.k});sfx.ok();b.textContent='Đã mở'}catch(e){b.disabled=false;msgBox('Chưa lưu được',esc(e.message))}})}
function track(){show('track');$('#trTitle').textContent='Theo dõi khối '+curK;const kh=curK,ix={},today=vnDay();
  if(typeof gvDu==='function'&&!gvDu(kh,()=>{if($$('.scr.on')[0]?.id==='track'&&$('#trTitle').textContent==='Theo dõi khối '+kh)track()})){$('#trk').innerHTML='<div class="tbox"><p>Đang tải tiến độ học sinh khối '+esc(kh)+'…</p></div>';$('#trBack').onclick=()=>{sfx.tap();area()};return}
  for(const t of TOPICS){if(t.khoi!==kh)continue;t.levels.forEach((l,li)=>l.qs.forEach(q=>{ix[q.key]={q,t,li}}))}
  const st=PLAYERS.filter(v=>v.khoi===kh).sort((a,b)=>(a.name||'').localeCompare(b.name||'','vi'));
  const A=ASG.filter(a=>a.khoi===kh||a.khoi===CHUYEN_TOAN&&st.some(v=>asgCho(a,v))).sort((a,b)=>(a.created||'').localeCompare(b.created||'')).slice(-6);
  const ptOf=v=>k=>{const b=v.best&&v.best[k];return b&&(b.st>0||b.t)?(b.t||'1970'):null};
  const agg={};for(const v of st)for(const [k,w] of Object.entries(v.wst||{})){if(!w.d||w.d<addDays(today,-14))continue;const g=agg[k]||(agg[k]={n:0,w:0,who:0});g.n+=w.n;g.w+=w.w;if(w.w)g.who++}
  const tlAll=TOPICS.filter(t=>t.khoi===kh&&isBM(t)&&t.status==='giao'&&!t.errors.length),tlOf=v=>tlAll.filter(t=>tlDone((v.bm||{})[t.id])).length; // Tự luận: chỉ đánh dấu đã làm, không điểm
  const hard=Object.entries(agg).filter(([k,g])=>g.n>=3&&g.w>0&&ix[k]).sort((a,b)=>b[1].w/b[1].n-a[1].w/a[1].n||b[1].w-a[1].w).slice(0,8);
  $('#trk').innerHTML=`${bgList(kh)}<h2 class="sect">Bảng tổng hợp</h2><div class="tbox"><div class="scrollx"><table class="trk"><thead><tr><th>Học sinh</th><th>Chuỗi</th><th>Rank</th><th>Elo<div class="th2">chỉ thầy xem</div></th>${A.map(a=>`<th><button type="button" class="lnk" data-bg="${a.id}">${esc(((TOPICS.find(t=>t.id===a.topicId)||{}).title||'?').slice(0,14))}</button><div class="th2">${asgMon(a)==='anh'?'Anh · ':''}${a.due?fmtDue(a.due):'không hạn'}</div></th>`).join('')}<th>Câu sai</th>${tlAll.length?`<th>Tự luận<div class="th2">${tlAll.length} bài</div></th>`:''}</tr></thead>
    <tbody>${st.map(v=>`<tr><td class="nm"><button class="lnk" data-rp="${v.id}">${esc(v.name||'?')}</button>${v.mau?' <small>(mẫu)</small>':''}</td><td>${liveStreak(v.st||{},today)||'—'}</td><td>${TIERS[tierP(v)].n}<div class="th2">${progTxt(tierP(v),v)}</div></td><td>${v.elo?`${v.elo.e}<div class="th2">${v.elo.n} câu</div>`:'—'}</td>${A.map(a=>{if(!asgCho(a,v))return '<td class="cell" title="Em không học môn này">·</td>';const s=asgStatus(a,ptOf(v));const c=s.complete?(s.late?'late':'ok'):s.overdue?'miss':'part';return `<td class="cell ${c}">${s.complete?(s.late?'Muộn':'✓'):s.passed+'/'+s.need}</td>`}).join('')}<td>${Object.values(v.rev||{}).filter(r=>r.in_notebook).length}</td>${tlAll.length?`<td class="cell ${tlOf(v)?'ok':''}">${tlOf(v)?'✓ '+tlOf(v):'—'}${Object.keys(v.tlr||{}).length?` · 🎁${Object.keys(v.tlr).length}`:''}</td>`:''}</tr>`).join('')}</tbody></table></div>
    ${st.length?'':'<p>Chưa có học sinh khối này chơi.</p>'}<p class="tnote">✓ đúng hạn · Muộn: xong sau hạn · a/b: đã qua a trên b màn · đỏ: quá hạn chưa xong. ·: em không học môn của bài này (bài Toán chỉ tính em học Toán, bài Anh chỉ tính em học Anh). Tự luận: ✓ số bài đã làm trọn, 🎁 số rương đã mở (không có điểm). Bấm tên học sinh để tạo báo cáo gửi phụ huynh.</p></div>
   ${needHelp(kh,st)}
   ${deScores(kh,st)}
   ${teacherExtra(kh,st,ix)}
   <h2 class="sect">Câu khối ${kh} sai nhiều nhất (14 ngày)</h2>
   ${hard.length?hard.map(([k,g])=>{const {q,t,li}=ix[k];let q2=q;try{q2=instantiate(q)}catch(e){}
     return `<div class="tbox hq"><div class="hqh"><span class="chip nhap">${Math.round(g.w/g.n*100)}% sai</span><span class="chip">${g.w}/${g.n} lượt · ${g.who} em</span><small>${esc(t.title)} · mức ${li+1}</small></div><div class="stem">${tex(q2.stem)}</div><div class="vans">${answerHTML(q2)}</div><button class="btn sm alt" data-eq="${t.id}|${k}" style="margin-top:8px">✎ Sửa câu này</button></div>`}).join('')
     :'<div class="tbox"><p>Chưa đủ dữ liệu (cần ít nhất 3 lượt trả lời mỗi câu).</p></div>'}`;
  typeset($('#trk'));bindNeedHelp();bgGan('#trk',track);$('#trBack').onclick=()=>{sfx.tap();area()};$$('#trk [data-rp]').forEach(b=>b.onclick=()=>parentReport(PLAYERS.find(p=>p.id===b.dataset.rp)));
  $$('#trk [data-dh]').forEach(b=>b.onclick=()=>{sfx.tap();const [vid,tid]=b.dataset.dh.split('|');deHistBox(PLAYERS.find(p=>p.id===vid),TOPICS.find(t=>t.id===tid))});
  $$('#trk [data-eq]').forEach(b=>b.onclick=()=>{const [tid,k]=b.dataset.eq.split('|'),t=TOPICS.find(x=>x.id===tid),bs=qBlocks(t.raw),i=bs.findIndex(x=>!x.man&&parseOne(x.raw).q?.key===k);if(i<0)return toast('Không tìm thấy câu này.');editQ(t,i)})}

/* ---------- giáo viên: sửa câu hỏi ---------- */
function qBlocks(text){const out=[],re=new RegExp('\\\\man\\s*\\{([^}]*)\\}\\s*\\{([^}]*)\\}|\\\\begin\\{('+QTYPES+')\\}[\\s\\S]*?\\\\end\\{\\3\\}','g');let m,lv=-1;
  while((m=re.exec(text))){if(m[1]!==undefined){lv++;out.push({man:true,lv,n:m[1].trim(),name:m[2].trim(),start:m.index,end:m.index+m[0].length})}
    else out.push({lv:Math.max(lv,0),type:m[3],start:m.index,end:m.index+m[0].length,raw:m[0]})}
  return out}
function parseOne(raw){const P=parseBank('\\chude{x}\n\\man{1}{x}\n'+raw);const n=(raw.match(new RegExp('\\\\begin\\{('+QTYPES+')\\}','g'))||[]).length;
  const errs=P.errors.map(e=>e.msg);congThucLoi(raw).forEach(e=>errs.push(e.msg));if(n!==1)errs.push(n?'Mỗi lần chỉ sửa một câu (một cặp \\begin…\\end).':'Chưa có \\begin{ex|extf|exfb|exmatch|extl}…\\end{…}.');
  return {q:P.levels[0]&&P.levels[0].qs[0],errors:errs}}
const QT={ex:'\\begin{ex}\nĐề bài\n\\choice{$A$ \\sai{Vì sao A sai}}{\\True $B$}{$C$ \\sai{Vì sao C sai}}{$D$ \\sai{Vì sao D sai}}\n\\goiy{Gợi ý}\n\\loigiai{Lời giải}\n\\end{ex}',
  extf:'\\begin{extf}\nĐề bài. Mỗi khẳng định sau đúng hay sai?\n\\choiceTF{\\True Ý a}{Ý b}{\\True Ý c}{Ý d}\n\\loigiai{Lời giải}\n\\end{extf}',
  exfb:'\\begin{exfb}\nĐề bài\n\\shortans{đáp số}\n\\saithuong{đáp số sai hay gặp}{Vì sao sai}\n\\loigiai{Lời giải}\n\\end{exfb}',
  extl:'\\begin{extl}\nĐề bài tự luận (học sinh làm vào vở).\n\\goiy{Gợi ý 1: hướng làm}\n\\goiy{Gợi ý 2: bước tiếp theo}\n\\end{extl}',
  expl:'\\begin{expl}\nXếp mỗi thẻ vào đúng nhóm.\n\\muc{1}\n\\nhom{Nhóm 1}{thẻ}{thẻ}\n\\nhom{Nhóm 2}{thẻ \\sai{Vì sao không thuộc nhóm 1}}{thẻ}\n\\loigiai{Lời giải}\n\\end{expl}',
  exld:'\\begin{exld}\nMỗi khẳng định luôn đúng, có khi đúng hay không bao giờ đúng?\n\\luon{khẳng định}\n\\cokhi{khẳng định \\sai{Phản ví dụ}}\n\\khong{khẳng định}\n\\loigiai{Lời giải}\n\\end{exld}',
  exloi:'\\begin{exloi}\nBạn An giải như sau. Chạm vào dòng sai.\n\\dong{dòng 1}\n\\dongsai{dòng sai}{Vì sao sai}\n\\dong{dòng 3}\n\\lydo{\\True lí do đúng}{lí do khác}\n\\loigiai{Lời giải đúng}\n\\end{exloi}',
  exdien:'\\begin{exdien}\nHoàn thành lời giải: Xét hai tam giác có \\dien{$AB=DE$}, ... nên bằng nhau (\\dien{c.c.c}).\n\\thenhieu{c.g.c}{g.c.g}\n\\loigiai{Lời giải}\n\\end{exdien}',
  exfbs:'\\begin{exfbs}\nĐề bài\n\\oso{$x=$}{3}\n\\oso{$y=$}{-2}\n\\loigiai{Lời giải}\n\\end{exfbs}',
  exuoc:'\\begin{exuoc}\nƯớc lượng số đo góc.\n\\thanh{0}{180}{5}{60}{10}\n\\donvi{°}\n\\loigiai{Lời giải}\n\\end{exuoc}',
  exsx:'\\begin{exsx}\nĐề bài. Sắp xếp các bước thành lời giải đúng.\n\\buoc{Bước 1}\n\\buoc[1]{Bước 2 (đổi chỗ được với bước 3)}\n\\buoc[1]{Bước 3}\n\\buoc{Bước 4}\n\\nhieu{Khối sai}{Vì sao sai}\n\\loigiai{Lời giải}\n\\end{exsx}',
  exsd:'\\begin{exsd}\nĐề bài. Chứng minh ...\n\\nut{1}{Kết luận}{căn cứ của kết luận}\n\\nut{2}[1]{Ô cần có để suy ra ô 1}{căn cứ}\n\\nut{3}[2]{Giả thiết}{giả thiết}\n\\nut{4}[2]{Điều đã biết}{căn cứ}\n\\an{2}\n\\anly{2}\n\\nhieu{Mệnh đề sai}{Vì sao sai}\n\\nhieuly{Căn cứ sai}{Vì sao sai}\n\\end{exsd}',
  exmatch:'\\begin{exmatch}\nNối mỗi ý ở cột trái với ý đúng ở cột phải.\n\\pair{trái 1}{phải 1}\n\\pair{trái 2}{phải 2}\n\\pair{trái 3}{phải 3}\n\\end{exmatch}'};
function qedit(t){QE=t.id;t=TOPICS.find(x=>x.id===QE)||t;show('track');$('#trTitle').textContent='Sửa câu hỏi';const bs=qBlocks(t.raw);let no=0,mn=null;
  const E=isDe(t)?{}:eloTab(t.khoi,()=>{if(QE===t.id&&$$('.scr.on')[0]?.id==='track'&&$('#trTitle').textContent==='Sửa câu hỏi')qedit(t)});
  $('#trk').innerHTML=`<div class="tbox"><b>${esc(t.title)}</b><p class="tnote">Bấm <b>Sửa</b> để chỉnh LaTeX của từng câu, có xem trước trước khi lưu. Mức 4 chỉ dùng cho Thi đấu.</p>
     ${t.errors.length?`<div class="err">Chủ đề đang có lỗi:<br>${t.errors.map(esc).join('<br>')}</div>`:''}
     <div class="tbtns2" style="margin:8px 0 0"><button class="btn sm alt" id="qTh">${t.theory?'Sửa lý thuyết':'+ Thêm lý thuyết'}</button><button class="btn sm alt" id="qAll">Sửa toàn bộ LaTeX</button>${t.prev?'<button class="btn sm alt" id="qUndo">Hoàn tác lần lưu trước</button>':''}</div></div>`+(/\\begin\{tikzpicture\}/.test(t.raw||'')?dhBox():'')+
   bs.map((b,i)=>{if(b.man){mn=Number(b.n)||b.lv+1;return `<h2 class="sect">Mức ${esc(b.n)} · ${esc(b.name)}<button class="btn sm" data-add="${b.lv}">+ Thêm câu</button></h2>`}
     const {q,errors}=parseOne(b.raw);let q2=q;try{if(q)q2=instantiate(q)}catch(e){}no++;
     return `<div class="tbox qrow${errors.length?' bad':''}"><div class="hqh"><span class="chip">Câu ${no}</span><span class="chip nhap">${TYPE[b.type]}</span>${q&&q.params?'<span class="chip">có tham số</span>':''}${q&&q.hints?`<span class="chip">${q.hints.length} gợi ý</span>`:''}${q&&!isDe(t)?eloChip(E[q.key],mn||(E[q.key]||[])[3]):''}</div>
       ${errors.length?`<div class="err">${errors.map(esc).join('<br>')}</div>`:''}${q2?`<div class="stem">${tex(q2.stem)}</div><div class="vans">${answerHTML(q2)}</div>`:''}
       <div class="qbtn"><button class="btn sm" data-e="${i}">✎ Sửa</button><button class="btn sm alt" data-d="${i}">Xóa</button></div></div>`}).join('')+
   (bs.some(b=>b.man)?'':`<div class="tbox"><button class="btn sm" data-add="0">+ Thêm câu</button></div>`);
  typeset($('#trk'));$('#trBack').onclick=()=>{sfx.tap();QE=null;BANKON?bank(true):journeyOr()};
  $$('#trk [data-e]').forEach(b=>b.onclick=()=>{sfx.tap();editQ(t,+b.dataset.e)});
  $$('#trk [data-add]').forEach(b=>b.onclick=()=>{sfx.tap();editQ(t,null,+b.dataset.add)});
  $$('#trk [data-d]').forEach(b=>b.onclick=()=>{const blk=bs[+b.dataset.d];overlay(`<h2>Xóa câu này?</h2><p>Câu sẽ bị xóa khỏi chủ đề. Thầy có thể bấm "Hoàn tác lần lưu trước" nếu xóa nhầm.</p><button class="btn co" id="dy">Xóa</button><button class="btn alt" id="dn">Thôi</button>`);
    $('#dn').onclick=closeOvl;$('#dy').onclick=()=>saveText(t,t.raw.slice(0,blk.start).replace(/[ \t]*\n?$/,'')+t.raw.slice(blk.end),'Đã xóa câu.')});
  $('#qTh').onclick=()=>{sfx.tap();editTheory(t)};
  dhGan();
  $('#qAll').onclick=()=>{overlay(`<h2>LaTeX của chủ đề</h2><textarea class="code" id="qa" spellcheck="false">${esc(t.raw)}</textarea><div id="qaErr"></div><button class="btn" id="qaS">Lưu</button><button class="btn alt" id="qaC">Hủy</button>`);
    $('#qaC').onclick=closeOvl;$('#qaS').onclick=()=>{const v=t.khoi===CHUYEN_TOAN?danDeTex($('#qa').value,t.title):$('#qa').value,P=parseTopic(v);if(P.errors.length){$('#qaErr').innerHTML=`<div class="err">${P.errors.map(esc).join('<br>')}</div>`;return}saveText(t,v,'Đã lưu chủ đề.')}};
  $('#qUndo')&&($('#qUndo').onclick=()=>saveText(t,t.prev,'Đã hoàn tác.'))}
function journeyOr(){if(curK===CHUYEN_TOAN)return onTap();const t=TOPICS.find(x=>x.id===curT?.id);if(t&&isDe(t))onTap();else journey()}
async function saveText(t,text,msg,extra){try{const changes=extra||{text,banTruoc:t.raw,capnhat:new Date().toISOString()};const r=await DB.doc('topics/'+t.id).update({...changes,base:t.upd});if(r&&r.updated_at){t.upd=r.updated_at;t.prev=t.raw;t.raw=text;const P=parseTopic(text);t.theory=P.theory;t.lesson=P.lesson;t.chat=P.chat;t.chatValid=P.chatValid}closeOvl();sfx.ok();toast(msg);const on=$$('.scr.on')[0]?.id;if(QE&&on==='track')qedit(TOPICS.find(x=>x.id===QE)||t);else if(BANKON&&on==='track')bank(true);return true}
  catch(e){msgBox('Chưa lưu được',esc(e&&e.message||'Lỗi kết nối').replace(/\n/g,'<br>'));if(e&&e.status===409&&typeof loadAll==='function')loadAll().then(()=>{const on=$$('.scr.on')[0]?.id;if(on!=='track')return;if(QE){const x=TOPICS.find(y=>y.id===QE);if(x)qedit(x)}else if(BANKON)bank(true)}).catch(()=>{})}}
function editQ(t,bi,lvNew){const bs=qBlocks(t.raw),b=bi!=null?bs[bi]:null;const initialType=t.khoi===CHUYEN_TOAN?'extl':'ex';let raw=b?b.raw:QT[initialType];
  overlay(`<h2 style="font-size:26px">${b?'Sửa câu hỏi':'Thêm câu mới'}</h2>${b?'':`<div class="seg qtype">${Object.entries(TYPE).filter(([k])=>t.khoi!==CHUYEN_TOAN||k==='extl').map(([k,v])=>`<button data-qt="${k}" class="${k===initialType?'on':''}">${v}</button>`).join('')}</div>`}
    <textarea class="code" id="qx" spellcheck="false">${esc(raw)}</textarea>
    <p class="tnote" style="text-align:left">Đáp án đúng đánh dấu <b>\\True</b>. Báo lỗi khi chọn sai: <b>\\sai{…}</b> trong phương án/ý, câu điền số dùng <b>\\saithuong{đáp số sai}{vì sao}</b>. Gợi ý: <b>\\goiy{…}</b>, lời giải: <b>\\loigiai{…}</b>. Đề tự luận: gợi ý từng bước <b>\\begin{huongdan} \\buocgiai{mục tiêu}{gợi ý}{vì sao} … \\begin{sodo} \\nut{1}{…}{} \\end{sodo} \\end{huongdan}</b> (mỗi bước hoặc sơ đồ là một gợi ý mở bằng XP; có thể kèm một hình TikZ với \\sang{k}{…}). Tham số: dòng <b>%@ a = ngaunhien(2,9)</b> rồi dùng <b>{{a}}</b>.</p>
    <div class="qpv" id="qpv"></div><button class="btn" id="qS">Lưu câu</button><button class="btn alt" id="qC">Hủy</button>`);
  const pv=()=>{const {q,errors}=parseOne($('#qx').value);let h='';
    if(errors.length)h=`<div class="err">${errors.map(esc).join('<br>')}</div>`;
    else{let q2=q;try{q2=instantiate(q)}catch(e){}h=`<div class="pvh">Xem trước${q.params?' (một bộ số ngẫu nhiên)':''}</div><div class="stem">${tex(q2.stem)}</div><div class="vans">${answerHTML(q2)}</div>${q2.hints?q2.hints.map((x,i)=>`<div class="vh"><b>Gợi ý ${i+1}.</b> ${tex(x)}</div>`).join(''):''}${q2.sol?`<div class="sol"><b>Lời giải.</b> ${tex(q2.sol)}</div>`:''}`}
    $('#qpv').innerHTML=h;typeset($('#qpv'));return !errors.length};
  let tm=null;$('#qx').oninput=()=>{clearTimeout(tm);tm=setTimeout(pv,500)};pv();
  $$('#panel [data-qt]').forEach(x=>x.onclick=()=>{$$('#panel [data-qt]').forEach(y=>y.classList.toggle('on',y===x));$('#qx').value=QT[x.dataset.qt];pv()});
  $('#qC').onclick=closeOvl;
  $('#qS').onclick=()=>{if(!pv())return;const v=$('#qx').value.trim();let text;
    if(b)text=t.raw.slice(0,b.start)+v+t.raw.slice(b.end);
    else if(typeof lvNew==='string')text=t.raw.replace(/\s*$/,'')+'\n\n'+lvNew+'\n'+v+'\n';
    else{const nx=bs.find(x=>x.man&&x.lv===lvNew+1);const at=nx?nx.start:t.raw.length;text=t.raw.slice(0,at).replace(/\s*$/,'')+'\n'+v+'\n\n'+t.raw.slice(at)}
    if(parseTopic(text).errors.length>t.errors.length){$('#qpv').insertAdjacentHTML('afterbegin','<div class="err">Lưu câu này làm chủ đề phát sinh lỗi, thầy kiểm tra lại.</div>');return}
    saveText(t,text,b?'Đã lưu câu hỏi.':'Đã thêm câu mới.')}}

/* Sửa trạm ngay lúc đang xem (giáo viên, thầy nhờ 04/12/2026): nút ✎ Sửa mở đúng khối \begin{tram}…\end{tram}
   của trạm đang xem, tự tìm tới chữ của màn đang hiện. Lưu bằng saveText (giữ bản trước, chặn ghi đè khi bài vừa bị sửa nơi khác).
   Tệp .tex trên máy: scripts/nap-tram.mjs không ghi đè bản sửa trên app (mới hơn tệp); --keo kéo bản app về tệp. */
function tramBlocks(text){const out=[],re=/\\begin\{tram\}[\s\S]*?\\end\{tram\}/g;let m;while((m=re.exec(text)))out.push({start:m.index,end:m.index+m[0].length,raw:m[0]});return out}
function gvSuaNut(t,i){const s=$('#theory');if(!s||!tramBlocks(t.raw)[i])return;
  s.insertAdjacentHTML('beforeend','<button class="gvsua" id="gvSua" aria-label="Sửa trạm này">✎ Sửa</button>');
  $('#gvSua').onclick=()=>{sfx.tap();editTram(t,i,doanDangXem(t.raw))}}
// Vài chữ (không công thức) của màn đang hiện mà có trong mã nguồn: đọc từ cuối khung chat lên
function doanDangXem(raw){const L=($('#thBody')?.innerText||'').split('\n').map(x=>x.trim()).reverse();
  for(const l of L)for(const w of l.split(/[.,:;!?()]/).map(x=>x.trim()).filter(x=>x.length>=12&&!/[=+−×÷^_\\$]/.test(x)))if(raw.includes(w))return w;return ''}
function editTram(t,i,hint){const b=tramBlocks(t.raw)[i];if(!b)return toast('Không tìm thấy trạm này trong bài.');
  overlay(`<h2 style="font-size:24px">Sửa trạm ${i+1}</h2>
    <div class="gvtim"><input id="txF" placeholder="Tìm chữ trong trạm, Enter để tìm tiếp"></div>
    <textarea class="code" id="tx" spellcheck="false" style="min-height:52vh">${esc(b.raw)}</textarea><div id="txE"></div>
    <p class="tnote" style="text-align:left">Lưu xong trạm mở lại từ đầu với bản mới; học sinh thấy bản mới ở lần mở trạm sau.</p>
    <button class="btn" id="txS">Lưu trạm</button><button class="btn alt" id="txC">Hủy</button>`);
  const ta=$('#tx'),chon=(s,tu=0)=>{const v=ta.value;let k=v.indexOf(s,tu);if(k<0&&tu)k=v.indexOf(s);if(k<0)return false;
    ta.focus();ta.setSelectionRange(k,k+s.length);const lh=parseFloat(getComputedStyle(ta).lineHeight)||20;ta.scrollTop=Math.max(0,(v.slice(0,k).split('\n').length-4)*lh);return true};
  if(hint)setTimeout(()=>chon(hint),60);
  $('#txF').onkeydown=e=>{if(e.key!=='Enter')return;e.preventDefault();const s=e.target.value.trim();if(s&&!chon(s,ta.selectionEnd))toast('Không thấy chữ này trong trạm.');e.target.focus()};
  const moi=()=>t.raw.slice(0,b.start)+ta.value.trim()+t.raw.slice(b.end);
  const kt=()=>{const P=parseTopic(moi()),ok=P.errors.length<=t.errors.length;$('#txE').innerHTML=ok?'':`<div class="err">${P.errors.map(esc).join('<br>')}</div>`;return {P,ok}};
  let tm=null;ta.oninput=()=>{clearTimeout(tm);tm=setTimeout(kt,500)};
  $('#txC').onclick=closeOvl;
  $('#txS').onclick=async()=>{if(ta.value.trim()===b.raw.trim())return closeOvl();const {P,ok}=kt();if(!ok)return;
    if(await saveText(t,moi(),'Đã lưu trạm.')){t.levels=P.levels;t.errors=P.errors;t.warnings=P.warnings;t.trams=P.trams;startTram(t,i)}}}

/* ---------- Elo câu hỏi (chỉ giáo viên, lib/elo.js) ----------
   r = [elo, lượt, % đúng, mức lúc làm]. Đủ ELO_DU lượt mới so với mức thầy gắn: Elo 800/1000/1200/1400 ứng với mức 1/2/3/4. */
const ELO_DU=15,mucElo=e=>Math.min(4,Math.max(1,Math.round((e-600)/200))),KEYC=new Map();
const eloTab=(kh,lai)=>typeof eloQ==='function'?eloQ(kh,lai):{};
const keyRaw=raw=>{if(!KEYC.has(raw))KEYC.set(raw,(parseOne(raw).q||{}).key||'');return KEYC.get(raw)};
const eloLech=(r,muc)=>r&&r[1]>=ELO_DU&&muc?mucElo(r[0])-muc:0;
function eloChip(r,muc){if(!r)return ''; // câu chưa ai làm: không gắn nhãn cho đỡ rối
  if(r[1]<ELO_DU)return '<span class="chip">Elo '+r[0]+' · '+r[1]+' lượt (chưa đủ dữ liệu)</span>';
  const l=eloLech(r,muc);return '<span class="chip">Elo '+r[0]+' · '+r[1]+' lượt · '+r[2]+'% đúng</span>'+(l?'<span class="chip nhap">⚠ Gắn mức '+muc+' nhưng '+(l>0?'khó':'dễ')+' như mức '+mucElo(r[0])+'</span>':'')}
/* ---------- Nút "Dịch hình ngay" (12/12/2026): chạy ngay workflow GitHub dịch TikZ, khỏi đợi lịch 15 phút ----------
   Máy chủ: app/api/admin/dich-hinh (khoá GitHub giữ ở máy chủ). Hộp hiện ở Ngân hàng câu hỏi và trang Sửa câu hỏi. */
const DH={st:null,batDau:0,tm:null,at:0};
const dhBox=()=>`<div class="tbox" id="dhBox"><b>Hình TikZ</b><p class="tnote" id="dhTxt">Đang xem tình trạng hình…</p><div class="tbtns2" id="dhBtn" style="margin-top:8px"></div></div>`;
const dhGio=s=>{const d=new Date(s),p=n=>String(n).padStart(2,'0');return isNaN(d)?'':`${p(d.getHours())}:${p(d.getMinutes())} ngày ${d.getDate()}/${d.getMonth()+1}`};
// Lần chạy là của lần bấm này khi tạo sau lúc bấm (lệch giờ máy cho phép 1 phút)
const dhCuaMinh=r=>r&&DH.batDau&&Date.parse(r.tao)>=DH.batDau-60000;
function dhVe(){const T=$('#dhTxt'),B=$('#dhBtn');if(!T||!B)return;const s=DH.st;
  if(!s){T.textContent='Đang xem tình trạng hình…';B.innerHTML='';return}
  if(s.loiTai){T.textContent='Chưa xem được tình trạng hình: '+s.loiTai;B.innerHTML='<button class="btn sm alt" id="dhLai">Thử lại</button>';$('#dhLai').onclick=()=>{sfx.tap();dhTai(true)};return}
  const h=s.hinh,r=s.run,dem=h?(h.chua?`<b>${h.chua} hình chưa dịch</b>`:'Mọi hình đã dịch')+(h.loi?` · ${h.loi} hình dịch lỗi (sửa mã TikZ rồi bấm "Dịch lại hình lỗi")`:''):'';
  const dang=r&&r.status!=='completed',cho=DH.batDau&&!dhCuaMinh(r);
  let tt='';
  if(!s.coKhoa)tt='Máy chủ chưa có khoá GitHub nên chưa bấm dịch ngay được; hình vẫn tự dịch sau khoảng 15 phút.';
  else if(s.loi)tt='Chưa hỏi được GitHub: '+esc(s.loi);
  else if(cho)tt='Đã gửi lệnh, đang chờ GitHub nhận việc…';
  else if(dang)tt=`Đang dịch (bắt đầu ${dhGio(r.tao)}), thường mất 2–5 phút.`;
  else if(r)tt=`Lần dịch gần nhất: ${dhGio(r.xong||r.tao)}, ${r.conclusion==='success'?'xong':r.conclusion==='failure'?'<b>có hình lỗi</b>':esc(r.conclusion||'')}.`;
  T.innerHTML=[dem,tt].filter(Boolean).join('<br>')+(r&&r.url&&s.coKhoa&&!cho?` <a href="${esc(r.url)}" target="_blank" rel="noopener">Xem trên GitHub</a>`:'');
  const khoa=!s.coKhoa||dang||cho;
  B.innerHTML=`<button class="btn sm" id="dhGo" ${khoa?'disabled':''}>${dang||cho?'Đang dịch…':'Dịch hình ngay'}</button>`+(h&&h.loi&&s.coKhoa?`<button class="btn sm alt" id="dhLoi" ${khoa?'disabled':''}>Dịch lại hình lỗi</button>`:'');
  $('#dhGo')&&($('#dhGo').onclick=()=>dhChay(false));$('#dhLoi')&&($('#dhLoi').onclick=()=>dhChay(true))}
async function dhTai(ve){clearTimeout(DH.tm);if(ve){DH.st=null;dhVe()}
  const truoc=DH.st&&DH.st.run;
  try{DH.st=await api('/api/admin/dich-hinh');DH.at=Date.now()}catch(e){DH.st={loiTai:e.message}}
  const r=DH.st.run,xong=r&&r.status==='completed'&&dhCuaMinh(r);
  if(xong){DH.batDau=0;// vừa dịch xong lần thầy bấm: tải lại bài để hình mới hiện ngay
    if(r.conclusion==='success'){sfx.ok();toast('Đã dịch xong hình TikZ.')}else toast('Dịch hình xong nhưng có hình lỗi.');
    if(typeof loadAll==='function')loadAll(true).then(()=>typeof softRefresh==='function'&&softRefresh()).catch(()=>{})}
  else if(truoc&&truoc.status!=='completed'&&r&&r.id===truoc.id&&r.status==='completed'&&typeof loadAll==='function')loadAll(true).then(()=>typeof softRefresh==='function'&&softRefresh()).catch(()=>{});
  dhVe();
  // Đang chờ hoặc đang dịch: hỏi lại 10 giây một lần, chỉ khi hộp còn trên màn hình
  if($('#dhBox')&&(DH.batDau||(r&&r.status!=='completed')))DH.tm=setTimeout(()=>{if($('#dhBox'))dhTai()},10000)}
async function dhChay(lai){sfx.tap();const b=$('#dhGo');if(b)b.disabled=true;
  try{const j=await api('/api/admin/dich-hinh',{dichLaiLoi:!!lai});
    if(j.dangChay){DH.st={...DH.st,run:j.run};toast('Đang có một lần dịch chạy dở, Cherry đợi lần đó xong.')}
    else{DH.batDau=Date.parse(j.batDau)||Date.now();toast('Đã gửi lệnh dịch hình.')}
    dhVe();setTimeout(()=>dhTai(),4000)}
  catch(e){if(b)b.disabled=false;msgBox('Chưa dịch được',esc(e.message))}}
// Gắn hộp sau khi vẽ trang: dùng kết quả đã có (dưới 20 giây) cho đỡ hỏi GitHub mỗi lần vẽ lại
function dhGan(){if(!$('#dhBox'))return;dhVe();if(!DH.st||DH.st.loiTai||Date.now()-DH.at>20000||DH.batDau)dhTai()}
/* ---------- Ngân hàng câu hỏi (chỉ giáo viên) ---------- */
const BK={tab:'all',k:'',bai:'',man:'',type:'',st:'',q:'',lim:25,tdOpen:false,cur:[]};
const BK_ST={nhap:'Nháp',giao:'Đã duyệt',an:'Đã ẩn'},BK_MAN=['','Nhận biết','Thông hiểu','Vận dụng','Vận dụng cao'];
const bankLessons=k=>{const r=routeTopics(k),rest=TOPICS.filter(t=>t.khoi===k&&!isDe(t)&&!r.includes(t));return [...r,...rest]};
const bankDes=k=>TOPICS.filter(t=>t.khoi===k&&isDe(t)).sort((a,b)=>a.order-b.order||a.title.localeCompare(b.title,'vi'));
function bankItems(k){const out=[];for(const t of [...bankLessons(k),...bankDes(k)]){let n=1,cm=false;
  qBlocks(t.raw).forEach((b,bi)=>{if(b.man){n=Number(b.n)||b.lv+1;cm=true;return}out.push({t,bi,b,n,cm})})}return out}
function bank(keep){const y=keep?window.scrollY:0,sy=keep?$('#trk').scrollTop:0;BANKON=true;QE=null;
  if(!BK.k)BK.k=curK||(ACC&&ACC.khoi)||'8';
  show('track');$('#trTitle').textContent='Ngân hàng câu hỏi';
  const ks=[...new Set([...KHOI,...TOPICS.map(t=>t.khoi)])].filter(k=>/^\d+$/.test(k)).sort((a,b)=>a-b);
  $('#trk').innerHTML=`<div class="seg">${[['all','Tất cả câu'],['td','Thi đấu'],['de','Ôn tập'],['chat','Lý thuyết kiểu chat']].map(([v,l])=>`<button data-tab="${v}" class="${BK.tab===v?'on':''}">${l}</button>`).join('')}</div>
    <div class="seg sm">${ks.map(k=>`<button data-k="${k}" class="${BK.k===k?'on':''}">Khối ${k}</button>`).join('')}</div>${dhBox()}`+
    (BK.tab==='chat'?chatSettingsHTML():BK.tab==='de'?bankDeHTML():(BK.tab==='td'?tdTopHTML(BK.k):'')+bankFilterHTML()+'<div id="bkSum"></div><div id="bkList"></div>');
  $('#trBack').onclick=()=>{sfx.tap();BANKON=false;subjects()};
  $$('#trk [data-tab]').forEach(b=>b.onclick=()=>{sfx.tap();BK.tab=b.dataset.tab;BK.lim=25;BK.bai='';bank()});
  $$('#trk [data-k]').forEach(b=>b.onclick=()=>{sfx.tap();BK.k=b.dataset.k;BK.bai='';BK.lim=25;bank()});
  dhGan();
  if(BK.tab==='chat')bindChatSettings();else if(BK.tab==='de')bindDe();else{if(BK.tab==='td')bindTdTop(BK.k);bindBankFilters();bankList()}
  if(keep){window.scrollTo(0,y);$('#trk').scrollTop=sy}}
function chatSettingsHTML(){
  const rows=KHOI.map(k=>{
    const topics=TOPICS.filter(topic=>topic.khoi===k&&topic.status==='giao');
    const missing=topics.filter(topic=>!topic.chatValid);
    const enabled=BAI_CHAT_KHOI.includes(Number(k)),ready=topics.length>0&&!missing.length;
    return `<div class="tbox"><b>Khối ${k}: ${topics.length-missing.length}/${topics.length} bài đã có bản chat</b>
      <p>${enabled?'Đang bật':'Đang tắt'}</p>
      ${missing.length?`<details><summary>${missing.length} bài còn thiếu</summary><ul>${missing.map(t=>`<li>${esc(t.title)}</li>`).join('')}</ul></details>`:''}
      <button type="button" class="btn sm alt" data-chat-grade="${k}" ${!enabled&&!ready?'disabled':''}>${enabled?'Tắt':'Bật'}</button>
      ${!enabled&&!ready&&topics.length?`<button type="button" class="btn sm alt" data-chat-grade="${k}" data-early>Bật sớm…</button>`:''}</div>`;
  });
  return '<section aria-label="Lý thuyết kiểu chat">'+rows.join('')+'</section>';
}
function bindChatSettings(){
  $$('#trk [data-chat-grade]').forEach(button=>button.onclick=async()=>{
    if(button.disabled)return;
    const khoi=Number(button.dataset.chatGrade),enabled=!BAI_CHAT_KHOI.includes(khoi);
    const confirmEarly=button.hasAttribute('data-early');
    if(confirmEarly&&!window.confirm('Bật sớm cho khối '+khoi+'? Các bài còn thiếu vẫn dùng lý thuyết cũ.'))return;
    button.disabled=true;
    try{
      const result=await DB.doc('settings/chat').update({khoi,enabled,confirmEarly});
      BAI_CHAT_KHOI=chatGrades(result.chatGrades);
      sfx.ok();toast('Đã '+(enabled?'bật':'tắt')+' kiểu chat khối '+khoi+'.');bank(true);
    }catch(error){button.disabled=false;msgBox('Chưa lưu được',esc(error.message))}
  });
}
function bankFilterHTML(){const td=BK.tab==='td',ls=bankLessons(BK.k),des=bankDes(BK.k);
  const sel=(id,cur,opts)=>`<select class="name" id="${id}">${opts.map(([v,l])=>`<option value="${esc(v)}" ${String(cur)===String(v)?'selected':''}>${esc(l)}</option>`).join('')}</select>`;
  const lab=t=>(t.chuong?t.chuong.replace(/^k\d+-/,'').toUpperCase()+' · ':'')+t.title;
  if(BK.bai&&!ls.concat(td?[]:des).some(t=>t.id===BK.bai))BK.bai='';
  const lvFrom=m=>{const i=RANK_BY_TIER.findIndex(r=>r[m]>0);return i<0?'chưa dùng':'từ bậc '+((TIERS[i]||{}).n||i+1)};
  return `<div class="tbox">${td?`<p class="tnote" style="margin:0 0 8px">Kho Thi đấu khối ${BK.k}: mọi câu Mức 1–4 của các bài và Kho Thi đấu <b>đã duyệt</b>, không lỗi, không tính đề ôn tập${mocOf(BK.k)?`, chỉ trong ${chRange(mocOf(BK.k))}`:''}. Bài nháp, ẩn hoặc sau mốc chưa vào kho. Mức 3 dùng ${lvFrom(2)}, Mức 4 dùng ${lvFrom(3)}.</p>`:''}
    <div class="bkgrid">${sel('bkBai',BK.bai,[['','Tất cả bài'],...ls.map(t=>[t.id,lab(t)]),...(td?[]:des.map(t=>[t.id,'Ôn tập · '+t.title]))])}
    ${sel('bkMan',BK.man,[['','Mọi mức'],['1','Mức 1'],['2','Mức 2'],['3','Mức 3'],['4','Mức 4']])}
    ${sel('bkType',BK.type,[['','Mọi dạng'],...Object.entries(TYPE)])}${td?'':sel('bkSt',BK.st,[['','Mọi trạng thái bài'],...Object.entries(BK_ST)])}</div>
    <input class="name" id="bkQ" placeholder="Tìm chữ trong đề, đáp án, lời giải…" value="${esc(BK.q)}"></div>`}
function bindBankFilters(){const on=(id,k)=>{const el=$('#'+id);if(el)el.onchange=()=>{BK[k]=el.value;BK.lim=25;bankList()}};
  on('bkBai','bai');on('bkMan','man');on('bkType','type');on('bkSt','st');let tm=null;
  $('#bkQ').oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{BK.q=$('#bkQ').value;BK.lim=25;bankList()},300)}}
function bankList(){const td=BK.tab==='td',qq=plain(BK.q),all=bankItems(BK.k),E=eloTab(BK.k,()=>{if(BANKON&&$$('.scr.on')[0]?.id==='track'&&$('#bkList'))bankList()});let it=all;
  // Elo (chỉ giáo viên): bài có \man thì so với mức đang gắn; bài theo trạm thì so với mức lúc học sinh làm
  const mucX=x=>{const r=E[keyRaw(x.b.raw)];return x.cm?x.n:r&&r[3]},lechX=x=>!isDe(x.t)&&eloLech(E[keyRaw(x.b.raw)],mucX(x)),nLech=Object.keys(E).length?all.filter(lechX).length:0;
  if(BK.lech)it=it.filter(lechX);BK.E=E;BK.mucX=mucX;
  // Câu có công thức lệch ($ thiếu/thừa, ngoặc {} không cân): học sinh thấy nguyên mã LaTeX (10/12/2026)
  const ctX=x=>congThucLoi(x.b.raw).length>0,nCt=all.filter(ctX).length;if(BK.ct&&!nCt)BK.ct=false;if(BK.ct)it=it.filter(ctX);
  if(td)it=it.filter(x=>!isDe(x.t)&&x.t.status==='giao'&&!x.t.errors.length&&inMoc(x.t));
  if(BK.bai)it=it.filter(x=>x.t.id===BK.bai);
  if(BK.man)it=it.filter(x=>String(x.n)===BK.man);
  if(BK.type)it=it.filter(x=>x.b.type===BK.type);
  if(!td&&BK.st)it=it.filter(x=>x.t.status===BK.st);
  if(qq)it=it.filter(x=>plain(x.b.raw).includes(qq));
  const c={},ty={};it.forEach(x=>{c[x.n]=(c[x.n]||0)+1;ty[x.b.type]=(ty[x.b.type]||0)+1});
  const bt=BK.bai&&TOPICS.find(t=>t.id===BK.bai),addN=isDe(bt||{})?1:(Number(BK.man)||(td?4:1));
  $('#bkSum').innerHTML=(nCt?`<button class="btn sm ${BK.ct?'':'co'}" id="bkCt">${BK.ct?'✓ ':'⚠ '}Câu công thức lỗi, học sinh thấy mã LaTeX (${nCt})</button>`:'')+(nLech||BK.lech?`<button class="btn sm ${BK.lech?'':'alt'}" id="bkLech">${BK.lech?'✓ ':''}Câu lệch mức theo Elo (${nLech})</button>`:'')+`<p class="bksum"><b>${it.length} câu</b> · M1 ${c[1]||0} · M2 ${c[2]||0} · M3 ${c[3]||0} · M4 ${c[4]||0} · ${Object.entries(TYPE).map(([k,v])=>`${v} ${ty[k]||0}`).join(' · ')}</p>`+
    (bt?`<button class="btn sm" id="bkAdd">+ Thêm câu ${isDe(bt)?'vào đề':'Mức '+addN} · ${esc(bt.title)}</button>`:'')+(td?bankTdTable(all):'');
  BK.cur=it.slice(0,BK.lim);
  $('#bkList').innerHTML=(BK.cur.length?BK.cur.map(bankCard).join(''):'<div class="tbox"><p>Không có câu nào khớp bộ lọc.</p></div>')+
    (it.length>BK.lim?`<button class="btn alt" id="bkMore">Xem thêm (còn ${it.length-BK.lim} câu)</button>`:'');
  typeset($('#bkList'));
  $('#bkAdd')&&($('#bkAdd').onclick=()=>{sfx.tap();bankAdd(bt,addN)});
  $('#bkCt')&&($('#bkCt').onclick=()=>{sfx.tap();BK.ct=!BK.ct;BK.lim=25;bankList()});
  $('#bkLech')&&($('#bkLech').onclick=()=>{sfx.tap();BK.lech=!BK.lech;BK.lim=25;bankList()});
  $('#bkMore')&&($('#bkMore').onclick=()=>{BK.lim+=25;bankList()});
  const td0=$('#trk details.bktd');td0&&(td0.ontoggle=()=>{BK.tdOpen=td0.open});
  $$('#trk [data-ta]').forEach(b=>b.onclick=()=>{sfx.tap();bankAdd(TOPICS.find(t=>t.id===b.dataset.ta),4)});
  const X=b=>BK.cur[+b.dataset.i];
  $$('#bkList [data-be]').forEach(b=>b.onclick=()=>{sfx.tap();const x=X(b);editQ(x.t,x.bi)});
  $$('#bkList [data-bo]').forEach(b=>b.onclick=()=>{sfx.tap();qedit(X(b).t)});
  $$('#bkList [data-bc]').forEach(b=>b.onclick=()=>{sfx.tap();bankCopy(X(b))});
  $$('#bkList [data-bd]').forEach(b=>b.onclick=()=>{const x=X(b);overlay(`<h2>Xóa câu này?</h2><p>Câu sẽ bị xóa khỏi <b>${esc(x.t.title)}</b>. Thầy có thể vào bài đó bấm "Hoàn tác lần lưu trước" nếu xóa nhầm.</p><button class="btn co" id="dy">Xóa</button><button class="btn alt" id="dn">Thôi</button>`);
    $('#dn').onclick=closeOvl;$('#dy').onclick=()=>saveText(x.t,x.t.raw.slice(0,x.b.start).replace(/[ \t]*\n?$/,'')+x.t.raw.slice(x.b.end),'Đã xóa câu.')})}
function bankCard(x,i){const {q,errors}=parseOne(x.b.raw);let q2=q;try{if(q)q2=instantiate(q)}catch(e){}
  return `<div class="tbox qrow${errors.length?' bad':''}"><div class="hqh"><span class="chip ${x.t.status}">${esc(x.t.title)}</span><span class="chip">${isDe(x.t)?'Đề ôn tập':'Mức '+x.n}</span><span class="chip nhap">${TYPE[x.b.type]}</span>${q&&q.params?'<span class="chip">có tham số</span>':''}${q&&q.hints?`<span class="chip">${q.hints.length} gợi ý</span>`:''}${q&&!isDe(x.t)&&BK.E?eloChip(BK.E[q.key],BK.mucX(x)):''}</div>
    ${errors.length?`<div class="err">${errors.map(esc).join('<br>')}</div>`:''}${q2?`<div class="stem">${tex(q2.stem)}</div><div class="vans">${answerHTML(q2)}</div>`:''}
    <div class="qbtn"><button class="btn sm" data-be data-i="${i}">✎ Sửa</button><button class="btn sm alt" data-bc data-i="${i}">Chép vào đề…</button><button class="btn sm alt" data-bo data-i="${i}">Mở bài</button><button class="btn sm alt" data-bd data-i="${i}">Xóa</button></div></div>`}
function bankTdTable(all){const ls=bankLessons(BK.k);if(!ls.length)return '';const tot={},m4={};all.forEach(x=>{if(isDe(x.t))return;tot[x.t.id]=(tot[x.t.id]||0)+1;if(x.n===4)m4[x.t.id]=(m4[x.t.id]||0)+1});
  const inK=t=>t.status==='giao'&&!t.errors.length&&inMoc(t),out=ls.filter(t=>!inK(t)).length;
  return `<details class="tbox bktd" ${BK.tdOpen?'open':''}><summary><b>Các bài của khối</b> <small>(${ls.length-out} bài trong kho${out?`, ${out} bài chưa vào kho`:''})</small></summary>
    ${ls.map(t=>`<div class="row2"><span>${esc(t.title)} <small>${inK(t)?`${tot[t.id]||0} câu · Mức 4: ${m4[t.id]||0}`:`chưa vào kho (${t.errors.length?'có lỗi':t.status!=='giao'?BK_ST[t.status]||t.status:'sau mốc chương'})`}</small></span><button class="btn sm${(m4[t.id]||0)<2?'':' alt'}" data-ta="${t.id}">+ Mức 4</button></div>`).join('')}</details>`}
/* tab Thi đấu: mốc chương + Kho Thi đấu theo chương */
const khoOf=k=>TOPICS.filter(t=>t.khoi===k&&isKho(t)).sort((a,b)=>(chapOf(a)||0)-(chapOf(b)||0)||a.order-b.order);
function tdTopHTML(k){const m=mocOf(k),ks=khoOf(k),cnt=t=>{const c=[0,0,0,0];t.levels.forEach((l,i)=>c[Math.min(3,Math.max(0,(Number(l.n)||i+1)-1))]+=l.qs.length);return c};
  const byCh={};ks.forEach(t=>{const c=chapOf(t)||0;(byCh[c]=byCh[c]||[]).push(t)});
  return `<div class="tbox"><b>Mốc Thi đấu khối ${k}</b><p class="tnote">Thi đấu chỉ ra câu của các chương đã học. Có mốc thì khoảng một nửa số câu mỗi trận thuộc chương mới học nhất. Bài chưa gắn chương luôn được dùng.</p>
    <div class="mocr"><select class="name" id="mocS"><option value="0">Chưa đặt mốc · mở mọi chương</option>${chapsOf(k).map(c=>c.hk?'<option disabled>──── Hết học kì I ────</option>':`<option value="${c.ch.n}" ${m===c.ch.n?'selected':''}>Đã học hết Chương ${c.ch.n}. ${esc(c.ch.title)}</option>`).join('')}</select><button class="btn sm" id="mocB">Lưu mốc</button></div></div>
   <div class="tbox"><b>Kho Thi đấu theo chương</b><p class="tnote">Câu chỉ dùng cho Thi đấu, không hiện trên bản đồ. Mỗi lần dán là một đợt mới ở trạng thái Nháp, thầy duyệt xong mới vào trận.</p>
    <div class="qbtn"><button class="btn sm" id="khoAdd">+ Dán câu Thi đấu</button></div>
    ${Object.keys(byCh).sort((a,b)=>a-b).map(c=>`<div class="khoc"><b>Chương ${c}. ${esc(chapTitle(k,+c))}</b>${m&&+c>m?' <small class="nmoc">sau mốc, chưa dùng</small>':''}
      ${byCh[c].map(t=>{const n=cnt(t);return `<div class="row2"><span>${esc(t.title.replace(/^Kho Thi đấu · Chương \d+\.?[^·]*·\s*/,''))}<br><small><span class="chip ${t.status}">${BK_ST[t.status]||t.status}${t.errors.length?' · có lỗi':''}</span> ${n.reduce((a,b)=>a+b,0)} câu · M1–2: ${n[0]+n[1]} · M3: ${n[2]} · M4: ${n[3]}</small></span>
        <span class="abtn">${t.status!=='giao'&&!t.errors.length?`<button class="btn sm" data-kg="${t.id}">Duyệt</button>`:''}<button class="btn sm alt" data-ke="${t.id}">Sửa</button></span></div>`}).join('')}</div>`).join('')||'<p class="tnote">Chưa có câu nào trong Kho Thi đấu.</p>'}</div>`}
function bindTdTop(k){
  $('#mocB').onclick=async()=>{const b=$('#mocB');if(b.disabled)return;b.disabled=true;const n=+$('#mocS').value;
    try{await DB.doc('settings/moc').update({khoi:k,chuong:n});MOC=Object.assign({},MOC);if(n)MOC[k]=n;else delete MOC[k];sfx.ok();toast(n?`Khối ${k}: Thi đấu dùng ${chRange(n)}.`:`Khối ${k}: Thi đấu mở mọi chương.`);bank(true)}
    catch(e){b.disabled=false;msgBox('Chưa lưu được',esc(e.message))}};
  $('#khoAdd').onclick=()=>{sfx.tap();pasteKho(k)};
  $$('#trk [data-kg]').forEach(b=>b.onclick=async()=>{const t=TOPICS.find(x=>x.id===b.dataset.kg);if(!t||b.disabled)return;
    if(!b.dataset.ok){const dw=dupScan(k,chapOf(t),t.levels.flatMap(l=>l.qs),t.id);if(dw.length){b.dataset.ok=1;b.textContent='Vẫn duyệt';return msgBox('Có câu trùng khuôn',dupHTML(dw)+'<p>Thầy bấm <b>Sửa</b> để bỏ hoặc đổi các câu đó. Muốn giữ nguyên thì bấm <b>Vẫn duyệt</b>.</p>')}}
    b.disabled=true;
    try{await DB.doc('topics/'+t.id).update({trangthai:'giao',capnhat:new Date().toISOString()});sfx.ok();toast('Đã duyệt, câu đã vào kho Thi đấu.')}catch(e){b.disabled=false;msgBox('Chưa lưu được',esc(e.message))}});
  $$('#trk [data-ke]').forEach(b=>b.onclick=()=>{sfx.tap();const t=TOPICS.find(x=>x.id===b.dataset.ke);if(t)tOpts(t)})}
/* Soát câu trùng khi thêm câu Thi đấu (thầy, 01/12/2026): mỗi câu mới so với câu cùng chương (các đợt Kho khác, bài/trạm/Luyện tập chung của chương) và với nhau.
   Trùng khuôn = chỉ khác số/chữ: lấy đề + phương án/ý/cặp nối/bước, thay số và {{…}} bằng #, tên biến một chữ thành v, các dấu <, ≤, >, ≥ coi như nhau, bỏ hình.
   Hai câu trùng khi khung công thức (chuỗi trong $…$) trùng hẳn và lời giống nhau (tập cặp từ liền nhau, Jaccard ≥ 0,45); hoặc khung công thức gần giống
   (tập cặp kí hiệu, Jaccard ≥ 0,8) và lời giống ≥ 0,6; câu không có công thức thì lời phải giống ≥ 0,75. Thử trên 640 câu Kho mới (01/12/2026): không báo nhầm câu chỉ chung lời dẫn. */
function dupWords(q){const raw=[q.stem,...(q.opts||[]).map(o=>o.t),...(q.items||[]).map(o=>o.t),...(q.pairs||[]).map(p=>[].concat(p).join(' ')),...(q.steps||[]).map(o=>o.t)].join(' ')
  .replace(/\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g,' ').replace(/\{\{[^}]*\}\}|\d+(?:[.,]\d+)*/g,'#'),
  ms=(raw.match(/\$[^$]*\$/g)||[]).join(' | ').toLowerCase().replace(/\\dfrac/g,'\\frac').replace(/\\(?:leq?|geq?)(?![a-z])|[<>]/g,' < ')
    .replace(/(^|[^\\a-z])[a-z](?![a-z])/g,'$1v').replace(/\\(?:,|;|!|left|right)|\s|\$/g,''),
  w=raw.replace(/\$[^$]*\$/g,' # ').toLowerCase().match(/[a-z#À-ỹ]+/g)||[],k=ms.match(/\\[a-z]+|[^\\]/g)||[],t=new Set(),m=new Set();
  for(let i=1;i<w.length;i++)t.add(w[i-1]+' '+w[i]);for(let i=1;i<k.length;i++)m.add(k[i-1]+k[i]);return {t,m,ms,ok:w.length+k.length>=6}}
function dupScan(k,n,qs,skip){const jac=(a,b)=>{let c=0;a.forEach(x=>{if(b.has(x))c++});return c/(a.size+b.size-c||1)},
  same=(a,b)=>{if(!a.ok||!b.ok)return false;const t=jac(a.t,b.t);if(!a.ms&&!b.ms)return t>=.75;return a.ms===b.ms?t>=.45:t>=.6&&jac(a.m,b.m)>=.8},old=[];
  TOPICS.filter(t=>t.khoi===k&&t.id!==skip&&chapOf(t)===n&&!isDe(t)&&!isBM(t)).forEach(t=>{const lb=isKho(t)?t.title.replace(/^Kho Thi đấu · /,''):'bài '+t.title;
    t.levels.forEach(l=>l.qs.forEach(q=>old.push(Object.assign({q,lb},dupWords(q)))))});
  const N=qs.map(dupWords),out=[];
  N.forEach((a,i)=>{for(let j=0;j<i;j++)if(same(a,N[j]))return out.push(`Câu ${i+1} giống câu ${j+1} trong cùng đợt.`);
    const h=old.find(b=>same(a,b));if(h)out.push(`Câu ${i+1} giống câu ở ${esc(h.lb)}: <i>${esc(h.q.stem.replace(/\s+/g,' ').slice(0,80))}</i>`)});
  return out}
const dupHTML=dw=>`<b>Có ${dw.length} câu trùng khuôn (chỉ đổi số, đổi chữ):</b><br>${dw.join('<br>')}<br>`;
function pasteKho(k){const m=mocOf(k),chs=chapsOf(k).filter(c=>c.ch);
  overlay(`<h2 style="font-size:24px">Dán câu Thi đấu</h2><p class="tnote">Khối ${k}. Dán các câu (\\man{3}, \\man{4} và \\begin{ex}…). Không có \\man thì app coi tất cả là Mức 4. Đợt mới ở trạng thái <b>Nháp</b>.</p>
    <label>Chương<select class="name" id="kcS">${chs.map(c=>`<option value="${c.ch.n}" ${(m||1)===c.ch.n?'selected':''}>Chương ${c.ch.n}. ${esc(c.ch.title)}</option>`).join('')}</select></label>
    <textarea class="code" id="kcT" spellcheck="false" placeholder="\\man{4}{Vận dụng cao}&#10;\\begin{ex}&#10;...&#10;\\end{ex}"></textarea><div id="kcE"></div>
    <button class="btn" id="kcB">Kiểm tra và tạo đợt nháp</button><button class="btn alt" id="kcC">Hủy</button>`);
  $('#kcC').onclick=closeOvl;$('#kcT').oninput=$('#kcS').onchange=()=>{const b=$('#kcB');if(b.dataset.ok){delete b.dataset.ok;b.textContent='Kiểm tra và tạo đợt nháp'}};
  $('#kcB').onclick=async()=>{const er=x=>{$('#kcE').innerHTML=`<div class="err">${x}</div>`};let body=cleanPaste($('#kcT').value).replace(/^\s*\\chude\s*\{[^}]*\}\s*/,'');
    if(!body)return er('Thầy dán câu hỏi vào ô trên.');
    if(/\\begin\{lythuyet\}/.test(body))return er('Kho Thi đấu không cần phần lý thuyết, thầy bỏ khối lythuyet đi.');
    if(/\\begin\{extl\}/.test(body))return er('Câu tự luận (extl) không dùng được trong Thi đấu.');
    if(!/\\man\s*\{/.test(body))body='\\man{4}{Vận dụng cao}\n'+body;
    const n=+$('#kcS').value,d=khoOf(k).filter(t=>chapOf(t)===n).length+1,title=`Kho Thi đấu · Chương ${n}. ${chapTitle(k,n)} · đợt ${d}`.replace(/[{}\\]/g,'');
    const text=`\\chude{${title}}\n\n${body}\n`,P=parseTopic(text);if(P.errors.length)return er(P.errors.map(esc).join('<br>'));
    const nq=P.levels.reduce((a,l)=>a+l.qs.length,0);if(!nq)return er('Chưa thấy câu hỏi nào.');
    if(!$('#kcB').dataset.ok){const dw=dupScan(k,n,P.levels.flatMap(l=>l.qs));if(dw.length){$('#kcB').dataset.ok=1;$('#kcB').textContent='Vẫn tạo đợt nháp';return er(dupHTML(dw)+'Thầy sửa hoặc bỏ các câu đó rồi bấm lại. Muốn giữ nguyên thì bấm <b>Vẫn tạo đợt nháp</b>.')}}
    $('#kcB').disabled=true;
    try{await DB.collection('topics').doc().set({title,khoi:k,phan:'thi-dau',chuong:`k${k}-c${n}`,text,thutu:n*100+d,nguon:'Dán câu Thi đấu (giáo viên)'});
      closeOvl();sfx.ok();toast(`Đã tạo đợt ${d} chương ${n}: ${nq} câu (nháp).`);bank(true)}
    catch(e){$('#kcB').disabled=false;er(esc(e&&e.message||'Lỗi kết nối'))}}}
function bankAdd(t,n){if(!t)return;const m=qBlocks(t.raw).find(b=>b.man&&Number(b.n)===n);
  if(m)editQ(t,null,m.lv);else editQ(t,null,`\\man{${n}}{${BK_MAN[n]||'Mức '+n}}`)}
function bankCopy(x){const des=bankDes(x.t.khoi).filter(d=>d!==x.t);
  overlay(`<h2>Chép câu vào đề ôn tập</h2><p>Chọn đề khối ${x.t.khoi}. Câu được thêm vào cuối đề, bài gốc giữ nguyên.</p>
    ${des.map((d,i)=>`<button class="btn alt" data-cd="${i}">${esc(d.title)} <small>(${BK_ST[d.status]||''})</small></button>`).join('')||'<p class="tnote">Khối này chưa có đề ôn tập nào.</p>'}
    <button class="btn" id="cNew">+ Tạo đề mới rồi chép vào</button><button class="btn alt" id="cC">Hủy</button>`);
  $('#cC').onclick=closeOvl;$('#cNew').onclick=()=>bankNewDe(x.t.khoi,d=>bankPaste(x,d));
  $$('#panel [data-cd]').forEach(b=>b.onclick=()=>bankPaste(x,des[+b.dataset.cd]))}
function bankPaste(x,d){const blk=x.b.raw.trim();if(d.raw.includes(blk)){closeOvl();return toast('Câu này đã có trong đề.')}
  const text=d.raw.replace(/\s*$/,'')+'\n\n'+blk+'\n';if(parseTopic(text).errors.length>d.errors.length)return msgBox('Chưa chép được','Chép câu này làm đề phát sinh lỗi.');
  saveText(d,text,'Đã chép vào '+esc(d.title)+'.')}
function bankNewDe(k,then){const special=k===CHUYEN_TOAN;overlay(`<h2>${special?'Tạo đề Chuyên Toán':'Tạo đề ôn tập mới'}</h2><div class="form"><label>Tên đề<input class="name" id="nT" placeholder="Ví dụ: ${special?'Đề thi vào 10 chuyên Toán Hà Nội 2025–2026':'Đề ôn giữa học kì I số 1'}"></label>
    ${special?'<p>Đề tự luận. Tên có "HSG" hoặc "học sinh giỏi" thì vào nhóm Học sinh giỏi.</p><label>Dán file .tex của đề (có thể để trống)<textarea class="code" id="nX" spellcheck="false" placeholder="\\begin{ex} đề bài \\loigiai{lời giải} \\end{ex}"></textarea></label>':`<label>Khối<select class="name" id="nK">${KHOI.map(x=>`<option ${x===k?'selected':''}>${x}</option>`).join('')}</select></label>
    <label>Loại đề<select class="name" id="nL"><option value="tn">Phần 1 · Trắc nghiệm (TN)</option><option value="tl">Phần 2 · Tự luận (TL)</option></select></label>`}<div id="nE"></div>
    <button class="btn" id="nS">Tạo đề (nháp)</button><button class="btn alt" id="nC">Hủy</button></div>`);
  $('#nC').onclick=closeOvl;$('#nS').onclick=async()=>{const title=$('#nT').value.trim(),khoi=special?CHUYEN_TOAN:$('#nK').value;if(!title){$('#nE').innerHTML='<div class="err">Thầy nhập tên đề.</div>';return}
    const dan=special&&$('#nX').value.trim()?danDeTex($('#nX').value,title):'',loi=dan?parseTopic(dan).errors:[];if(loi.length){$('#nE').innerHTML=`<div class="err">${loi.map(esc).join('<br>')}</div>`;return}
    $('#nS').disabled=true;try{const tl=special||$('#nL').value==='tl',r=await DB.collection('topics').doc().set({title,khoi,phan:'on-tap',...(tl?{text:dan||`\\chude{${title.replace(/[{}\\]/g,'')}}\n\n\\man{1}{Đề}\n${QT.extl}\n`}:{})});const d=r&&TOPICS.find(t=>t.id===r.id);
      if(then&&d){then(d);return}closeOvl();sfx.ok();toast('Đã tạo đề '+esc(title)+'.');BK.tab='de';BK.k=khoi;bank()}catch(e){$('#nS').disabled=false;$('#nE').innerHTML=`<div class="err">${esc(e&&e.message||'Lỗi kết nối')}</div>`}}}
function bankDeHTML(){const des=bankDes(BK.k);
  return `<div class="tbox"><b>Đề ôn tập khối ${BK.k}</b><p class="tnote">Đề mới ở trạng thái Nháp. Ghép đề bằng nút <b>Chép vào đề…</b> ở thẻ Tất cả câu hoặc Thi đấu, hoặc mở đề để soạn câu mới.</p><div class="qbtn"><button class="btn sm" id="bkNew">+ Tạo đề mới</button></div></div>`+
   (des.length?des.map((t,i)=>{const ty={};qBlocks(t.raw).filter(b=>!b.man).forEach(b=>ty[b.type]=(ty[b.type]||0)+1);const n=Object.values(ty).reduce((s,v)=>s+v,0);
     return `<div class="tbox"><div class="hqh"><span class="chip ${t.status}">${BK_ST[t.status]||t.status}${t.errors.length?' · lỗi':''}</span></div><b>${esc(t.title)}</b>
       <p class="tnote">${n} câu${n?' · '+Object.entries(ty).map(([k,v])=>TYPE[k]+' '+v).join(' · '):''}</p>
       <div class="qbtn"><button class="btn sm" data-dq="${i}">Sửa câu hỏi</button><button class="btn sm alt" data-dl="${i}">Xem dạng danh sách</button><button class="btn sm alt" data-ds="${i}">⚙ Cài đặt</button></div></div>`}).join('')
   :`<div class="tbox"><p>Khối ${BK.k} chưa có đề ôn tập nào.</p></div>`)}
function bindDe(){const des=bankDes(BK.k);$('#bkNew').onclick=()=>{sfx.tap();bankNewDe(BK.k)};
  $$('#trk [data-dq]').forEach(b=>b.onclick=()=>{sfx.tap();qedit(des[+b.dataset.dq])});
  $$('#trk [data-dl]').forEach(b=>b.onclick=()=>{sfx.tap();BK.tab='all';BK.bai=des[+b.dataset.dl].id;BK.man='';BK.lim=25;bank()});
  $$('#trk [data-ds]').forEach(b=>b.onclick=()=>{sfx.tap();tOpts(des[+b.dataset.ds])})}

/* Trang chủ của thầy: lúc này bao nhiêu em đang thi đấu, bao nhiêu cặp đang đối kháng (lib/dang-thi.js). Hỏi lại 20 giây một lần khi trang còn mở. */
let GVLIVE=null,GVK=null; // GVK: lần đếm gần nhất (trang chủ vẽ lại thì hiện ngay, không hỏi máy chủ thêm)
function gvLiveVe(k){const el=$('#gvLive');if(!el||!k)return;
  const kh=Object.entries(k.khoi||{}).sort((a,b)=>String(a[0]).localeCompare(String(b[0]),'vi',{numeric:true}))
    .map(([x,v])=>`<span class="chip">Khối ${esc(x)}: ${v.em} em${v.cap?` · ${v.cap} cặp`:''}${v.cho?` · ${v.cho} phòng chờ`:''}</span>`).join(' ');
  el.innerHTML=`<div class="tbox"><b>Đang thi đấu: ${k.em} em · Đối kháng: ${k.cap} cặp</b>
    <p class="tnote" style="margin:4px 0 0">Thi đấu đơn ${k.don} · Thăng hạng ${k.promo} · Trong trận đối kháng ${k.dk} · Phòng đang chờ bạn ${k.cho}</p>
    ${kh?`<div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:6px">${kh}</div>`:''}
    <p class="tnote" style="margin:4px 0 0;font-size:12px">Cập nhật ${new Date(k.at).toLocaleTimeString('vi-VN')}, tự làm mới 20 giây một lần.</p></div>`}
async function gvLive(){clearTimeout(GVLIVE);const on=()=>$('#gvLive')&&$('#subj').classList.contains('on');if(!on())return;
  gvLiveVe(GVK);
  if(document.visibilityState!=='hidden'&&(!GVK||Date.now()-GVK.nhan>15000)){try{GVK=await api('/api/admin/dang-thi');GVK.nhan=Date.now();gvLiveVe(GVK)}catch(e){}}
  if(on())GVLIVE=setTimeout(gvLive,20000)}

/* ---------- Thầy học như học sinh khối đang chọn (04/12/2026) ---------- */
// Trước đây tài khoản thầy luôn là khối 8. Thầy bấm khối nào ở màn Khối thì app coi thầy là học sinh khối đó
// (bản đồ "Khối của em", Thi đấu, nhiệm vụ, bảng xếp hạng khối) và nhớ trên máy cho lần đăng nhập sau.
// Đặt ở gv.js (chỉ máy thầy tải) để không tăng dung lượng app.html của học sinh.
{const _enter=enter,_area=area;
enter=function(a,...r){if(a&&a.teacher){try{a.khoi=localStorage.getItem('gv_khoi')||a.khoi}catch(e){}}return _enter(a,...r)};
area=function(){if(ACC&&ACC.teacher&&curK&&curK!==CHUYEN_TOAN&&curK!==ACC.khoi){ACC.khoi=curK;try{localStorage.setItem('gv_khoi',curK)}catch(e){}}return _area()}}

/* ---------- Phòng thi đấu cả lớp: màn thầy (thầy chốt 05/12/2026; máy chủ lib/phong-lop.js, app/api/phong-lop) ----------
   Thầy mở phòng cho một khối (tuỳ chọn mật khẩu, mức đề), xem các em vào (tên thật), mời em lạ ra, chọn số câu rồi Bắt đầu.
   Trong trận: ai chưa vào / đang làm / đã nộp (điểm). Kết thúc ngay: máy các em tự nộp, 20 giây sau chốt. Xong: bảng xếp hạng.
   Dùng màn #track (thanh trên có nút quay lại) để khỏi thêm khung vào app.html của học sinh. Hỏi máy chủ 3 giây một lần. */
let LGV=null; // {id, s: trạng thái, lech: giờ máy chủ − giờ máy, tm, dh: đồng hồ 1 giây, so, muc}
const LGV_HOI=3000,LGV_TT='Phòng thi đấu lớp';
const lgvOn=()=>$('#track').classList.contains('on')&&$('#trTitle').dataset.lgv==='1'&&$('#trTitle').textContent===LGV_TT;
function lgvDung(){if(LGV){clearTimeout(LGV.tm);clearInterval(LGV.dh)}}
const lgvMuc=m=>m==null?'Tự động theo lớp':TIERS[m].n;
const lgvGio=g=>{g=Math.max(0,Math.round(g||0));return Math.floor(g/60)+':'+String(g%60).padStart(2,'0')};
const lgvLoi=e=>msgBox('Chưa được',esc((e&&e.message)||'Lỗi kết nối'));
function lgvCss(){if($('#lgvCss'))return;const s=document.createElement('style');s.id='lgvCss';s.textContent=`
.lgv-hd{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px}.lgv-mk{font-size:28px;font-weight:900;letter-spacing:4px}
.lgv-so{font-size:40px;font-weight:900;text-align:center;margin:6px 0}.lgv-row{display:flex;align-items:center;gap:10px;padding:7px 2px;border-bottom:1px dashed #d4e3e3}
.lgv-row:last-child{border-bottom:0}.lgv-row .tx{flex:1;min-width:0;display:flex;flex-direction:column}.lgv-row .tx b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lgv-row .tx small{color:#7a9399}.lgv-h{width:28px;flex-shrink:0;text-align:center;font-weight:900;font-size:18px}
.lgv-st{font-weight:800;font-size:13px;white-space:nowrap;display:flex;flex-direction:column;align-items:flex-end;flex-shrink:0}.lgv-st small{font-weight:600;color:#7a9399}
.lgv-form label{display:block;margin:8px 0}.lgv-form select,.lgv-form input{width:100%;min-height:44px;font-size:16px;border-radius:12px;border:2px solid #cfe0e0;padding:0 10px;background:#fff;color:#12313a}`;document.head.appendChild(s)}

// Nút ở màn Thi đấu (client/app.js ranked): thầy đang có phòng thì vào lại, chưa có thì mở phòng mới
async function lopGv(){sfx.tap();lgvCss();let r=null;try{r=await api('/api/phong-lop')}catch(e){}
  if(r&&r.cua)return lgvPhong(r.cua);lgvMo()}
function lgvMo(){const k=String(ACC.khoi||curK||'8');
  overlay(`<h2 style="font-size:24px">Mở phòng thi đấu cho lớp</h2><p class="tnote">Học sinh khối đã chọn mở Thi đấu là thấy phòng (tối đa 40 em). Điểm bậc và Quả Cherry vàng tính như trận Thi đấu thường.</p>
   <div class="lgv-form"><label>Khối<select id="lgK">${GRADES.map(g=>`<option value="${g.k}"${g.k===k?' selected':''}>Khối ${g.k}</option>`).join('')}</select></label>
   <label>Mật khẩu phòng (không bắt buộc)<input id="lgMk" maxlength="20" autocomplete="off" placeholder="Để trống: không cần mật khẩu"></label>
   <label>Mức đề<select id="lgM"><option value="">Tự động theo lớp</option>${TIERS.map((t,i)=>`<option value="${i}">${t.n}</option>`).join('')}</select></label></div>
   <button class="btn" id="lgOk">Mở phòng</button><button class="btn alt" id="lgX">Hủy</button>`);
  $('#lgX').onclick=closeOvl;
  $('#lgOk').onclick=async()=>{const b=$('#lgOk');if(b.disabled)return;b.disabled=true;const m=$('#lgM').value;
    try{const r=await api('/api/phong-lop',{act:'mo',khoi:$('#lgK').value,mk:$('#lgMk').value,muc:m===''?null:+m});closeOvl();lgvPhong(r.id)}
    catch(e){b.disabled=false;lgvLoi(e)}}}

function lgvPhong(id){lgvDung();lgvCss();LGV={id,s:null,lech:0,so:10,muc:undefined};show('track');
  const t=$('#trTitle');t.textContent=LGV_TT;t.dataset.lgv='1';
  $('#trBack').onclick=()=>{sfx.tap();lgvDung();LGV=null;t.dataset.lgv='';ranked()};
  $('#trk').innerHTML='<div class="tbox"><p>Đang mở phòng…</p></div>';lgvHoi()}
async function lgvHoi(){if(!LGV)return;const id=LGV.id;if(!lgvOn()){lgvDung();return}
  let s=null;if(document.visibilityState!=='hidden'){try{s=await api('/api/phong-lop?id='+encodeURIComponent(id))}catch(e){}}
  if(!LGV||LGV.id!==id||!lgvOn())return;
  if(s){LGV.lech=s.now-Date.now();LGV.s=s;lgvVe(s)}
  if(!s||(s.tt!=='xong'&&s.tt!=='huy'&&s.tt!=='mat'))LGV.tm=setTimeout(lgvHoi,LGV_HOI)}
const lgvGiay=t=>(Date.parse(t)-(Date.now()+(LGV?LGV.lech:0)))/1000;
function lgvVe(s){if(s.tt==='huy'||s.tt==='mat'){$('#trk').innerHTML=`<div class="tbox"><b>Phòng đã đóng</b></div><button class="btn big" id="lgMoi">Mở phòng mới</button>`;$('#lgMoi').onclick=()=>{sfx.tap();lgvMo()};return}
  const hd=`<div class="lgv-hd"><span class="chip">Khối ${esc(s.khoi)}</span><span class="chip">Mức đề: ${lgvMuc(s.muc)}</span>${s.mix?`<span class="chip">${s.mix.reduce((a,b)=>a+b,0)} câu · làm trong ${lgvGio(s.tot)}</span>`:''}</div>`;
  const ava=x=>`<span>${avatarOf(x.the||{},40)}</span>`,tenEm=x=>`<span class="tx"><b>${esc(x.ten||'?')}</b><small>${esc((x.the&&x.the.name)||'')} · ${TIERS[(x.the&&x.the.tier)||0].n}</small></span>`;
  if(s.tt==='cho')return lgvCho(s,hd,ava,tenEm);
  clearInterval(LGV.dh);
  if(s.tt==='dang'){
    const em=s.ds.map(x=>{const st=x.kq?`<span class="lgv-st y">✓ ${x.kq.score} điểm<small>${x.kq.nOk}/${x.kq.n} câu đúng</small></span>`:x.vao?'<span class="lgv-st">Đang làm</span>':'<span class="lgv-st n">Chưa vào trận</span>';return `<div class="lgv-row">${ava(x)}${tenEm(x)}${st}</div>`}).join('');
    $('#trk').innerHTML=`${hd}<div class="tbox" style="text-align:center"><div id="lgDh" class="lgv-so"></div><small id="lgDhT"></small>
       <p style="margin:6px 0 0"><b>Đã vào trận ${s.n_vao}/${s.n} · Đã nộp ${s.n_nop}/${s.n}</b></p></div>
     <div class="tbox">${em||'<p>Không có em nào.</p>'}</div>${lgvGiay(s.han)>0?'<button class="btn del" id="lgKt">Kết thúc ngay</button>':''}`;
    const dh=()=>{const a=lgvGiay(s.bat_dau),b=lgvGiay(s.han),el=$('#lgDh');if(!el)return clearInterval(LGV.dh);
      if(a>0){el.textContent=Math.ceil(a);$('#lgDhT').textContent='Đếm ngược, các em đang tải đề'}
      else if(b>0){el.textContent=lgvGio(b);$('#lgDhT').textContent='Thời gian còn lại'}
      else{el.textContent='Hết giờ';$('#lgDhT').textContent='Đang chờ máy các em nộp bài…';$('#lgKt')&&$('#lgKt').remove()}};
    dh();LGV.dh=setInterval(dh,1000);
    $('#lgKt')&&($('#lgKt').onclick=()=>{sfx.tap();overlay(`<h2>Kết thúc ngay?</h2><p>Máy các em sẽ tự nộp phần đã làm. Khoảng 20 giây sau, cả lớp thấy bảng xếp hạng.</p><button class="btn del" id="lgKtOk">Kết thúc</button><button class="btn alt" id="lgKtX">Tiếp tục thi</button>`);
      $('#lgKtX').onclick=closeOvl;
      $('#lgKtOk').onclick=async()=>{closeOvl();try{await api('/api/phong-lop',{act:'ket-thuc',id:s.id});clearTimeout(LGV.tm);lgvHoi()}catch(e){lgvLoi(e)}}});
    return}
  // xong: bảng xếp hạng cả lớp
  const nop=s.ds.filter(x=>x.hang!=null).length;
  $('#trk').innerHTML=`${hd}<div class="tbox"><b>Kết quả: ${nop}/${s.n} em nộp bài</b>
     ${s.ds.map(x=>`<div class="lgv-row"><span class="lgv-h">${x.hang??'–'}</span>${ava(x)}${tenEm(x)}<span class="lgv-st${x.hang==null?' n':''}">${x.hang==null?(x.kq?'Nộp quá giờ':x.vao?'Bỏ trận':'Không vào trận'):`${x.kq.score} điểm<small>${x.kq.nOk}/${x.kq.n} câu · ${lgvGio(x.kq.giay)}</small>`}</span></div>`).join('')||'<p>Không có em nào.</p>'}</div>
   <button class="btn big" id="lgMoi">Mở phòng mới</button>`;
  $('#lgMoi').onclick=()=>{sfx.tap();lgvMo()}}
// Phòng chờ: danh sách em (vẽ lại chỉ khi danh sách đổi, để không mất lựa chọn số câu / mức đề thầy đang chọn)
function lgvCho(s,hd,ava,tenEm){
  const k=JSON.stringify([s.ds.map(x=>x.id),s.mk,s.muc]);
  if(LGV.ve===k&&$('#lgDs'))return;LGV.ve=k;
  const so=$('#lgSo')?+$('#lgSo').value:LGV.so,mu=$('#lgMu')?$('#lgMu').value:(s.muc==null?'':String(s.muc));
  const ds=s.ds.map(x=>`<div class="lgv-row">${ava(x)}${tenEm(x)}<button class="btn sm alt" data-ra="${esc(x.id)}">Mời ra</button></div>`).join('');
  $('#trk').innerHTML=`${hd}<div class="tbox" style="text-align:center">${s.mk?`<small>Mật khẩu phòng</small><div class="lgv-mk">${esc(s.mk)}</div>`:'<small>Phòng không cần mật khẩu</small>'}
     <p style="margin:6px 0 0">Học sinh khối ${esc(s.khoi)} mở <b>Thi đấu</b> là thấy phòng.</p></div>
   <div class="tbox"><b>${s.n}/${s.toi_da} em đã vào phòng</b><div id="lgDs">${ds||'<p class="tnote">Chưa có em nào. Phòng tự làm mới 3 giây một lần.</p>'}</div></div>
   <div class="tbox lgv-form"><label>Số câu<select id="lgSo">${[5,10,15,20,25,30].map(n=>`<option value="${n}"${n===so?' selected':''}>${n} câu</option>`).join('')}</select></label>
     <label>Mức đề<select id="lgMu"><option value="">Tự động theo lớp</option>${TIERS.map((t,i)=>`<option value="${i}"${String(i)===mu?' selected':''}>${t.n}</option>`).join('')}</select></label></div>
   <button class="btn big" id="lgGo"${s.n?'':' disabled'}>Bắt đầu</button><button class="btn alt" id="lgHuy">Đóng phòng</button>`;
  $('#lgSo').onchange=e=>{LGV.so=+e.target.value};
  $$('#trk [data-ra]').forEach(b=>b.onclick=async()=>{if(b.disabled)return;b.disabled=true;sfx.tap();
    try{await api('/api/phong-lop',{act:'moi-ra',id:s.id,hs:b.dataset.ra});b.closest('.lgv-row').remove()}catch(e){b.disabled=false;lgvLoi(e)}});
  $('#lgHuy').onclick=async()=>{sfx.tap();try{await api('/api/phong-lop',{act:'huy',id:s.id});clearTimeout(LGV.tm);lgvHoi()}catch(e){lgvLoi(e)}};
  $('#lgGo').onclick=async()=>{const b=$('#lgGo');if(b.disabled)return;b.disabled=true;sfx.tap();const m=$('#lgMu').value;
    try{await api('/api/phong-lop',{act:'bat-dau',id:s.id,so:+$('#lgSo').value,muc:m===''?null:+m});clearTimeout(LGV.tm);LGV.ve=null;lgvHoi()}
    catch(e){b.disabled=false;lgvLoi(e)}}}
