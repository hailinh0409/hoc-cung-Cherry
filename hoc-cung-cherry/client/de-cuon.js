/* Đề ôn tập dạng cuộn, nộp bài mới biết điểm (thầy chốt 27/12/2026). Dùng chung Toán và Tiếng Anh.
   Cả đề nằm trên một trang; làm câu nào trước cũng được, sửa đáp án tới lúc nộp. Trước khi nộp không báo đúng/sai, không cộng quả.
   Đáp án của mỗi câu giữ trong q._s, cùng dạng với Thi đấu (client/app.js rkDone, rkGrade). G.cuon=1; G.k = câu đang mở bàn phím/kho thẻ (-1: không có).
   Câu điền số và câu kéo thẻ (client/q2.js) dùng #dock ở đáy màn: chạm câu nào thì câu đó thành #qc và ô làm bài của nó thành #q2a.
   Bài làm dở lưu trên máy (localStorage) sau mỗi lần chạm; nộp thì xoá. Gói trong public/moi.js. */
const cuonKhoa=t=>'ltt:nhapde:'+(ACC&&ACC.id)+':'+t.id;
const cuonDoc=t=>{const d=store.get(cuonKhoa(t),null);return d&&Array.isArray(d.q)?d:null};
// "12/20" nếu em đang làm dở đề này
const cuonDang=t=>{const d=cuonDoc(t);return d&&d.n?d.n+'/'+d.q.length:''};
// Lời trong hộp mở đề
const cuonLoi=(t,n)=>{const d=cuonDang(t);return d?`Em đang làm dở: <b>${d} câu</b>.`:`${n} câu. Làm câu nào trước cũng được, nộp bài mới biết điểm.`};
// Ghép bài làm dở vào các câu của đề (theo mã câu; câu có tham số giữ đúng bộ số cũ). Thầy đã sửa câu nào thì câu đó làm lại từ đầu.
function cuonQs(t,qs){const d=cuonDoc(t);if(!d)return qs;const m={};d.q.forEach(x=>(m[x.k]=m[x.k]||[]).push(x));
  return qs.map(q=>{const x=(m[q.key]||[]).shift();return x&&x.s?{...q,...(x.v||{}),_s:x.s}:q})}
const cuonGiay=()=>Math.round(G.giay0+(Date.now()-G.t0)/1000);
function cuonLuu(){if(!G||!G.cuon||G.sent)return;
  store.set(cuonKhoa(G.t),{n:G.qs.filter(rkDone).length,sec:cuonGiay(),q:G.qs.map(q=>{const {raw,_s,...v}=q;return {k:q.key,s:_s,...(raw?{v}:{})}})})}

function cuonMo(t,qs){newG('de',qs,{t,cuon:1,k:-1});const g=G,d=cuonDoc(t);G.giay0=d&&d.sec||0;
  show('play');cuonKhung();
  if(qs.some(isQ2)&&!window.__q2OK)loadQ2().then(()=>{if(G===g)cuonVe()},e=>msgBox('Chưa tải được câu hỏi',esc(e.message)+'. Em kiểm tra mạng rồi thử lại nhé.'));
  else cuonVe()}
function cuonKhung(){const p=$('#play'),st=$('#stage');p.classList.remove('bong','phieu');p.classList.add('cuon');$('#sheet').classList.remove('on');
  st.style.paddingBottom='';st.innerHTML='';st.scrollTop=0;$('#dock').innerHTML='';$('#combo').textContent=$('#score').textContent='';$('#play .meta').style.display=''}
// Đáp án trống ban đầu của một câu
function cuonKhoi(q){if(q._s)return;
  if(q.type==='ex')q._s={opts:shuffle(q.opts),sel:null};
  else if(q.type==='extf')q._s={tf:q.items.map(()=>null)};
  else if(q.type==='exmatch')q._s={L:q.pairs.map((p,i)=>({t:p[0],i})),R:shuffle(q.pairs.map((p,i)=>({t:p[1],i}))),link:{}};
  else if(isQ2(q)){q2Init(q);q._s={q2:G.q2};G.q2=null}
  else q._s={typed:''}}

