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
function anhDan(k,n){const ten=ANH_U[k][n-1];
  overlay(`<h2 style="font-size:24px">Dán Unit ${n}</h2><p class="tnote">${esc(ten)} · Tiếng Anh ${k}<br>Dán toàn bộ LaTeX của Unit. Mỗi <b>\\mannho</b> là một bài micro 12–15 câu; trạm có <b>\\tienganh</b>. Bài mới ở trạng thái <b>Nháp</b>.</p>
    <textarea class="code" id="pn" spellcheck="false" placeholder="${esc(ANH_MAU_DAN(n))}"></textarea><div id="pnErr"></div>
    <button class="btn" id="pnS">Kiểm tra và tạo bài nháp</button><button class="btn alt" id="pnC">Hủy</button>`);
  $('#pnC').onclick=closeOvl;
  $('#pnS').onclick=async()=>{let text=cleanPaste($('#pn').value);const er=m=>{$('#pnErr').innerHTML=`<div class="err">${m}</div>`};
    if(!text)return er('Thầy dán nội dung Unit vào ô trên.');
    if(!/\\chude\s*\{/.test(text))text=`\\chude{${ten.replace(/[{}\\]/g,'')}}\n\n`+text;
    const R=parseTopic(text);if(R.errors.length)return er(R.errors.map(esc).join('<br>'));
    const nq=R.levels.reduce((s,l)=>s+l.qs.length,0);if(!nq)return er('Chưa thấy câu hỏi nào trong nội dung đã dán.');
    if(TOPICS.some(t=>isAnh(t)&&t.khoi===k&&t.chuong===anhMa(k,n)))return er('Unit này vừa có bài (có thể do máy khác tạo). Thầy đóng hộp này để tải lại.');
    $('#pnS').disabled=true;
    try{await DB.collection('topics').doc().set({title:R.title||ten,khoi:k,phan:'anh',chuong:anhMa(k,n),text,thutu:n*10,nguon:'Dán Unit Tiếng Anh (giáo viên)'});
      closeOvl();sfx.ok();toast(`Đã tạo Unit ${n} (nháp): ${nq} câu.`);anhTrang()}
    catch(e){$('#pnS').disabled=false;er(esc(e&&e.message||'Lỗi kết nối'))}}}

// Nhiệm vụ ngày môn Tiếng Anh (thầy chốt 13/12/2026): bộ riêng trong P.dq.a; client/app.js qev chuyển sự kiện của bài Tiếng Anh sang đây
window.QUESTS_A=[{id:'abai',n:'Qua 1 bài Tiếng Anh',t:1},{id:'abai2',n:'Qua 2 bài Tiếng Anh',t:2},{id:'asao',n:'Đạt 3 sao ở một bài Tiếng Anh',t:1},{id:'adung',n:'Trả lời đúng 15 câu Tiếng Anh',t:15},{id:'achuoi',n:'Đúng liên tiếp 5 câu Tiếng Anh',t:5}];
window.QA_MAP={man:['abai','abai2'],sao3:['asao'],dung10:['adung'],chuoi5:['achuoi']};
function dqA(){const q=dq();if(!q.a){const pool=QUESTS_A.map(x=>x.id),ids=[];let h=13;for(const ch of q.d+ACC.id)h=(h*31+ch.charCodeAt(0))>>>0;while(ids.length<3){ids.push(pool.splice(h%pool.length,1)[0]);h=(Math.floor(h/7)+101)>>>0}q.a={ids,p:{},c:{},chest:false};save()}return q.a}
window.dqA=dqA;