/* ---- vẽ ---- */
function cuonThan(q){const s=q._s;
  if(q.type==='ex')return `<div class="opts">${s.opts.map((o,i)=>`<button class="opt${s.sel===i?' sel':''}" data-i="${i}" aria-pressed="${s.sel===i}"><span class="k">${'ABCDEF'[i]}</span><span class="ot">${tex(o.t)}</span></button>`).join('')}</div>`;
  if(q.type==='extf')return `<div class="tf">${q.items.map((it,i)=>`<div class="tfrow"><div class="lbl"><b>${'abcdef'[i]})</b> ${tex(it.t)}</div><div class="tfb"><button class="t${s.tf[i]===true?' on':''}" data-i="${i}" data-v="1">Đ</button><button class="f${s.tf[i]===false?' on':''}" data-i="${i}" data-v="0">S</button></div></div>`).join('')}</div>`;
  if(q.type==='exmatch'){const wide=q.pairs.some(p=>p[0].length>18||p[1].length>18),cot=(xs,b)=>`<div class="mcol">${xs.map((x,j)=>`<button class="mi" data-s="${b}" data-j="${j}"><span class="tx">${tex(x.t)}</span></button>`).join('')}</div>`;
    return `<div class="mgrid${wide?' stack':''}">${cot(s.L,'L')}${cot(s.R,'R')}</div>${G.sent?'':'<div class="hint">Chạm một ô bên trái, rồi chạm ô bên phải để nối. Chạm lại để bỏ nối.</div>'}`}
  if(isQ2(q))return '<div class="cuon-q2"></div>';
  return `<button class="ansbox cuon-o" aria-label="Nhập đáp số">${esc(s.typed||'')}</button>`}
const cuonThe=i=>$(`#stage [data-q="${i}"]`);
const cuonHTML=(q,i)=>`<div class="card cuon-q" data-q="${i}"><div class="ctop"><b class="cuon-so">Câu ${i+1}</b><span class="tag">${TYPE[q.type]}</span>${GV()&&q.tid&&!G.sent?'<button class="savebtn cuon-sua" aria-label="Sửa câu này">✎</button>':''}</div>
  <div class="stem">${tex(noiCT(q.stem))}</div>${cuonThan(q)}</div>`;
function cuonVe(){const st=$('#stage'),g=G;G.qs.forEach(cuonKhoi);
  st.innerHTML=G.qs.map(cuonHTML).join('')+'<button class="btn cuon-nop" id="cuonNop">Nộp bài</button>';
  G.qs.forEach((q,i)=>{if(isQ2(q))cuonTinh(i,false);cuonGan(i)});cuonHien(st);
  $('#cuonNop').onclick=cuonHoi;cuonThanh();
  // cuộn câu đang mở ra khỏi màn thì cất bàn phím / kho thẻ
  st.onscroll=()=>{if(G!==g||G.sent||G.k<0)return;const c=cuonThe(G.k).getBoundingClientRect(),s=st.getBoundingClientRect();if(c.bottom<s.top+30||c.top>s.bottom-30)cuonDong()}}
function cuonHien(st){st._ts=typeset(st);ctCho(st,st._ts);figFitIn(st);if(st._ts&&st._ts.then)st._ts.then(()=>figFitIn(st))}
// Vẽ ô làm bài của câu kéo thẻ khi câu không mở (xong: đã nộp, khoá và tô đúng/sai)
function cuonTinh(i,xong){const q=G.qs[i],c=cuonThe(i),a=c&&c.querySelector('.cuon-q2');if(!a)return;const S=q._s.q2;if(!xong&&'sel' in S)S.sel=null;
  c.id='qc';a.id='q2a';G.q2=S;G.done=xong;
  try{a.innerHTML=q2Area(q);if(q.type==='exdien')dnStem(q)}finally{c.removeAttribute('id');a.removeAttribute('id');G.q2=null;G.done=!!G.sent}
  const r=!xong&&q.type==='exuoc'&&a.querySelector('input[type=range]');
  if(r)r.oninput=()=>{S.v=+r.value;a.querySelector('.uoc-v').textContent=uocF(S.v,q);cuonDoi()}}

/* ---- làm bài ---- */
function cuonDoi(){cuonLuu();cuonThanh()}
function cuonThanh(){const n=G.qs.filter(rkDone).length,N=G.qs.length;$('#progB').style.width=n/N*100+'%';
  let b=$('#cuonTt');if(!b){$('#qnum').innerHTML='<button class="cuon-tt" id="cuonTt"></button>';b=$('#cuonTt');b.onclick=()=>{sfx.tap();const x=cuonTrong();x.length?cuonToi(x):cuonHoi()}}
  b.innerHTML=`<span>Đã làm <b>${n}/${N}</b> câu</span><i>${n<N?'Tới câu trống ↓':'Nộp bài'}</i>`;b.classList.toggle('du',n===N)}
const cuonTrong=()=>G.qs.map((q,i)=>rkDone(q)?-1:i).filter(i=>i>=0);
// Tới câu trống kế tiếp tính từ chỗ đang xem; hết thì quay về câu trống đầu tiên
function cuonToi(ds){const st=$('#stage'),y=st.getBoundingClientRect().top,i=ds.find(i=>cuonThe(i).getBoundingClientRect().top>y+20),k=i==null||(i===G.toi&&st.scrollTop+st.clientHeight>=st.scrollHeight-2&&ds.length>1)?ds[0]:i,c=cuonThe(k);G.toi=k;
  cuonDong();st.scrollTop+=c.getBoundingClientRect().top-y-8;c.classList.remove('nhay');void c.offsetWidth;c.classList.add('nhay')}
function cuonGan(i){const q=G.qs[i],s=q._s,c=cuonThe(i),A=x=>[...c.querySelectorAll(x)];
  const sua=c.querySelector('.cuon-sua');if(sua)sua.onclick=()=>{const t=TOPICS.find(x=>x.id===q.tid);if(!t)return;const b=qBlocks(t.raw).findIndex(x=>!x.man&&parseOne(x.raw).q?.key===q.key);if(b<0)return toast('Không tìm thấy câu này trong đề (có thể đã được sửa).');editQ(t,b)};
  if(q.nghe)cuonNghe(c,q);
  if(q.type==='ex')A('.opt').forEach((b,j)=>b.onclick=()=>{if(G.sent)return;sfx.tap();cuonDong();s.sel=j;A('.opt').forEach((x,k)=>{x.classList.toggle('sel',k===j);x.setAttribute('aria-pressed',String(k===j))});cuonDoi()});
  else if(q.type==='extf')A('.tfb button').forEach(b=>b.onclick=()=>{if(G.sent)return;sfx.tap();cuonDong();s.tf[+b.dataset.i]=b.dataset.v==='1';b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));cuonDoi()});
  else if(q.type==='exmatch'){let chon=null;const ve=()=>cuonNoi(c,s,chon);ve();
    A('.mi').forEach(b=>b.onclick=()=>{if(G.sent)return;sfx.tap();cuonDong();const j=+b.dataset.j;
      if(b.dataset.s==='L'){if(s.link[j]!=null){delete s.link[j];chon=null}else chon=chon===j?null:j}
      else{const o=Object.keys(s.link).find(k=>s.link[k]===j);if(o!=null)delete s.link[o];else if(chon!=null){s.link[chon]=j;chon=null}}
      ve();cuonDoi()})}
  else if(isQ2(q)){if(q.type!=='exuoc')c.addEventListener('pointerdown',e=>{if(G.sent||G.k!==i)e.stopPropagation()},true); // câu chưa mở: không kéo thẻ
    if(q.type!=='exuoc')c.addEventListener('click',e=>{if(G.sent||G.k===i||e.target.closest('.nghe,.cuon-sua'))return;
      // chạm vào ô nào thì mở câu và chọn luôn ô đó (ô đã có thẻ thì chỉ mở câu, không gỡ thẻ)
      const o=e.target.closest('[data-ln],[data-s],[data-drop],[data-o]'),k=o&&['ln','s','drop','o'].find(x=>o.dataset[x]!=null),v=k&&o.dataset[k],giu=o&&o.classList.contains(q.type==='exloi'?'sel':'full');
      e.stopPropagation();sfx.tap();cuonMoO(i);
      if(o&&!giu){const n=[...c.querySelectorAll(`[data-${k}]`)].find(x=>x.dataset[k]===v);if(n)n.click()}},true)}
  else c.querySelector('.cuon-o').onclick=()=>{if(G.sent)return;sfx.tap();cuonMoO(i)}}
function cuonNoi(c,s,chon){const L=[...c.querySelectorAll('.mi[data-s=L]')],R=[...c.querySelectorAll('.mi[data-s=R]')];
  [...L,...R].forEach(e=>{e.classList.remove('sel');e.style.background=e.style.boxShadow=''});if(chon!=null)L[chon].classList.add('sel');
  Object.keys(s.link).map(Number).sort((a,b)=>a-b).forEach((l,n)=>{const [bg,bd]=MPC[n%MPC.length];[L[l],R[s.link[l]]].forEach(e=>{e.style.background=bg;e.style.boxShadow=`0 4px 0 ${bd}55,inset 0 0 0 3px ${bd}`})})}
// Mở bàn phím số / kho thẻ ở đáy màn cho một câu
function cuonMoO(i){if(G.k===i||G.sent)return;cuonDong();G.k=i;const q=G.qs[i],s=q._s,c=cuonThe(i),D=$('#dock');c.classList.add('dang');
  if(isQ2(q)){c.id='qc';c.querySelector('.cuon-q2').id='q2a';G.q2=s.q2;G.done=false;if(q.type==='exfbs'&&s.q2.sel==null)s.q2.sel=0;q2Draw()}
  else{D.innerHTML=`<div class="pad">${['7','8','9','⌫','4','5','6','−','1','2','3','/','0',','].map(k=>`<button data-k="${k}">${k}</button>`).join('')}<button class="go" data-k="OK">Xong</button></div>`;
    D.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;sfx.tap();if(k==='OK')return cuonDong();
      s.typed=k==='⌫'?s.typed.slice(0,-1):s.typed.length<12?s.typed+k:s.typed;c.querySelector('.cuon-o').textContent=s.typed;cuonDoi()})}
  // đáy màn vừa bị che: cuộn cho cả câu (hoặc ít nhất ô làm bài) nằm trên bàn phím
  cuonVuaMan(c);if(isQ2(q))setTimeout(()=>{if(G&&G.k===i&&!G.sent)cuonVuaMan(c)},150)}
function cuonVuaMan(c){const st=$('#stage'),S=st.getBoundingClientRect(),o=c.offsetHeight<S.height-16?c:c.querySelector('.cuon-q2,.cuon-o'),r=o.getBoundingClientRect();
  if(r.height>S.height-16||r.top<S.top)st.scrollTop+=r.top-S.top-8;else if(r.bottom>S.bottom-8)st.scrollTop+=r.bottom-S.bottom+8}
function cuonDong(){if(!G||!G.cuon||G.k<0)return;const i=G.k,c=cuonThe(i),a=$('#q2a');G.k=-1;$('#dock').innerHTML='';if(!c)return;
  // không vẽ lại ô kéo thẻ: vẽ lại làm chiều cao đổi trong lúc chờ công thức, các câu dưới nhảy chỗ
  c.classList.remove('dang');c.removeAttribute('id');if(!a)return;a.removeAttribute('id');const q=G.qs[i];G.q2=null;
  if(q.type!=='exloi'){if('sel' in q._s.q2)q._s.q2.sel=null;c.querySelectorAll('.sel').forEach(e=>e.classList.remove('sel'))}}
// Câu nghe Tiếng Anh: mỗi câu một nút loa, chỉ phát khi em bấm (cả đề nằm trên một trang nên không tự đọc).
// Không có nút "Không nghe được lúc này": hiện chữ là lộ đáp án; em để trống, lúc khác mở đề làm tiếp. Nộp rồi mới hiện lời nghe.
function cuonNghe(c,q){const sm=c.querySelector('.stem'),chu=()=>{const p=document.createElement('p');p.className='ngchu';p.innerHTML=esc(q.nghe).replace(/\s*\|\s*/g,'<br>');return p};
  const w=document.createElement('div'),a=new Audio();w.className='nghe';a.preload='auto';
  w.innerHTML=`<button class="ngl" aria-label="Nghe">${NG_LOA}</button><button class="ngc" aria-label="Nghe chậm">${NG_RUA}</button>`;
  sm.after(w);if(G.sent)w.after(chu());
  const L=w.querySelector('.ngl'),loi=()=>{L.classList.remove('dang');if(!w.querySelector('.ngloi'))w.insertAdjacentHTML('beforeend','<p class="ngloi">Chưa tải được bài nghe</p>')};
  const tai=()=>ngTai(ngheMa(q.nghe)).then(u=>{if(!a.src)a.src=u});
  const phat=r=>{if(ngA&&ngA!==a)ngA.pause();ngA=a;const p=()=>{a.pause();a.currentTime=0;a.playbackRate=r;L.classList.add('dang');a.play().catch(()=>L.classList.remove('dang'))};a.src?p():tai().then(p,loi)};
  a.onended=a.onpause=()=>L.classList.remove('dang');a.ontimeupdate=()=>{if(!w.isConnected||!w.closest('.scr.on')||document.hidden)a.pause()};
  L.onclick=()=>phat(1);w.querySelector('.ngc').onclick=()=>phat(.75);tai().catch(()=>{});}

/* ---- nộp bài ---- */
function cuonHoi(){if(!G||G.sent)return;sfx.tap();cuonDong();const x=cuonTrong(),N=G.qs.length;
  if(x.length===N)return toast('Em chưa làm câu nào.');
  overlay(x.length?`<h2>Còn ${x.length} câu trống</h2><p>Câu ${x.slice(0,12).map(i=>i+1).join(', ')}${x.length>12?'…':''}. Nộp bây giờ thì các câu này tính là sai.</p><button class="btn" id="cn1">Làm tiếp</button><button class="btn alt" id="cn2">Nộp luôn</button>`
    :`<h2>Nộp bài?</h2><p>Em đã làm đủ ${N} câu. Nộp rồi thì không sửa được nữa.</p><button class="btn" id="cn2">Nộp bài</button><button class="btn alt" id="cn1">Quay lại xem bài</button>`);
  $('#cn1').onclick=()=>{closeOvl();if(x.length)cuonToi([x[0]])};$('#cn2').onclick=()=>{closeOvl();cuonNop()}}
function cuonNop(){if(!G||G.sent)return;const t=G.t,k=key(t,0),N=G.qs.length,trong=cuonTrong().length,sec=cuonGiay(),du=trong<=N/2,ngay=vnDay();
  G.sent=1;G.done=G.over=true;if(ngA)ngA.pause();store.del(cuonKhoa(t));
  G.qs.forEach(q=>{const g=rkGrade(q),ok=!!(g&&g.ok);q._kq={ok,trong:!g,ans:g?g.ans:null};G.frac=g?g.frac:0;
    if(g)recordQ(q,ok);
    else if(q.key){const r=nextReview(P.rev[q.key]||null,false,ngay);if(r)P.rev[q.key]={...r,tid:q.tid,level:q.level}} // câu bỏ trống: vào Làm lại câu sai, không tính vào thống kê độ khó
    if(ok){G.combo++;P.stats.maxCombo=Math.max(P.stats.maxCombo,G.combo);qev('chuoi5',G.combo,true);quaDung(q,1)}else{G.combo=0;G.miss++;quaSai()}});
  const nOk=N-G.miss,pc=Math.round(nOk/N*100),st=pc>=90?3:pc>=70?2:pc>=50?1:0;G.pc=pc;
  if(st>(P.best[k]||0)||P.best[k]==null)P.best[k]=Math.max(st,P.best[k]||0);if(pc>(P.score[k]??-1))P.score[k]=pc;P.pt[k]=P.pt[k]||new Date().toISOString();
  // lịch sử làm đề: giáo viên xem ở Theo dõi khối (b: số câu bỏ trống). Bỏ trống quá nửa đề thì không tính nhiệm vụ, chuỗi ngày, thưởng làm đề
  P.deh=P.deh||{};const cu=P.deh[k]||[];let s=null;
  if(du){qev('de');ltEv('de');if(!cu.some(x=>!(x.b>x.n/2)))addCV(cvDe(pc));s=bumpStreak()}
  P.deh[k]=[...cu,{at:new Date().toISOString(),pc,c:nOk,n:N,sec,...(trong?{b:trong}:{})}].slice(-10);
  save();pushMine();checkAch();khoVe();if(st>=2){sfx.win();confetti(120,.3)}
  cuonXem(G.miss?1:0);
  overlay(`<h2>${pc>=90?'Xuất sắc!':pc>=70?'Làm tốt lắm!':pc>=50?'Đạt rồi!':'Cố gắng thêm nhé!'}</h2><p>${esc(t.title)}</p><div class="bigstars">${[1,2,3].map(x=>star(x<=st)).join('')}</div>${quaKet(nOk)}
   <div class="stat"><div><b>${pc}%</b>điểm</div><div><b>${nOk}/${N}</b>câu đúng</div><div><b>${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}</b>thời gian</div></div>${streakLine(s)}
   <button class="btn" id="r1">${G.miss?`Xem ${G.miss} câu sai và lời giải`:'Xem lại bài làm'}</button><button class="btn alt" id="r3">Về danh sách đề</button>`);
  $('#r1').onclick=()=>{sfx.tap();closeOvl()};$('#r3').onclick=()=>{closeOvl();onTap()}}

/* ---- xem lại sau khi nộp ---- */
// Tô đúng/sai trong thẻ và trả lời giải thích "vì sao chưa đúng", đáp án đúng
function cuonCham(q,i){const s=q._s,c=cuonThe(i),A=x=>[...c.querySelectorAll(x)],K=q._kq,sai=[];let da='';
  if(q.type==='ex'){const okI=s.opts.findIndex(o=>o.ok);A('.opt').forEach((b,j)=>{b.classList.remove('sel');b.classList.add(j===okI?'ok':j===s.sel?'no':'dim')});
    if(!K.ok){const o=s.opts[s.sel];if(o&&o.why)sai.push(tex(o.why));da=`Đáp án đúng: <b>${'ABCDEF'[okI]}</b>`}}
  else if(q.type==='extf'){const R=A('.tfrow');q.items.forEach((it,j)=>{const ok=s.tf[j]===it.ok;if(s.tf[j]!==null)R[j].classList.add(ok?'ok':'no');if(!ok&&s.tf[j]!==null&&it.why)sai.push(`<b>${'abcdef'[j]})</b> ${tex(it.why)}`)});
    if(!K.ok)da='Đáp án đúng: '+q.items.map((it,j)=>`<b>${'abcdef'[j]}) ${it.ok?'Đúng':'Sai'}</b>`).join(' &nbsp; ')}
  else if(q.type==='exmatch'){const L=A('.mi[data-s=L]'),R=A('.mi[data-s=R]');Object.entries(s.link).forEach(([l,r],n)=>{const ok=s.L[l].i===s.R[r].i;[L[l],R[r]].forEach(e=>{e.classList.add(ok?'ok':'no');e.insertAdjacentHTML('beforeend',`<span class="bd" style="background:${MPC[n%MPC.length][1]}">${n+1}</span>`)})}); // số trên ô: em đã nối ô nào với ô nào
   
    if(!K.ok)da='Cách nối đúng:'+q.pairs.map(p=>`<div class="va">${tex(p[0])} ⟶ ${tex(p[1])}</div>`).join('')}
  else if(isQ2(q)){if(K.trong){cuonTinh(i,true);da=q2Answer(q)}
    else{const r=q2Score(q,s.q2);cuonTinh(i,true);if(!K.ok){sai.push(...r.wrong);da='Đáp án đúng:'+r.right}}}
  else{c.querySelector('.cuon-o').classList.add(K.ok?'ok':'no');if(!K.ok){const tr=(q.traps||[]).find(x=>s.typed&&same(s.typed,x.a));if(tr)sai.push(tex(tr.why));da=`Đáp số đúng: <b>${tex(q.ans[0])}</b>`}}
  return whyBox(sai)+(da?`<div class="cuon-dung">${da}</div>`:'')}
function cuonXem(chiSai){cuonKhung();const st=$('#stage'),N=G.qs.length,nS=G.miss;st.onscroll=null;
  const ds=G.qs.map((q,i)=>i).filter(i=>!chiSai||!G.qs[i]._kq.ok);
  $('#progB').style.width='100%';$('#qnum').innerHTML=`<span class="cuon-kq">Đúng <b>${N-nS}/${N}</b> câu · <b>${G.pc}%</b></span>`;
  st.innerHTML=(nS?`<div class="seg"><button data-x="1" class="${chiSai?'on':''}">Câu sai (${nS})</button><button data-x="0" class="${chiSai?'':'on'}">Cả đề (${N})</button></div>`:'')+ds.map(i=>cuonHTML(G.qs[i],i)).join('')+'<div class="cuon-cuoi" id="cuonCuoi"></div>';
  ds.forEach(i=>{const q=G.qs[i],K=q._kq,c=cuonThe(i),{raw,_s,_kq,...x}=q;c.classList.add('lock');
    const gt=cuonCham(q,i);if(q.nghe)cuonNghe(c,q);
    c.querySelector('.ctop').insertAdjacentHTML('beforeend',`<b class="cuon-ket ${K.ok?'y':'n'}">${K.ok?'✓ Đúng':K.trong?'Bỏ trống':'✗ Sai'}</b>`);
    c.insertAdjacentHTML('beforeend',`${gt||q.sol?`<div class="cuon-da">${gt}${q.sol?`<div class="sol"><b>Lời giải.</b> ${tex(noiCT(q.sol))}</div>`:''}</div>`:''}<div class="srow"><button class="btn alt sv cuon-luu" data-lbl="1">${bookmark(isSaved(q))} ${isSaved(q)?'Đã lưu':'Lưu câu này'}</button>${canReport(q)?repBtn(q,'rp'+i):''}</div>`);
    c.querySelector('.cuon-luu').onclick=e=>{sfx.tap();toggleSave(x,e.currentTarget)};
    const r=c.querySelector('.rpb');if(r)r.onclick=e=>reportQ(x,e.currentTarget,{ok:K.ok,ans:K.ans})});
  cuonHien(st);st.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{sfx.tap();cuonXem(+b.dataset.x)});
  // Làm lại câu sai ngay: theo luật sẵn có (pickTwin, thầy chốt 28/11/2026) chỉ đưa câu đổi số hoặc câu khác cùng bài; câu còn lại mở vào ngày mai
  const L=nS?cuonLaiDs():[],cho=nS-L.length;
  $('#cuonCuoi').innerHTML=`${L.length?`<button class="btn" id="cuonLai">Làm lại ${L.length} câu sai</button>`:''}${cho?`<p class="tnote2">${L.length?cho+' câu còn lại':cho+' câu sai'} mở lại vào ngày mai ở mục <b>Làm lại câu sai</b>.</p>`:''}<button class="btn alt" id="cuonVe">Về danh sách đề</button>`;
  $('#cuonVe').onclick=()=>{sfx.tap();onTap()};const b=$('#cuonLai');if(b)b.onclick=()=>{sfx.tap();cuonLai(L)}}
function cuonLaiDs(){const ks=G.qs.filter(q=>!q._kq.ok&&q.key&&P.rev[q.key]&&P.rev[q.key].in_notebook).map(q=>q.key),ix=qIndex(new Set(ks)),used=new Set(),out=[];
  for(const k of ks){const x=ix[k]&&pickTwin(k,ix,used);if(x){used.add(x.q.key);out.push([k,x])}}return out}
function cuonLai(L){let qs;try{qs=L.map(([k,{q,t,li}])=>inst(q,{tid:t.id,level:li,title:t.title,_of:k}))}catch(e){return msgBox('Câu hỏi lỗi',esc(e.message))}
  newG('so',qs,{ve:onTap});hud();show('play');$('#stage').innerHTML='';renderQ()}

// Nút ✕ (client/app.js): đang làm thì hỏi, đã nộp thì về danh sách đề
function cuonThoat(){if(G.sent)return onTap();cuonDong();if(!G.qs.some(rkDone))return onTap();
  overlay(`<h2>Nghỉ một lát?</h2><p>Bài làm đã lưu trên máy này. Lần sau mở đề, em làm tiếp từ chỗ này.</p><button class="btn" id="q2">Làm tiếp</button><button class="btn alt" id="q1">Thoát</button>`);
  $('#q1').onclick=()=>{closeOvl();onTap()};$('#q2').onclick=closeOvl}
