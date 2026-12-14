<script>
{
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};

/*@@LIB@@*/
function parseTopic(raw){const P=parseBank(raw);return {title:P.topic,levels:P.levels,errors:P.errors.map(errorText),warnings:P.warnings.map(errorText),theory:P.theory,lesson:P.lesson,chat:P.chat,chatValid:!!P.chat&&!inspectChatSource(raw).errors.length,trams:P.trams||[]}}

/* ---------- hằng số ---------- */
const GRADES=[{k:'6',c:'#ff7a59',d:'#e85a3a'},{k:'7',c:'#3aa8e0',d:'#2584b8'},{k:'8',c:'#ffd23f',d:'#d6a90b',dark:1},{k:'9',c:'#ff5d8f',d:'#d93e70'},{k:'10',c:'#5cc96b',d:'#3a9e4a'},{k:'11',c:'#9b6dff',d:'#7448d6'},{k:'12',c:'#ff9f1c',d:'#d67b00'}];
const KHOI=GRADES.map(g=>g.k);
const CHUYEN_TOAN = 'chuyen-toan';
const SPECIAL_GRADE = { k: CHUYEN_TOAN, c: '#4679c1', d: '#325d9b' };
let specialAccess = false;
const canOpenSpecial = () => GV() || specialAccess;
const gradeTiles = () => canOpenSpecial() ? [...GRADES, SPECIAL_GRADE] : GRADES;
// Học sinh chỉ vào được khối của mình (và Chuyên Toán nếu được mở); các khối khác hiện màu xám, có khoá. Giáo viên vào mọi khối.
const gradeLocked = k => !GV() && !!ACC && !!ACC.khoi && k !== CHUYEN_TOAN && k !== ACC.khoi;
const PHAN={'dai-so':{name:'Đại số',c:'#3aa8e0',d:'#2584b8'},'hinh-hoc':{name:'Hình học',c:'#2fb787',d:'#1f8a63'},'thong-ke':{name:'Thống kê & Xác suất',c:'#ff9f1c',d:'#d97f00'},'on-tap':{name:'Ôn tập',c:'#8d7bff',d:'#6a57e0'},'thi-dau':{name:'Kho Thi đấu',c:'#ef3b55',d:'#c22a40'},'bai-mau':{name:'Tự luận',c:'#ff7a59',d:'#d9573a'},anh:{name:'Tiếng Anh',c:'#3aa8e0',d:'#2584b8'}};
const TIERS=[{n:'Đồng',lp:0,c:'#c08457',d:'#8a5a33'},{n:'Bạc',lp:100,c:'#c3ced6',d:'#8a9aa6'},{n:'Vàng',lp:200,c:'#ffd23f',d:'#c99a08'},{n:'Bạch Kim',lp:350,c:'#4fd1c5',d:'#2a9d93'},
  {n:'Kim Cương',lp:500,c:'#6aa8ff',d:'#3f78d6'},{n:'Cao Thủ',lp:700,c:'#b36bff',d:'#8442d6'},{n:'Đại Cao Thủ',lp:900,c:'#ff5d6c',d:'#c8323f'},{n:'Thách Đấu',lp:1200,c:'#ffb800',d:'#b97f00'}];
const tierOf=lp=>{let t=0;TIERS.forEach((x,i)=>{if((lp||0)>=x.lp)t=i});return t}; // chỉ dùng cho dữ liệu cũ (chưa có bậc riêng)
// Bậc của một người chơi; người chưa vào mùa mới thì hiện bậc sau khi tụt SEASON_DROP bậc
const tierP=p=>{let t=tierOfP(p);if(p&&p.season&&p.season!==seasonName())t=seasonStart(t).tier;return t};
const tierMe=()=>Number.isInteger(P&&P.tier)?P.tier:tierOfP(P);
const progTxt=(t,p)=>t>=TOP?`Phong độ ${pdOf(p.tdh)}`:barFull(t,p.lp)?'Chờ thi thăng hạng':barPct(t,p.lp)+'%';
const TYPE={ex:'Trắc nghiệm',extf:'Đúng / Sai',exfb:'Điền đáp số',exmatch:'Nối ý',exsx:'Sắp xếp lời giải',exsd:'Sơ đồ đi lên',expl:'Phân loại',exld:'Luôn đúng?',exloi:'Tìm chỗ sai',exdien:'Điền vào chỗ trống',exfbs:'Điền đáp số',exuoc:'Ước lượng',extl:'Tự luận'};
const MODE={so:'Làm lại câu sai',one:'Câu đã lưu',rank:'Thi đấu',de:'Ôn tập',cc:'Ôn cuối chủ đề'};

const MPC=[['#ffe1d6','#ff7a59'],['#d8eeff','#2b9bd6'],['#e8e0ff','#8d7bff'],['#d6f7e6','#1fa86b'],['#fff1c2','#e0a100'],['#ffe0ec','#e84a8a']];

/* ---------- kho dữ liệu ---------- */
let ACH_Q=[],TOPICS=[],ACCS=[],ACCS_DEL=[],REPS=[],MOC={},BAI_CHAT_KHOI=[],PLAYERS=[],TIER_DEM=null,KHOI_TUAN=null,ASG=[],TEACHER=false,DBSTATE='loading',DB=null;
let ACC=null,P=null,curK='',curPhan='',curT=null,profFrom='grades';
const newP=()=>({xp:0,lp:0,matches:0,hist:[],st:{},best:{},score:{},pt:{},deh:{},rev:{},saved:{},wst:{},stats:{correct:0,maxCombo:0,levels:0,perfect:0,top:0,cleared:0,chests:0},own:{},eq:{},spent:0,dq:null,wk:{},season:'',seasons:[],fails:{},lvt:{},ccl:{},tut:0,follow:{},fseen:'',rseen:{},ach:{},achcv:{},avatar:0,nick:'',tlh:{},thd:{}});
/* Đọc bài khi cần (02/12/2026, máy cũ): trước đây mọi bài của khối được phân tích (parseTopic) ngay lúc đăng nhập; khối 40 bài
   làm máy cũ đơ khoảng 6 giây. Nay levels, errors, theory, lesson, chat, chatValid, trams chỉ được phân tích khi có chỗ đọc tới
   (thường là lúc mở bài). Bản đồ dùng tóm tắt máy chủ gửi kèm (v.tom, lib/topics.js tomTat) qua tomOf. */
let DOC_N=0;
function fromDoc(d){const v=d.data()||{};let P=null;const doc=()=>{if(!P){P=parseTopic(v.text);DOC_N++;window.__soDocBai=DOC_N}return P};
  const o={id:d.id,khoi:String(v.khoi||'?'),phan:PHAN[v.phan]||v.phan==='chuyen-de'?v.phan:'dai-so',title:v.title||doc().title||d.id,status:v.trangthai||'nhap',order:Number(v.thutu)||0,nguon:v.nguon||'',chuong:v.chuong||'',raw:v.text||'',prev:v.banTruoc||'',upd:v.capnhat||'',tao:v.tao||'',tom:v.tom||null,daDoc:()=>!!P};
  for(const k of ['levels','errors','theory','lesson','chat','chatValid','trams'])Object.defineProperty(o,k,{enumerable:true,configurable:true,get(){const x=doc()[k];return k==='theory'?x||null:x},set(x){doc()[k]=x}});
  return o}
// \\ ngoài công thức = xuống dòng; trong $...$, $$...$$, \(...\), \[...\] giữ nguyên (cases, aligned, ma trận cần \\)
const brOut=s=>s.replace(/(\\\$|\$\$[\s\S]*?\$\$|\$(?:\\[\s\S]|[^$\\])*\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])|\\\\/g,(m,keep)=>keep?mathBreak(m):'<br>');
/* Công thức dài trên điện thoại (thầy chốt 26/11/2026). MathJax 3 không tự xuống dòng, nên:
   (a) công thức $…$ có dấu quan hệ (=, <, >, ≤, ≥, ≠, ≈, ⇒, ⇔) ở ngoài ngoặc được cắt thành nhiều mảnh $…$ nối bằng <wbr>:
       vừa một dòng thì vẫn liền nhau như cũ, không vừa thì xuống dòng ngay trước dấu "=" như khi viết tay;
   (b) chuỗi bằng nhau từ 3 vế trở lên mà phải xuống dòng thì dàn mỗi bước một dòng, dấu "=" thẳng cột (mathFit);
   (c) công thức không cắt được mà rộng hơn khung thì thu nhỏ cho vừa (không dưới 75%); vẫn không vừa thì cuộn ngang, có gợi ý. */
const MB_REL=/^(=|&lt;|&gt;|\\(?:le|leq|ge|geq|ne|neq|approx|Rightarrow|Leftarrow|Leftrightarrow|equiv)(?![a-zA-Z]))/;
function mathBreak(m){
  if(m[0]!=='$'||m[1]==='$'||m.length<16)return m;
  const s=m.slice(1,-1);if(/\\begin|&amp;|\\\\/.test(s))return m;
  const cuts=[];let d=0;
  for(let i=0;i<s.length;i++){
    const c=s[i];
    if(c==='\\'){
      if(s[i+1]==='{'||s[i+1]==='}'){d+=s[i+1]==='{'?1:-1;i++;continue}
      const r=d===0&&i>0&&s.slice(i).match(MB_REL);if(r){cuts.push(i);i+=r[0].length-1;continue}
      const w=s.slice(i+1).match(/^[a-zA-Z]+/);if(w)i+=w[0].length;else i++;continue}
    if('{(['.includes(c))d++;else if('})]'.includes(c))d=Math.max(0,d-1);
    else if(d===0&&i>0){const r=s.slice(i).match(MB_REL);if(r&&s[i-1]!=='&'&&!(c==='='&&/[<>!]|&[lg]t;$/.test(s.slice(Math.max(0,i-4),i)))){cuts.push(i);i+=r[0].length-1}}
  }
  if(!cuts.length)return m;
  const parts=[];let a=0;for(const k of cuts){if(k>a)parts.push(s.slice(a,k));a=k}parts.push(s.slice(a));
  if(parts.length<2||parts.some(p=>!p.trim()))return m;
  const eq=parts.slice(1).every(p=>p[0]==='=');
  return `<span class="mchain"${eq?' data-eq="1"':''}>${parts.map((p,n)=>'$'+(n?'{}':'')+p+'$').join('<wbr>')}</span>`;
}
function mathFit(el){
  if(!el||!el.querySelectorAll)return;
  el.querySelectorAll('.mhint,br.mbr').forEach(x=>x.remove());
  el.querySelectorAll('mjx-container.mrow').forEach(x=>{x.classList.remove('mrow');x.style.paddingLeft=''});
  el.querySelectorAll('mjx-container[data-mfit]').forEach(x=>{x.style.fontSize=x.getAttribute('data-mfit');x.removeAttribute('data-mfit');x.removeAttribute('data-mscroll')});
  el.querySelectorAll('mjx-container[data-mwrap]').forEach(x=>x.removeAttribute('data-mwrap'));
  // (b) dàn bước: chuỗi bằng nhau ≥ 3 vế đã phải xuống dòng → mỗi "= …" một dòng, thẳng dưới dấu "=" đầu tiên.
  // Dùng <br> (không dùng display:block) để dấu chấm cuối câu vẫn đứng ngay sau vế cuối.
  el.querySelectorAll('.mchain[data-eq]').forEach(c=>{
    const ms=[...c.querySelectorAll(':scope>mjx-container')];if(ms.length<3||!c.offsetWidth)return;
    const top=x=>x.getBoundingClientRect().top,left=x=>x.getBoundingClientRect().left;
    if(!ms.some(x=>top(x)>top(ms[0])+ms[0].offsetHeight*0.6))return;
    const wrapped1=top(ms[1])>top(ms[0])+ms[0].offsetHeight*0.6;
    const rows=wrapped1?ms.slice(1):ms.slice(2);
    rows.forEach(x=>{x.classList.add('mrow');x.insertAdjacentHTML('beforebegin','<br class="mbr">')});
    const lineStart=left(rows[0]),room=c.parentElement?c.parentElement.clientWidth:0;
    const off=wrapped1?0:left(ms[1])-lineStart;
    const pad=off>0&&room&&off<=room*0.6?off:24;
    rows.forEach(x=>x.style.paddingLeft=pad+'px');
  });
  // (c) thu nhỏ công thức rộng hơn khung
  // So với bề rộng của cả khối chữ chứa công thức, KHÔNG so với khung của chính công thức: kí hiệu đứng một mình
  // như $\in$, $\notin$ có khoảng trống hai bên vẽ tràn ra ngoài khung nhỏ của nó (lỗi 26/11/2026: hiện "vuốt ngang"
  // và đẩy kí hiệu xuống dòng riêng).
  el.querySelectorAll('mjx-container').forEach(x=>{
    let host=x.parentElement;while(host&&host!==el&&getComputedStyle(host).display.startsWith('inline'))host=host.parentElement;
    if(!host)return;const cs=getComputedStyle(host);
    // Công thức trong dòng là phần tử inline (scrollWidth = 0), nên đo bằng khung của hình vẽ bên trong.
    // MathJax 4 tự xuống dòng: công thức được tách thành nhiều mảnh <svg>, chỉ thu nhỏ khi có mảnh nào vẫn rộng hơn khung.
    // Chia cho tỉ lệ phóng của khung (thẻ câu hỏi đang chạy hiệu ứng phóng to thì getBoundingClientRect nhỏ hơn thật).
    const k=host.offsetWidth?host.getBoundingClientRect().width/host.offsetWidth||1:1;
    const wOf=()=>{const ss=[...x.querySelectorAll('svg')].filter(s=>!s.parentElement.closest('svg'));
      return ss.length?Math.max(...ss.map(s=>s.getBoundingClientRect().width))/k:x.scrollWidth};
    const room=host.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
    // Công thức trong dòng không bẻ giữa chừng (app2.css); cả công thức rộng hơn một dòng thì mới cho MathJax bẻ (data-mwrap).
    if(x.getAttribute('display')!=='true'&&room>0&&x.querySelector(':scope>mjx-break')){
      const tong=[...x.querySelectorAll(':scope>svg')].reduce((s,v)=>s+v.getBoundingClientRect().width,0)/k;
      // Chỉ rộng hơn dòng chút ít (≤ 1/0,85): thu nhỏ để cả công thức nằm trọn một dòng, không bẻ kiểu "P(x)" | "= …" (04/12/2026)
      if(tong>room+1&&tong*0.85<=room){const base=x.style.fontSize||'';x.setAttribute('data-mfit',base);x.style.fontSize=Math.floor((parseFloat(base)||100)*room/tong)+'%';return}
      if(tong>room+1)x.setAttribute('data-mwrap','1')}
    const w=wOf();
    if(!w||room<=0||w<=room+1)return;
    // data-mfit giữ cỡ gốc MathJax đặt (110% với MathJax 4) để trả lại khi đo lại; thu nhỏ tính theo cỡ gốc.
    const r=room/w,base=x.style.fontSize||'';x.setAttribute('data-mfit',base);x.style.fontSize=Math.floor((parseFloat(base)||100)*Math.max(.75,r))+'%';
    if(r<0.75&&wOf()>room+1){x.setAttribute('data-mscroll','1');x.insertAdjacentHTML('afterend','<span class="mhint">↔ vuốt ngang để xem hết</span>')}
  });
}
const ctCho=(el,ts)=>{const k=el._ck=(el._ck||0)+1,bo=()=>{el._ck===k&&el.classList.remove('ctcho')};if(!ts)return bo();el.classList.add('ctcho');ts.then(bo,bo);setTimeout(bo,2500)};
const tex=s=>brOut(esc(s)).replace(/\\textbf\{([^}]*)\}/g,'<b>$1</b>').replace(/&quot;/g,'"');
// Trả về lời hứa để khung chat biết lúc công thức đã vẽ xong (hiện phần mới sau khi vẽ, không nhảy chữ).
const typeset=el=>{let done;if(window.__mjReady)done=MathJax.typesetPromise([el]).catch(()=>{}).then(()=>{window.__q2OK&&sdLay(el);mathFit(el)});requestAnimationFrame(()=>window.__q2OK&&sdLay(el));if(el&&el.querySelector&&el.querySelector('.sd-tw'))setTimeout(()=>window.__q2OK&&sdLay(el),500);return done};

/* ---------- âm thanh & hiệu ứng ---------- */
@@FX@@
// Đang học bài/trạm (màn 'theory', có màn tổng kết trạm): giữ thông báo tới khi rời màn, không đè lên đầu màn tổng kết (học thử k8-b1 01/12/2026)
const TOAST_Q=[];function toastSau(h){if($('#theory')?.classList.contains('on'))TOAST_Q.push(h);else toast(h)}
function toast(html){const t=$('#toast');t.innerHTML=/^\s*<svg/.test(html)?html:'<span>'+html+'</span>';t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),3200)}

/* ---------- hình vẽ ---------- */
@@SVG@@
@@ART@@
const flame=(off,sz=26)=>`<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" style="flex:none"><path d="M12 2c1 3.5 5.5 6 5.5 11a5.5 5.5 0 01-11 0c0-2.4 1.2-4 2.5-5.2.2 1.7 1 2.8 2.2 3.3C10.6 8 11 5 12 2z" fill="${off?'#5f7d82':'#ff7a59'}"/><path d="M12 12c.6 1.6 2.6 2.6 2.6 4.6a2.6 2.6 0 01-5.2 0c0-1.2.6-2 1.3-2.6.2.8.6 1.2 1.1 1.4-.2-1.2 0-2.4.2-3.4z" fill="${off?'#9fb5b8':'#ffd23f'}"/></svg>`;
// Đóng băng chuỗi (12/12/2026): khối băng
const bangSVG=(s=16,o)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"${o?' opacity=".3"':''}><path d="M12 2l8.5 4.8v10.4L12 22l-8.5-4.8V6.8z" fill="#8fdcff"/><path d="M12 2l8.5 4.8L12 11.6 3.5 6.8z" fill="#d6f3ff"/><path d="M12 11.6V22l8.5-4.8V6.8z" fill="#4fb8ec"/><path d="M7 8.6l3 1.7" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>`;
const bookmark=on=>`<svg viewBox="0 0 24 24" width="20" height="20"><path d="M6 3h12v18l-6-4-6 4z" fill="${on?'#ffd23f':'none'}" stroke="${on?'#c99a08':'#5f7d82'}" stroke-width="2" stroke-linejoin="round"/></svg>`;
function emblem(t,sz=48){const T=TIERS[t];const gem=t>=4;return `<svg viewBox="0 0 64 64" width="${sz}" height="${sz}" class="emb"><path d="M32 3l25 14v30L32 61 7 47V17z" fill="${T.d}"/><path d="M32 8l20 11.5v25L32 56 12 44.5v-25z" fill="${T.c}"/>
  ${gem?`<path d="M32 18l10 10-10 18-10-18z" fill="#fff" opacity=".85"/>`:`<path d="M32 19l4 8.5 9 1.2-6.6 6.3 1.7 9L32 39.7 23.9 44l1.7-9-6.6-6.3 9-1.2z" fill="#fff" opacity=".85"/>`}
  ${t===7?`<path d="M18 9l6 7 8-10 8 10 6-7-2 12H20z" fill="#fff3b0" stroke="${T.d}" stroke-width="1.5"/>`:''}</svg>`}
$('#sky').innerHTML=Array.from({length:34},()=>`<i style="left:${Math.random()*100}%;top:${Math.random()*70}%;animation-delay:${Math.random()*3}s"></i>`).join('');

/* ---------- chương trình cả năm: mỗi chặng là một bài trong SGK Kết nối tri thức ---------- */
/* mỗi chương: [tên, phần, [các bài]]; 'LT' = Luyện tập chung (THCS); 'CC' = Bài tập cuối chương (THPT không có Luyện tập chung); số bài đánh liên tục cả năm như SGK */
const CURR={
 '6':[['Tập hợp các số tự nhiên','dai-so',['Tập hợp','Cách ghi số tự nhiên','Thứ tự trong tập hợp các số tự nhiên','Phép cộng và phép trừ số tự nhiên','Phép nhân và phép chia số tự nhiên','LT','Lũy thừa với số mũ tự nhiên','Thứ tự thực hiện các phép tính','LT']],
  ['Tính chia hết trong tập hợp các số tự nhiên','dai-so',['Quan hệ chia hết và tính chất','Dấu hiệu chia hết','Số nguyên tố','LT','Ước chung. Ước chung lớn nhất','Bội chung. Bội chung nhỏ nhất','LT']],
  ['Số nguyên','dai-so',['Tập hợp các số nguyên','Phép cộng và phép trừ số nguyên','Quy tắc dấu ngoặc','LT','Phép nhân số nguyên','Ước và bội của một số nguyên','LT']],
  ['Một số hình phẳng trong thực tiễn','hinh-hoc',['Hình tam giác đều. Hình vuông. Hình lục giác đều','Hình chữ nhật. Hình thoi. Hình bình hành. Hình thang cân','Chu vi và diện tích của một số tứ giác đã học','LT']],
  ['Tính đối xứng của hình phẳng trong tự nhiên','hinh-hoc',['Hình có trục đối xứng','Hình có tâm đối xứng','LT']],'HK1',
  ['Phân số','dai-so',['Mở rộng phân số. Phân số bằng nhau','So sánh phân số. Hỗn số dương','LT','Phép cộng và phép trừ phân số','Phép nhân và phép chia phân số','Hai bài toán về phân số','LT']],
  ['Số thập phân','dai-so',['Số thập phân','Tính toán với số thập phân','Làm tròn và ước lượng','Một số bài toán về tỉ số và tỉ số phần trăm','LT']],
  ['Những hình hình học cơ bản','hinh-hoc',['Điểm và đường thẳng','Điểm nằm giữa hai điểm. Tia','Đoạn thẳng. Độ dài đoạn thẳng','Trung điểm của đoạn thẳng','LT','Góc','Số đo góc','LT']],
  ['Dữ liệu và xác suất thực nghiệm','thong-ke',['Dữ liệu và thu thập dữ liệu','Bảng thống kê và biểu đồ tranh','Biểu đồ cột','Biểu đồ cột kép','LT','Kết quả có thể và sự kiện trong trò chơi, thí nghiệm','Xác suất thực nghiệm','LT']]],
 '7':[['Số hữu tỉ','dai-so',['Tập hợp các số hữu tỉ','Cộng, trừ, nhân, chia số hữu tỉ','LT','Lũy thừa với số mũ tự nhiên của một số hữu tỉ','Thứ tự thực hiện các phép tính. Quy tắc chuyển vế','LT']],
  ['Số thực','dai-so',['Làm quen với số thập phân vô hạn tuần hoàn','Số vô tỉ. Căn bậc hai số học','Tập hợp các số thực','LT']],
  ['Góc và đường thẳng song song','hinh-hoc',['Góc ở vị trí đặc biệt. Tia phân giác của một góc','Hai đường thẳng song song và dấu hiệu nhận biết','Tiên đề Euclid. Tính chất của hai đường thẳng song song','Định lí và chứng minh định lí','LT']],
  ['Tam giác bằng nhau','hinh-hoc',['Tổng các góc trong một tam giác','Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác','LT','Trường hợp bằng nhau thứ hai và thứ ba của tam giác','LT','Các trường hợp bằng nhau của tam giác vuông','Tam giác cân. Đường trung trực của đoạn thẳng','LT']],
  ['Thu thập và biểu diễn dữ liệu','thong-ke',['Thu thập và phân loại dữ liệu','Biểu đồ hình quạt tròn','Biểu đồ đoạn thẳng','LT']],'HK1',
  ['Tỉ lệ thức và đại lượng tỉ lệ','dai-so',['Tỉ lệ thức','Tính chất của dãy tỉ số bằng nhau','LT','Đại lượng tỉ lệ thuận','Đại lượng tỉ lệ nghịch','LT']],
  ['Biểu thức đại số và đa thức một biến','dai-so',['Biểu thức đại số','Đa thức một biến','Phép cộng và phép trừ đa thức một biến','LT','Phép nhân đa thức một biến','Phép chia đa thức một biến','LT']],
  ['Làm quen với biến cố và xác suất của biến cố','thong-ke',['Làm quen với biến cố','Làm quen với xác suất của biến cố','LT']],
  ['Quan hệ giữa các yếu tố trong một tam giác','hinh-hoc',['Quan hệ giữa góc và cạnh đối diện trong một tam giác','Quan hệ giữa đường vuông góc và đường xiên','Quan hệ giữa ba cạnh của một tam giác','LT','Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác','Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác','LT']],
  ['Một số hình khối trong thực tiễn','hinh-hoc',['Hình hộp chữ nhật và hình lập phương','Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác','LT']]],
 '8':[['Đa thức','dai-so',['Đơn thức','Đa thức','Phép cộng và phép trừ đa thức','LT','Phép nhân đa thức','Phép chia đa thức cho đơn thức','LT']],
  ['Hằng đẳng thức đáng nhớ và ứng dụng','dai-so',['Hiệu hai bình phương. Bình phương của một tổng hay một hiệu','Lập phương của một tổng. Lập phương của một hiệu','Tổng và hiệu hai lập phương','LT','Phân tích đa thức thành nhân tử','LT']],
  ['Tứ giác','hinh-hoc',['Tứ giác','Hình thang cân','LT','Hình bình hành','Hình chữ nhật','Hình thoi và hình vuông','LT']],
  ['Định lí Thalès','hinh-hoc',['Định lí Thalès trong tam giác','Đường trung bình của tam giác','Tính chất đường phân giác của tam giác','LT']],
  ['Dữ liệu và biểu đồ','thong-ke',['Thu thập và phân loại dữ liệu','Biểu diễn dữ liệu bằng bảng, biểu đồ','Phân tích số liệu thống kê dựa vào biểu đồ','LT']],'HK1',
  ['Phân thức đại số','dai-so',['Phân thức đại số','Tính chất cơ bản của phân thức đại số','LT','Phép cộng và phép trừ phân thức đại số','Phép nhân và phép chia phân thức đại số','LT']],
  ['Phương trình bậc nhất và hàm số bậc nhất','dai-so',['Phương trình bậc nhất một ẩn','Giải bài toán bằng cách lập phương trình','LT','Khái niệm hàm số và đồ thị của hàm số','Hàm số bậc nhất và đồ thị của hàm số bậc nhất','Hệ số góc của đường thẳng','LT']],
  ['Mở đầu về tính xác suất của biến cố','thong-ke',['Kết quả có thể và kết quả thuận lợi','Cách tính xác suất của biến cố bằng tỉ số','Mối liên hệ giữa xác suất thực nghiệm với xác suất và ứng dụng','LT']],
  ['Tam giác đồng dạng','hinh-hoc',['Hai tam giác đồng dạng','Ba trường hợp đồng dạng của hai tam giác','LT','Định lí Pythagore và ứng dụng','Các trường hợp đồng dạng của hai tam giác vuông','Hình đồng dạng','LT']],
  ['Một số hình khối trong thực tiễn','hinh-hoc',['Hình chóp tam giác đều','Hình chóp tứ giác đều','LT']]],
 '9':[['Phương trình và hệ hai phương trình bậc nhất hai ẩn','dai-so',['Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn','Giải hệ hai phương trình bậc nhất hai ẩn','LT','Giải bài toán bằng cách lập hệ phương trình']],
  ['Phương trình và bất phương trình bậc nhất một ẩn','dai-so',['Phương trình quy về phương trình bậc nhất một ẩn','Bất đẳng thức và tính chất','LT','Bất phương trình bậc nhất một ẩn']],
  ['Căn bậc hai và căn bậc ba','dai-so',['Căn bậc hai và căn thức bậc hai','Khai căn bậc hai với phép nhân và phép chia','LT','Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai','Căn bậc ba và căn thức bậc ba','LT']],
  ['Hệ thức lượng trong tam giác vuông','hinh-hoc',['Tỉ số lượng giác của góc nhọn','Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng','LT']],
  ['Đường tròn','hinh-hoc',['Mở đầu về đường tròn','Cung và dây của một đường tròn','Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên','LT','Vị trí tương đối của đường thẳng và đường tròn','Vị trí tương đối của hai đường tròn','LT']],'HK1',
  ['Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn','dai-so',['Hàm số y = ax² (a ≠ 0)','Phương trình bậc hai một ẩn','LT','Định lí Viète và ứng dụng','Giải bài toán bằng cách lập phương trình','LT']],
  ['Tần số và tần số tương đối','thong-ke',['Bảng tần số và biểu đồ tần số','Bảng tần số tương đối và biểu đồ tần số tương đối','LT','Bảng tần số, tần số tương đối ghép nhóm và biểu đồ']],
  ['Xác suất của biến cố trong một số mô hình xác suất đơn giản','thong-ke',['Phép thử ngẫu nhiên và không gian mẫu','Xác suất của biến cố liên quan tới phép thử','LT']],
  ['Đường tròn ngoại tiếp và đường tròn nội tiếp','hinh-hoc',['Góc nội tiếp','Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác','LT','Tứ giác nội tiếp','Đa giác đều','LT']],
  ['Một số hình khối trong thực tiễn','hinh-hoc',['Hình trụ và hình nón','Hình cầu','LT']]],
 '10':[['Mệnh đề và tập hợp','dai-so',['Mệnh đề','Tập hợp và các phép toán trên tập hợp','CC']],
  ['Bất phương trình và hệ bất phương trình bậc nhất hai ẩn','dai-so',['Bất phương trình bậc nhất hai ẩn','Hệ bất phương trình bậc nhất hai ẩn','CC']],
  ['Hệ thức lượng trong tam giác','hinh-hoc',['Giá trị lượng giác của một góc từ 0° đến 180°','Hệ thức lượng trong tam giác','CC']],
  ['Vectơ','hinh-hoc',['Các khái niệm mở đầu','Tổng và hiệu của hai vectơ','Tích của một vectơ với một số','Vectơ trong mặt phẳng tọa độ','Tích vô hướng của hai vectơ','CC']],
  ['Các số đặc trưng của mẫu số liệu không ghép nhóm','thong-ke',['Số gần đúng và sai số','Các số đặc trưng đo xu thế trung tâm','Các số đặc trưng đo độ phân tán','CC']],'HK1',
  ['Hàm số, đồ thị và ứng dụng','dai-so',['Hàm số','Hàm số bậc hai','Dấu của tam thức bậc hai','Phương trình quy về phương trình bậc hai','CC']],
  ['Phương pháp tọa độ trong mặt phẳng','hinh-hoc',['Phương trình đường thẳng','Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách','Đường tròn trong mặt phẳng tọa độ','Ba đường conic','CC']],
  ['Đại số tổ hợp','thong-ke',['Quy tắc đếm','Hoán vị, chỉnh hợp và tổ hợp','Nhị thức Newton','CC']],
  ['Tính xác suất theo định nghĩa cổ điển','thong-ke',['Biến cố và định nghĩa cổ điển của xác suất','Thực hành tính xác suất theo định nghĩa cổ điển','CC']]],
 '11':[['Hàm số lượng giác và phương trình lượng giác','dai-so',['Giá trị lượng giác của góc lượng giác','Công thức lượng giác','Hàm số lượng giác','Phương trình lượng giác cơ bản','CC']],
  ['Dãy số. Cấp số cộng và cấp số nhân','dai-so',['Dãy số','Cấp số cộng','Cấp số nhân','CC']],
  ['Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm','thong-ke',['Mẫu số liệu ghép nhóm','Các số đặc trưng đo xu thế trung tâm','CC']],
  ['Quan hệ song song trong không gian','hinh-hoc',['Đường thẳng và mặt phẳng trong không gian','Hai đường thẳng song song','Đường thẳng và mặt phẳng song song','Hai mặt phẳng song song','Phép chiếu song song','CC']],
  ['Giới hạn. Hàm số liên tục','dai-so',['Giới hạn của dãy số','Giới hạn của hàm số','Hàm số liên tục','CC']],'HK1',
  ['Hàm số mũ và hàm số lôgarit','dai-so',['Lũy thừa với số mũ thực','Lôgarit','Hàm số mũ và hàm số lôgarit','Phương trình, bất phương trình mũ và lôgarit','CC']],
  ['Quan hệ vuông góc trong không gian','hinh-hoc',['Hai đường thẳng vuông góc','Đường thẳng vuông góc với mặt phẳng','Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng','Hai mặt phẳng vuông góc','Khoảng cách','Thể tích','CC']],
  ['Các quy tắc tính xác suất','thong-ke',['Biến cố hợp, biến cố giao, biến cố độc lập','Công thức cộng xác suất','Công thức nhân xác suất cho hai biến cố độc lập','CC']],
  ['Đạo hàm','dai-so',['Định nghĩa và ý nghĩa của đạo hàm','Các quy tắc tính đạo hàm','Đạo hàm cấp hai','CC']]],
 '12':[['Ứng dụng đạo hàm để khảo sát và vẽ đồ thị của hàm số','dai-so',['Tính đơn điệu và cực trị của hàm số','Giá trị lớn nhất và giá trị nhỏ nhất của hàm số','Đường tiệm cận của đồ thị hàm số','Khảo sát sự biến thiên và vẽ đồ thị của hàm số','Ứng dụng đạo hàm và khảo sát hàm số để giải quyết một số vấn đề liên quan đến thực tiễn','CC']],
  ['Vectơ và hệ trục tọa độ trong không gian','hinh-hoc',['Vectơ trong không gian','Hệ trục tọa độ trong không gian','Biểu thức tọa độ của các phép toán vectơ','CC']],
  ['Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm','thong-ke',['Khoảng biến thiên và khoảng tứ phân vị','Phương sai và độ lệch chuẩn','CC']],'HK1',
  ['Nguyên hàm và tích phân','dai-so',['Nguyên hàm','Tích phân','Ứng dụng hình học của tích phân','CC']],
  ['Phương pháp tọa độ trong không gian','hinh-hoc',['Phương trình mặt phẳng','Phương trình đường thẳng trong không gian','Công thức tính góc trong không gian','Phương trình mặt cầu','CC']],
  ['Xác suất có điều kiện','thong-ke',['Xác suất có điều kiện','Công thức xác suất toàn phần và công thức Bayes','CC']]]};
/* chủ đề mẫu có sẵn được gắn vào bài tương ứng */
const ALIAS={'lop6-uoc-va-boi':'k6-b11','lop7-so-huu-ti':'k7-b1','lop8-hang-dang-thuc':'k8-b6','lop9-can-bac-hai':'k9-b7'};
/* Tên riêng của app cho khối 6–9 (thầy chốt 04/12/2026, tránh chép y mục lục SGK): chương → "chủ đề" mang tên riêng, không
   đánh số; bài đánh số lại từ 1 trong mỗi chủ đề; "Luyện tập chung" → "Ôn tập". Mã bên trong (k7-b1, k7-c1-lt1, ch.n) GIỮ
   nguyên theo SGK để tiến độ, bài đã soạn, \saubai không đổi; tên SGK còn ở L.sgk / ch.sgk cho màn của thầy.
   Tên không có trong bảng thì giữ như SGK (tên khái niệm toán). Khối 10–12 chưa đổi. */
const TEN_GON={
 '6':['Số tự nhiên||Ghi số tự nhiên|So sánh số tự nhiên|Cộng, trừ số tự nhiên|Nhân, chia số tự nhiên|Lũy thừa|Thứ tự phép tính',
  'Chia hết, ước và bội|Chia hết và tính chất|||Ước chung, ƯCLN|Bội chung, BCNN',
  '|Số nguyên và trục số|Cộng, trừ số nguyên|Bỏ dấu ngoặc|Nhân số nguyên|Ước và bội trong số nguyên',
  'Hình phẳng quen thuộc|Tam giác đều, hình vuông, lục giác đều|Chữ nhật, thoi, bình hành, thang cân|Chu vi và diện tích tứ giác',
  'Hình có tính đối xứng|Trục đối xứng|Tâm đối xứng',
  '|Phân số bằng nhau|So sánh phân số, hỗn số|Cộng, trừ phân số|Nhân, chia phân số|Phân số của một số và ngược lại',
  '||Phép tính với số thập phân||Tỉ số và tỉ số phần trăm',
  'Điểm, đường thẳng, góc||Điểm nằm giữa, tia|Đoạn thẳng và độ dài|Trung điểm đoạn thẳng||',
  'Thống kê và xác suất thực nghiệm|Thu thập dữ liệu|Bảng thống kê, biểu đồ tranh|||Kết quả có thể và sự kiện|'],
 '7':['|Số hữu tỉ và trục số|Bốn phép tính với số hữu tỉ|Lũy thừa của số hữu tỉ|Thứ tự phép tính và chuyển vế',
  '|Số thập phân vô hạn tuần hoàn|Số vô tỉ và căn bậc hai|Số thực và trục số',
  'Đường thẳng song song|Góc kề bù, đối đỉnh, tia phân giác|Nhận biết hai đường thẳng song song|Tiên đề Euclid và tính chất song song|Định lí và chứng minh',
  '|Tổng ba góc của tam giác|Bằng nhau: cạnh – cạnh – cạnh|Cạnh – góc – cạnh, góc – cạnh – góc|Tam giác vuông bằng nhau|Tam giác cân và đường trung trực',
  'Đọc và vẽ biểu đồ|Thu thập, phân loại dữ liệu|Biểu đồ quạt tròn|',
  'Tỉ lệ thức, tỉ lệ thuận – nghịch||Dãy tỉ số bằng nhau|Tỉ lệ thuận|Tỉ lệ nghịch',
  'Đa thức một biến|||Cộng, trừ đa thức|Nhân đa thức|Chia đa thức',
  'Biến cố và xác suất|Biến cố|Xác suất của biến cố',
  'Cạnh, góc và các đường trong tam giác|Góc và cạnh đối diện|Đường vuông góc, đường xiên|Bất đẳng thức tam giác|Trung tuyến, phân giác đồng quy|Trung trực, đường cao đồng quy',
  'Hình hộp và lăng trụ đứng||Lăng trụ đứng tam giác, tứ giác'],
 '8':['|||Cộng, trừ đa thức|Nhân đa thức|',
  'Hằng đẳng thức|Bình phương tổng, hiệu; hiệu hai bình phương|Lập phương tổng, hiệu||',
  '|||||',
  '|Định lí Thalès|Đường trung bình tam giác|Đường phân giác tam giác',
  'Phân tích dữ liệu|Thu thập, phân loại dữ liệu|Biểu diễn dữ liệu|Đọc số liệu từ biểu đồ',
  '||Tính chất cơ bản của phân thức|Cộng, trừ phân thức|Nhân, chia phân thức',
  'Phương trình và hàm số bậc nhất||Lập phương trình giải toán|Hàm số và đồ thị|Hàm số bậc nhất|Hệ số góc',
  'Tính xác suất|Kết quả thuận lợi|Xác suất bằng tỉ số|Xác suất thực nghiệm và xác suất',
  '||Các trường hợp đồng dạng|Định lí Pythagore|Tam giác vuông đồng dạng|',
  'Hình chóp đều||'],
 '9':['Hệ phương trình bậc nhất hai ẩn|Phương trình và hệ bậc nhất hai ẩn|Giải hệ phương trình|Lập hệ phương trình giải toán',
  'Bất phương trình bậc nhất|Phương trình tích, chứa ẩn ở mẫu|Bất đẳng thức|',
  'Căn thức|Căn bậc hai, căn thức bậc hai|Căn của tích, căn của thương|Rút gọn biểu thức chứa căn|Căn bậc ba',
  'Tỉ số lượng giác||Hệ thức cạnh và góc trong tam giác vuông',
  '|Đường tròn và tính đối xứng|Cung và dây|Độ dài cung, diện tích quạt tròn|Đường thẳng và đường tròn|Hai đường tròn',
  'Hàm số y = ax² và phương trình bậc hai|||Định lí Viète|Lập phương trình giải toán',
  'Bảng tần số||Tần số tương đối|Số liệu ghép nhóm',
  'Không gian mẫu và xác suất||Tính xác suất của biến cố',
  'Góc nội tiếp và tứ giác nội tiếp||Đường tròn ngoại tiếp, nội tiếp tam giác||',
  'Hình trụ, hình nón, hình cầu||']};
/* TEN[k][tên SGK] = tên mới, dựng từ TEN_GON theo đúng thứ tự CURR */
const TEN={};for(const k in TEN_GON){const m=TEN[k]={};CURR[k].filter(c=>c!=='HK1').forEach((c,i)=>{const s=TEN_GON[k][i].split('|');if(s[0])m[c[0]]=s[0];c[2].filter(b=>b!=='LT'&&b!=='CC').forEach((b,j)=>{if(s[j+1])m[b]=s[j+1]})})}
/* danh sách phẳng: {hk} | {ch:{n,title,sgk,phan,moi}} | {id,num,sgkNum,title,sgk,lt,ch}; num: số bài hiển thị (khối có tên mới: đếm lại trong chủ đề) */
const currOf=k=>{const out=[],T=TEN[k],ten=s=>T&&T[s]||s;let num=0,cn=0;for(const c of CURR[k]||[]){if(c==='HK1'){out.push({hk:1});continue}
  cn++;const ch={n:cn,title:ten(c[0]),sgk:c[0],phan:c[1],moi:!!T};out.push({ch});let lt=0,bn=0;
  for(const b of c[2]){if(b==='LT'){lt++;out.push({id:`k${k}-c${cn}-lt${lt}`,num:0,title:T?'Ôn tập':'Luyện tập chung',sgk:'Luyện tập chung',lt:true,coin:T?'ÔT':'LT',ch})}else if(b==='CC'){out.push({id:`k${k}-c${cn}-cc`,num:0,title:'Bài tập cuối chương',lt:true,coin:'ÔT',ch})}else{num++;bn++;out.push({id:`k${k}-b${num}`,num:T?bn:num,sgkNum:num,title:ten(b),sgk:b,ch})}}}return out};
/* nhãn chương cho học sinh: khối có tên mới chỉ ghi tên chủ đề; khối khác "Chương n. Tên" */
const chLab=ch=>!ch?'':ch.moi?ch.title:`Chương ${ch.n}. ${ch.title}`;
const chNo=ch=>!ch?'':ch.moi?'Chủ đề':`Chương ${ch.n}`;
const chOf=(k,n)=>(chapsOf(k).find(c=>c.ch&&c.ch.n===n)||{}).ch;
/* đối chiếu SGK, chỉ hiện ở màn của thầy */
const sgkLab=L=>!L||!L.ch||!L.ch.moi?'':L.lt?`≈ SGK KNTT · Luyện tập chung chương ${L.ch.n}`:`≈ SGK KNTT · Bài ${L.sgkNum}`;
const lessonName=L=>L.lt?`${L.title} · ${L.ch.moi?L.ch.title:'Chương '+L.ch.n}`:L.ch&&L.ch.moi?L.title:`Bài ${L.num}. ${L.title}`;
/* "Bài n" chỉ còn ở khối chưa đổi tên (10–12); khối 6–9 học sinh chỉ thấy tên bài (thầy chốt 04/12/2026) */
const soBai=L=>L&&L.num&&!(L.ch&&L.ch.moi)?'Bài '+L.num:'';
const baiTruoc=L=>!L||!L.num?'':L.ch&&L.ch.moi?esc(L.title)+' · ':'Bài '+L.num+' · ';
function mapItems(k){const all=gradeTopics(k).filter(t=>t.phan!=='anh'&&!isDe(t)&&!isTL(t)&&!isKho(t)&&!isBM(t)),used=new Set(),items=[];
  for(const c of currOf(k)){if(!c.id){items.push(c);continue}
    const ts=all.filter(t=>!used.has(t)&&((t.chuong||ALIAS[t.id])===c.id));ts.forEach(t=>used.add(t));
    if(ts.length)ts.forEach((t,i)=>items.push({L:c,t,sub:ts.length>1?i+1:0}));else items.push({L:c,t:null})}
  const rest=all.filter(t=>!used.has(t));if(rest.length){items.push({ch:{n:0,title:'Chủ đề bổ sung',phan:'dai-so'}});rest.forEach(t=>items.push({L:{id:'',num:0,title:t.title,ch:null},t}))}
  return items}
/* ---------- tiến độ ---------- */
const save=()=>{if(ACC)store.set('ltt:p:'+ACC.id,P)};
const key=(t,i)=>t.id+'|'+i;
const GV=()=>TEACHER&&!!ACC&&!!ACC.teacher;
const bestOf=(t,i)=>(P&&P.best[key(t,i)])||0;
const isDe=t=>t.phan==='on-tap'||t.phan==='chuyen-de'; // chuyen-de: Chuyên đề khu Chuyên Toán (12/12/2026)
const isKho=t=>t.phan==='thi-dau'; // Kho Thi đấu theo chương: không hiện trên bản đồ, chỉ dùng cho Thi đấu
const isBM=t=>t.phan==='bai-mau'; // Bài tự luận theo chương (lời giải từng bước, chat cùng Cherry): nằm trong chặng Tự luận cuối chương
/* chương của một chủ đề (số chương SGK) và mốc Thi đấu "đã học hết chương N" của khối; null = chưa gắn chương */
const CURC={},currC=k=>CURC[k]||(CURC[k]=currOf(k));
const chapsOf=k=>currC(k).filter(c=>c.hk||c.ch&&!c.id);
const chapTitle=(k,n)=>{const c=chapsOf(k).find(x=>x.ch&&x.ch.n===n);return c?c.ch.title:''};
function chapOf(t){if(isKho(t)||isBM(t)){const m=/^k\d+-c(\d+)$/.exec(t.chuong||'');return m?+m[1]:null}
  const id=t.chuong||ALIAS[t.id];if(!id)return null;const c=currC(t.khoi).find(x=>x.id===id);return c&&c.ch?c.ch.n:null}
const mocOf=k=>Number(MOC&&MOC[k])||0;
const chRange=(m,k)=>TEN[k]?(m===1?'chủ đề đầu':`${m} chủ đề đầu`):m===1?'Chương 1':`Chương 1–${m}`;
const inMoc=t=>{const m=mocOf(t.khoi),c=chapOf(t);return !m||c==null||c<=m};
const tomOf=t=>t&&t.tom&&t.daDoc&&!t.daDoc()?t.tom:null; // tóm tắt máy chủ, khi bài chưa được đọc (fromDoc)
const isTL=t=>{const m=tomOf(t);return m?!!m.tl:isTLBank(t.levels)}; // đề tự luận: học sinh làm vào vở, app chỉ có đề và gợi ý
// Mỗi bài (hoặc đề) là một chặng; bài có trạm kỹ năng thì mỗi trạm là một chặng nhỏ (P.best[mã bài|số thứ tự trạm])
const hasTram=t=>{const m=tomOf(t);return m?m.tram>0:!!(t&&t.trams&&t.trams.length)};
const nMan=t=>{const m=tomOf(t);return m?Math.max(1,m.tram):hasTram(t)?t.trams.length:1};
const LESSON_PLAN=[3,3,2]; // số câu mức 1, 2, 3 trong một bài (khoảng 10 phút)
const topicStars=t=>{let s=0;for(let i=0;i<nMan(t);i++)s+=bestOf(t,i);return s};
const topicPassed=t=>{let s=0;for(let i=0;i<nMan(t);i++)if(bestOf(t,i)>0)s++;return s};
const topicDone=t=>topicPassed(t)>=nMan(t); // mọi chặng có sao (bài có trạm: mọi trạm ≥ 1 sao, mới mở rương bài)
// Trạm "đã đi qua": có sao, hoặc qua với 0 sao (làm cả lần sửa vẫn chưa đúng câu nào: P.tq, thầy chốt 30/11/2026).
// Đi qua là đủ để mở trạm sau, bài sau; rương bài vẫn cần mọi trạm có sao (topicDone).
// P.tq: đã qua với 0 sao theo luật cũ (trước 02/12/2026), vẫn giữ. P.mo: thầy mở trạm hộ (chỉ máy chủ ghi, app/api/admin/accounts).
// P.vuot: mở nhờ Bài tập cuối chương (học vượt đạt, client/cuoi-chuong.js)
const quaOf=(t,i)=>bestOf(t,i)>0||!!(P&&P.tq&&P.tq[key(t,i)])||!!(P&&P.mo&&P.mo[key(t,i)])||!!(P&&P.vuot&&P.vuot[key(t,i)]);
const topicQua=t=>{let s=0;for(let i=0;i<nMan(t);i++)if(quaOf(t,i))s++;return s};
const visible=t=>{if(GV())return true;if(t.status!=='giao')return false;const m=tomOf(t);return m?!m.loi:!t.errors.length};
const gradeTopics=k=>TOPICS.filter(t=>t.khoi===k&&visible(t)).sort((a,b)=>(a.status==='an')-(b.status==='an')||a.order-b.order||a.title.localeCompare(b.title,'vi'));
const hasQ=t=>{const m=tomOf(t);return m?!!m.cau:t.levels.some(l=>l.qs.length)}; // bài chỉ có lý thuyết thì không tính vào đường đi
const routeTopics=k=>mapItems(k).filter(x=>x.t&&hasQ(x.t)).map(x=>x.t);
const deTopics=k=>gradeTopics(k).filter(isDe);
const deDone=t=>!!(P.pt&&P.pt[key(t,0)]);
// Bài kế mở khi qua bài trước; bài trước có trạm thì phải qua trạm cuối (mọi trạm)
// Mọi bài Toán đều mở (thầy chốt 12/12/2026: không khoá tuyến tính giữa các bài); trong bài vẫn làm lần lượt (tramOpen)
function topicOpen(ts,j){return true}
// Trạm thứ i mở khi bài đã mở và đã đi qua trạm trước (kể cả 0 sao)
const tramOpen=(ts,j,i)=>topicOpen(ts,j)&&(i===0||GV()||quaOf(ts[j],i-1));
const G0=k=>k===CHUYEN_TOAN?SPECIAL_GRADE:GRADES.find(g=>g.k===k)||GRADES[0];
const level=xp=>Math.floor(Math.sqrt((xp||0)/60))+1;
const lvBounds=l=>[60*(l-1)**2,60*l**2];

const BK_NHA=['intro','login','subj']; // màn "nhà": nút Back thoát app như thường (bkChan, gần flushMine)
function show(id){$('#theory')?.classList.remove('nd-latex'); // bmShow gắn lại: tự luận giữ phông LaTeX (client/head.html)
  const gs=document.getElementById('gvSua');if(gs)gs.outerHTML=''; // nút Sửa trạm (client/gv.js gvSuaNut) chỉ có trong trạm đang xem
  $$('.scr').forEach(s=>s.classList.toggle('on',s.id===id));if(!BK_NHA.includes(id))bkChan();const g=curK?G0(curK):GRADES[0];
  $('#app').style.setProperty('--kc',g.c);$('#app').style.setProperty('--kd',g.d);$('#app').style.setProperty('--kt',g.dark?'#4a3300':'#fff');
  const u=$('#'+id+' [data-ubar]');if(u)ubar(u);const n=$('#'+id+' [data-bnav]');if(n&&P)bnav(n,id);else if(id==='journey')bnFrom=id;window.scrollTo(0,0);if(ACH_Q.length)setTimeout(achMung,450);if(id!=='theory'&&TOAST_Q.length)setTimeout(()=>{if(TOAST_Q.length&&!$('#theory')?.classList.contains('on'))toast(TOAST_Q.shift())},700);
  if(window.gnavOn)gnavOn(id)} // thanh dưới 4 mục (client/trang-chu.js, public/moi.js)
function overlay(html){$('#panel').innerHTML=html;$('#ovl').classList.add('on');bkChan();typeset($('#panel'))}
const closeOvl=()=>{$('#ovl').classList.remove('on');if(ACH_Q.length)setTimeout(achMung,450)};
function msgBox(t,m){overlay(`<h2>${t}</h2><p>${m}</p><button class="btn" id="eo">Đóng</button>`);$('#eo').onclick=closeOvl}

/* ---------- thanh trên cùng: avatar, tên, chuỗi, XP ---------- */
function ubar(el){if(!ACC||!P){el.innerHTML='';return}
  const today=vnDay(),S=P.st||{},sk=liveStreak(S,today),learned=S.last_day===today,lv=level(P.xp),[a,b]=lvBounds(lv),id=$$('.scr.on')[0]?.id;
  const back=['grades','anh','anhu','area','journey','ontap','redo','ranked','theory','tlde','thidx'].includes(id);
  const markup=`${back?`<button class="ico" data-back aria-label="Quay lại">${backIco}</button>`:''}
   <div class="me">${avatarOf(P,40)}</div>
   ${ACC.teacher?'':`<button class="cvc" data-cv aria-label="Quả Cherry vàng">${cvIco(20)}<b>${fmtXP(bal())}</b></button>`}
   <button class="stk${learned?'':sk&&S.last_day<addDays(today,-1)?' bang':' off'}" data-stk aria-label="Chuỗi ngày học">${flame(!learned,26)}<b>${sk}</b><span class="shl">${bangSVG().repeat(Math.min(FZ_MAX,S.shields??1))}</span></button>`;
  if (id === 'grades' && el.dataset.lastMarkup === markup) return;
  el.dataset.lastMarkup = markup;
  el.innerHTML = markup;
  const cvb=el.querySelector('[data-cv]');if(cvb)cvb.onclick=()=>{sfx.tap();shop()};const skb=el.querySelector('[data-stk]');if(skb)skb.onclick=()=>{sfx.tap();window.chuoiMo&&chuoiMo()};
  const bk=el.querySelector('[data-back]');if(bk)bk.onclick=()=>{sfx.tap();id==='grades'||id==='anh'?subjects():id==='anhu'?anhKhoi():id==='journey'&&!ACC.teacher&&hasMon('anh')?subjects():id==='area'||id==='journey'||(id==='ontap'&&curK===CHUYEN_TOAN)?grades():id==='tlde'?($('#tlBody').classList.contains('chat-host')?tlY(tlT):onTap()):journey()}}

/* ---------- Trang cá nhân: một mục, các thẻ Hồ sơ · Cửa hàng · Bạn bè · Thành tích (thầy dặn 01/12/2026).
   Lối vào: thanh Học | Cá nhân chỉ ở trang chủ và các thẻ cá nhân (thầy chốt 01/12/2026); chip Quả Cherry vàng mở thẻ Cửa hàng. Đăng xuất chỉ trong Hồ sơ.
   Màn học trong trạm, câu hỏi, Thi đấu không có thanh này. "Học" quay về màn học vừa rời. ---------- */
let bnFrom='subj';
const ME_TABS=[['profile','Hồ sơ'],['shop','Cửa hàng'],['friends','Bạn bè'],['achv','Thành tích']];
function meGo(k){shopSel=null;tryEq=null;$('#shopBar').classList.remove('on');if(k==='friends'&&newFollowers())frTab='followers';
  (({shop,friends,achv:()=>achList(ACC.id),grades,anh,journey})[k]||(k==='subj'?subjects:()=>profile(ACC.id)))()}
const hocIco='<svg viewBox="0 0 24 24" width="30" height="30"><path d="M2.5 6Q7 4 12 6.8 17 4 21.5 6v13Q17 17 12 19.6 7 17 2.5 19z" fill="#fff"/><path d="M12 6.8v12.8" stroke="#2c91a5" stroke-width="1.6"/></svg>';
function bnav(el,id){const me=ME_TABS.some(t=>t[0]===id),nf=newFollowers();if(!me)bnFrom=id;
  el.innerHTML=`<button class="jbtn${me?'':' on'}" data-bn="${bnFrom}" style="--c:#2c91a5;--d:#1a697b"><i class="jico">${hocIco}</i><small>Học</small></button><button class="jbtn${me?' on':''}" data-bn="profile" style="--c:#d8f0ff;--d:#9cc7dd"><i class="jico">${avatarOf(P,40)}</i><small>Cá nhân</small>${nf?`<em>${nf}</em>`:''}</button>`;
  el.querySelectorAll('[data-bn]').forEach(b=>b.onclick=()=>{if(b.dataset.bn===id&&id!=='profile')return;sfx.tap();meGo(b.dataset.bn)})}
// Đầu trang cá nhân: của em thì có các thẻ; trang của bạn khác thì nút quay lại + tên
function meHead(sid,back,title){const el=$('#'+sid+' [data-mtop]');
  el.innerHTML=back?`<div class="top"><button class="ico" data-mb aria-label="Quay lại">${backIco}</button><h1>${esc(title)}</h1></div>`
    :`<div class="top"><h1>Trang cá nhân</h1></div><div class="seg mtabs">${ME_TABS.filter(t=>!(ACC.teacher&&t[0]==='friends')).map(([k,n])=>`<button data-mt="${k}" class="${k===sid?'on':''}">${n}${k==='friends'&&newFollowers()?' ●':''}</button>`).join('')}</div>`;
  if(back)el.querySelector('[data-mb]').onclick=()=>{sfx.tap();back()};
  el.querySelectorAll('[data-mt]').forEach(b=>b.onclick=()=>{if(b.dataset.mt===sid)return;sfx.tap();meGo(b.dataset.mt)})}

/* ---------- đăng nhập ---------- */
const normName=s=>String(s||'').normalize('NFC').toLowerCase().replace(/\s+/g,' ').trim();
const plain=s=>normName(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');
async function hashPin(salt,pin){const s=salt+':'+pin;try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
  catch(e){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return 'x'+h}}
const pinOk=p=>/^\d{4}$/.test(p);
function findAcc(name,khoi){const n=normName(name),p=plain(name);let m=ACCS.filter(a=>normName(a.name)===n);if(!m.length)m=ACCS.filter(a=>plain(a.name)===p);if(khoi)m=m.filter(a=>a.khoi===khoi);return m}
const pinInput=(id,ph='••••')=>`<input class="pin" id="${id}" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" placeholder="${ph}">`;
function bindPins(){$$('#lwrap .pin').forEach(i=>i.oninput=()=>{i.value=i.value.replace(/\D/g,'').slice(0,4)})}
let fails=store.get('ltt:fails',{n:0,until:0});
function login(view='in',msg=''){show('login');const w=$('#lwrap');
  const head=`<div class="lhead"><div style="width:120px;margin:0 auto">${owlSVG}</div><h1>Học cùng Cherry</h1><div class="credit2">CLB Toán - Anh <b>NGỌC LINH</b></div></div>`;
  const note=DBSTATE==='off'?'<div class="err">Chưa mở được kho dữ liệu (cần đăng nhập Claude).</div>':DBSTATE!=='ok'?'<div class="lnote">Đang tải danh sách học sinh…</div>':'';
  if(view==='in')w.innerHTML=`${head}<form id="lf" class="lform">${note}
     <label>Họ và tên<input class="name" id="lName" autocomplete="name" placeholder="Ví dụ: Nguyễn Văn An"></label>
     <div id="lKhoi"></div>
     <label>Mật khẩu (4 chữ số)${pinInput('lPin')}</label>
     ${msg?`<div class="err">${msg}</div>`:''}
     <button class="btn" type="submit">Vào chơi</button>
     <div class="llinks"><button type="button" id="lChg">Đổi mật khẩu</button><button type="button" id="lForgot">Quên mật khẩu</button></div>
     ${TEACHER?'<button type="button" class="btn alt" id="lTeach">Vào chế độ giáo viên</button>':''}</form>`;
  if(view==='chg')w.innerHTML=`${head}<form id="lf" class="lform"><h2>Đổi mật khẩu</h2>
     <label>Họ và tên<input class="name" id="lName" autocomplete="name"></label><div id="lKhoi"></div>
     <label>Mật khẩu cũ${pinInput('lOld')}</label><label>Mật khẩu mới (4 chữ số)${pinInput('lNew','')}</label><label>Nhập lại mật khẩu mới${pinInput('lNew2','')}</label>
     ${msg?`<div class="err">${msg}</div>`:''}<button class="btn" type="submit">Đổi mật khẩu</button><button type="button" class="btn alt" id="lBack">Quay lại đăng nhập</button></form>`;
  if(view==='forgot')w.innerHTML=`${head}<form id="lf" class="lform"><h2>Quên mật khẩu</h2><p class="lnote">Nhập họ và tên, app sẽ báo thầy. Thầy đặt lại mật khẩu về <b>0000</b> rồi em đăng nhập và đổi mật khẩu mới.</p>
     <label>Họ và tên<input class="name" id="lName" autocomplete="name"></label><div id="lKhoi"></div>
     ${msg?`<div class="err">${msg}</div>`:''}<button class="btn" type="submit">Báo thầy</button><button type="button" class="btn alt" id="lBack">Quay lại đăng nhập</button></form>`;
  bindPins();
  const pickK=()=>{const m=findAcc($('#lName').value);const box=$('#lKhoi');
    if(m.length>1)box.innerHTML=`<label>Có ${m.length} bạn trùng tên, chọn khối của em<select class="name" id="lK">${m.map(a=>`<option value="${a.khoi}">Khối ${a.khoi}</option>`).join('')}</select></label>`;else box.innerHTML=''};
  $('#lName').oninput=pickK;
  const who=()=>{const m=findAcc($('#lName').value,$('#lK')?.value);return m.length===1?m[0]:null};
  $('#lChg')&&($('#lChg').onclick=()=>login('chg'));$('#lForgot')&&($('#lForgot').onclick=()=>login('forgot'));$('#lBack')&&($('#lBack').onclick=()=>login('in'));
  $('#lTeach')&&($('#lTeach').onclick=()=>enter({id:'gv',name:'Giáo viên',khoi:'8',teacher:true}));
  $('#lf').onsubmit=async e=>{e.preventDefault();if(DBSTATE!=='ok')return;
    const a=who();if(!a){sfx.no();return login(view,$('#lName').value.trim()?'Không tìm thấy họ tên này. Em gõ đúng họ tên đầy đủ có dấu nhé.':'Em nhập họ và tên.')}
    if(view==='forgot'){try{await DB.doc('accounts/'+a.id).update({reset:true,resetAt:new Date().toISOString()})}catch(e){}
      return msgBox('Đã báo thầy','Khi thầy đặt lại, mật khẩu của em là <b>0000</b>.'),login('in')}
    if(Date.now()<fails.until)return login(view,`Sai quá nhiều lần. Em thử lại sau ${Math.ceil((fails.until-Date.now())/1000)} giây.`);
    const old=view==='in'?$('#lPin').value:$('#lOld').value;
    if(!pinOk(old))return login(view,'Mật khẩu gồm đúng 4 chữ số.');
    if(await hashPin(a.salt,old)!==a.ph){fails.n++;if(fails.n>=5){fails={n:0,until:Date.now()+60000}}store.set('ltt:fails',fails);sfx.no();return login(view,'Sai mật khẩu. Nếu quên, bấm "Quên mật khẩu" để báo thầy.')}
    fails={n:0,until:0};store.set('ltt:fails',fails);
    if(view==='chg'){const n1=$('#lNew').value,n2=$('#lNew2').value;
      if(!pinOk(n1))return login('chg','Mật khẩu mới phải gồm đúng 4 chữ số.');if(n1!==n2)return login('chg','Hai lần nhập mật khẩu mới chưa khớp.');
      if(n1==='0000')return login('chg','Em chọn mật khẩu khác 0000 nhé.');
      try{await DB.doc('accounts/'+a.id).update({ph:await hashPin(a.salt,n1),reset:false,isDefault:false})}catch(e){return login('chg','Chưa lưu được, em thử lại.')}
      sfx.ok();return msgBox('Đã đổi mật khẩu','Lần sau em đăng nhập bằng mật khẩu mới.'),login('in')}
    enter(a,old==='0000')}}

function enter(a,isDefault){ACC={id:a.id,name:a.name,khoi:a.khoi,teacher:!!a.teacher,mon:a.teacher?['toan','anh']:monOf(a),clb:!a.ngoaiClb};store.set('ltt:acc',ACC);
  P=Object.assign(newP(),store.get('ltt:p:'+ACC.id,{}));const doc=PLAYERS.find(x=>x.id===ACC.id);if(doc)mergeP(doc);if(!Number.isInteger(P.tier))P.tier=tierOf(P.lp);
  if(!avaDuoc(P.avatar))P.avatar=AVA_MD[0];/* học sinh ngoài CLB (tự đăng ký, a.ngoaiClb) chỉ dùng 2 avatar mặc định */
  if(!P.nick)P.nick='';curK=ACC.khoi;chaoDa=0;ACH_Q=[];if(!ACC.teacher)checkSeason();save();sfx.win();if(typeof pushRefresh==='function')pushRefresh();
  if(!ACC.teacher&&isDefault){vaoHoc();overlay(`<h2>Đổi mật khẩu nhé!</h2><p>Mật khẩu của em đang là <b>0000</b>. Em nên đổi sang 4 chữ số khác để bạn khác không vào nhầm.</p><button class="btn" id="dc">Đổi ngay</button><button class="btn alt" id="dl">Để sau</button>`);
    $('#dc').onclick=()=>{closeOvl();logout('chg')};$('#dl').onclick=()=>{closeOvl();if(!P.cvh)setTimeout(cvHello,300)}}
  else{vaoHoc();if(!ACC.teacher&&!P.cvh)setTimeout(cvHello,400)}
  if(!ACC.teacher){cvInit();hwReward()}}
function logout(view){ACC=null;P=null;store.del('ltt:acc');login(view||'in')}

/* ---------- chọn khối ---------- */
/* ---------- chọn môn ---------- */
const MON={toan:{n:'Toán',c:'#ff7a59',d:'#e85a3a',ico:`<svg viewBox="0 0 64 64" width="64" height="64"><rect x="8" y="8" width="48" height="48" rx="12" fill="#fff" opacity=".25"/><path d="M20 22h12M26 16v12M36 22h10M20 42l10 10M30 42L20 52M36 44h10M36 50h10" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/></svg>`},
  anh:{n:'Tiếng Anh',c:'#3aa8e0',d:'#2584b8',ico:`<svg viewBox="0 0 64 64" width="64" height="64"><rect x="8" y="8" width="48" height="48" rx="12" fill="#fff" opacity=".25"/><path d="M16 46l9-28h4l9 28M19.5 36h15" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 30c3-3 9-3 9 3v13M51 38c-7-1-11 1-11 4.5 0 4 6 5 11 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`}};
const monOf=a=>Array.isArray(a&&a.mon)&&a.mon.length?a.mon:['toan'];
const hasMon=m=>!!ACC&&(ACC.teacher||(ACC.mon||['toan']).includes(m));
// Bài giao theo môn (thầy chốt 14/12/2026): bài chủ đề phần 'anh' chỉ cho em học Anh, còn lại chỉ cho em học Toán.
const asgMon=a=>a.mon||(((TOPICS.find(t=>t.id===a.topicId)||{}).phan)==='anh'?'anh':'toan');
const asgCua=a=>!!ACC&&a.khoi===ACC.khoi&&hasMon(asgMon(a));
const asgCho=(a,v)=>{const x=ACCS.find(y=>y.id===v.id);return monOf(x||v).includes(asgMon(a))};
/* ---------- Lời chào của Cherry ở trang chủ (kiểu màn theo bước, thầy yêu cầu 01/12/2026) ----------
   Cherry nhỏ bên trái, bong bóng bên phải (gọn như màn theo bước); câu và nét mặt do lib/loi-chao.js chọn theo giờ, chuỗi ngày,
   bài thầy giao gần hạn, trạm đang dở, NGÀY HỌC GẦN NHẤT (P.st.last_day, không theo lần mở app; dữ liệu trên máy).
   Có trạm đang dở (bài đã qua ít nhất một trạm, chưa qua hết) thì thêm nút "Học tiếp ›" vào thẳng trạm đó.
   Cherry phóng ra rồi nhún, âm "hiện" chỉ lần đầu sau khi đăng nhập; vẽ lại trang (dữ liệu về) thì đứng yên. */
let chaoDa=0;
const vnGio=()=>new Date(Date.now()+7*36e5).getUTCHours();
function tramDo(){if(!ACC||ACC.teacher||!hasMon('toan'))return null;
  try{for(const t of routeTopics(ACC.khoi)){if(!hasTram(t))continue;const q=topicQua(t),n=nMan(t);if(q>0&&q<n)for(let i=0;i<n;i++)if(!quaOf(t,i))return {t,i}}}catch(e){}return null}
function chaoHTML(td){const ten=String(P.nick||ACC.name||'').trim().split(' ').slice(-1)[0],hom=vnDay(),gio=vnGio();let c;
  if(ACC.teacher)c={gv:true,ten,hom,gio,bao:GV()?repGroups(false).length:0};
  else{const st=P.st||{},last=st.last_day?String(st.last_day).slice(0,10):'';let han=null;
    for(const a of hwLeft()){if(!a.due)continue;const h=(Date.parse(a.due)-Date.now())/36e5;if(h>=-CHAO_QUA&&(han==null||h<han))han=h}
    c={ten,hom,gio,chuoi:liveStreak(st,hom),hocHom:last===hom,vang:ngayChuaHoc(last,hom,P.xp>0),han,doDang:!!td}}
  const r=chonLoiChao(c),L=td&&lessonOf(td.t);
  return `<div class="chao${chaoDa?' da':''}"><div class="chao-hang"><img class="chao-mat" alt="Cherry" width="84" height="84" src="${CHERRY_IMG[r.mat]||CHERRY_IMG.chao}"><div class="chao-bub">${esc(r.cau)}</div></div>
    ${td?`<button class="chao-go" id="sGo">Học tiếp ›<small>${baiTruoc(L)}Trạm ${td.i+1}/${nMan(td.t)}</small></button>`:''}</div>`}
// Mở app vào thẳng Trang chủ (thầy 12/12/2026, như Duolingo): học sinh khối của em, giáo viên khối xem lần trước (trang-chu.js lưu ltt:k)
// 13/12/2026: em học cả Toán và Tiếng Anh (và thầy) vào màn chọn môn trước; em chỉ học Toán vẫn vào thẳng Toán
const vaoHoc=()=>!window.trangChu||!hasMon('toan')||hasMon('anh')?subjects():vaoToan();
const vaoToan=()=>{curK=ACC.teacher?store.get('ltt:k',ACC.khoi):ACC.khoi;journey()};
function subjects(){window.MON_ANH=0;show('subj');setTimeout(dauMoiMo,0);const td=tramDo();
  $('#subjBody').innerHTML=`${chaoHTML(td)}
   <div class="mons">${Object.entries(MON).map(([k,m],i)=>{const on=hasMon(k);return `<button class="mon${on?'':' off'}" data-m="${k}" style="--c:${m.c};--d:${m.d};animation-delay:${i*.1}s" ${on?'':'aria-disabled="true"'}>
     ${m.ico}<b>${m.n}</b><span>${on?'Vào học ›':'Chưa đăng kí'}</span>${on?'':'<i class="mlock">'+lockSVG+'</i>'}</button>`}).join('')}</div>
   ${GV()||typeof pushCard!=='function'?'':pushCard()}
   ${GV()?'<div id="gvLive"></div>':''}
   ${GV()?`<div class="foot"><button class="btn alt" id="sBank">Ngân hàng câu hỏi</button><button class="btn alt" id="sRep">Câu báo lỗi${repGroups(false).length?` (${repGroups(false).length}) ●`:''}</button><button class="btn alt" id="sHoi">Câu học sinh hỏi${repGroups(false,true).length?` (${repGroups(false,true).length}) ●`:''}</button><button class="btn alt" id="sAcc">Tài khoản học sinh${ACCS.some(a=>a.reset)?' ●':''}</button></div>`:''}`;
  $$('#subjBody .mon').forEach(b=>b.onclick=()=>{const m=b.dataset.m;
    if(!hasMon(m)){sfx.no();b.animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:300});return toast(`Em chưa đăng kí môn ${MON[m]?MON[m].n:m}. Em hỏi thầy để đăng kí nhé.`)}
    sfx.tap();m==='toan'?vaoToan():anh()});
  if(typeof bindPushCard==='function')bindPushCard();
  if(!chaoDa){chaoDa=1;setTimeout(()=>sfx.hien&&sfx.hien(),250)}
  $('#sGo')&&($('#sGo').onclick=()=>{sfx.tap();curK=ACC.khoi;startTram(td.t,td.i)});
  // Màn chào có nút Học tiếp: tải ngầm luôn hình mẫu của trạm đó (học tới đâu tải tới đó, client/hinh-mau-bang.js)
  if(td&&td.t.trams&&td.t.trams[td.i])taiHinhMau(hmCan(td.t.trams[td.i].chat)).catch(()=>{});
  if(GV()&&typeof gvLive==='function')gvLive(); // số em đang thi đấu, số cặp đối kháng (client/gv.js)
  $('#sAcc')&&($('#sAcc').onclick=()=>{sfx.tap();accounts()});$('#sRep')&&($('#sRep').onclick=()=>{sfx.tap();reportsPage()});$('#sHoi')&&($('#sHoi').onclick=()=>{sfx.tap();reportsPage(true)});$('#sBank')&&($('#sBank').onclick=()=>{sfx.tap();bank()})}
// Môn Tiếng Anh (client/anh.js, public/moi.js): thầy chọn khối; học sinh vào thẳng danh sách Unit khối của em (chỉ Unit đã duyệt)
function anh(){window.anhVao?anhVao():loadMoi().then(anhVao,()=>toast('Chưa tải được, em thử lại nhé.'))}

function gradeCounts(g) {
  if (g.k === CHUYEN_TOAN) {
    const exams = deTopics(g.k).filter(isTL);
    return { topics: exams.length + ' đề', stars: exams.filter(deDone).length + '/' + exams.length };
  }
  const ts=routeTopics(g.k);const st=ts.reduce((s,t)=>s+topicStars(t),0),mx=ts.reduce((s,t)=>s+nMan(t)*3,0);
  return { topics: ts.length + ' chủ đề', stars: st + '/' + mx };
}
function refreshGrades() {
  if (!!$('#ggrid [data-k="chuyen-toan"]') !== canOpenSpecial()) return grades();
  for (const g of gradeTiles()) {
    const tile = $('#ggrid [data-k="' + g.k + '"]');
    if (!tile || gradeLocked(g.k)) continue;
    const counts = gradeCounts(g);
    for (const [selector, value] of [['.gm', counts.topics], ['.grade-stars', counts.stars]]) {
      const label = tile.querySelector(selector);
      if (label.textContent !== value) label.textContent = value;
    }
  }
  ubar($('#grades [data-ubar]'));
}
function grades(){show('grades');
  $('#gsub').textContent=`Khối của em: ${ACC.khoi}. Chọn khu vực để vào học.`;
  // Dạng danh sách (thầy chốt 11/12/2026): mỗi khối một hàng: ô số · tên + số chủ đề · sao
  $('#ggrid').innerHTML=gradeTiles().map(g=>{const lock=gradeLocked(g.k),ct=g.k===CHUYEN_TOAN,ten=ct?'Chuyên Toán':'Khối '+g.k,so=`<span class="gn">${ct?'CT':g.k}</span>`;
    if(lock)return `<button class="gtile off" data-k="${g.k}" aria-disabled="true" style="--c:${g.c};--d:${g.d};--t:#fff">${so}<span class="gt"><b>${ten}</b><span class="gm">Đã khoá</span></span><i class="mlock">${lockSVG}</i></button>`;
    const counts=gradeCounts(g);
    return `<button class="gtile${ACC.khoi===g.k?' mine':''}" data-k="${g.k}" style="--c:${g.c};--d:${g.d};--t:${g.dark?'#4a3300':'#fff'}">${so}<span class="gt"><b>${ten}${ACC.khoi===g.k?'<span class="gme">Khối của em</span>':''}</b><span class="gm">${counts.topics}</span></span><span class="gs">${ct?'Đã làm ':star(1)} <span class="grade-stars">${counts.stars}</span></span></button>`}).join('');
  $$('#ggrid .gtile').forEach(b=>b.onclick=()=>{if(gradeLocked(b.dataset.k)){sfx.no();return toast('Em chỉ học được khối '+ACC.khoi+' nhé!')}sfx.tap();curK=b.dataset.k;area()});
  $('#gteach').innerHTML=''}

/* ---------- khu vực khối: 5 phần ---------- */
const fmtDue=d=>new Date(d).toLocaleString('vi-VN',{weekday:'short',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
function asgStatus(a,ptOf){const t=TOPICS.find(x=>x.id===a.topicId);const need=Math.max(1,Math.min(a.levels,t?nMan(t):a.levels));let passed=0,last=null;
  for(let l=0;l<need;l++){const p=ptOf(a.topicId+'|'+l);if(!p)continue;passed++;if(!last||p>last)last=p}
  const complete=passed>=need;return {need,passed,complete,last,late:!!a.due&&complete&&last>a.due,overdue:!!a.due&&!complete&&Date.now()>Date.parse(a.due)}}
function dueLabel(a,s){if(s.complete)return s.late?'Xong (muộn)':'Đã xong';if(!a.due)return 'Không hạn';if(s.overdue)return 'Quá hạn';const h=(Date.parse(a.due)-Date.now())/36e5;return h<24?`Còn ${Math.max(1,Math.round(h))} giờ`:`Còn ${Math.ceil(h/24)} ngày`}
// Quả Cherry vàng cho bài thầy giao xong đúng hạn (thầy chốt 01/12/2026). Xong trước lúc giao cũng là đúng hạn;
// bài không hạn: xong trong CV_GIAO_NGAY ngày kể từ lúc giao. Xong sau hạn: chỉ XP như thường. Bài hết hạn trước ngày đổi tiền: không tính.
function hwReward(){if(!P||!ACC||ACC.teacher||!P.cvt)return;P.hwg=P.hwg||{};let got=0;
  for(const a of ASG){if(!asgCua(a)||!a.id||a.id in P.hwg||!TOPICS.some(t=>t.id===a.topicId))continue;const s=asgStatus(a,myPt);if(!s.complete)continue;
    const due=a.due?Date.parse(a.due):Date.parse(a.created||0)+CV_GIAO_NGAY*864e5;if(due<Date.parse(P.cvt)){P.hwg[a.id]=0;continue}
    const ok=a.due?!s.late:!s.last||Date.parse(s.last)<=due;P.hwg[a.id]=ok?1:0;
    if(ok)got+=CV.giao+(Array.from({length:s.need},(_,l)=>P.best[a.topicId+'|'+l]>=3).every(Boolean)?CV.giao3:0)}
  if(got){addCV(got);save();syncMine()}}
const myPt=k=>(P.pt&&P.pt[k])||(P.best[k]>0?'1970':null);
const asgFor=t=>ASG.filter(a=>a.topicId===t.id&&a.khoi===t.khoi).sort((a,b)=>(a.due||'9').localeCompare(b.due||'9'))[0];
function counts(){return {nb:nbList().length,saved:Object.keys(P.saved||{}).length}}
// Khu vực khối = bản đồ kho báu (các mục khác thu gọn thành biểu tượng nhỏ ở góc bản đồ)
function area(){if(gradeLocked(curK))curK=ACC.khoi;if(curK===CHUYEN_TOAN)return onTap();journey()}
let JOPEN='';
const JICO={
  asg:'<svg viewBox="0 0 24 24" width="26" height="26"><rect x="5" y="4" width="14" height="17" rx="2" fill="#fff"/><rect x="9" y="2.5" width="6" height="3.5" rx="1" fill="#ffd23f"/><path d="M8.5 13l2.3 2.3 4.7-5" stroke="#2584b8" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
  track:'<svg viewBox="0 0 24 24" width="26" height="26"><path d="M5 19V11M10 19V6M15 19v-6M20 19V9" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',
  luyen:'<svg viewBox="0 0 24 24" width="28" height="28"><path d="M4 20l1.2-4.4L15.8 5a2 2 0 012.8 0l.4.4a2 2 0 010 2.8L8.4 18.8z" fill="#fff"/><path d="M13.5 7.5l3 3" stroke="#6a57e0" stroke-width="1.8"/></svg>'};
function jdock(){const el=$('#jdock');if(!el)return;const g=G0(curK),T=TIERS[tierMe()],mine=g.k===ACC.khoi&&!ACC.teacher;
  const LT=window.__ltOK?ltInfo(mine):{badge:0},q=mine?dq():null,qleft=q?q.ids.filter(id=>!q.c[id]).length+(q.ids.every(id=>q.c[id])&&!q.chest?1:0):0;
  const items=[
    mine&&{k:'quest',n:'Nhiệm vụ',ico:chestSVG(q.chest,34),c:'#ffb703',d:'#d98e00',badge:qleft,
      big:()=>questCard()+classCard()},
    {k:'luyen',n:'Luyện tập',ico:JICO.luyen,c:'#8d7bff',d:'#6a57e0',badge:LT.badge,big:()=>window.__ltOK?ltPanel(LT):'<div class="tbox">Đang tải…</div>'},
    {k:'ranked',n:'Thi đấu',ico:emblem(tierMe(),38),c:'#20374a',d:'#120f24',bd:T.c,
      big:()=>`<button class="ptile wide rk" data-go="ranked" style="--c:${T.c};--d:${T.d}">${emblem(tierMe(),56)}<div><b>Thi đấu</b><span>${T.n} · ${progTxt(tierMe(),P)}</span></div><i class="go">Vào trận ›</i></button>`},
    GV()&&{k:'asg',n:'Giao bài',ico:JICO.asg,c:'#3aa8e0',d:'#2584b8',act:asgForm},
    GV()&&{k:'track',n:'Theo dõi',ico:JICO.track,c:'#2fb787',d:'#1f8a63',act:track}].filter(Boolean);
  if(!items.some(x=>x.k===JOPEN&&x.big))JOPEN='';
  const op=items.find(x=>x.k===JOPEN);
  el.innerHTML=(op?`<div class="jshade" data-close></div><div class="jpanel"><button class="jx" data-close aria-label="Thu gọn">×</button>${op.big()}</div>`:'')+
    `<div class="jbtns">${items.map(x=>`<button class="jbtn${x.k===JOPEN?' on':''}" data-j="${x.k}" style="--c:${x.c};--d:${x.d}${x.bd?';--b:'+x.bd:''}" aria-label="${x.n}"><i class="jico">${x.ico}</i><small>${x.n}</small>${x.badge?`<em>${x.badge>99?'99+':x.badge}</em>`:''}</button>`).join('')}</div>`;
  $$('#jdock [data-j]').forEach(b=>b.onclick=()=>{sfx.tap();const x=items.find(y=>y.k===b.dataset.j);if(x.act){JOPEN='';x.act();return}JOPEN=JOPEN===x.k?'':x.k;jdock()});
  $$('#jdock [data-close]').forEach(b=>b.onclick=()=>{sfx.tap();JOPEN='';jdock()});
  $$('#jdock [data-go]').forEach(b=>b.onclick=()=>{sfx.tap();JOPEN='';({ontap:onTap,redo,ranked})[b.dataset.go]()});
  if(op&&op.k==='quest')bindQuest();if(op&&op.k==='luyen'){if(window.__ltOK)bindLuyen(LT);else loadLT().then(()=>{if(JOPEN==='luyen')jdock()}).catch(()=>toast('Chưa tải được, em thử lại nhé.'))}
  typeset(el)}
/* ---------- Luyện tập (thầy chốt 05/12/2026): gộp Bài thầy giao, Sửa sai, Rèn trình bày, Luyện lại kỹ năng, Ôn tập vào một nút.
   Mỗi mục một nhiệm vụ tuần (đặt lại thứ Hai) thưởng Quả Cherry vàng (CV_LT); xong cả 5 mở rương tuần. Bản thử: docs/tien-do/claude-luyen-tap.md
   P.ltw = {w: thứ Hai của tuần, p: {mục: tiến độ}, c: {mục: 1 đã thưởng}, r: 1 đã mở rương tuần} ---------- */
function ltw(){const w=weekId();if(!P.ltw||P.ltw.w!==w)P.ltw={w,p:{},c:{},r:0};P.ltw.p=P.ltw.p||{};P.ltw.c=P.ltw.c||{};return P.ltw}
// Cộng tiến độ một nhiệm vụ tuần; đủ mức lần đầu trong tuần thì thưởng quả
function ltEv(id,n=1){if(!P||!ACC||ACC.teacher||!CV_LT_MUC[id])return;const L=ltw(),t=CV_LT_MUC[id],old=L.p[id]||0;L.p[id]=Math.min(t,old+n);
  if(L.p[id]>=t&&!L.c[id]){L.c[id]=1;const g=addCV(CV_LT[id]);save();
    setTimeout(()=>toastSau(`${cvIco(30)}<span><b>Xong nhiệm vụ Luyện tập!</b><br>${esc(LT_TEN[id])}${g?` · +${g} quả`:''}</span>`),1300)}}
const LT_TEN={giao:'Bài thầy giao',sua:'Sửa sai',tl:'Rèn trình bày',sao:'Luyện lại kỹ năng',de:'Ôn tập'};
let LT_P=null; // bảng Luyện tập ở public/luyen-tap.js: tải sẵn khi bản đồ hiện, giữ app nhẹ (ngân sách dung lượng)
function loadLT(){if(window.__ltOK)return Promise.resolve();
  return LT_P||(LT_P=fetch('/luyen-tap.js?v=@@LTV@@').then(r=>{if(!r.ok)throw new Error('Chưa tải được');return r.text()}).then(src=>{eval(src+'\n//# sourceURL=luyen-tap.js')}).catch(e=>{LT_P=null;throw e}))}
// Sổ tay chương: chạm dải tên chương trên bản đồ (thay nút Lý thuyết ở thanh dưới)
function soTay(n){const chs=mapItems(curK).filter(x=>x.ch&&x.ch.n).map(x=>x.ch),i=chs.findIndex(c=>c.n===n);if(i>=0)thChap[curK]=i;thIdx()}

/* ---------- bản đồ kho báu: Đại số + Hình học xen kẽ ---------- */
const chestSVG=(open,sz=60)=>`<svg viewBox="0 0 64 56" width="${sz}" height="${sz*56/64}" class="chest">${open?'<path d="M10 20L32 4 54 20" fill="#ffd23f" opacity=".5"/><circle cx="32" cy="14" r="9" fill="#ffe98a"/>':''}
 <rect x="6" y="24" width="52" height="28" rx="4" fill="#a0592a"/><rect x="6" y="24" width="52" height="7" fill="#7d4219"/>
 ${open?'<path d="M6 24l6-16h40l6 16z" fill="#c0703a"/><circle cx="24" cy="22" r="4" fill="#ffd23f"/><circle cx="34" cy="20" r="4.5" fill="#ffe14d"/><circle cx="42" cy="23" r="3.5" fill="#ffd23f"/>':'<path d="M6 24c0-12 8-18 26-18s26 6 26 18z" fill="#c0703a"/><path d="M6 24c0-12 8-18 26-18s26 6 26 18" stroke="#7d4219" stroke-width="2" fill="none"/>'}
 <rect x="27" y="26" width="10" height="12" rx="2" fill="#ffd23f" stroke="#c99a08" stroke-width="1.5"/><circle cx="32" cy="31" r="1.8" fill="#7d4219"/>
 <path d="M14 24v28M50 24v28" stroke="#ffd23f" stroke-width="3"/></svg>`;
const lockSVG='<svg width="26" height="26" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="3" fill="#b9a27a"/><path d="M8 10V7a4 4 0 018 0v3" stroke="#b9a27a" stroke-width="2.6" fill="none"/></svg>';
const palm=(x,y,f)=>`<svg class="deco" style="left:${x};top:${y}px${f?';transform:scaleX(-1)':''}" width="54" height="64" viewBox="0 0 54 64"><path d="M27 62c2-16 2-30-2-42" stroke="#8a5a2b" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M25 20c-8-8-18-8-22-2 8-2 14 0 22 2zM25 20c4-10 14-14 22-10-8 0-14 4-22 10zM25 20c-12-2-20 6-20 14 4-8 10-12 20-14zM25 20c10-4 20 2 22 10-6-6-12-8-22-10z" fill="#4fae4a"/></svg>`;
const xmark=(x,y)=>`<svg class="deco" style="left:${x};top:${y}px" width="26" height="26" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="#c0392b" stroke-width="3.5" stroke-linecap="round"/></svg>`;
const wave=(x,y)=>`<svg class="deco" style="left:${x};top:${y}px" width="44" height="14" viewBox="0 0 44 14"><path d="M2 8q5-6 10 0t10 0 10 0 10 0" stroke="#5aa6b8" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`;
const flag=(y,txt)=>`<div class="hkflag" style="top:${y}px"><svg width="40" height="52" viewBox="0 0 40 52"><path d="M6 50V4" stroke="#6e3c16" stroke-width="3.5" stroke-linecap="round"/><path d="M7 5h26l-6 8 6 8H7z" fill="#ef3b55"/></svg><b>${txt}</b></div>`;
function journey(){if(window.trangChu&&trangChu())return; // Trang chủ dạng danh sách (client/trang-chu.js, public/moi.js)
  show('journey');jdock();setTimeout(()=>{if(!window.__ltOK)loadLT().then(jdock).catch(()=>{});loadCN().catch(()=>{})},1500);if(curK===ACC.khoi&&!ACC.teacher&&!P.tut)setTimeout(tutorial,400);const items=withTL(curK,mapItems(curK)),ts=items.filter(x=>x.t&&hasQ(x.t)).map(x=>x.t),el=$('#tmap');
  if(!items.length){el.innerHTML=`<div class="empty dark"><div style="width:110px;margin:0 auto">${owlSVG}</div><p>Khối ${curK} chưa có bản đồ.</p></div>`;return}
  // Dùng phần trăm chiều ngang để đường đi và các nút cùng co giãn khi xoay máy.
  const W=100,BAN=86,STEP=112,TOP=210,BOT=90,HKH=96;
  const H=BOT+TOP+items.reduce((s,x)=>s+(x.hk?HKH:x.ch&&!x.L?BAN+30:x.tl||x.cc?STEP+26:x.t&&hasTram(x.t)&&hasQ(x.t)?tramH(x.t):hasPlan(x)?planH(x):STEP),0);
  let y=H-BOT,pts=[],html='',deco='',cur=null,k=0,ni=0;
  const chStat=ch=>{const L=items.filter(x=>x.L&&x.L.ch===ch);const has=L.filter(x=>x.t);return {n:L.length,done:has.filter(x=>topicDone(x.t)).length,st:has.reduce((s,x)=>s+topicStars(x.t),0),mx:has.reduce((s,x)=>s+nMan(x.t)*3,0),has:has.length}};
  items.forEach(x=>{
    if(x.hk){const fy=y-HKH/2;pts.push([W/2,fy]);html+=flag(fy,'Hết học kì I · Sang học kì II');y-=HKH;return}
    if(x.ch&&!x.L){const c=x.ch,by=y-BAN/2,odd=k++%2,ph=PHAN[c.phan]||PHAN['dai-so'],S=chStat(c);pts.push([W/2,by]);
      deco+=(odd?palm('calc(100% - 60px)',by-80,1):palm('8px',by-84))+wave(odd?'20px':'calc(100% - 70px)',by+34);
      const st=items.some(x=>x.L&&x.L.ch===c&&x.t&&hasTheory(x.t));
      html+=`<div class="plank${S.has?'':' wait'}${st?' sotay':''}" style="top:${by}px;--c:${ph.c}"${st?` data-sotay="${c.n}" role="button" tabindex="0" aria-label="Sổ tay ${esc(c.title)}"`:''}><span class="ptag">${ph.name}</span>${c.n?`<span class="cno">${chNo(c)}</span>`:''}<b>${esc(c.title)}</b>
        <span class="pinfo">${S.has?`${star(1)} ${S.st}/${S.mx} · đã qua ${S.done}/${S.n} bài`:'Sắp mở · đang chờ câu hỏi'}</span>${st?'<span class="psotay">'+bookSVG+' Sổ tay</span>':''}</div>`;
      y-=BAN+30;return}
    if(x.tl){const n=x.tl.n,side=[.3,.7,.62,.38][ni++%4],x2=side*W,ny=y-STEP/2,S=tlStat(curK,n);pts.push([x2,ny]);
      html+=`<button class="tnode tlnode ${S.full?'done':'open'}${x2<W/2?' l':' r'}" data-tl="${n}" style="left:${x2}%;top:${ny}px"><span class="coin">${pencilSVG}</span><span class="tlab"><b>Tự luận</b><i>${S.total?`Đã làm trọn ${S.done}/${S.total} bài`:'Thầy đang soạn bài'}</i></span>${GV()&&S.draft?`<em class="hwn st">${S.draft} nháp</em>`:''}</button>`;
      if(S.need)html+=`<div class="tlchest" style="left:calc(${x2}% + ${x2<W/2?92:-92}px);top:${ny-6}px">${chestSVG(S.opened,44)}<small>${S.opened?'Đã mở':S.ready?'Mở được!':`${Math.min(S.done,S.need)}/${S.need}`}</small></div>`;
      y-=STEP+26;return}
    if(x.cc){const n=x.cc.n,side=[.3,.7,.62,.38][ni++%4],x2=side*W,ny=y-STEP/2,S=ccTT(curK,n);pts.push([x2,ny]); // Bài tập cuối chương: tự biết ôn hay học vượt
      html+=`<button class="tnode cnode ${S.r.ok&&!S.vuot?'done':'open'}${x2<W/2?' l':' r'}" data-cc="${n}" style="left:${x2}%;top:${ny}px"><span class="coin">ÔT</span><span class="tlab"><b>${chOf(curK,n)&&chOf(curK,n).moi?'Cuối chủ đề':'Cuối chương'}</b><i>${S.vuot?'Học vượt · '+S.chua.length+' trạm':'Ôn tập'}${S.r.pc!=null?' · '+S.r.pc+'%':''}</i></span></button>`;
      y-=STEP+26;return}
    if(x.t&&hasTram(x.t)&&hasQ(x.t)){const r=tramRows(x.t,x.L,ts,y,W,ni);ni=r.ni;pts.push(...r.pts);html+=r.html;if(r.cur&&!cur)cur=r.cur;y-=r.h;return}
    if(hasPlan(x)){const r=planRows(x,ts,y,W,ni);ni=r.ni;pts.push(...r.pts);html+=r.html;if(r.cur&&!cur)cur=r.cur;y-=r.h;return} // bài chưa có trạm: khung trạm "đang soạn"
    const L=x.L,t=x.t,side=[.3,.7,.62,.38][ni++%4],x2=side*W,ny=y-STEP/2;pts.push([x2,ny]);
    const lab=`<span class="tlab">${!L.lt&&L.num&&L.ch&&L.ch.moi?`<b>${esc(L.title)}</b>`:`<b>${L.lt?L.title:L.num?'Bài '+L.num:'Bổ sung'}</b>${L.lt?'':`<i>${esc(t&&!L.num?t.title:L.title)}</i>`}`}${GV()&&sgkLab(L)?`<em class="sgkx">${esc(sgkLab(L))}</em>`:''}</span>`;
    if(!t){const gv=GV()&&L.id;html+=`<${gv?'button':'div'} class="tnode ghost${x2<W/2?' l':' r'}"${gv?` data-gl="${esc(L.id)}"`:''} style="left:${x2}%;top:${ny}px"><span class="coin">${L.lt?L.coin:L.num||'?'}</span>${lab}${gv?'<em class="hwn st">+ Dán bài</em>':''}</${gv?'button':'div'}>`;y-=STEP;return}
    if(!hasQ(t)){html+=`<button class="tnode ghost thy${x2<W/2?' l':' r'}" data-th="${esc(t.id)}" style="left:${x2}%;top:${ny}px"><span class="coin">${L.lt?L.coin:L.num||'?'}</span>${lab}<i class="thb">${bookSVG}</i>${GV()&&t.status!=='giao'?`<em class="hwn st">${({nhap:'Nháp',an:'Đã ẩn'})[t.status]||t.status}</em>`:''}</button>`;y-=STEP;return}
    const TR=hasTram(t),j=ts.indexOf(t),lo=topicOpen(ts,j),b=TR?(topicDone(t)?Math.round(topicStars(t)/nMan(t)):0):bestOf(t,0),a=asgFor(t),as=a&&asgStatus(a,myPt),st=!lo?'lock':b?'done':'open';
    if(st==='open'&&!cur)cur={x:x2,y:ny};
    html+=`<button class="tnode ${st}${x2<W/2?' l':' r'}" data-t="${j}" style="left:${x2}%;top:${ny}px"><span class="coin">${st==='lock'?lockSVG:L.lt?L.coin:L.num||'★'}</span>${lab}${TR&&!b?tramDots(t):stars(b)}${!TR&&hasTheory(t)?`<i class="thb">${bookSVG}</i>`:''}
      ${a&&!as.complete?`<em class="hwn ${as.overdue?'late':''}">Thầy giao · ${dueLabel(a,as)}</em>`:''}${GV()&&t.status!=='giao'?`<em class="hwn st">${({nhap:'Nháp',an:'Đã ẩn'})[t.status]||t.status}</em>`:''}</button>`;
    y-=STEP});
  const allDone=ts.length>0&&ts.every(topicDone)&&!items.some(x=>x.L&&x.L.id&&!x.t),cy=y-TOP/2+20;pts.push([W/2,cy+78]);
  if(!cur)cur=ts.length?{x:W/2,y:cy}:{x:pts[1]?pts[1][0]:W/2,y:pts[1]?pts[1][1]:H-200};
  let d=`M${pts[0][0]} ${pts[0][1]}`;for(let q=1;q<pts.length;q++){const p=pts[q-1],n=pts[q];d+=` C${p[0]} ${p[1]-STEP*.42} ${n[0]} ${n[1]+STEP*.42} ${n[0]} ${n[1]}`}
  el.innerHTML=`<div class="tmapin" style="height:${H}px"><svg class="tpath" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="${d}" stroke="#8a5a2b" stroke-width="4" fill="none" stroke-dasharray="2 11" stroke-linecap="round"/></svg>
    ${deco}${xmark('calc(50% + 52px)',cy-44)}<div class="tchest" style="top:${cy}px">${chestSVG(allDone,104)}<b>${allDone?'Đã mở kho báu!':'Kho báu cuối năm'}</b><small>Qua mọi bài của lớp ${curK} để mở</small></div>
    <div class="tstart" style="top:${H-34}px">Khởi hành · Lớp ${curK}</div>
    <svg class="deco compass" style="right:14px;top:${H-96}px" width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#f6e7c4" stroke="#8a5a2b" stroke-width="2"/><path d="M32 8l5 24-5 24-5-24z" fill="#c0392b"/><path d="M8 32l24-5 24 5-24 5z" fill="#8a5a2b"/><text x="32" y="7" font-size="8" text-anchor="middle" fill="#8a5a2b" font-weight="700">B</text></svg>
    ${html}<div class="girl" style="left:calc(${cur.x}% + ${cur.x<W/2?66:-66}px);top:${cur.y+30}px">${owlSVG}</div></div>`;
  el.scrollTop=Math.max(0,cur.y-el.clientHeight*.55);
  bindTramMap(ts);bindPlanMap();
  $$('#tmap .tnode[data-t]').forEach(n=>n.onclick=()=>{const j=+n.dataset.t,t=ts[j];sfx.tap();
    if(GV()){overlay(`<h2 style="font-size:24px">${esc(t.title)}</h2><button class="btn" id="g1">Chơi thử</button>${hasTheory(t)?'<button class="btn alt" id="gTheory">Học lý thuyết</button>':''}<button class="btn alt" id="g2">Cài đặt & sửa câu hỏi</button><button class="btn alt" id="g3">Đóng</button>`);
      $('#g1').onclick=()=>{closeOvl();curT=t;startLevel()};$('#g2').onclick=()=>{closeOvl();tOpts(t)};$('#g3').onclick=closeOvl;
      if($('#gTheory'))$('#gTheory').onclick=()=>{closeOvl();theory(t)};
      return}
    if(hasTheory(t))return lessonPick(t); // bảng 3 lựa chọn: Học từ đầu / Tóm tắt / Làm bài luôn
    if(!topicOpen(ts,j)){n.animate([{transform:'translate(-50%,-50%) translateX(-6px)'},{transform:'translate(-50%,-50%) translateX(6px)'},{transform:'translate(-50%,-50%)'}],{duration:300});
      return toast('Qua bài trước để mở bài này nhé.')}
    curT=t;startLevel()});
  $$('#tmap .tnode[data-tl]').forEach(b=>b.onclick=()=>{sfx.tap();bmList(+b.dataset.tl)});
  $$('#tmap [data-sotay]').forEach(b=>{b.onclick=()=>{sfx.tap();soTay(+b.dataset.sotay)};b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.onclick()}}});
  $$('#tmap .tnode[data-cc]').forEach(b=>b.onclick=()=>{sfx.tap();ccMo(+b.dataset.cc)});
  $$('#tmap .tnode.thy').forEach(b=>b.onclick=()=>{sfx.tap();const t=TOPICS.find(x=>x.id===b.dataset.th);if(!t)return;
    if(GV()){overlay(`<h2 style="font-size:24px">${esc(t.title)}</h2><p>Bài này mới có lý thuyết, chưa có câu hỏi.</p><button class="btn" id="g1">Xem lý thuyết</button><button class="btn alt" id="g2">Cài đặt & sửa</button><button class="btn alt" id="g3">Đóng</button>`);
      $('#g1').onclick=()=>{closeOvl();theory(t)};$('#g2').onclick=()=>{closeOvl();tOpts(t)};$('#g3').onclick=closeOvl;return}
    theory(t)});
  $$('#tmap .tnode.ghost:not(.thy)').forEach(b=>b.onclick=()=>{sfx.tap();const L=b.dataset.gl&&currOf(curK).find(c=>c.id===b.dataset.gl);
    if(GV()&&L)return pasteNew(L);toast(GV()?'Bài này chưa có câu hỏi.':'Bài này thầy đang chuẩn bị câu hỏi. Em làm các bài khác trước nhé!')})}

/* ---------- Bài mẫu theo chương (lời giải từng bước) ----------
   Mỗi bài mẫu là một chủ đề phan 'bai-mau', chuong 'k<khối>-c<chương>'. Nội dung: \chude{tên}, \saubai{mã bài} (tùy chọn)
   và khối \begin{giaimau}…\end{giaimau} (cú pháp ở lib/latex.js). Học sinh thấy bài mẫu khi đã qua bài ghi ở \saubai;
   không ghi thì khi đã qua mọi bài có câu hỏi của chương. Giáo viên luôn thấy. Đã xem: P.bm[mã] = {d, f: đoán đúng ngay, n: số câu đoán}. */
const bmOf=(k,n)=>gradeTopics(k).filter(t=>isBM(t)&&t.chuong===`k${k}-c${n}`).sort((a,b)=>a.order-b.order||a.title.localeCompare(b.title));
const bmAfter=raw=>(String(raw||'').replace(/(^|[^\\])%.*$/gm,'$1').match(/\\saubai\s*\{\s*([^}]*?)\s*\}/)||[])[1]||''; // bỏ dòng chú thích %
const bmItems=raw=>[...String(raw||'').matchAll(GIAIMAU)].map(m=>({k:'giaimau',body:m[0]}));
function bmNeed(t){const k=t.khoi,n=chapOf(t),id=bmAfter(t.raw);
  const ls=id?currOf(k).filter(c=>c.id===id):currOf(k).filter(c=>c.id&&c.ch&&c.ch.n===n);
  const ts=ls.flatMap(L=>gradeTopics(k).filter(x=>(x.chuong||ALIAS[x.id])===L.id&&!isDe(x)&&!isTL(x)&&!isKho(x)&&!isBM(x)&&hasQ(x)));
  return {L:id?ls[0]:null,ts}}
const bmOpen=t=>GV()||bmNeed(t).ts.every(topicDone);
const bmLockText=t=>{const {L}=bmNeed(t);return L?`Mở khi em qua ${lessonName(L)}`:'Mở khi em qua hết các bài của chủ đề'};
// Yêu cầu soạn một bài mẫu cho Gemini (giống docs/soan-bai-mau.txt), có sẵn chương, mã bài và quy trình kiểm tra
function bmAsk(k,n){const ch=(chapsOf(k).find(c=>c.ch&&c.ch.n===n)||{}).ch,ls=currOf(k).filter(c=>c.id&&c.ch&&c.ch.n===n&&!c.lt);
  return [`Soạn MỘT bài tự luận cho chặng Tự luận của Chương ${n}. ${ch?ch.sgk||ch.title:''}, Toán ${k}, SGK Kết nối tri thức, app Học cùng Cherry.`,
  'Học sinh giải cùng Cherry kiểu chat: mỗi bước Cherry nêu mục tiêu và hướng, học sinh viết vào vở (bí thì xin gợi ý), trả lời một câu kiểm tra nhỏ, rồi so vở với dòng trình bày mẫu. App không chấm vở.',
  'Các bài trong chương (mã bài: tên bài):',...ls.map(L=>`- ${L.id}: Bài ${L.sgkNum||L.num}. ${L.sgk||L.title}`),'',
  'Đề bài thầy chọn (nếu trống thì tự chọn một bài tự luận 2–3 câu sát Luyện tập chung, câu cuối phân loại theo mức độ hiểu bài, không "tính mẹo"; chỉ dùng kiến thức đã học):','[DÁN ĐỀ BÀI Ở ĐÂY]','',
  ...TL_SYNTAX,'',...TL_CHECKLIST].join('\n')}
// Cú pháp và quy trình kiểm tra cho người soạn (giống docs/tu-luan/yeu-cau-gemini.md)
const TL_SYNTAX=['KẾT QUẢ: trả đúng MỘT khối mã, không giải thích xen giữa:',
  '\\chude{Tên bài ngắn}',
  '\\saubai{mã bài cuối cùng mà lời giải dùng tới, ví dụ k9-b16}',
  '\\begin{giaimau}',
  '\\de{đề bài, các câu cách nhau bằng \\\\}',
  '(bài hình: MỘT hình \\begin{tikzpicture}…\\end{tikzpicture}; \\hien{k}{…} hiện từ bước k, \\phu{a}{b}{…} nét phụ chỉ ở bước a→b, \\sang{k}{…} tô cam phần bước k dùng, bên trong \\sang chỉ \\draw/\\fill không ghi màu)',
  '\\cau{Câu a}{yêu cầu của câu}',
  '\\doan{câu hỏi đoán hướng}{đúng}{sai}{vì sao đúng}{vì sao sai}[{sai 2}{vì sao sai 2}]   (1 câu ở bước then chốt của câu khó)',
  '\\buocgiai{mục tiêu ngắn}{dòng trình bày trong vở, mỗi dòng một \\\\}{vì sao: tên định lí/tính chất}',
  '\\huong{lời Cherry nêu hướng làm bước này, 1–2 câu, xưng tớ gọi cậu, KHÔNG nói đáp án}',
  '\\goiy{gợi ý 1}  \\goiy{gợi ý 2}   (1–2 gợi ý, gợi ý sau rõ hơn gợi ý trước)',
  '\\kiemtra{câu hỏi kiểm tra kết quả bước}{đúng}{sai}{vì sao đúng}{vì sao sai}[{sai 2}{vì sao sai 2}]',
  '   hoặc nhập số: \\kiemtra{câu hỏi}{=đáp số}{vì sao đúng}[{đáp số sai hay gặp}{vì sao sai}]  (đáp số: số nguyên, thập phân hoặc phân số a/b)',
  '… (lặp \\buocgiai + \\huong + \\goiy + \\kiemtra cho mọi bước; bước rất dễ có thể bỏ \\kiemtra)',
  '\\nhanxet{chỗ hay mất điểm, chỗ phân loại}',
  '\\end{giaimau}',
  'Quy ước: bước đếm từ 1 trong cả bài; ngoài $…$ chỉ viết chữ thường; công thức chính của dòng trình bày viết trong $…$ (dài thì xuống dòng bằng \\\\ trước dấu =); không dùng sơ đồ đi lên.'];
const TL_CHECKLIST=['QUY TRÌNH SUY LUẬN VÀ KIỂM TRA (BẮT BUỘC, suy nghĩ chậm và kỹ):',
  '1. Giải trọn bài ra nháp trước; giải lại bằng cách thứ hai hoặc thử lại (thay số, tính bằng Python nếu có). Hai cách phải khớp.',
  '2. Sát chương trình: chỉ dùng kiến thức SGK Kết nối tri thức đã học đến bài ở \\saubai; không dùng kiến thức lớp trên hay chương sau. Kí hiệu, cách gọi theo SGK.',
  '3. Logic từng bước: mỗi bước suy ra được từ giả thiết và bước trước; không nhảy bước, không dùng điều cần chứng minh, không dựa vào "nhìn hình". Điều kiện nêu và đối chiếu đúng chỗ.',
  '4. \\huong chỉ chỉ hướng, không lộ dòng trình bày. \\kiemtra hỏi KẾT QUẢ của chính bước đó (học sinh vừa viết xong); đáp án sai là lỗi học sinh hay mắc thật; lời giải thích nói đúng lỗi đó.',
  '5. \\doan: đáp án đúng thật sự dẫn tới lời giải; đáp án sai thật sự không đi được ở bước đó.',
  '6. Hình: TÍNH tọa độ cho đúng mọi giả thiết (tiếp điểm, vuông góc, trung điểm, giao điểm), không ước lượng; mỗi \\sang{k} tô đúng phần bước k dùng; số bước trong \\hien, \\phu, \\sang khớp số \\buocgiai. Hình rộng 5–7 cm, nhãn không đè nhau.',
  '7. Đọc lại như một học sinh trung bình: mỗi bước một ý, câu ngắn; sửa chỗ khó hiểu, thiếu bước.',
  '8. Sau khối mã: mục "Đã tự kiểm tra" (cách thứ hai/phép thử, phép tính kiểm tra hình, kiến thức dùng thuộc bài nào) và ghi rõ chỗ chưa chắc.'];
/* ---------- Chặng Tự luận (thầy duyệt 28/11/2026) ----------
   Bài tự luận = chủ đề Bài mẫu (phan 'bai-mau', chuong 'k<khối>-c<chương>'), giải kiểu chat cùng Cherry (client/tuluan.js).
   Chặng đứng ngay sau bài cuối của chương (sau Luyện tập chung), trước chương mới; bên cạnh có rương nhỏ.
   - Không khóa đường đi: bỏ qua chặng vẫn sang chương mới, chỉ không có quà.
   - Rương mở khi làm trọn 2 bài bất kỳ (chương có 1 bài thì làm trọn bài đó). Rương đã mở không bị lấy lại khi thầy thêm bài.
   - Không có điểm; giáo viên chỉ thấy đánh dấu đã làm (Theo dõi khối).
   Tiến độ: P.bm[mã] = {d, f, n, c: số câu đã xong, x: đã làm trọn}; bản cũ chỉ có {d, f, n} (đã xem hết) cũng tính là làm trọn.
   Rương: P.tlr['k<khối>-c<chương>'] = ngày mở. */
const TL_NEED=2,TL_CHEST_XP=50;
const pencilSVG='<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><rect x="4" y="3" width="13" height="18" rx="2" fill="#fff" stroke="#b85a1a" stroke-width="1.6"/><path d="M7 8h7M7 11h7M7 14h4" stroke="#b85a1a" stroke-width="1.5" stroke-linecap="round"/><path d="M14.5 19.5l6-9 1.8 1.2-6 9-2.3.9z" fill="#ffb703" stroke="#8a4a10" stroke-width="1.2" stroke-linejoin="round"/></svg>';
const tlDone=e=>!!e&&(e.x===true||(e.c===undefined&&!!e.d));
const tlLive=(k,n)=>bmOf(k,n).filter(t=>t.status==='giao'&&!t.errors.length);
function tlStat(k,n,p=P){const all=bmOf(k,n),live=tlLive(k,n),bm=(p&&p.bm)||{},done=live.filter(t=>tlDone(bm[t.id])).length,need=Math.min(TL_NEED,live.length),key=`k${k}-c${n}`,opened=!!(p&&p.tlr&&p.tlr[key]);
  return {total:live.length,done,need,full:need>0&&done>=live.length,ready:need>0&&done>=need&&!opened,opened,key,draft:all.length-live.length}}
// Chèn chặng Tự luận sau bài cuối của mỗi chương (trước cờ hết học kì hoặc chương sau); học sinh chỉ thấy khi chương có bài đã duyệt
function withTL(k,items){const out=[];let ch=null;const flush=()=>{if(ch&&ch.n&&(GV()||tlLive(k,ch.n).length))out.push({tl:ch});if(ch&&ch.n&&ccCo(k,ch.n))out.push({cc:ch});ch=null}; // cc: Bài tập cuối chương
  for(const x of items){if(x.hk||(x.ch&&!x.L)){flush();if(x.ch&&!x.L)ch=x.ch}out.push(x)}flush();return out}
function tlChest(n){const S=tlStat(curK,n);if(!S.ready||GV())return;P.tlr=P.tlr||{};P.tlr[S.key]=vnDay();addXP(TL_CHEST_XP);const cvR=addCV(CV.ruongTL);save();syncMine();sfx.win();
  overlay(`${chestSVG(true,110)}<h2>Rương Tự luận!</h2><p>Em đã làm trọn ${S.need} bài tự luận của ${esc(chLab(chOf(curK,n)))}. ${cvR?`Em nhận được <b>+${cvR}</b> ${cvIco(20)}.`:'Giỏi quá!'}</p><button class="btn" id="tlOk">Tuyệt quá!</button>`);
  $('#tlOk').onclick=()=>{closeOvl();journey();setTimeout(()=>bmList(n),50)}}
function bmList(n){const k=curK,ch=(chapsOf(k).find(c=>c.ch&&c.ch.n===n)||{}).ch,list=bmOf(k,n),S=tlStat(k,n);P.bm=P.bm||{};
  const row=(t,i)=>{const open=bmOpen(t),e=P.bm[t.id],ok=tlDone(e),c=tuLuanInfo(t.raw).cau,part=e&&!ok&&e.c?`Đang làm · xong ${e.c}/${c} câu`:'';
    return `<button type="button" class="tlrow${open?'':' lock'}${ok?' done':''}" data-i="${i}"><span class="tlno">${open?(ok?'✓':'TL'+(i+1)):lockSVG}</span><span class="tltx"><b>${esc(t.title)}</b><small>${open?(ok?'Đã làm trọn':part||`Chưa làm · ${c} câu`):esc(bmLockText(t))}</small></span>${GV()&&t.status!=='giao'?`<em class="bmst">${({nhap:'Nháp',an:'Đã ẩn'})[t.status]||t.status}</em>`:!GV()&&!ok&&S.opened?'<em class="tlnew">Mới</em>':''}</button>`};
  overlay(`<h2 style="font-size:22px">Tự luận · ${ch&&ch.moi?esc(ch.title):'Chương '+n}</h2><p class="tnote">${ch&&!ch.moi?esc(ch.title)+'<br>':''}Giải cùng Cherry từng bước, em <b>viết lời giải vào vở</b>. Có thể bỏ qua để sang chương mới.</p>
    ${S.need?`<div class="tlbox">${chestSVG(S.opened,46)}<span>${S.opened?'Em đã mở rương của chặng này.':S.ready?'<b>Mở rương thưởng được rồi!</b>':`Làm trọn <b>${S.need} bài</b> để mở rương · đã xong ${Math.min(S.done,S.need)}/${S.need}`}</span></div>${S.ready&&!GV()?'<button class="btn" id="tlOpen">Mở rương</button>':''}`:''}
    <div class="bmlist">${list.map(row).join('')||'<p class="tnote">Chương này chưa có bài tự luận.</p>'}</div>
    ${GV()?'<button class="btn" id="bmAdd">+ Dán bài tự luận</button><button class="btn alt" id="bmAsk">Sao chép yêu cầu cho Gemini</button>':''}<button class="btn alt" id="bmX">Đóng</button>`);
  $('#bmX').onclick=closeOvl;
  $('#tlOpen')&&($('#tlOpen').onclick=()=>tlChest(n));
  $('#bmAdd')&&($('#bmAdd').onclick=()=>{sfx.tap();bmPaste(n)});
  $('#bmAsk')&&($('#bmAsk').onclick=async()=>{sfx.tap();try{await navigator.clipboard.writeText(bmAsk(k,n));toast('Đã chép yêu cầu. Thầy dán vào Gemini, thêm đề bài nếu muốn.')}catch(e){overlay(`<h2 style="font-size:20px">Sao chép yêu cầu</h2><p class="tnote">Máy không cho chép tự động. Thầy giữ ngón tay để chọn và chép.</p><textarea class="code" readonly>${esc(bmAsk(k,n))}</textarea><button class="btn alt" id="bmB">Quay lại</button>`);$('#bmB').onclick=()=>bmList(n)}});
  $$('#panel .tlrow').forEach(b=>b.onclick=()=>{const t=list[+b.dataset.i];sfx.tap();
    if(!bmOpen(t))return toast(esc(bmLockText(t)));
    if(GV()){overlay(`<h2 style="font-size:22px">${esc(t.title)}</h2>${t.errors.length?`<div class="err">${t.errors.map(esc).join('<br>')}</div>`:''}<button class="btn" id="bm1">Xem thử</button><button class="btn alt" id="bm2">Sửa nội dung</button><button class="btn alt" id="bm3">Duyệt, ẩn, đổi chương</button><button class="btn alt" id="bm4">Quay lại</button>`);
      $('#bm1').onclick=()=>{closeOvl();bmShow(t,n)};$('#bm2').onclick=()=>bmPaste(n,t);$('#bm3').onclick=()=>tOpts(t);$('#bm4').onclick=()=>bmList(n);return}
    closeOvl();bmShow(t,n)})}
function bmShow(t,n){thT=null;curT=t;show('theory');$('#theory').classList.add('nd-latex');const body=$('#thBody');body._lectureDispose?.();body.classList.remove('lstep-host');body.classList.add('chat-host');
  const back=()=>{sfx.tap();journey();setTimeout(()=>bmList(n),50)};
  P.bm=P.bm||{};const e=P.bm[t.id],done=tlDone(e);
  const keep=(c,x)=>{if(GV())return;const o=P.bm[t.id]||{};P.bm[t.id]={...o,d:new Date().toISOString(),c:Math.max(Number(o.c)||0,c),x:!!(x||tlDone(o))};save();syncMine()};
  renderTuLuan(body,t,{studentName:GV()?'An':ACC?.name,teacher:GV(),figImg:gmImg,start:done?0:(e&&e.c)||0,firstTime:!done,
    sfx:{tap:()=>sfx.tap(),ok:()=>sfx.ok(),no:()=>sfx.no()},
    onProgress:(c,tot)=>keep(c,c>=tot),
    onFinish:st=>{if(GV())return;const o=P.bm[t.id]||{};if(!tlDone(o))ltEv('tl');P.bm[t.id]={...o,f:st.first,n:st.n,c:tuLuanInfo(t.raw).cau,x:true};if(st.xp>0)addXP(st.xp);save();syncMine()},
    // Mức Xếp dòng: ⭐ chỉ cộng lần đầu xếp trọn bài; s = số câu xếp đúng ngay lần đầu (giữ kết quả tốt nhất)
    onXep:st=>{if(GV()||!st.n)return;const o=P.bm[t.id]||{};if(o.s==null&&st.xp>0)addXP(st.xp);P.bm[t.id]={...o,s:Math.max(Number(o.s)||0,st.ok)};save();syncMine()},
    onClose:back})}
// Giáo viên dán bài mẫu mới (hoặc sửa bài đã có): kiểm tra, xem trước từng bước, lưu ở trạng thái Nháp
function bmPaste(n,t0){const k=curK;
  overlay(`<h2 style="font-size:22px">${t0?'Sửa bài tự luận':'Dán bài tự luận'} · Chương ${n}</h2><p class="tnote">Gồm <code>\\chude{Tên bài}</code>, <code>\\saubai{k${k}-b7}</code> (mở cho học sinh khi qua bài đó; bỏ dòng này thì mở khi qua hết chương) và khối <code>\\begin{giaimau}…\\end{giaimau}</code>; sau mỗi <code>\\buocgiai</code> có thể thêm <code>\\huong</code>, <code>\\goiy</code>, <code>\\kiemtra</code>. Hình TikZ tự hiện sau khoảng 15 phút.</p>
    <textarea class="code" id="bmT" spellcheck="false" placeholder="\\chude{…}">${t0?esc(t0.raw):''}</textarea><button class="btn" id="bmChk">Kiểm tra và xem trước</button><div id="bmOut"></div><button class="btn alt" id="bmX">Hủy</button>`);
  $('#bmX').onclick=()=>t0?bmShow(t0,n):bmList(n);
  $('#bmChk').onclick=()=>{const text=cleanPaste($('#bmT').value),out=$('#bmOut'),P2=parseTopic(text),errs=[...P2.errors];
    if(!/\\chude\s*\{/.test(text))errs.unshift('Thiếu \\chude{Tên bài mẫu}.');
    if(!bmItems(text).length)errs.unshift('Chưa có khối \\begin{giaimau}…\\end{giaimau}.');
    const after=bmAfter(text);if(after&&!currOf(k).some(c=>c.id===after))errs.push(`\\saubai{${after}}: khối ${k} không có bài mã này (mã dạng k${k}-b7).`);
    if(errs.length){out.innerHTML=`<div class="err">${errs.map(esc).join('<br>')}</div>`;return}
    out.innerHTML=`<p class="tnote">Không có lỗi. Chạy thử bên dưới như học sinh (hình chưa dịch thì hiện "Hình chưa dịch").</p><div class="tl-preview"></div><button class="btn" id="bmSave">${t0?'Lưu thay đổi':'Lưu bài tự luận (Nháp)'}</button>`;
    renderTuLuan(out.querySelector('.tl-preview'),{title:P2.title,raw:text},{studentName:'An',teacher:true,figImg:gmImg,doneLabel:'Xong xem thử'});
    $('#bmSave').onclick=async()=>{$('#bmSave').disabled=true;
      try{if(t0)await DB.doc('topics/'+t0.id).update({text,capnhat:new Date().toISOString()});
        else await DB.collection('topics').doc().set({title:P2.title,khoi:k,phan:'bai-mau',chuong:`k${k}-c${n}`,text,thutu:(bmOf(k,n).length+1)*10,nguon:'Dán bài tự luận (giáo viên)'});
        closeOvl();sfx.ok();toast(t0?'Đã lưu bài tự luận.':'Đã lưu bài tự luận ở trạng thái Nháp. Thầy mở lại để Duyệt cho học sinh.');journey()}
      catch(e){$('#bmSave').disabled=false;out.insertAdjacentHTML('beforeend',`<div class="err">${esc(e&&e.message||'Lỗi kết nối')}</div>`)}}}}

/* ---------- tóm tắt lý thuyết của bài ---------- */
const bookSVG='<svg viewBox="0 0 24 24" width="18" height="18"><path d="M3 5.5C5.5 4 8.5 4 12 6c3.5-2 6.5-2 9-.5V19c-2.5-1.3-5.5-1.3-9 .7-3.5-2-6.5-2-9-.7z" fill="#fff" stroke="#2584b8" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 6v13.7" stroke="#2584b8" stroke-width="1.6"/></svg>';
/*@@LESSON@@*/
const THK={dinhnghia:['Định nghĩa','#3aa8e0'],quytac:['Quy tắc','#2fb787'],congthuc:['Công thức','#ffb703'],dinhly:['Định lý','#8d7bff'],tinhchat:['Tính chất','#8d7bff'],luuy:['Lưu ý','#ef3b55'],vidu:['Ví dụ','#7a9399']};
function theoryHTML(items){let nv=0;return (items||[]).map(it=>{const [n,c]=THK[it.k]||['',  '#7a9399'];
  if(it.k==='hinhbuoc')return `<div class="thc hbwrap">${tex(it.body)}</div>`;
  if(it.k==='vidu'){nv++;return `<div class="thc vd" style="--c:${c}"><span class="thk">Ví dụ ${nv}</span><div class="thb2">${tex(it.body)}</div><details><summary>Xem lời giải</summary><div class="thb2">${tex(it.sol)}</div></details></div>`}
  return `<div class="thc" style="--c:${c}"><span class="thk">${n}</span>${it.title?`<h3>${tex(it.title)}</h3>`:''}<div class="thb2">${tex(it.body)}</div></div>`}).join('')}
let thT=null,thVersion;
function theory(t,keep=false,version){
  const shown=version || (keep && thT?.id===t.id ? thVersion : 'auto');
  thVersion=shown;
  const body=$('#thBody'),same=keep&&thT&&thT.id===t.id;
  // Vẽ lại cùng một bài (giáo viên vừa lưu, dữ liệu đổi): giữ nguyên màn đang xem
  const keepStep=same?Number(body.querySelector('.lstep')?.dataset.i||0):0;
  body.classList.remove('chat-host');
  thT=t;curT=t;show('theory');const L=lessonOf(t),q=hasQ(t),route=routeTopics(t.khoi),index=route.findIndex(item=>item.id===t.id);
  const canPractice=q&&(index<0||topicOpen(route,index)),name=L?lessonName(L):t.title;
  const back=()=>{sfx.tap();thT=null;journey()};
  const edit=GV()?()=>editTheory(t,showsChat(t,shown)?'chat':'old'):null;
  if(showsChat(t,shown)){
    body._lectureDispose?.();
    body.classList.add('lstep-host','chat-host');
    renderChatInApp(body,t,{title:name,onClose:back,teacherEdit:edit,
      onOldVersion:GV()?()=>theory(t,true,'old'):undefined,
      finish:canPractice?()=>{markThDone(t);sfx.tap();curT=t;startLevel()}:()=>{markThDone(t);back()},
      finishLabel:canPractice?'Vào làm bài':'Về bản đồ'});
    return;
  }
  renderLessonMaterial(body,t,{start:same?keepStep:undefined,title:name,onClose:back,teacherEdit:edit,
    finish:(el,st,api)=>{
      el.innerHTML=`<p class="ls-end-name">${esc(name)}</p>
        <details class="ls-sum"><summary>Xem tóm tắt cả bài</summary><div class="ls-sumbody"></div></details>
        ${canPractice?'':`<p class="ls-end-note">${q?'Qua bài trước để mở lượt luyện tập.':'Bài này chưa có câu hỏi luyện tập.'}</p>`}
        <div class="ls-end-btns"><button type="button" class="ls-mini" id="thAgain">Xem lại từ đầu</button><button type="button" class="ls-mini" id="thBack">Về bản đồ</button></div>`;
      renderLessonSummary(el.querySelector('.ls-sumbody'),t);markThDone(t);
      $('#thAgain').onclick=api.again;$('#thBack').onclick=back;
      api.go.textContent=canPractice?(api.lecture?'Vào làm bài':'Luyện tập cả bài'):'Về bản đồ';
      api.go.onclick=canPractice?()=>{sfx.tap();curT=t;startLevel()}:back}});
  if(GV()&&t.chatValid){
    const switcher=document.createElement('button');
    switcher.type='button';switcher.className='ls-ed';switcher.textContent='Bản chat';
    switcher.onclick=()=>theory(t,true,'chat');
    (body.querySelector('.ls-top')||body).appendChild(switcher);
  }
  if(!body.querySelector('.lstep'))body.insertAdjacentHTML('beforeend','<button class="btn alt" id="thBack2">Về bản đồ</button>'),$('#thBack2').onclick=back}
const TH_TPL='\\begin{lythuyet}\n\\dinhnghia{Tên khái niệm}{Nội dung, công thức viết trong $...$}\n\\quytac{Tên quy tắc}{Nội dung}\n\\luuy{Lỗi hay gặp}\n\\vidu{Đề ví dụ}{Lời giải}\n\\end{lythuyet}';
function theoryTabs(active){
  return `<div class="seg" role="group" aria-label="Bản lý thuyết">
    <button type="button" data-theory-tab="old" aria-pressed="${active==='old'}" class="${active==='old'?'on':''}">Bản cũ</button>
    <button type="button" data-theory-tab="chat" aria-pressed="${active==='chat'}" class="${active==='chat'?'on':''}">Bản chat</button></div>`;
}
function bindTheoryTabs(t,drafts,active,read){
  $$('#panel [data-theory-tab]').forEach(button=>button.onclick=()=>{
    const next=button.dataset.theoryTab;
    if(next===active)return;
    drafts[active]=read();
    editTheory(t,next,drafts);
  });
}
function editTheory(t,tab='old',drafts={}){
  t=TOPICS.find(x=>x.id===t.id)||t;
  if(tab==='chat')return editChatTheory(t,drafts);
  const m=t.raw.match(/\\begin\{lythuyet\}[\s\S]*?\\end\{lythuyet\}/);
  overlay(`<h2 style="font-size:24px">Lý thuyết · ${esc(t.title)}</h2>${theoryTabs('old')}<textarea class="code" id="tx" aria-label="LaTeX bản cũ" spellcheck="false">${esc(drafts.old??m?.[0]??TH_TPL)}</textarea>
    <p class="tnote" style="text-align:left">Mục: <b>\\dinhnghia</b>, <b>\\quytac</b>, <b>\\congthuc</b>, <b>\\dinhly</b>, <b>\\tinhchat</b> dạng {tiêu đề}{nội dung}; <b>\\luuy{…}</b>; <b>\\vidu{đề}{lời giải}</b>. Xuống dòng: <b>\\\\</b>.</p>
    <details class="tnote theory-author-help"><summary>Thêm lời dẫn, hình tương tác và câu Thử ngay</summary><p><code>\\loidan{Lời của Cherry}</code><br><code>\\minhhoa{gia-tri-theo-hang}{2485}</code><br><code>\\minhhoa{ghep-so-la-ma}{24}</code><br><code>\\begin{hinhbuoc} hình TikZ có \\hien{2}{…} \\loibuoc{bước 1} \\loibuoc{bước 2} \\end{hinhbuoc}</code><br><code>\\thungay{Câu hỏi}{Đáp án đúng}{Đáp án sai}{Vì sao đúng}{Vì sao sai}</code><br>Bài giải mẫu từng bước: <code>\\begin{giaimau} \\de{đề} hình TikZ (\\hien{k}{…}, \\phu{a}{b}{…}, \\sang{k}{…}) \\cau{Câu 1}{yêu cầu} \\doan{câu hỏi}{đúng}{sai}{vì sao đúng}{vì sao sai} \\buocgiai{mục tiêu}{lời giải}{vì sao} \\begin{sodo} \\nut{1}{…}{} \\end{sodo} \\nhanxet{…} \\end{giaimau}</code> (mẫu: docs/mau/giaimau-tiep-tuyen.tex)</p></details>
    <div class="qpv thpv" id="tpv"></div><button class="btn" id="tS">Lưu lý thuyết</button>${m?'<button class="btn alt" id="tD">Xóa lý thuyết</button>':''}<button class="btn alt" id="tC">Hủy</button>`);
  const pv=()=>{const field=$('#tx');if(!field||!$('#tpv'))return false;const v=field.value,P=parseBank('\\chude{x}\n'+v);let h=P.errors.length?`<div class="err">${P.errors.map(e=>esc(errorText(e))).join('<br>')}</div>`:'';
    if(!/\\begin\{lythuyet\}[\s\S]*\\end\{lythuyet\}/.test(v))h=`<div class="err">Cần bọc trong \\begin{lythuyet} … \\end{lythuyet}</div>`;
    const preview=$('#tpv');preview.innerHTML=h+'<div class="lesson-material"></div>';
    renderLessonMaterial(preview.querySelector('.lesson-material'),{...t,theory:P.theory,lesson:P.lesson},{teacher:true});return !h};
  let tm=null;$('#tx').oninput=()=>{clearTimeout(tm);tm=setTimeout(pv,500)};pv();$('#tC').onclick=closeOvl;
  bindTheoryTabs(t,drafts,'old',()=>{clearTimeout(tm);return $('#tx').value});
  const put=blk=>{
    if(m)return t.raw.slice(0,m.index)+blk+t.raw.slice(m.index+m[0].length);
    if(!blk)return t.raw;
    const title=t.raw.match(/\\chude\s*\{/),heading=title&&group(t.raw,title.index+6);
    const at=heading?.[1]||0;
    return t.raw.slice(0,at)+'\n\n'+blk+'\n\n'+t.raw.slice(at);
  };
  $('#tS').onclick=()=>{if(!pv())return;const text=put($('#tx').value.trim());if(parseTopic(text).errors.length>t.errors.length)return $('#tpv').insertAdjacentHTML('afterbegin','<div class="err">Lưu như vậy làm bài phát sinh lỗi.</div>');
    saveText(t,text,'Đã lưu lý thuyết.').then(()=>{const x=TOPICS.find(y=>y.id===t.id)||t;const parsed=parseTopic(x.raw);x.theory=parsed.theory;x.lesson=parsed.lesson;if($$('.scr.on')[0]?.id==='theory')theory(x,true)})};
  $('#tD')&&($('#tD').onclick=()=>saveText(t,put(''),'Đã xóa lý thuyết.').then(saved=>{if(!saved)return;const x=TOPICS.find(y=>y.id===t.id)||t;if($$('.scr.on')[0]?.id==='theory')theory(x,true)}))}

function editChatTheory(t,drafts){
  const initial=drafts.chat??inspectChatSource(t.raw).block;
  overlay(`<h2 style="font-size:24px">Lý thuyết · ${esc(t.title)}</h2>${theoryTabs('chat')}
    <label for="thChatSource">LaTeX bản chat</label>
    <textarea class="code" id="thChatSource" spellcheck="false" placeholder="\\begin{baichat}…\\end{baichat}">${esc(initial)}</textarea>
    <div id="thChatDiagnostics" aria-live="polite"></div><div id="thChatPreview"></div>
    <button class="btn" id="thChatSave">Lưu bản chat</button><button class="btn alt" id="thChatCancel">Hủy</button>`);
  const field=$('#thChatSource'),result=$('#thChatDiagnostics'),preview=$('#thChatPreview'),save=$('#thChatSave');
  const diagnose=(items,style)=>items.map(item=>`<button class="${style}" type="button" data-line="${item.line}">${esc(errorText(item))}</button>`).join('');
  const validate=()=>{
    if(!field.isConnected)return;
    const draft=inspectChatSource(field.value,{standalone:true});
    result.innerHTML=diagnose(draft.errors,'err')+diagnose(draft.warnings,'tnote');
    preview.classList.toggle('chat-editor-preview',!!draft.chat&&!draft.errors.length);
    if(draft.chat&&!draft.errors.length)renderChatInApp(preview,{...t,chat:draft.chat},{persist:false});
    else preview.replaceChildren();
    save.disabled=!!draft.errors.length;
    return draft;
  };
  result.onclick=event=>{
    const line=Number(event.target.closest('[data-line]')?.dataset.line);
    if(!line)return;
    const rows=field.value.split('\n'),start=rows.slice(0,line-1).reduce((i, row)=>i+row.length+1,0);
    field.focus();field.setSelectionRange(start,start+(rows[line-1]||'').length);
  };
  let timer;
  field.oninput=()=>{clearTimeout(timer);timer=setTimeout(validate,300)};
  bindTheoryTabs(t,drafts,'chat',()=>{clearTimeout(timer);return field.value});
  $('#thChatCancel').onclick=closeOvl;
  validate();
  save.onclick=async()=>{
    clearTimeout(timer);
    const draft=validate();
    if(!draft||draft.errors.length)return;
    let text;
    try{text=replaceChatBlock(t.raw,draft.block)}
    catch(e){result.textContent=e.message;return}
    save.disabled=true;
    const saved=await saveText(t,text,'Đã lưu bản chat.',{action:'replace-chat',chatSource:draft.block});
    if(saved&&$$('.scr.on')[0]?.id==='theory')theory(TOPICS.find(x=>x.id===t.id)||t,true,'chat');
    else if(save.isConnected)save.disabled=false;
  };
}

/* ---------- ôn tập: lưới đề, Phần 1 trắc nghiệm (TN), Phần 2 tự luận (TL) ---------- */
/* Ôn tập gọn (04/12/2026): mỗi đề một nút tròn xếp lưới, chạm mới hiện tên đề.
   Chỉ đề đã giao có số TN1/TL1…, đếm từ đề cũ nhất (ngày tạo); đề nháp/ẩn (chỉ thầy thấy) xếp sau, ghi Nháp/Ẩn. */
const deXep=list=>{const g=list.filter(t=>t.status==='giao').sort((a,b)=>(a.tao||'').localeCompare(b.tao||'')||a.order-b.order||a.title.localeCompare(b.title,'vi'));
  return [...g,...list.filter(t=>t.status!=='giao')]};
const deNhan=(t,list,pre)=>t.status==='giao'?pre+(list.filter(x=>x.status==='giao').indexOf(t)+1):({nhap:'Nháp',an:'Ẩn'})[t.status]||'Nháp';
function deTile(t,lab,i){const a=asgFor(t),as=a&&asgStatus(a,myPt),tl=isTL(t),done=deDone(t),sc=P.score[key(t,0)],so=t.status==='giao';
  const dau=tl?(done?'✓':''):(sc!=null?sc+'%':'');
  return `<button class="dcir${tl?' dtl':''}${(tl?done:sc!=null)?' xong':''}${so?'':' nhap'}" data-de="${t.id}" style="animation-delay:${i*.03}s" aria-label="${lab}">
    <b>${lab}</b>${dau?`<small>${dau}</small>`:''}${a&&!as.complete?`<i class="ddot${as.overdue?' late':''}"></i>`:''}${GV()&&t.errors.length?'<i class="derr">!</i>':''}</button>`}
function onTap(){
  if(window.MON_ANH&&window.anhDe)return anhDe(); // môn Tiếng Anh: về danh sách đề ôn tập Tiếng Anh (client/anh.js)
  // Khu Chuyên Toán: trang riêng hai mục Đề thi, Chuyên đề (client/chuyen-toan.js, trong public/moi.js; thầy chốt 12/12/2026)
  if(curK===CHUYEN_TOAN){if(!canOpenSpecial())return grades();show('ontap');return window.ctTrang?ctTrang():loadMoi().then(()=>ctTrang())}
  show('ontap');const tl=deXep(deTopics(curK).filter(isTL)),tn=deXep(deTopics(curK).filter(t=>!isTL(t))),de=[...tl,...tn];
  const lab=t=>isTL(t)?deNhan(t,tl,'TL'):deNhan(t,tn,'TN');
  const sect=(h,sub,list,c)=>`<div class="dsect" style="--c:${c}"><b>${h}</b><span>${sub}</span></div>`+
    (list.length?`<div class="dluoi">${list.map((t,i)=>deTile(t,lab(t),i)).join('')}</div>`:`<div class="tbox dnone">${DBSTATE==='ok'?'Chưa có đề nào ở phần này.':'Đang tải…'}</div>`);
  $('#ontapBody').innerHTML=
    `<div class="phead" style="--c:#8d7bff;--d:#6a57e0"><b>Ôn tập</b><span>Đề tổng hợp để ôn thi. Phần 1 làm ngay trên app, Phần 2 làm vào vở.</span></div>`+
    sect('Phần 1 · Trắc nghiệm','Làm xong biết điểm ngay.',tn,'#8d7bff')+
    sect('Phần 2 · Tự luận','Giải cùng Cherry. Bí thì Cherry dắt.',tl,'#f08a24')+
    (GV()?`<button class="btn alt" id="deNew" style="margin-top:14px">+ Tạo đề ôn tập mới</button>`:'');
  const byId=id=>de.find(t=>t.id===id);
  $$('#ontapBody [data-de]').forEach(b=>b.onclick=()=>{sfx.tap();const t=byId(b.dataset.de),L=lab(t),a=asgFor(t),as=a&&asgStatus(a,myPt);
    const giao=a&&!as.complete?`<p class="dgiao${as.overdue?' late':''}">Thầy giao${a.due?' · hạn '+new Date(a.due).toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit'}):''}${as.overdue?' · quá hạn':''}</p>`:'';
    const gv=GV()?`<button class="btn alt" id="dSet">Cài đặt đề</button>`:'';
    if(isTL(t)){
      const otl=(P.otl||{})[t.id],yd=otl&&otl.y?Object.keys(otl.y).length:0,dang=!deDone(t)&&yd>0;
      overlay(`<h2>${L} · ${esc(t.title)}</h2>${giao}<p>Đề xé lẻ từng ý: em chọn ý nào làm trước cũng được, mỗi ý là một đoạn chat ngắn với Cherry.${yd&&!deDone(t)?` Em đã xong ${yd} ý.`:''}${deDone(t)?' Em đã làm đề này ✓':''}</p><button class="btn" id="dGo">${dang?'Làm tiếp':'Bắt đầu'}</button>${GV()?'<button class="btn alt" id="dEd">Sửa đề</button>':''}${gv}<button class="btn alt" id="dNo">Để sau</button>`);
      $('#dGo').onclick=()=>{closeOvl();tlDe(t,L)};
      $('#dEd')&&($('#dEd').onclick=()=>{closeOvl();qedit(t)});
    }else{
      const n=t.levels.reduce((s,l)=>s+l.qs.length,0),sc=P.score[key(t,0)];
      // sinh số trước (đúng bộ số sẽ hiện) để tải trước hình, công thức của cả đề; nút chờ tải xong (client/tai-truoc.js)
      let qs=null;try{qs=deQs(t)}catch(e){}
      overlay(`<h2>${L} · ${esc(t.title)}</h2>${giao}<p>${n} câu · không có gợi ý, không giới hạn tim. Làm xong mới xem điểm.${sc!=null?` Lần trước: <b>${sc}%</b>.`:''}</p><button class="btn" id="dGo">Bắt đầu làm đề</button>${gv}<button class="btn alt" id="dNo">Để sau</button>`);
      $('#dGo').onclick=()=>{closeOvl();startDe(t,qs)};if(qs)choNut($('#dGo'),qs.map(({raw,...q})=>q));
    }
    $('#dNo').onclick=closeOvl;$('#dSet')&&($('#dSet').onclick=()=>{closeOvl();tOpts(t)})});
  $('#deNew')&&($('#deNew').onclick=()=>{sfx.tap();bankNewDe(curK,d=>{closeOvl();sfx.ok();qedit(d)})})}

/* ---------- đề tự luận: đề bài + gợi ý (mua bằng XP), học sinh làm vào vở ---------- */
let tlT=null,tlLab='';const TLQ={};
function tlQs(t){return t.levels.flatMap(l=>l.qs).map(q=>{if(!q.params)return q;if(!TLQ[q.key])try{TLQ[q.key]=instantiate(q)}catch(e){TLQ[q.key]=q}return {...TLQ[q.key],key:q.key}})}
/* Đề tự luận bày theo tầng (thầy chốt 04/12/2026: "trang quá nhiều chữ"). Giữ nguyên từng chữ của đề, chỉ bày lại:
   "(7,0 điểm)" → nhãn cạnh "Câu n"; "1." "2." → mỗi phần một khối; "a)" "b)" → mỗi ý một khối thụt lề, nhãn đậm;
   câu hỏi ("Chứng minh…", "Tính…", "Tìm…") xuống dòng riêng sau phần giả thiết. Không nhận ra phần/ý nào thì giữ như cũ. */
const TL_MATH=/(\\\$|\$\$[\s\S]*?\$\$|\$(?:\\[\s\S]|[^$\\])*\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/;
const TL_ASK=/^(Chứng minh|Chứng tỏ|Tính(?! chất)|Tìm|Hỏi|Xác định|Giải|Rút gọn|So sánh|Vẽ|Hãy)\b/;
// Biểu thức, phương trình đứng sau "biểu thức/phương trình/hàm số…", hoặc công thức lớn có dấu =,<,> (phân số, căn, hệ): đưa xuống dòng riêng, căn giữa (thầy chốt 04/12/2026)
const CT_KHOA=/(biểu thức|phương trình|hàm số|đa thức|đẳng thức|phân thức|(^|\s)hệ)(\s+sau)?\s*:?\s*$/i,CT_LON=/\\(d?frac|sqrt|begin|sum|int)/,CT_REL=/[=<>]|\\(le|ge|leq|geq|ne|neq)(?![a-z])/;
function noiCT(s){
  const ps=String(s||'').replace(/\[\[\d+\]\]/g,'___').split(TL_MATH);
  for(let i=1;i<ps.length;i+=2){
    if(!/^\$[^$]/.test(ps[i]))continue;
    const x=ps[i].slice(1,-1).trim(),n=x.replace(/\s/g,'').length;
    if(!(CT_KHOA.test(ps[i-1])&&n>=6&&CT_REL.test(x)||CT_LON.test(x)&&CT_REL.test(x)&&n>=16))continue;
    const m=(ps[i+1]||'').match(/^\s*([.,;])/);let d='';
    if(m){d=m[1];ps[i+1]=ps[i+1].slice(m[0].length)}
    ps[i]='$$'+x+d+'$$';
  }
  return ps.join('');
}
// Tách chữ (ngoài công thức) thành dòng theo \\ hoặc xuống dòng; trả [{t, br}] (br: dòng trước kết thúc bằng \\)
function tlDong(s){
  const out=[];let cur='',br=false;
  s.split(TL_MATH).forEach((p,i)=>{
    if(i%2){cur+=p;return}
    const seg=p.split(/(\\\\|\n)/);
    seg.forEach((x,j)=>{if(j%2){out.push({t:cur,br});cur='';br=x==='\\\\'}else cur+=x});
  });
  out.push({t:cur,br});return out.map(l=>({t:l.t.trim(),br:l.br})).filter(l=>l.t);
}
// Câu hỏi của một khối: từ câu đầu tiên (sau ". ") mở đầu bằng TL_ASK đến hết; chỉ xét chữ ngoài công thức
function tlAsk(s){
  const ps=s.split(TL_MATH);let pos=0;
  for(let i=0;i<ps.length;i++){
    if(!(i%2)){const re=/([.;:?])\s+(?=\S)/g;let m;
      while((m=re.exec(ps[i]))){const at=pos+m.index+m[0].length;if(TL_ASK.test(s.slice(at)))return [s.slice(0,pos+m.index+1),s.slice(at)]}}
    pos+=ps[i].length}
  return [s,''];
}
function tlStem(raw){
  let s=String(raw||'').trim(),pts='';
  const pm=s.match(/^\(\s*(\d+(?:[,.]\d+)?)\s*điểm\s*\)\.?\s*(\\\\)?\s*/i);
  if(pm){pts=pm[1].replace('.',',')+' điểm';s=s.slice(pm[0].length)}
  const lines=tlDong(s),bl=[];
  for(const l of lines){
    const p=l.t.match(/^(\d{1,2})\.\s+/),y=l.t.match(/^([a-hA-H])\)\s+/);
    if(p)bl.push({k:'p',lab:p[1]+'.',t:l.t.slice(p[0].length)});
    else if(y)bl.push({k:'y',lab:y[1]+')',t:l.t.slice(y[0].length)});
    else if(bl.length)bl[bl.length-1].t+=(l.br?'\\\\':' ')+l.t;
    else bl.push({k:'',t:l.t});
  }
  const body=t=>{const [a,b]=tlAsk(t);return tex(noiCT(a))+(b?`<span class="tl-ask">${tex(noiCT(b))}</span>`:'')};
  if(!bl.some(b=>b.k))return {pts,html:body(s)};
  let h='',open=false;
  for(const b of bl){
    if(b.k==='p'){if(open)h+='</div>';h+=`<div class="tl-p"><div class="tl-pt"><b class="tl-lab">${b.lab}</b> ${body(b.t)}</div>`;open=true}
    else if(b.k==='y')h+=`<div class="tl-y"><b class="tl-lab">${b.lab}</b> ${body(b.t)}</div>`;
    else h+=`<div class="tl-pt">${body(b.t)}</div>`;
  }
  if(open)h+='</div>';
  return {pts,html:h};
}
/* Đề ôn tự luận dạng chat cùng Cherry (thầy chốt 04/12/2026, bỏ trang đề giấy): "thử trước, bí mới dắt".
   Mọi đề tự luận mở vào mục lục ý rồi chat riêng từng ý (tlY; thầy chốt 06/12/2026 "bật cho tất cả", trước chỉ Chuyên Toán).
   Câu chưa xé ý thì cả câu là một ý. Chuyên Toán chưa có kịch bản: trang đề giấy tlDeGiay. */
let OTL_P=null; // luồng chat đề ôn ở public/on-tu-luan.js, chỉ tải khi mở đề (giữ app nhẹ)
function loadOTL(){if(window.__otlOK)return Promise.resolve();
  return OTL_P||(OTL_P=fetch('/on-tu-luan.js?v=@@OTLV@@').then(r=>{if(!r.ok)throw new Error('Chưa tải được đề');return r.text()}).then(src=>{eval(src+'\n//# sourceURL=on-tu-luan.js')}).catch(e=>{OTL_P=null;throw e}))}
function tlDe(t,lab){
  if(t.khoi===CHUYEN_TOAN&&(!canOpenSpecial()||!tlQs(t).some(q=>q.guide)))return tlDeGiay(t,lab); // Chuyên Toán chưa có kịch bản: trang đề giấy
  if(!window.__otlOK)return loadOTL().then(()=>tlDe(t,lab),e=>msgBox('Chưa mở được',esc(e.message||'Lỗi kết nối')));
  return tlY(t,lab);
}
/* Đề tự luận xé lẻ từng ý (thầy chốt 05/12/2026 cho Chuyên Toán, 06/12/2026 cho mọi đề): mục lục ý (onTuLuanML) → chat riêng từng ý (onTuLuanY), ở public/on-tu-luan.js.
   Tiến độ P.otl[id].y = {"câu.ý": {xp, max}}; ⭐ của ý thành XP ngay lần đầu xong ý; xong mọi ý lần đầu: đề hoàn thành + Quả Cherry vàng (cvTL). */
function tlY(t,lab,y){
  const body=$('#tlBody'),qs=tlQs(t),k=key(t,0),gv=GV();tlT=t;if(lab)tlLab=lab;show('tlde');
  body._tlChat?.dispose();body._tlChat=null;body.scrollTop=0;P.otl=P.otl||{};
  // đề đã làm trọn từ trước (kiểu chat cả câu cũ): làm lại theo ý không cộng XP lần nữa
  if(!gv&&P.pt&&P.pt[k]&&!(P.otl[t.id]||{}).y)P.otl[t.id]={...(P.otl[t.id]||{}),y:{},cu:1};
  const st=q=>{const s=tlStem(q.stem);return {pts:s.pts,html:`<div class="stem tl-question-text">${s.html}</div>`}};
  const ys=otlYs(qs,parseGiaiMau),dn=()=>(P.otl[t.id]||{}).y||{};
  if(!y){body.classList.remove('chat-host');onTuLuanML(body,{t,title:(tlLab?tlLab+' · ':'')+t.title,qs,parse:parseGiaiMau,stem:st,done:gv?{}:dn(),teacher:gv,
    open:v=>{sfx.tap();tlY(t,lab,v)},typeset:n=>typeset(n)});typeset(body);return}
  body.classList.add('chat-host');
  body._tlChat=renderOnTL(body,{title:(tlLab?tlLab+' · ':'')+t.title,raw:''},qs,{studentName:gv?'An':ACC?.name,teacher:gv,figImg:gmImg,y,
    stemHTML:q=>{const s=st(q);return (s.pts?`<span class="tl-pts">${s.pts}</span>`:'')+s.html},
    sfx:{tap:()=>sfx.tap(),ok:()=>sfx.ok(),no:()=>sfx.no()},
    onY:r=>{const d=dn(),again=gv||!!d[r.key]||!!(P.otl[t.id]||{}).cu,i=ys.findIndex(v=>v.key===r.key),nx=a=>[...ys.slice(i+1),...ys.slice(0,i)].find(v=>a||!d[v.key]);
      if(again)return {again:!gv,next:nx(gv)};
      const e=P.otl[t.id]=P.otl[t.id]||{};e.y={...d,[r.key]:{xp:r.xp,max:r.max}};if(r.xp>0)addXP(r.xp);
      let all=null;if(ys.every(v=>e.y[v.key])&&!(P.pt&&P.pt[k])){const xp=ys.reduce((s,v)=>s+e.y[v.key].xp,0),max=ys.reduce((s,v)=>s+e.y[v.key].max,0),pc=max?Math.round(xp/max*100):100;
        P.pt[k]=new Date().toISOString();if(P.best[k]==null)P.best[k]=0;const g=cvTL(pc);addCV(g);ltEv('de');e.pc=pc;all={xp,max,gold:g}}
      save();syncMine();return {all,next:nx(false)}},
    onClose:()=>{body._tlChat?.dispose();tlY(t,lab)}});
}
function tlDeGiay(t,lab){
  if(t.khoi===CHUYEN_TOAN&&!canOpenSpecial())return grades();
  const body=$('#tlBody');body._tlChat?.dispose();body._tlChat=null;body.classList.remove('chat-host');
  const scrollTop=$('#tlde').classList.contains('on')&&tlT?.id===t.id?body.scrollTop:0;
  tlT=t;if(lab)tlLab=lab;show('tlde');
  const qs=tlQs(t),gv=GV(),k=key(t,0),done=P.pt&&P.pt[k],a=asgFor(t),as=a&&asgStatus(a,myPt);
  P.tlh=P.tlh||{};
  // Gợi ý của mỗi câu: hướng dẫn từng bước (\begin{huongdan}: mỗi \buocgiai hoặc sơ đồ là một gợi ý) nếu có, không thì các \goiy cũ
  const steps=q=>{if(q._st)return q._st;if(q.guide!=null){const g=parseGiaiMau(q.guide,true);q._st=g.items.filter(x=>x.k==='buocgiai'||x.k==='sodo')}else q._st=(q.hints||[]).map(h=>({k:'goiy',body:h}));return q._st};
  const stepHTML=(x,n,N)=>x.k==='goiy'?`<div class="tl-annotation"><b>Gợi ý ${n+1}</b><div>${tex(x.body)}</div></div>`
    :x.k==='sodo'?`<div class="tl-annotation tl-guide"><b>Gợi ý ${n+1}/${N} · Phân tích đi lên</b><small>Chạm ô viền cam để mở nhánh.</small>${gmTreeHTML(x.nodes)}</div>`
    :`<div class="tl-annotation tl-guide"><b>Gợi ý ${n+1}/${N} · ${tex(x.goal)}</b>${gmImg(x.frame)}${lsLines(x.body).map(l=>`<p>${tex(l)}</p>`).join('')}${x.why?`<details><summary>Vì sao?</summary><div>${tex(x.why)}</div></details>`:''}</div>`;
  const hasHints=qs.some(q=>steps(q).length);
  body.innerHTML=`<header class="tl-exam-head">
    <div class="tl-exam-meta"><span>${esc(tlLab||'Đề tự luận')}</span><span>${qs.length} câu tự luận</span>${done&&!gv?'<span class="tl-completed">✓ Đã hoàn thành</span>':''}</div>
    <h1>${esc(t.title)}</h1>
       </header>
   ${a?`<aside class="tl-assignment"><b>Thầy giao · ${dueLabel(a,as)}</b>${a.note?`<span>${esc(a.note)}</span>`:''}</aside>`:''}
   <div class="tl-exam-paper">${qs.map((q,i)=>{
     const hints=steps(q),opened=gv?hints.length:Math.min(hints.length,P.tlh[q.key]||0);
     const report=canReport({...q,tid:t.id}),st=tlStem(q.stem);
     return `<section class="tl-question" aria-labelledby="tl-question-${i}">
       <h2 id="tl-question-${i}">Câu ${i+1}</h2>${st.pts?`<span class="tl-pts">${st.pts}</span>`:''}
       <div class="stem tl-question-text">${st.html}</div>
       ${hints.slice(0,opened).map((x,n)=>stepHTML(x,n,hints.length)).join('')}
       ${gv&&q.sol?`<div class="tl-annotation tl-solution"><b>Lời giải giáo viên</b><div>${tex(q.sol)}</div></div>`:''}
       ${opened<hints.length||report?`<div class="tl-question-actions">
         ${opened<hints.length?`<button class="btn sm tlh" data-h="${i}">Mở gợi ý ${opened+1}/${hints.length}</button>`:''}
         ${report?`<div class="tlrp">${repBtn(q,'rpT'+i)}</div>`:''}
       </div>`:''}
     </section>`;
   }).join('')||'<p class="tl-empty">Đề chưa có câu hỏi.</p>'}</div>
   <footer class="tl-exam-footer">${gv?`<button class="btn alt" id="tlEd">Sửa đề này</button>`:done?`<p class="tl-completed">✓ Đã làm xong ngày ${new Date(done).toLocaleDateString('vi-VN')}.</p>`:qs.length?`<span>Trình bày lời giải vào vở.</span><button class="btn" id="tlOk">Em đã làm xong</button>`:''}</footer>`;
  body.scrollTop=scrollTop;
  typeset($('#tlBody'));
  $$('#tlBody .gm-node.can').forEach(nd=>nd.onclick=()=>{sfx.tap();nd.parentElement.querySelectorAll(':scope>ul>li').forEach(li=>li.classList.remove('hide'));nd.classList.remove('can')});
  $$('#tlBody [data-h]').forEach(b=>b.onclick=()=>{sfx.tap();const q=qs[+b.dataset.h],u=P.tlh[q.key]||0;
    overlay(`<h2>Mở gợi ý ${u+1}?</h2><p>Em đã thử tự làm chưa? Gợi ý chỉ mở từng bước một.</p><button class="btn" id="hY">Mở gợi ý</button><button class="btn alt" id="hN">Để em thử thêm</button>`);
    $('#hN').onclick=closeOvl;$('#hY').onclick=()=>{closeOvl();P.tlh[q.key]=u+1;save();syncMine();tlDe(t)}});
  $$('#tlBody .rpb').forEach((b,i)=>{const q=qs.find(x=>x.key===b.dataset.k);if(q)b.onclick=e=>reportQ({...q,tid:t.id,title:t.title},e.currentTarget)});
  $('#tlEd')&&($('#tlEd').onclick=()=>{sfx.tap();qedit(t)});
  $('#tlOk')&&($('#tlOk').onclick=()=>{sfx.ok();P.pt[k]=new Date().toISOString();if(P.best[k]==null)P.best[k]=0;save();syncMine();toast('Giỏi lắm! Nhớ mang vở cho thầy xem nhé.');tlDe(t)})}
const deQs=t=>t.levels.flatMap((l,li)=>l.qs.map(q=>inst(q,{tid:t.id,level:li,title:t.title})));
function startDe(t,qs0){curT=t;let qs=qs0;if(!qs)try{qs=deQs(t)}catch(e){return msgBox('Câu hỏi lỗi',esc(e.message))}
  if(!qs.length)return msgBox('Đề trống','Đề này chưa có câu hỏi.');
  newG('de',qs,{t});hud();show('play');renderQ()}

/* ---------- làm lại câu sai + câu đã lưu ---------- */
let redoTab='sai';
// can: tập mã câu cần tìm; chỉ đọc (phân tích) các bài có câu trong đó. qNhe: chỉ biết câu thuộc bài nào, không đọc bài.
const qKeysOf=t=>{const m=tomOf(t);return m&&m.k?m.k:t.levels.flatMap(l=>l.qs.map(q=>q.key))};
function qNhe(){const ix={};for(const t of TOPICS){if(!visible(t)||t.khoi!==(ACC?.khoi||curK))continue;qKeysOf(t).forEach(k=>{ix[k]={t}})}return ix}
function qIndex(can){const ix={};for(const t of TOPICS){if(!visible(t)||t.khoi!==(ACC?.khoi||curK))continue;if(can&&!qKeysOf(t).some(k=>can.has(k)))continue;t.levels.forEach((l,li)=>l.qs.forEach(q=>{ix[q.key]={q,t,li}}))}return ix}
// Sổ Câu sai: chỉ câu của Bản đồ kho báu và Ôn tập. Câu sai Thi đấu không vào sổ (thầy chốt 05/12/2026, docs/thi-dau/luat.md mục 1):
// câu Thi đấu đã vào sổ từ bản cũ (r.td) thì bỏ qua.
function nbList(ix=qNhe()){return Object.entries(P.rev||{}).filter(([k,r])=>!r.td&&ix[k]&&r.in_notebook&&!isKho(ix[k].t))}
/* Làm lại câu sai bằng câu thay thế (thầy chốt 28/11/2026): không đưa lại đúng câu đã sai.
   Thứ tự: câu khác cùng bài, cùng mức em chưa gặp → cùng mức em chưa làm đúng → cùng bài ở mức cao hơn, rồi mức thấp hơn (cũng chưa gặp / chưa đúng)
   → câu gốc nếu có tham số (đổi số) → đường cùng: câu gốc (đảo phương án), chỉ mở lại sau 1 ngày. */
function pickTwin(k,ix,used,today=vnDay()){const {q,t,li}=ix[k],r=P.rev[k]||{},n=t.levels.length;
  // 0: em chưa gặp; 1: đã gặp nhưng chưa làm đúng lần nào (và không đang nằm trong Câu sai); -1: không dùng
  const rk=x=>{if(x.key===k||used.has(x.key)||x.type==='extl')return -1;const v=P.rev[x.key],w=P.wst[x.key];if(!v&&!w)return 0;
    if(v&&(v.in_notebook||v.last_ok))return -1;return w&&w.n>0&&w.w<w.n?-1:1};
  const order=[li,...Array.from({length:n},(_,i)=>i).filter(i=>i>li),...Array.from({length:n},(_,i)=>n-1-i).filter(i=>i<li)];
  for(const want of [0,1])for(const L of order){const c=shuffle(t.levels[L].qs.filter(x=>rk(x)===want));if(c.length)return {q:c[0],t,li:L,twin:true}}
  if(q.params||!r.due||r.due<=today)return {q,t,li,twin:false};
  return null}
let redoRv=false; // màn 'redo' đang là Xem lại bài làm Thi đấu (rankReview) hay Làm lại câu sai (redo)
function redo(){redoRv=false;show('redo');const ix=qIndex(new Set([...Object.keys(P.rev||{}),...Object.keys(P.saved||{})])),wr=nbList(ix).filter(([k])=>(ix[k].t.phan==='anh')===!!window.MON_ANH),sv=Object.entries(P.saved||{}).sort((a,b)=>b[1].at.localeCompare(a[1].at));
  const byT={};wr.forEach(([k])=>{const t=ix[k].t.title;byT[t]=(byT[t]||0)+1});const used=new Set(),wait=wr.filter(([k])=>{const x=pickTwin(k,ix,used);if(x)used.add(x.q.key);return !x}).length,ready=wr.length-wait;
  $('#redoBody').innerHTML=`<div class="phead" style="--c:#ff7a59;--d:#e85a3a"><b>Làm lại câu sai</b><span>Mỗi câu sai được thay bằng một câu khác cùng bài để em luyện cách làm, không phải nhớ đáp án. Làm đúng 1 lần là câu được gạch khỏi danh sách.</span></div>
   <div class="seg"><button data-tab="sai" class="${redoTab==='sai'?'on':''}">Câu sai (${wr.length})</button><button data-tab="luu" class="${redoTab==='luu'?'on':''}">Đã lưu (${sv.length})</button></div>
   ${redoTab==='sai'&&hlList().length?`<div class="tbox"><b>Kĩ năng cần học lại</b>${hlList().map(([ma,h])=>`<div class="row2"><span>${esc(h.nhan)}${h.bai?` <small>· ${esc(h.bai)}</small>`:''}</span><button class="btn sm" data-hl="${esc(ma)}">Học lại</button></div>`).join('')}</div>`:''}
   ${redoTab==='sai'?(wr.length?`${ready?`<button class="btn big" id="rGo">Làm lại ${Math.min(10,ready)} câu</button>`:''}${wait?`<p class="tnote2">${wait} câu (bài đã hết câu mới) mở lại vào ngày mai.</p>`:''}<div class="tbox">${Object.entries(byT).map(([t,n])=>`<div class="row2"><span>${esc(t)}</span><b>${n} câu</b></div>`).join('')}</div>`
      :`<div class="empty"><div style="width:90px;margin:0 auto">${cherrySVG('khen')}</div><p>Chưa có câu sai nào cần làm lại. Giỏi lắm!</p></div>`)
    :(sv.length?sv.map(([id,s])=>`<button class="svcard" data-sv="${id}"><span class="tag tt">${s.td?'Thi đấu · ':''}${esc(s.title)}</span>${s.td?` ${s.ok?'✅':'❌'}${s.asked?' · đã hỏi thầy':''}`:''}<div class="stem clamp">${tex(s.q.stem)}</div><small>Lưu ${new Date(s.at).toLocaleDateString('vi-VN')}</small></button>`).join('')
      :`<div class="empty"><p>Chưa lưu câu nào. Khi làm bài, bấm nút ${bookmark(false)} để lưu câu cùng lời giải.</p></div>`)}`;
  typeset($('#redoBody'));
  $$('#redoBody [data-tab]').forEach(b=>b.onclick=()=>{sfx.tap();redoTab=b.dataset.tab;redo()});
  $('#rGo')&&($('#rGo').onclick=()=>{sfx.tap();startReview()});
  $$('#redoBody [data-sv]').forEach(b=>b.onclick=()=>{sfx.tap();viewSaved(b.dataset.sv)});
  $$('#redoBody [data-hl]').forEach(b=>b.onclick=()=>{sfx.tap();hocLaiCN(b.dataset.hl,redo)})}
// Kĩ năng nền Ôn nhanh sai hết (client/tram.js, "Cần nhớ" thầy chốt 01/12/2026): P.hl[mã trạm] = {nhan, bai, at}; học lại xong thì gỡ
const hlList=()=>Object.entries(P.hl||{}).filter(([ma])=>typeof cnTram!=='function'||cnTram(ma));
function answerHTML(q){
  const w=x=>x?`<div class="vw">↳ ${tex(x)}</div>`:'';
  if(q.type==='ex')return q.opts.map((o,i)=>`<div class="va${o.ok?' y':''}">${'ABCDEF'[i]}. ${tex(o.t)}${o.ok?' ✓':''}${w(o.why)}</div>`).join('');
  if(q.type==='extf')return q.items.map((o,i)=>`<div class="va">${'abcdef'[i]}) ${tex(o.t)} — <b class="${o.ok?'y':'n'}">${o.ok?'Đúng':'Sai'}</b>${w(o.why)}</div>`).join('');
  if(isQ2(q))return q2Answer(q);
  if(q.type==='extl')return `<div class="va">Tự luận: học sinh làm vào vở${q.hints?` · ${q.hints.length} gợi ý`:' · chưa có gợi ý'}</div>`;
  if(q.type==='exfb')return `<div class="va y">Đáp số: ${tex(q.ans.join(' hoặc '))}</div>`+(q.traps||[]).map(x=>`<div class="va">Nếu ghi ${tex(x.a)}${w(x.why)}</div>`).join('');
  return q.pairs.map((p,i)=>`<div class="va"><span class="mdot" style="background:${MPC[i%MPC.length][1]}"></span>${tex(p[0])} ⟶ ${tex(p[1])}</div>`).join('')}
function viewSaved(id){const s=P.saved[id];if(!s)return;if(isQ2(s.q)&&!window.__q2OK)return void loadQ2().then(()=>viewSaved(id),e=>toast(esc(e.message)));if(s.td)return loadXL().then(()=>xemTd(id)).catch(xlLoi);
  overlay(`<div class="viewq"><span class="tag tt">${esc(s.title)}</span><div class="stem">${tex(noiCT(s.q.stem))}</div><div class="vans">${answerHTML(s.q)}</div>
    ${s.q.hints?s.q.hints.map((h,i)=>`<div class="vh"><b>Gợi ý ${i+1}.</b> ${tex(h)}</div>`).join(''):''}${s.q.sol?`<div class="sol"><b>Lời giải.</b> ${tex(s.q.sol)}</div>`:''}</div>
    <button class="btn" id="vT">Làm thử lại</button><button class="btn alt" id="vD">Bỏ lưu</button><button class="btn alt" id="vC">Đóng</button>`);
  $('#vC').onclick=closeOvl;$('#vD').onclick=()=>{delete P.saved[id];save();syncMine();closeOvl();redo()};
  $('#vT').onclick=()=>{closeOvl();const q=JSON.parse(JSON.stringify(s.q));newG('one',[{...q,title:s.title}],{});hud();show('play');renderQ()}}

/* ---------- thi đấu ---------- */
/* Thi đấu: dưới Thách Đấu chỉ có thanh tiến trình; đầy thanh thì bắt buộc làm bài kiểm tra thăng hạng. Thách Đấu xếp hạng bằng điểm phong độ.
   Còn bài thầy giao chưa làm vẫn được thi: thầy bỏ khoá Thi đấu và Thử thách ngày 12/12/2026 (khoá chặn 31/57 em). */
const hwLeft=()=>ACC&&!ACC.teacher?ASG.filter(a=>asgCua(a)&&giaoKhoa(a,Date.now())&&TOPICS.some(t=>t.id===a.topicId)&&!asgStatus(a,myPt).complete):[];
const promoNghiMe=()=>ACC&&!ACC.teacher?promoNghi(P.prh,tierMe()+1,vnDay()):null; // trượt liên tiếp/trượt nặng: nghỉ đến mai (lib/rank.js)
const nghiTxt=x=>x.ly==='lien'?`Em đã trượt ${x.n} lần liên tiếp khi thi lên bậc này.`:`Bài vừa rồi em được ${x.pc}%, còn thiếu nhiều so với mức đạt.`;
const dkTxt=dk=>{dk=dk||{};return `${dk.w||0} thắng · ${dk.d||0} hòa · ${dk.l||0} thua`}; // thống kê Đấu 1–1 (client/dau.js)
function ranked(){show('ranked');const t=tierMe(),T=TIERS[t],N=TIERS[t+1],lp=P.lp||0,SO=seasonOf(),full=barFull(t,lp),pc=barPct(t,lp);
  const nghi=full?promoNghiMe():null;
  const act=!full?`<button class="btn big" id="rPlay">Thi đấu đơn</button>`
    :nghi?`<div class="tbox rlock"><b>Hôm nay em nghỉ thi, mai thi tiếp nhé</b><div>${nghiTxt(nghi)} Hôm nay em xem lại câu sai, mai thi với đề mới.</div></div>`
    :`<button class="btn big" id="rPromo">Làm bài kiểm tra lên ${N.n}</button>`;
  $('#rankedBody').innerHTML=`<div class="rcard" style="--c:${T.c};--d:${T.d}">${emblem(t,110)}<h2>${T.n}</h2>
     ${N?`<div class="rnext"><i style="width:${pc}%"></i></div><small>${full?`Thanh đã đầy! Làm bài kiểm tra để lên <b>${N.n}</b>`:`Thanh tiến trình ${pc}% · đầy thanh thì được thi lên ${N.n}`}</small>`
       :`<div class="rlp">${pdOf(P.tdh)} điểm phong độ</div><small>Trung bình ${Math.min(PD_N,(P.tdh||[]).length)} trận gần nhất</small><div class="rnext"><i style="width:${pc}%"></i></div><small>Độ vững bậc ${pc}%: thua nhiều về 0% sẽ tụt Đại Cao Thủ</small>`}
     ${P.shield>0&&t>0?`<small>Bảo vệ bậc: còn ${P.shield} trận không bị tụt</small>`:''}</div>
   ${act}
   ${ACC&&!ACC.teacher&&TRAN_MC()?`<button class="btn big dau1" id="rDau">Thi đấu đối kháng</button><p class="tnote2">Đối kháng: ${dkTxt(P.dk)}</p>`:''}
   ${GV()?`<button class="btn big dau1" id="rLop">Phòng thi đấu cả lớp</button><p class="tnote2">Thầy mở phòng, cả lớp cùng làm một đề.</p>`:''}
${rankLast()?`<button class="btn alt" id="rLast">Xem lại bài làm gần nhất</button>`:''}
   <p class="tnote2">${esc(SO.name)}, còn ${SO.left} ngày.${ACC&&!ACC.teacher?` Còn <b>${conMoi()}</b> câu mới cho em.`:''}</p>
   <details class="tbox rules"><summary>Luật thi đấu</summary>
    <div>• Dưới Thách Đấu: thắng trận thì thanh tiến trình tăng, thua thì giảm. <b>Đầy thanh thì phải làm bài kiểm tra thăng hạng</b> mới được đánh tiếp. Tụt dưới đầu thanh thì xuống bậc dưới (5 trận đầu sau khi lên bậc được bảo vệ).</div>
    <div>• Bài kiểm tra thăng hạng: ${PROMO_N} câu khó hơn bậc hiện tại, ít nhất một nửa không phải trắc nghiệm chọn đáp án. Lên ${N?N.n:'bậc trên'} cần đạt ${Math.round(promoPass(Math.min(TOP,t+1))*100)}% điểm bài${promoNeed3(Math.min(TOP,t+1))?' và đúng ít nhất 2 câu mức 3':''} (bậc càng cao càng khó). Thi bao nhiêu lần cũng được, nhưng trượt ${PROMO_NGHI} lần liên tiếp hoặc thiếu mức đạt từ ${PROMO_NANG}% trở lên thì nghỉ thi đến hôm sau. Trượt: thanh lùi ${PROMO_FAIL} điểm.</div>
    <div>• Thách Đấu: xếp hạng bằng <b>điểm phong độ</b> = trung bình ${PD_N} trận gần nhất, đánh nhiều không tăng điểm, chỉ đánh tốt mới tăng.</div>
    <div>• Mỗi mùa ${SEASON_DAYS} ngày. Sang mùa mới mọi người <b>tụt ${SEASON_DROP} bậc</b>, thành tích mùa cũ lưu ở trang cá nhân.</div>
    <div>• <b>Trong trận không hiện đúng/sai và đáp án.</b> Nộp bài xong em xem lại được từng câu kèm <b>đáp án đúng và lời giải</b> (Đấu 1–1: khi cả hai đã nộp). Vẫn chưa hiểu thì lưu câu và bấm <b>Hỏi thầy</b>. Câu sai trong Thi đấu không vào Làm lại câu sai.</div><div>• <b>Câu em làm sai sẽ quay lại</b> ở các trận sau (nhãn <b>Làm lại</b>, tối đa ${LAI_MOI_TRAN} câu mỗi trận): câu có số thì đổi số khác, câu không đổi số được thì thay bằng câu khác cùng bài. Vẫn tính điểm như câu mới.</div><div>• <b>Câu em làm đúng không ra lại</b> trong ${LUOT_NGHI} trận tiếp theo; sau đó câu có số mới quay lại với số khác. Kho hết câu mới thì câu đã làm đúng mà không đổi số được có thể ra lại (nhãn <b>Ôn, không tính điểm</b>): không cộng điểm thi đấu, không cộng Quả Cherry vàng.</div>
    <div>• Mỗi trận 10 câu của khối ${ACC.khoi}, không có gợi ý. Bậc ${T.n}: ${(RANK_BY_TIER[t]||RANK_PICK).map((n,i)=>n?n+' câu mức '+(i+1):'').filter(Boolean).join(', ')}. Bậc càng cao câu càng khó.</div>${mocOf(ACC.khoi)?`<div>• Đang thi kiến thức ${chRange(mocOf(ACC.khoi),ACC.khoi)} (đến ${TEN[ACC.khoi]?'chủ đề':'chương'} ${esc(chapTitle(ACC.khoi,mocOf(ACC.khoi)))}). Khoảng một nửa số câu thuộc ${TEN[ACC.khoi]?'chủ đề':'chương'} mới học nhất.</div>`:''}<div>• Thời gian tính cho cả trận (khoảng 30 giây mỗi câu mức 1, 45 giây mức 2, 60 giây mức 3, 90 giây mức 4, cộng lại). Em tự chia thời gian: câu dễ làm nhanh, câu khó nghĩ lâu hơn.</div><div>• Hàng số câu trên cùng: ô vàng là câu đang làm, ô có dấu ✓ là câu đã trả lời, ô trống là câu chưa làm; bấm ô nào thì chuyển sang câu đó. Muốn làm lần lượt thì bấm Câu tiếp theo; trả lời hết thì nút đổi thành Nộp bài. Trước khi nộp, em sửa đáp án được. Hết giờ thì các câu chưa làm tính là sai.</div><div>• Điểm trận chủ yếu tính theo số câu đúng (câu càng khó càng nhiều điểm). <b>Trả lời sai bị trừ 1/3 điểm câu đó</b>, nên chọn bừa không có lợi; chưa chắc thì để đó, làm câu khác trước. Hết giờ mà chưa trả lời thì không bị trừ. Xong sớm được thưởng thêm tối đa ${Math.round(RANK_SPEED*100)}% điểm trận. Bậc ${T.n} cần đạt ${Math.round(rankTarget(t)*100)}% điểm trận tối đa thì thanh mới tăng; bậc càng cao mức chuẩn càng cao.</div><div>• Thưởng chính xác: đúng 10/10 câu +6, 9/10 +4, 8/10 +2.</div><div>• Dạng câu: trắc nghiệm, trả lời ngắn, đúng/sai, nối ý.</div></details>
   ${(P.prh||[]).length?`<h2 class="sect">Bài kiểm tra thăng hạng</h2><div class="tbox">${P.prh.slice(-4).reverse().map(h=>`<div class="row2"><span>${new Date(h.at).toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})} · lên ${TIERS[h.to].n} · ${h.pc}%</span><b class="${h.ok?'y':'n'}">${h.ok?'Đạt':'Chưa đạt'}</b></div>`).join('')}</div>`:''}
   ${(P.hist||[]).length?`<h2 class="sect">Trận gần đây</h2><div class="tbox">${P.hist.slice(-6).reverse().map(h=>`<div class="row2"><span>${new Date(h.at).toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})} · ${h.c}/${h.n} câu · ${h.s} điểm trận</span><b class="${h.d>=0?'y':'n'}">${h.d>=0?'+':''}${h.d}</b></div>`).join('')}</div>`:''}`;
  $('#rPlay')&&($('#rPlay').onclick=()=>{sfx.tap();startRank()});
  $('#rPromo')&&($('#rPromo').onclick=()=>{sfx.tap();startPromo()});
  $('#rDau')&&($('#rDau').onclick=()=>dauMo());
  $('#rLop')&&($('#rLop').onclick=()=>{if(typeof lopGv==='function')lopGv();else msgBox('Chưa sẵn sàng','Công cụ giáo viên đang tải, thầy thử lại sau vài giây.')});
  $('#rLast')&&($('#rLast').onclick=()=>{sfx.tap();rankReview()});lopThe()
  if(window.ttDai)ttDai()} // Thử thách 60 giây dưới nút Thi đấu đơn (client/thu-thach.js, public/moi.js)
// Phòng thi đấu cả lớp (thầy mở, lib/phong-lop.js): khối em có phòng thì hiện thẻ ở đầu màn Thi đấu; chạm thì tải client/dau.js.
// Vào phòng lớp không xét khoá Thi đấu / thanh đầy: thầy cho cả lớp cùng thi.
async function lopThe(){if(!TRAN_MC()||!ACC||ACC.teacher)return;let r=null;try{r=await api('/api/phong-lop')}catch(e){}
  const el=$('#rankedBody');if(!r||!el||!$('#ranked').classList.contains('on')||$('#rLopThe'))return;
  const R=r.cua?{id:r.cua,lai:1}:r.ds[0];if(!R)return;
  el.insertAdjacentHTML('afterbegin',`<button class="tbox" id="rLopThe" style="display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:3px solid #ffd23f;cursor:pointer"><span style="font-size:34px">🏫</span><span style="flex:1"><b>${R.lai?'Em đang ở phòng thi đấu lớp':esc(R.gv)+' đang mở phòng thi đấu'}</b><br><small>${R.lai?'Chạm để vào lại.':'Cả lớp cùng làm một đề. Chạm để vào phòng.'}</small></span><b style="font-size:22px">›</b></button>`);
  $('#rLopThe').onclick=()=>{sfx.tap();loadDau().then(()=>R.lai?lopPhong(R.id):lopVao(R.id,R.mk,R.gv)).catch(e=>msgBox('Chưa mở được phòng',esc(e.message||'Lỗi kết nối')))}}
/* ---------- Thi đấu: xem lại bài làm sau khi nộp ----------
   Thầy chốt 04/12/2026 (thay quy định 28/11): nộp bài xong hiện câu đúng/sai, em đã chọn gì, ĐÁP ÁN ĐÚNG và LỜI GIẢI.
   Đấu 1–1: chỉ hiện đáp án khi cả hai em đã nộp (phòng 'xong'), để em nộp trước không nhắn đáp án cho bạn.
   Câu em đã gặp ở trận trước (máy chủ trả cu[i]) không tính điểm. Bài làm gần nhất lưu trên máy (không gửi lên máy chủ). */
const RLK=()=>'ltt:rlast:'+(ACC&&ACC.id||'');
function rankKeep(name){if(!G.log)return;const cu=G.sv&&Array.isArray(G.sv.cu)?G.sv.cu:[];
  store.set(RLK(),{name,at:new Date().toISOString(),log:G.log.map((x,i)=>cu[i]?{...x,cu:1}:x),phong:G.phong||G.lop||null,lop:G.lop?1:0,mo:!(G.phong||G.lop)})}
function rankMo(id){const L=store.get(RLK(),null);if(L&&L.phong===id&&!L.mo){L.mo=true;store.set(RLK(),L)}} // client/dau.js: cả hai (cả lớp) đã nộp
const rankLast=()=>{const v=store.get(RLK(),null);return v&&Array.isArray(v.log)&&v.log.length?v:null};
// Xem lại bài làm Thi đấu, câu Thi đấu đã lưu: client/xem-lai.js gói thành public/xem-lai.js, chỉ tải khi em bấm xem (giữ app nhẹ)
let XL_P=null;
function loadXL(){if(window.__xlOK)return Promise.resolve();
  return XL_P||(XL_P=fetch('/xem-lai.js?v=@@XLV@@').then(r=>{if(!r.ok)throw new Error('Chưa tải được bài làm');return r.text()}).then(src=>{eval(src+'\n//# sourceURL=xem-lai.js')}).catch(e=>{XL_P=null;throw e}))}
const xlLoi=e=>msgBox('Chưa mở được',esc(e.message||'Lỗi kết nối'));
function rankReview(){if(!rankLast())return ranked();loadXL().then(()=>rvXem()).catch(xlLoi)}
/* Thi đấu: câu đã gặp (thầy chốt 05/12/2026, docs/thi-dau/luat.md mục 1). P.rseen[key] = "lượt|mã đề|1 đúng / 0 sai|mã đề đã sai"
   (lib/rank.js docGap), chỉ máy chủ ghi; máy nhận lại phần vừa đổi sau mỗi trận (r.rs). Câu sai có tham số ra lại với số mới,
   câu đúng nghỉ LUOT_NGHI lượt, câu cố định đã gặp chỉ dùng khi kho cạn (chỉ tính XP). Rút đề thật ở máy chủ (lib/rut-de.js rutDon);
   rankPick ở đây chỉ để hiện màn "Sẵn sàng?" và cho bản xem thử không có máy chủ. */
const hashS=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return (h>>>0).toString(36)};
// câu cố định đã làm ở luyện tập (P.rev) tính như đã gặp, chỉ XP (thầy chốt 08/12/2026)
function rankRank(x){return hangDon(x.q.params,(P.rseen||{})[x.q.key],tlOf(P),!!(P.rev||{})[x.q.key])}
// Số câu còn tính điểm ngay cho em (chưa gặp, đang sai có tham số, có tham số đã nghỉ đủ lượt) trong kho Thi đấu đang thi
const conMoi=()=>{let n=0;for(const ps of rankPools(ACC.khoi).all)for(const x of ps)if(rankRank(x)<1e6)n++;return n};
function rankPick(pools,want,used=new Set()){const picks=[];
  // ok(x): được phép lấy ở lượt này; lần 1 chỉ câu chưa gặp hoặc câu có tham số (đổi số), lần 2 mới tới câu cố định đã gặp
  const take=(li,n,ok)=>{const c=shuffle(pools[li].filter(x=>!used.has(x.q.key)&&ok(x))).sort((a,b)=>rankRank(a)-rankRank(b));
    for(const x of c){if(n<=0)break;used.add(x.q.key);picks.push(x);n--}return n};
  const fresh=x=>rankRank(x)<1e6,any=()=>true,near=[0,-1,1,-2,2,-3,3],top=want.reduce((m,n,i)=>n?i:m,0);
  want.forEach((n,i)=>{let left=n;
    // chỉ mượn câu chưa gặp ở mức liền kề để trận không bị dễ/khó bất thường; kho cạn hẳn mới lặp câu gặp lâu nhất
    for(const [ok,ds] of [[fresh,[0,-1,1]],[any,near]])for(const d of ds){if(left<=0)break;const j=i+d;if(j>=0&&j<=top)left=take(j,left,ok)}}); // không mượn câu khó hơn mức cao nhất của bậc
  return picks.sort((a,b)=>a.li-b.li)}
function rankInst(x,seed,tranh){const tr=tranh||deTranh((P.rseen||{})[x.q.key]);let q;
  // seed: mầm số máy chủ cấp (lib/thi-dau.js); máy chủ dựng lại đúng đề này từ mầm + lần đổi số k để tự chấm.
  // tranh: mã đề phải tránh (đề lần trước và các đề em đã sai), máy chủ gửi kèm (cuH)
  for(let k=0;k<8;k++){q=inst(x.q,{tid:x.t.id,level:x.li,title:x.t.title},seed==null?undefined:seeded((seed+k)>>>0));q._k=k;if(!x.q.params||!tr.includes(hashS(q.stem)))break}
  delete q.hints;q.raw=null;q.rh=hashS(q.stem);return q}
/* Thi đấu chấm trên máy chủ (04/12/2026): bấm Bắt đầu thì máy chủ cấp mầm số và ghi giờ; nộp bài chỉ gửi đáp án, máy chủ tự chấm,
   tính điểm thi đấu, bậc rồi trả về. Bản không có máy chủ (bản xem thử) vẫn chấm trên máy như cũ. */
// Hỏi lúc dùng (api khai báo sau, trong client/real.js; bản xem thử không có api)
const TRAN_MC=()=>{try{return typeof api==='function'}catch(e){return false}};
/* Máy chủ rút đề (thầy chốt 04/12/2026, lib/rut-de.js): máy chỉ nhận mã câu + mầm số, tìm câu trong kho của khối, tải sẵn hình và
   công thức rồi mới vào trận. Câu rút trên máy (picks) chỉ để hiện số câu, thời gian ở màn "Sẵn sàng?" và cho bản không có máy chủ. */
function rankKho(k){const by=new Map();for(const t of TOPICS){if(t.khoi!==k||t.status!=='giao'||t.errors.length)continue;
  t.levels.forEach((l,i)=>{const li=Math.min(3,Math.max(0,(Number(l.n)||i+1)-1));l.qs.forEach(q=>{if(RANK_TYPES[q.type])by.set(t.id+'|'+q.key,{q,t,li})})})}return by}
async function tranBatDau(picks,kind,tai){if(!TRAN_MC())return;await guiNgay();const r=await api('/api/tran/start',{kind,khoi:ACC.khoi,P:{tier:tierMe(),lp:P.lp||0,shield:P.shield||0,pr:P.pr}});
  const by=rankKho(ACC.khoi),pk=(r.qs||[]).map(x=>by.get(x.tid+'|'+x.key));
  if(!pk.length||pk.some(x=>!x))throw new Error('Máy em chưa có đủ bài của trận này. Em tải lại app rồi thử lại nhé.');
  G.picks=pk;G.tranId=r.id;G.qs=pk.map((x,i)=>{const s=r.qs[i]||{},q=rankInst(x,r.seeds[i],s.cuH);if(s.lai)q._lai=s.lai;if(s.lap)q._lap=1;return q});G.tot=G.qs.reduce((a,q)=>a+qLim(q),0);
  const ds=G.qs.map(({raw,...q})=>q);let r2=await taiTruoc(ds,{han:20000,tienDo:tai});
  if(!r2.du)r2=await taiTruoc(ds,{han:20000,tienDo:tai}); // mạng chậm (04/12/2026: học sinh vào trận khi công thức chưa vẽ)
}
const tranTai=b=>p=>{if(b&&b.isConnected)b.textContent=p>=1?'Vào trận…':'Đang tải đề… '+Math.round(p*100)+'%'};
function rkAns(q){if(!rkDone(q))return null;const s=q._s;if(q.type==='ex')return q.opts.indexOf(s.opts[s.sel]);if(q.type==='extf')return s.tf.slice();if(q.type==='exfb')return s.typed;
  if(q.type==='exmatch'){const m={};s.L.forEach((x,l)=>{if(s.link[l]!=null)m[x.i]=s.R[s.link[l]].i});return m}return null}
async function tranNop(){const body={id:G.tranId,ans:G.qs.map(q=>({k:q._k||0,a:rkAns(q)})),quit:!!G.quit,timeUp:!!G.timeUp};
  for(let i=0;;i++){try{return await api('/api/tran/submit',body)}catch(e){if(i>=3||(e.status&&e.status<500))throw e;await new Promise(r=>setTimeout(r,1500*(i+1)))}}}
// Nộp lên máy chủ rồi mới hiện kết quả; lỗi mạng thì cho thử lại (trận vẫn nằm trên máy chủ, nộp trễ quá 2 phút sau hết giờ thì không tính đáp án)
function tranKetQua(){overlay('<h2>Đang chấm bài…</h2><p>Máy chủ đang chấm, em chờ chút nhé.</p>');
  tranNop().then(r=>{closeOvl();G.sv=r;tranNhan(r);finish()}).catch(e=>{overlay(`<h2>Chưa gửi được bài</h2><p>${esc(e.message||'Lỗi kết nối')}</p><button class="btn" id="tnr">Gửi lại</button>`);$('#tnr').onclick=tranKetQua})}
// Kết quả trận từ máy chủ: nhận các dòng câu đã gặp vừa đổi (r.rs) và lượt trận (r.tl)
function tranNhan(r){if(!r)return;if(r.rs){P.rseen=P.rseen||{};Object.assign(P.rseen,r.rs)}if(Number.isInteger(r.tl))P.tl=r.tl}
// Bản xem thử (không máy chủ) tự ghi câu đã gặp; có máy chủ thì máy chủ ghi (kèm đúng/sai), máy chỉ nhận lại (tranNhan)
function rankSeen(qs){if(TRAN_MC())return;const r=P.rseen||(P.rseen={}),m=tlOf(P);qs.forEach(q=>{if(q.key)r[q.key]=m+'|'+q.rh});
  const ks=Object.keys(r);if(ks.length>1500)ks.sort((a,b)=>(+String(r[a]).split('|')[0])-(+String(r[b]).split('|')[0])).slice(0,ks.length-1500).forEach(k=>delete r[k])}
/* Mốc chương: chỉ rút câu của chương 1..N (bài chưa gắn chương luôn được dùng);
   có mốc thì khoảng một nửa số câu thuộc chương N, phần còn lại từ các chương trước; thiếu thì bù từ toàn kho. */
// Thi đấu chỉ ra 4 dạng có một đáp án rõ ràng (thầy chốt 03/12/2026); không ra sắp xếp lời giải, sơ đồ, tự luận
function rankPools(k){const m=mocOf(k),P4=()=>[[],[],[],[]],all=P4(),rec=P4(),old=P4();
  for(const t of TOPICS){if(t.khoi!==k||t.status!=='giao'||t.errors.length||isDe(t)||!inMoc(t))continue;const c=chapOf(t);
    t.levels.forEach((l,i)=>{const L=Math.min(3,Math.max(0,(Number(l.n)||i+1)-1));l.qs.forEach(q=>{if(!RANK_TYPES[q.type])return;const x={q,t,li:L};all[L].push(x);(m&&c===m?rec:old)[L].push(x)})})}
  return {m,all,rec,old}}
const cntLv=(ps,i)=>ps.filter(x=>Math.min(3,x.li)===i).length;
function rankMix(R,want){if(!R.m)return rankPick(R.all,want);
  const used=new Set(),tot=want.reduce((a,b)=>a+b,0),wr=want.map(n=>Math.floor(n/2));let more=Math.round(tot/2)-wr.reduce((a,b)=>a+b,0);
  want.forEach((n,i)=>{if(more>0&&n%2){wr[i]++;more--}});
  const pr=rankPick(R.rec,wr,used),po=rankPick(R.old,want.map((n,i)=>Math.max(0,n-cntLv(pr,i))),used).slice(0,tot-pr.length),got=[...pr,...po];
  // còn thiếu: bù từ toàn kho theo mức còn hụt, rồi (kho quá mỏng) lấy câu khó hơn mức của bậc
  const fill=w=>{const need=tot-got.length;if(need>0)got.push(...rankPick(R.all,w,used).slice(0,need))};
  fill(want.map((n,i)=>Math.max(0,n-cntLv(got,i))));fill([0,0,0,tot-got.length]);
  return got.sort((a,b)=>a.li-b.li)}
function startRank(){if(ACC.teacher&&!TEACHER)return;if(!ACC.teacher&&barFull(tierMe(),P.lp))return ranked();const R=rankPools(ACC.khoi);
  const total=R.all.reduce((s,p)=>s+p.length,0);if(total<4)return msgBox('Chưa đủ câu hỏi','Khối này cần thêm chủ đề đã giao để mở thi đấu.');
  const picks=rankMix(R,RANK_BY_TIER[tierMe()]||RANK_PICK);
  let qs;try{qs=picks.map(x=>rankInst(x))}catch(e){return msgBox('Câu hỏi lỗi',esc(e.message))}
  newG('rank',qs,{used:0,picks});G.tot=qs.reduce((a,q)=>a+qLim(q),0);hud();show('play');$('#stage').innerHTML='';$('#dock').innerHTML='';
  overlay(`${emblem(tierMe(),80)}<h2>Sẵn sàng?</h2><p>${qs.length} câu · không gợi ý · ${fmtT(G.tot)} cho cả trận, bấm số câu ở trên để chuyển câu, sửa được đáp án đến khi nộp bài. Thoát giữa trận vẫn bị tính kết quả.</p><button class="btn" id="go">Bắt đầu trận</button><button class="btn alt" id="gb">Để sau</button>`);
  $('#go').onclick=async()=>{sfx.tap();const b=$('#go');if(b.disabled)return;b.disabled=true;b.textContent='Đang lấy đề…';
    try{await tranBatDau(G.picks,G.promo?'promo':'rank',tranTai(b))}catch(e){closeOvl();return msgBox('Chưa bắt đầu được',esc(e.message||'Lỗi kết nối'))}
    closeOvl();G.started=true;rankSeen(G.qs);save();renderQ()};$('#gb').onclick=()=>{closeOvl();ranked()};
  if(!TRAN_MC())choG()} // bản không có máy chủ: tải trước câu rút trên máy; có máy chủ thì tải sau khi nhận đề. Đồng hồ chỉ chạy khi vào trận (renderQ)
/* Bài kiểm tra thăng hạng: PROMO_N câu theo cơ cấu mức của bậc sắp lên, ít nhất một nửa không phải trắc nghiệm chọn đáp án. */
function promoPicks(to){const R=rankPools(ACC.khoi),picks=rankMix(R,promoMix(to)),used=new Set(picks.map(x=>x.q.key)),nonMC=x=>x.q.type!=='ex',need=Math.ceil(picks.length/2);
  for(let i=0;i<picks.length&&picks.filter(nonMC).length<need;i++){if(nonMC(picks[i]))continue;const li=picks[i].li;
    const c=(R.all[li]||[]).filter(x=>nonMC(x)&&!used.has(x.q.key)).sort((a,b)=>rankRank(a)-rankRank(b))[0];if(c){used.add(c.q.key);picks[i]=c}}
  return {R,picks:picks.sort((a,b)=>a.li-b.li)}}
function startPromo(){const t=tierMe(),to=t+1;if(to>TOP||!barFull(t,P.lp)||promoNghiMe())return ranked();
  const {R,picks}=promoPicks(to);if(R.all.reduce((s,p)=>s+p.length,0)<4)return msgBox('Chưa đủ câu hỏi','Khối này cần thêm chủ đề đã giao để làm bài kiểm tra.');
  let qs;try{qs=picks.map(x=>rankInst(x))}catch(e){return msgBox('Câu hỏi lỗi',esc(e.message))}
  newG('rank',qs,{used:0,picks,promo:{from:t,to},ok3:0,wk:[]});G.tot=qs.reduce((a,q)=>a+qLim(q),0);hud();show('play');$('#stage').innerHTML='';$('#dock').innerHTML='';$('#modeLbl').textContent='Thăng hạng';
  const T=TIERS[to],n3=qs.filter(q=>(q.level||0)>=2).length,need3=Math.min(promoNeed3(to),n3);
  overlay(`${emblem(to,80)}<h2>Thi lên ${T.n}</h2><p>${qs.length} câu · ${fmtT(G.tot)} cho cả bài · không gợi ý.<br>Cần đạt <b>${Math.round(promoPass(to)*100)}%</b> điểm bài${need3?` và đúng ít nhất <b>${need3} câu mức 3</b>`:''}. Trả lời sai bị trừ điểm; chưa chắc thì để đó, làm câu khác trước.<br>Thoát giữa chừng tính là chưa đạt.</p><button class="btn" id="go">Bắt đầu thi</button><button class="btn alt" id="gb">Để sau</button>`);
  $('#go').onclick=async()=>{sfx.tap();const b=$('#go');if(b.disabled)return;b.disabled=true;b.textContent='Đang lấy đề…';
    try{await tranBatDau(G.picks,G.promo?'promo':'rank',tranTai(b))}catch(e){closeOvl();return msgBox('Chưa bắt đầu được',esc(e.message||'Lỗi kết nối'))}
    closeOvl();G.started=true;rankSeen(G.qs);save();renderQ()};$('#gb').onclick=()=>{closeOvl();ranked()};if(!TRAN_MC())choG()}
function promoFinish(nOk,tm){const {from,to}=G.promo,T=TIERS[to];let r;
  if(G.sv){r=G.sv;nOk=r.nOk;G.ok3=r.ok3;Object.assign(P,{tier:r.tier,lp:r.lp,shield:r.shield,tdh:r.tdh,matches:r.matches,pr:r.pr,prh:r.prh,gct:r.gct});if(r.pass)P.prw=[];if(r.moiBac)addCV(cvBac(to))} // máy chủ đã chấm và ghi
  else{const mx=G.qs.reduce((s,q)=>s+RANK_PTS[Math.min(3,q.level||0)],0),n3=G.qs.filter(q=>(q.level||0)>=2).length,today=vnDay();
  r=promoResult({score:G.score,max:mx,ok3:G.ok3||0,n3,to});if(G.quit)r.pass=false; // thoát giữa chừng: chưa đạt
  P.matches=(P.matches||0)+1;P.pr={d:today,n:(P.pr&&P.pr.d===today?P.pr.n||0:0)+1};
  P.prh=[...(P.prh||[]),{at:new Date().toISOString(),from,to,pc:r.pc,ok:r.pass,c:nOk,n:G.qs.length,ok3:G.ok3||0,n3}].slice(-20);
  if(r.pass){P.gct=P.gct||{};const ses=P.season||'';if(to>(P.gct[ses]||0)){P.gct[ses]=to;addCV(cvBac(to))} // lên bậc mới lần đầu trong mùa
    P.tier=to;P.lp=Math.max(P.lp||0,TIER_LP[to]);P.shield=SHIELD;P.prw=[];if(to===TOP)P.tdh=[]}
  else P.lp=Math.max(TIER_LP[from],(P.lp||0)-PROMO_FAIL)}
  const s=bumpStreak();save();syncMine();checkAch();if(r.pass){sfx.win();confetti(200,.3)}
  const kt=r.khongTinh,nD=G.log.filter(x=>x.ok).length;
  overlay(`${emblem(r.pass?to:from,90)}<h2>${kt?'Bài không tính':r.pass?'Lên '+T.n+'!':'Chưa đạt'}</h2>
    ${kt?'':`<div class="lpd ${r.pass?'up':'down'}">${r.pc}%</div><p>Cần ${Math.round(promoPass(to)*100)}%${r.need3?` và ${r.need3} câu mức 3 đúng (em đúng ${G.ok3||0})`:''}</p>`}
    <div class="stat"><div><b>${nOk}/${G.sv?G.sv.n:G.qs.length}</b>câu đúng</div>${tm}</div>
    <p style="font-size:14px">${kt?'Em đã gặp hết các câu của bài này nên bài không tính, thanh tiến trình giữ nguyên. Chờ thầy thêm câu mới rồi thi lại nhé.':r.pass?`Chúc mừng em! 5 trận tới em được bảo vệ, không bị tụt bậc.`:`Thanh tiến trình lùi ${PROMO_FAIL} điểm. ${promoNghi(P.prh,to,vnDay())?'Hôm nay em nghỉ thi thăng hạng: xem lại câu sai, ôn chỗ còn yếu, mai thi tiếp nhé.':'Xem lại câu sai, đánh thêm trận cho đầy thanh rồi thi lại nhé.'}`}</p>${streakLine(s)}
    <button class="btn alt" id="rRv">Xem lại bài làm (${nD} đúng · ${G.qs.length-nD} sai)</button><button class="btn" id="r3">Về thi đấu</button>${r.pass?'<button class="btn alt" id="r2">Bảng xếp hạng</button>':''}`);
  rankKeep('Bài kiểm tra lên '+T.n);$('#rRv').onclick=()=>{closeOvl();rankReview()};
  $('#r3').onclick=()=>{closeOvl();ranked()};$('#r2')&&($('#r2').onclick=()=>{closeOvl();boardT=null;board()})}
let boardT=null;
function board(){show('board');const me=ACC.id;
  const meDoc={...(PLAYERS.find(p=>p.id===me)||{}),id:me,name:ACC.name,khoi:ACC.khoi,nick:P.nick,avatar:P.avatar,eq:P.eq,lp:P.lp||0,tier:tierMe(),tdh:P.tdh||[],wk:P.wk,season:P.season,matches:P.matches};
  const all=[...PLAYERS.filter(p=>p.id!==me),...(ACC.teacher?[]:[meDoc])];
  {const ps=all.filter(p=>p.lp>0||p.id===me||p.matches);const myT=ACC.teacher?0:tierMe();if(boardT==null)boardT=myT;
    const cnt=TIERS.map((_,i)=>TIER_DEM&&!ACC.teacher?TIER_DEM[i]||0:ps.filter(p=>tierP(p)===i).length),top=boardT===TOP,T=TIERS[boardT];
    // dưới Thách Đấu không xếp thứ hạng (chỉ có thanh tiến trình); Thách Đấu xếp theo điểm phong độ
    const rows=ps.filter(p=>tierP(p)===boardT).sort(top?(a,b)=>((b.tdh||[]).length>=PD_MIN)-((a.tdh||[]).length>=PD_MIN)||pdOf(b.tdh)-pdOf(a.tdh):(a,b)=>(a.nick||a.name||'').localeCompare(b.nick||b.name||'','vi'));
    const ok=p=>(p.tdh||[]).length>=PD_MIN;
    $('#boardBody').innerHTML=`<div class="tgrid">${TIERS.map((x,i)=>i).reverse().map(i=>`<button class="tt${i===boardT?' on':''}" data-t="${i}" style="--c:${TIERS[i].c};--d:${TIERS[i].d}">${emblem(i,36)}<b>${TIERS[i].n}</b><small>${cnt[i]} bạn</small>${i===myT&&!ACC.teacher?'<i>Em</i>':''}</button>`).join('')}</div>
     <div class="tier" style="--c:${T.c};--d:${T.d}"><div class="thd">${emblem(boardT,40)}<b>${T.n}</b><small>${top?`Xếp theo điểm phong độ (${PD_N} trận gần nhất)`:'Đầy thanh tiến trình và thi đạt để lên bậc'} · ${cnt[boardT]>rows.length?cnt[boardT]+' bạn, hiện '+rows.length+' bạn đứng đầu':rows.length+' bạn'}</small></div>
      ${rows.map((p,i)=>`<button class="brow${p.id===me?' me':''}" data-p="${p.id}"><span class="bno">${top&&ok(p)?i+1:''}</span>${avatarOf(p,36)}<span class="bn"><b>${esc(p.nick||p.name||'?')}</b>${titleOf(p)?`<em class="ttl">${esc(titleOf(p))}</em>`:''}<small>${p.nick?esc(p.name)+' · ':''}Khối ${esc(p.khoi||'?')}${p.mau?' · mẫu':''}${top&&!ok(p)?` · chưa đủ ${PD_MIN} trận`:''}</small></span><b class="blp">${top&&ok(p)?pdOf(p.tdh):''}</b></button>`).join('')||'<div class="tempty">Chưa có bạn nào ở bậc này.</div>'}</div>`}
  $('#boardBody').innerHTML+=(GV()&&PLAYERS.some(p=>p.mau)?'<button class="btn sm alt" id="clrMau" style="margin:14px auto">Xóa dữ liệu mẫu</button>':'');
  $$('#boardBody [data-t]').forEach(b=>b.onclick=()=>{sfx.tap();boardT=+b.dataset.t;board()});
  $$('#boardBody [data-p]').forEach(b=>b.onclick=()=>{sfx.tap();profFrom='board';profile(b.dataset.p)});
  $('#clrMau')&&($('#clrMau').onclick=async()=>{for(const p of PLAYERS.filter(p=>p.mau)){try{await DB.doc('players/'+p.id).delete()}catch(e){}}});window.xhTab&&xhTab('board')} // tab Thi đấu trong mục Xếp hạng (client/trang-chu.js)
$('#bBack').onclick=()=>{sfx.tap();ranked()};

/* ---------- trang cá nhân + thành tích ---------- */
const ACH=[
  {id:'col10',n:'Nhà sưu tầm',d:'Có 10 vật phẩm',t:p=>Object.keys(p.own||{}).length>=10},
  {id:'col50',n:'Tủ đồ khổng lồ',d:'Có 50 vật phẩm',t:p=>Object.keys(p.own||{}).length>=50},
  {id:'col150',n:'Bảo tàng Cherry',d:'Có 150 vật phẩm',t:p=>Object.keys(p.own||{}).length>=150},
  {id:'chest7',n:'Chăm làm nhiệm vụ',d:'Mở 7 rương nhiệm vụ',t:p=>(p.stats.chests||0)>=7},
  {id:'start',n:'Khởi hành',d:'Qua màn đầu tiên',t:p=>p.stats.levels>=1},
  {id:'combo5',n:'Liên hoàn 5',d:'Đúng 5 câu liên tiếp',t:p=>p.stats.maxCombo>=5},
  {id:'combo10',n:'Liên hoàn 10',d:'Đúng 10 câu liên tiếp',t:p=>p.stats.maxCombo>=10},
  {id:'combo20',n:'Không thể cản',d:'Đúng 20 câu liên tiếp',t:p=>p.stats.maxCombo>=20},
  {id:'perfect',n:'Hoàn hảo',d:'Qua một màn không sai câu nào',t:p=>p.stats.perfect>=1},
  {id:'top',n:'Về đích',d:'Qua trạm cuối của một bài',t:p=>p.stats.top>=1}, // stats.top: số lần qua trạm cuối (đổi tên 02/12/2026, thôi kiểu "tháp")
  {id:'c100',n:'100 câu đúng',d:'Tổng cộng 100 câu đúng',t:p=>p.stats.correct>=100},
  {id:'c500',n:'500 câu đúng',d:'Tổng cộng 500 câu đúng',t:p=>p.stats.correct>=500},
  {id:'fix10',n:'Sửa sai',d:'Gạch được 10 câu khỏi danh sách câu sai',t:p=>p.stats.cleared>=10},
  {id:'s7',n:'Bền bỉ 7 ngày',d:'Chuỗi 7 ngày học',t:p=>(p.st.best_streak||0)>=7},
  {id:'s30',n:'Bền bỉ 30 ngày',d:'Chuỗi 30 ngày học',t:p=>(p.st.best_streak||0)>=30},
  {id:'gold',n:'Lên Vàng',d:'Đạt bậc Vàng trong thi đấu',t:p=>tierOfP(p)>=2},
  {id:'dia',n:'Lên Kim Cương',d:'Đạt bậc Kim Cương',t:p=>tierOfP(p)>=4},
  {id:'chal',n:'Thách Đấu',d:'Đạt bậc Thách Đấu',t:p=>tierOfP(p)>=TOP}];
/* Trình bày thành tích kiểu mới (thầy yêu cầu 01/12/2026). Luật đạt (ACH.t) và dữ liệu P.ach giữ nguyên;
   ACH_NHOM / ACH_TD chỉ để hiện: nhóm (6 nhóm × 3), biểu tượng trên huy chương, tiến độ [đang có, cần đạt]. */
const ACH_NHOM=[
  {g:'hoc',n:'Học bài',c:'Cậu làm được rồi, giỏi quá!',ids:['start','perfect','top']},
  {g:'cau',n:'Câu đúng',c:'Chăm chỉ quá, tớ phục cậu!',ids:['c100','c500','fix10']},
  {g:'lien',n:'Liên hoàn',c:'Liên hoàn luôn, đỉnh quá!',ids:['combo5','combo10','combo20']},
  {g:'chuyen',n:'Chuyên cần',c:'Bền bỉ ghê, giữ lửa nhé!',ids:['s7','s30','chest7']},
  {g:'dau',n:'Thi đấu',c:'Lên hạng rồi, chúc mừng cậu!',ids:['gold','dia','chal']},
  {g:'suu',n:'Sưu tầm',c:'Tủ đồ xịn ghê, cậu ơi!',ids:['col10','col50','col150']}];
const achNhom=id=>ACH_NHOM.find(x=>x.ids.includes(id))||ACH_NHOM[0];
const achS=p=>p.stats||{},achOwn=p=>Object.keys(p.own||{}).length,achTier=p=>{try{return tierOfP(p)}catch(e){return 0}};
const ACH_TD={col10:p=>[achOwn(p),10],col50:p=>[achOwn(p),50],col150:p=>[achOwn(p),150],chest7:p=>[achS(p).chests||0,7],
  start:p=>[achS(p).levels||0,1],combo5:p=>[achS(p).maxCombo||0,5],combo10:p=>[achS(p).maxCombo||0,10],combo20:p=>[achS(p).maxCombo||0,20],
  perfect:p=>[achS(p).perfect||0,1],top:p=>[achS(p).top||0,1],c100:p=>[achS(p).correct||0,100],c500:p=>[achS(p).correct||0,500],
  fix10:p=>[achS(p).cleared||0,10],s7:p=>[(p.st||{}).best_streak||0,7],s30:p=>[(p.st||{}).best_streak||0,30],
  gold:p=>[achTier(p),2],dia:p=>[achTier(p),4],chal:p=>[achTier(p),TOP]};
// Huy chương: biểu tượng giữa đổi theo nhóm (sao, dấu tích, tia chớp, ngọn lửa, khiên, viên ngọc). SVG, không ảnh.
const ACH_ICO={hoc:'<path d="M20 18l2.1 4.3 4.7.6-3.4 3.2.9 4.6L20 28.4l-4.3 2.3.9-4.6-3.4-3.2 4.7-.6z" fill="F"/>',
  cau:'<path d="M14.6 25.4l3.7 3.7 7.3-7.6" stroke="F" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  lien:'<path d="M21.8 16.5l-6.6 9.6h4.6l-1.6 7.4 6.6-9.8h-4.6z" fill="F"/>',
  chuyen:'<path d="M20.5 16c.6 3.6 5.5 5.6 5.5 10.4a6 6 0 01-12 0c0-2.8 1.7-4.2 2.7-5.8.2 1.8.9 2.8 2 3.1.4-2.6-.1-4.7 1.8-7.7z" fill="F"/>',
  dau:'<path d="M20 16.6l6 2.4v4.6c0 4-2.6 6.9-6 8.1-3.4-1.2-6-4.1-6-8.1V19z" fill="F"/>',
  suu:'<path d="M15.6 19.5h8.8l3 3.6-7.4 9-7.4-9z" fill="F"/><path d="M12.6 23.1h14.8M17.6 19.5l-1 3.6 3.4 9 3.4-9-1-3.6" stroke="#0003" stroke-width="1" fill="none"/>'};
const medal=(on,sz=40,g='hoc')=>`<svg viewBox="0 0 40 40" width="${sz}" height="${sz}" aria-hidden="true"><path d="M12 2h6l2 10h-8zM22 2h6l-2 10h-6z" fill="${on?'#ff7a59':'#55707a'}"/><circle cx="20" cy="25" r="12" fill="${on?'#ffd23f':'#3d5a63'}" stroke="${on?'#c99a08':'#2c464e'}" stroke-width="2.5"/>${(ACH_ICO[g]||ACH_ICO.hoc).replace(/F/g,on?'#fff':'#55707a')}</svg>`;
const achMedal=(id,on,sz)=>medal(on,sz,achNhom(id).g);
/* Đạt thành tích: màn chúc mừng như màn tổng kết trạm (Cherry "vui" ở giữa, huy chương, tên, điều kiện, âm mừng, nút "Tuyệt!").
   Đang làm bài (màn câu hỏi, trạm) hoặc đang mở bảng kết quả thì chờ: màn chúc mừng hiện khi em rời màn đó (show, closeOvl).
   Nhiều thành tích cùng lúc: lần lượt từng màn. */

const ACH_CHO=['play','theory','intro','login'];
/* Thưởng Quả Cherry vàng (CV_ACH, lib/cherry-vang.js): cộng ngay lúc đạt (qua addCV, không bay quả giữa bài), ghi P.achcv[id] = số quả.
   Chống trùng: chỉ thưởng khi thành tích vừa đạt lần đầu (P.ach chưa có) và P.achcv chưa có; P.ach, P.achcv đồng bộ và gộp giữa các máy.
   Chưa tải xong dữ liệu máy chủ thì chưa xét (tránh máy mới tưởng thành tích cũ là mới). Thành tích đạt từ trước không thưởng bù. */
function checkAch(){if(DB&&DBSTATE!=='ok')return;let n=0;P.achcv=P.achcv||{};
  for(const a of ACH)if(!P.ach[a.id]&&a.t(P)){P.ach[a.id]=new Date().toISOString();ACH_Q.push(a.id);n++;if(!P.achcv[a.id]){const q=addCV(cvAch(a.id),0,false);if(q)P.achcv[a.id]=q}}
  if(n){save();syncMine();setTimeout(achMung,900)}}
function achMung(){if(!ACH_Q.length||$('#achC')||!P||!ACC)return;const on=$$('.scr.on')[0];if(!on||ACH_CHO.includes(on.id)||$('#ovl').classList.contains('on'))return;
  const a=ACH.find(x=>x.id===ACH_Q[0]);ACH_Q.shift();if(!a)return achMung();const N=achNhom(a.id),k=Object.keys(P.ach||{}).length,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('#app').insertAdjacentHTML('beforeend',`<div class="achc" id="achC" role="dialog" aria-modal="true" aria-label="Thành tích mới">
    <div class="achc-in">${calm?'':'<div class="mb-kfx" aria-hidden="true">'+'<i></i>'.repeat(14)+'</div>'}
      <img class="achc-mat" alt="Cherry" width="130" height="130" src="${CHERRY_IMG.vui}">
      <div class="achc-bub">${esc(N.c)}</div>
      <p class="achc-kick">Thành tích mới · ${esc(N.n)}</p>
      <div class="achc-huy">${medal(true,92,N.g)}</div>
      <h2 class="achc-ten">${esc(a.n)}</h2>
      <p class="achc-dk">${esc(a.d)}</p>${P.achcv&&P.achcv[a.id]?`<p class="achc-cv">+${P.achcv[a.id]} ${cvIco(26)}</p>`:''}
      <p class="achc-dem">Đã có ${k}/${ACH.length} thành tích</p></div>
    <div class="achc-nut"><button type="button" class="achc-go" id="achGo">${ACH_Q.length?'Tuyệt! ›':'Tuyệt!'}</button></div></div>`);
  sfx.thuong();const cq=$('#achC .achc-cv');cq&&setTimeout(()=>cvFly(P.achcv[a.id],cq),700);const go=$('#achGo');go.focus({preventScroll:true});
  go.onclick=()=>{sfx.tap();$('#achC').remove();if(ACH_Q.length)setTimeout(achMung,250);else if($$('.scr.on')[0]?.id==='profile'||$$('.scr.on')[0]?.id==='achv')profile(ACC.id)}}
/* Trang thành tích: 6 nhóm × 3 thẻ gọn. Đạt: huy chương màu + ngày đạt. Chưa đạt: mờ, điều kiện ngắn, thanh tiến độ (7/10). */
let achOf=null;
/* Trang cá nhân, Thành tích, Cửa hàng, Sân khấu: file riêng public/ca-nhan.js (client/ca-nhan.js, 05/12/2026), tải sẵn khi bản đồ hiện, chờ tải nếu em mở trước */
let CN_P=null;
function loadCN(){if(window.__cnOK)return Promise.resolve();
  return CN_P||(CN_P=fetch('/ca-nhan.js?v=@@CNV@@').then(r=>{if(!r.ok)throw new Error('Chưa tải được');return r.text()}).then(src=>{eval(src+'\n//# sourceURL=ca-nhan.js')}).catch(e=>{CN_P=null;throw e}))}
function cnCho(sid,body,f){if(window.__cnOK)return f();show(sid);meHead(sid);$(body).innerHTML='<div class="tempty">Đang mở…</div>';
  loadCN().then(()=>{if($('#'+sid).classList.contains('on'))f()}).catch(()=>{$(body).innerHTML='<div class="tempty">Chưa tải được. <button class="btn sm" id="cnLai">Thử lại</button></div>';$('#cnLai').onclick=()=>cnCho(sid,body,f)})}
function achList(id){cnCho('achv','#achBody',()=>achList_(id))}
function shop(){cnCho('shop','#shopBody',shop_)}
function profile(id){if(!window.__cnOK)return cnCho('profile','#profBody',()=>profile(id));try{profile_(id)}catch(e){console.error(e);show('profile');$('#profBody').innerHTML=`<div class="tbox"><b>Chưa mở được trang cá nhân</b><div style="margin:8px 0;word-break:break-word">Lỗi: ${esc(String(e&&e.message||e))}</div><button class="btn" id="pErr">Quay lại</button></div>`;
  $('#pErr').onclick=()=>{sfx.tap();subjects()}}}
let profId=null;
/* ---------- XP, tuần, mùa giải ---------- */
function weekId(){const t=vnDay(),d=new Date(t+'T00:00:00Z');return addDays(t,-((d.getUTCDay()+6)%7))}
function wkE(){const w=weekId();if(!P.wk||P.wk.w!==w)P.wk={w,xp:0,c:0,lv:0};return P.wk}
function addXP(n){P.xp=(P.xp||0)+n;wkE().xp+=n}
/* ---------- Quả Cherry vàng (lib/cherry-vang.js, thầy chốt 01/12/2026): tiền mua đồ; XP chỉ để lên cấp ---------- */
const cvIco=(s=18)=>`<svg class="cvi" viewBox="0 0 20 20" width="${s}" height="${s}" aria-hidden="true"><path d="M5.6 11C6.6 6.6 9 3.4 12.6 1.6M14.4 12C14.2 7.6 13.6 4.4 12.6 1.6" stroke="#7a4b0c" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="5.4" cy="14" r="4.6" fill="#ffc928" stroke="#9a5d00" stroke-width="1.1"/><circle cx="14.4" cy="14.6" r="4.6" fill="#ffc928" stroke="#9a5d00" stroke-width="1.1"/><ellipse cx="4" cy="12.4" rx="1.2" ry=".8" fill="#fff" opacity=".85"/><ellipse cx="13" cy="13" rx="1.2" ry=".8" fill="#fff" opacity=".85"/></svg>`;
const cvGia=own=>Object.keys(own||{}).reduce((s,id)=>{const it=ITEM[id];return s+(it&&!it.special?it.price:0)},0);
// Ví = thưởng ra mắt + thưởng cuối mùa + quả kiếm được − (giá đồ mua sau ngày đổi tiền + gợi ý mở sau ngày đổi tiền). Máy chủ tính y hệt (lib/validate.js cvSpent).
const bal=()=>Math.max(0,(P.gc0||0)+(P.gcm||0)+(P.gc||0)-(cvGia(P.own)-(P.gcL||0)+Math.max(0,cvSoGoiY(P.tlh)-(P.gcH||0))*CV_HINT+(P.fzm||0)*FZ_GIA));
// Lần đầu mở app sau khi đổi tiền: ghi mốc giống máy chủ (máy chủ trả số chính thức khi đồng bộ)
function cvInit(){if(!P||ACC.teacher)return;if(!P.cvt)P.cvt=new Date().toISOString();if(P.gcL==null){P.gcL=cvGia(P.own);P.gcH=cvSoGoiY(P.tlh);P.gc0=cvRaMat((P.st||{}).best_streak);P.gc=P.gc||0}save()}
function cvHello(){if(!P||$('#ovl').classList.contains('on'))return;P.cvh=1;save();syncMine();const b=(P.st||{}).best_streak||0;
  overlay(`<div style="width:90px;margin:0 auto">${cherrySVG('y-tuong')}</div><h2>${cvIco(34)} Quả Cherry vàng</h2><p>Quả Cherry vàng để mua đồ.</p>${P.gc0?`<div class="cvbig">+${P.gc0} ${cvIco(30)}</div><p>Thưởng chuỗi ${b} ngày học.</p>`:''}<button class="btn" id="cvOk">Tuyệt!</button>`);
  $('#cvOk').onclick=()=>{closeOvl();refresh()}}
// Nhận quả. lap: nguồn lặp lại mỗi ngày (trận, câu sai, rương nhiệm vụ) chung trần CV_NGAY. Trả về số quả thật nhận.
function addCV(n,lap,el){if(!P||!ACC||ACC.teacher||!(n>0))return 0;if(lap){const d=vnDay();if(!P.gcd||P.gcd.d!==d)P.gcd={d,n:0};n=Math.min(n,CV_NGAY-P.gcd.n);if(n<=0)return 0;P.gcd.n+=n}
  P.gc=(P.gc||0)+n;if(el!==false)cvFly(n,el);return n}
function cvFly(n,el){const a=$('#app');if(!a)return;const f=document.createElement('div');f.className='cvfly';f.innerHTML=`+${n} ${cvIco(22)}`;
  if(el&&el.getBoundingClientRect){const r=el.getBoundingClientRect(),b=a.getBoundingClientRect();f.style.left=(r.left-b.left+r.width/2-24)+'px';f.style.top=(r.top-b.top)+'px'}else{f.style.right='16px';f.style.top='58px'}
  a.appendChild(f);setTimeout(()=>f.remove(),1500);const c=$('.cvc');if(c){c.querySelector('b').textContent=fmtXP(bal());c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}}
const titleOf=p=>{const id=p&&p.eq&&p.eq.title;return id&&ITEM[id]?ITEM[id].name:''};
function checkSeason(){const s=seasonName();if(!P.season){P.season=s;return}if(P.season===s)return;
  if(SEASON_THU.includes(P.season)){P.seasons=(P.seasons||[]).filter(x=>!SEASON_THU.includes(x&&x.s));P.tier=0;P.lp=0;P.shield=0;P.tdh=[];P.prw=[];P.season=s;
    setTimeout(()=>msgBox(`${s} bắt đầu!`,`Mùa chơi thử đã xong. Mọi người bắt đầu lại từ <b>${TIERS[0].n}</b>. Mỗi mùa kéo dài ${SEASON_DAYS} ngày.`),800);return}
  const old=tierMe();P.seasons=[...(P.seasons||[]),{s:P.season,lp:P.lp||0,t:old}].slice(-12);const S=seasonStart(old);P.tier=S.tier;P.lp=S.lp;P.shield=0;P.tdh=[];P.prw=[];P.season=s;
  setTimeout(()=>msgBox(`${s} bắt đầu!`,`Mùa trước em đạt <b>${TIERS[old].n}</b>, đã lưu vào trang cá nhân. Sang mùa mới mọi người tụt ${SEASON_DROP} bậc: em bắt đầu ở <b>${TIERS[S.tier].n}</b>. Mỗi mùa kéo dài ${SEASON_DAYS} ngày.`),800)}
// Khóa Thi đấu theo số câu sai đã bỏ (thầy chốt 05/12/2026, docs/thi-dau/luat.md mục 3).

/* ---------- âm thanh ---------- */
const sndIco=()=>muted?`<svg width="20" height="20" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff"/><path d="M16 9l5 6M21 9l-5 6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`:`<svg width="20" height="20" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff"/><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`;
function setMute(v){muted=v;store.set('ltt:mute',v);$('#snd').innerHTML=sndIco();if(!v)sfx.hien()} // bật lại âm: hai nốt nhẹ để em biết đã có tiếng
$('#snd').innerHTML=sndIco();

/* ---------- nhiệm vụ hằng ngày ---------- */
const QUESTS=[{id:'man',n:'Qua 1 bài trên bản đồ',t:1},{id:'sao3',n:'Đạt 3 sao ở một bài',t:1},{id:'dung10',n:'Trả lời đúng 10 câu',t:10},{id:'chuoi5',n:'Đúng liên tiếp 5 câu',t:5},
  {id:'sua3',n:'Làm đúng 3 câu trong Làm lại câu sai',t:3},{id:'rank',n:'Chơi 1 trận thi đấu',t:1},{id:'kogoiy',n:'Qua 1 bài không dùng gợi ý',t:1},{id:'de',n:'Làm xong 1 đề ôn tập',t:1},
  {id:'tt',n:'Chơi 1 lượt Thử thách',t:1}]; // tt: Thử thách 60 giây (client/thu-thach.js), chỉ có khi ttMo()
function dq(){const d=vnDay();if(!P.dq||P.dq.d!==d){let pool=QUESTS.map(q=>q.id).filter(x=>x!=='tt');const k=ACC.khoi;
    if(counts().nb<3)pool=pool.filter(x=>x!=='sua3');if(!deTopics(k).length)pool=pool.filter(x=>x!=='de');if(!routeTopics(k).length)pool=pool.filter(x=>!['man','sao3','kogoiy'].includes(x));
    let h=7;for(const ch of d+ACC.id)h=(h*31+ch.charCodeAt(0))>>>0;const ids=[];while(ids.length<3&&pool.length){ids.push(pool.splice(h%pool.length,1)[0]);h=(Math.floor(h/7)+101)>>>0}
    P.dq={d,ids,p:{},c:{},chest:false};save()}
  // Thử thách (thầy chốt 10/12/2026): khi có Thử thách thì "Chơi 1 lượt Thử thách" luôn là một trong 3 nhiệm vụ ngày
  const q=P.dq,tt=!!(window.ttMo&&ttMo());if(tt&&!q.ids.includes('tt')){const j=q.ids.findIndex(x=>!q.c[x]&&!q.p[x]);if(j>=0){q.ids[j]='tt';save()}}return q}
// Nhiệm vụ ngày môn Tiếng Anh: bộ riêng (QUESTS_A, dqA ở client/anh.js), câu/bài Tiếng Anh chỉ tính vào bộ đó
const qA=()=>window.MON_ANH&&window.dqA,qNow=()=>qA()?dqA():dq(),qList=()=>qA()?QUESTS_A:QUESTS;
function qev(id,n=1,max=false){if(!P||!ACC||ACC.teacher)return;const m=window.QA_MAP&&G&&G.t&&G.t.phan==='anh'&&G.mode!=='rank'&&QA_MAP[id];if(m)return m.forEach(x=>qevX(dqA(),QUESTS_A,x,n,max));qevX(dq(),QUESTS,id,n,max)}
function qevX(q,L,id,n,max){if(!q.ids.includes(id))return;const Q=L.find(x=>x.id===id),old=q.p[id]||0;
  q.p[id]=Math.min(Q.t,max?Math.max(old,n):old+n);if(old<Q.t&&q.p[id]>=Q.t)setTimeout(()=>toastSau(`${chestSVG(false,30)}<span><b>Xong nhiệm vụ!</b><br>${Q.n}. Về khu vực để nhận thưởng.</span>`),1300)}
function questCard(){const q=qNow(),QL=qList(),all=q.ids.every(id=>q.c[id]);
  return `<div class="qcard"><div class="qhd"><b>Nhiệm vụ hôm nay</b><small>Làm mới lúc 0 giờ</small></div>
   ${q.ids.map(id=>{const Q=QL.find(x=>x.id===id),p=q.p[id]||0,done=p>=Q.t;return `<div class="qrow2${q.c[id]?' got':''}"><div class="qtx"><span>${Q.n}</span><i class="qbar"><i style="width:${p/Q.t*100}%"></i></i></div>${q.c[id]?'<span class="qok">✓</span>':done?`<button class="btn sm" data-claim="${id}">Nhận</button>`:`<small>${p}/${Q.t}</small>`}</div>`}).join('')}
   <button class="qchest${all&&!q.chest?' ready':''}" id="qChest" ${all&&!q.chest?'':'disabled'}>${chestSVG(q.chest,46)}<span>${q.chest?'Đã mở rương hôm nay. Mai quay lại nhé!':all?'Mở rương thưởng!':'Nhận đủ 3 nhiệm vụ để mở rương'}</span></button></div>`}
function bindQuest(){$$('#jdock [data-claim]').forEach(b=>b.onclick=()=>{const q=dq(),id=b.dataset.claim;if(q.c[id])return;q.c[id]=1;addXP(30);sfx.ok();floatText('✓',b);save();syncMine();setTimeout(area,500)});
  $('#qChest')&&($('#qChest').onclick=()=>{const q=qNow();if(q.chest||!q.ids.every(id=>q.c[id]))return;q.chest=true;P.stats.chests=(P.stats.chests||0)+1;addXP(80);const cv=addCV(CV.nv,1); // thầy chốt 01/12/2026: rương không tặng đồ ngẫu nhiên nữa
    save();syncMine();checkAch();sfx.win();confetti(140,.35);
    overlay(`${chestSVG(true,110)}<h2>Rương nhiệm vụ!</h2><p>${cv?`Em nhận được <b>+${cv}</b> ${cvIco(20)}`:'Em đã xong nhiệm vụ hôm nay!'}</p><button class="btn" id="cC">Tuyệt!</button>`);
    $('#cC').onclick=()=>{closeOvl();$('#nvu.on')?nhiemVu():area()}})}

/* ---------- thử thách cả lớp (theo tuần) ---------- */
function classCard(){const w=weekId(),k=ACC.khoi,mates=PLAYERS.filter(p=>p.khoi===k&&!p.mau&&p.id!==ACC.id);
  const KT=KHOI_TUAN&&!ACC.teacher?KHOI_TUAN:null,sum=(KT?KT.c:mates.reduce((s,p)=>s+(p.wk&&p.wk.w===w?p.wk.c||0:0),0))+(wkE().c||0),goal=cvKhoiMuc((KT?KT.n:mates.length)+1),done=sum>=goal,got=P.ccl[w],mine=wkE().c||0; // thầy chốt 01/12/2026: chỉ tặng quả, em góp từ CV_KHOI_GOP câu
  setTimeout(()=>{$('#ccB')&&($('#ccB').onclick=()=>{if(P.ccl[w]||(wkE().c||0)<CV_KHOI_GOP)return;P.ccl[w]=1;addCV(CV.khoi);save();syncMine();sfx.win();confetti(120,.4);toast(`Cả khối giỏi quá! <b>+${CV.khoi}</b> ${cvIco(20)}`);setTimeout(area,600)})},0);
  return `<div class="ccard"><div class="qhd"><b>Thử thách cả khối ${esc(k)}</b><small>Tuần này</small></div><p>Cả khối làm đúng <b>${goal}</b> câu mới. Em góp từ ${CV_KHOI_GOP} câu: <b>+${CV.khoi}</b> ${cvIco(18)}</p>
    <div class="ccbar"><i style="width:${Math.min(100,sum/goal*100)}%"></i><span>${sum}/${goal} câu</span></div>${done&&got?'<div class="qok2">Đã nhận thưởng tuần này ✓</div>':done&&mine>=CV_KHOI_GOP?`<button class="btn sm" id="ccB">Nhận +${CV.khoi} ${cvIco(16)}</button>`:`<small>Em đã góp ${mine}/${CV_KHOI_GOP} câu.</small>`}</div>`}

/* ---------- hướng dẫn lần đầu (làm lại 02/12/2026: theo bản đồ bài → trạm → sao → rương, Quả Cherry vàng, các nút đáy) ----------
   Mỗi màn một hình vẽ bằng mã (không ảnh mới, hợp máy cũ) và một câu ngắn; chào bằng tên em như lời chào trang chủ (chaoHTML). */
function tutFig(i){
  if(i===0)return `<img class="tut-mat" alt="Cherry" width="150" height="150" src="${CHERRY_IMG.chao}">`;
  if(i===1){const tr=[[40,128,'1',1],[115,98,'2',0],[190,68,'3',0]];
    return `<svg class="tut-svg" viewBox="0 0 300 156" role="img" aria-label="Bài có 3 trạm, cuối là rương">
      <path d="M40 128C78 128 80 98 115 98S152 68 190 68S236 58 250 44" stroke="#c9a46a" stroke-width="5" fill="none" stroke-dasharray="2 9" stroke-linecap="round"/>
      ${tr.map(([x,y,n,on])=>`<circle cx="${x}" cy="${y}" r="20" fill="${on?'#ff7a59':'#fff'}" stroke="${on?'#e85a3a':'#c9a46a'}" stroke-width="4"/><text x="${x}" y="${y+7}" text-anchor="middle" font-size="20" font-weight="900" fill="${on?'#fff':'#a8875a'}">${n}</text>`).join('')}
      ${chestSVG(false,64).replace('<svg ','<svg x="226" y="2" ')}</svg>`}
  if(i===2)return `<div class="tut-row">${stars(3)}<span class="tut-to">›</span>${chestSVG(true,56)}<span class="tut-to">›</span>${cvIco(44)}</div>`;
  const nut=[[chestSVG(false,26),'#ffb703','#d98e00','Nhiệm vụ'],[JICO.luyen,'#8d7bff','#6a57e0','Luyện tập'],[emblem(tierMe(),30),'#20374a','#120f24','Thi đấu']];
  return `<div class="tut-dock">${nut.map(([ico,c,d,n])=>`<span><i style="--c:${c};--d:${d}">${ico}</i><small>${n}</small></span>`).join('')}</div>`}
function tutorial(){const ten=esc(String(P.nick||ACC.name||'').trim().split(' ').slice(-1)[0]);
  const S=[[`Chào ${ten}!`,'Tớ là Cherry. Mình cùng học Toán nhé!'],
    ['Bản đồ bài học','Mỗi bài có vài trạm. Học cùng tớ, trả lời đúng để lấy sao.'],
    ['Sao và rương','Đủ sao là mở rương, nhận Quả Cherry vàng để mua đồ.'],
    ['Các nút ở đây','Học xong, ghé các nút này nhé.']];let i=0;
  const go=()=>{overlay(`<div class="tut-fig">${tutFig(i)}</div><h2 style="font-size:26px">${S[i][0]}</h2><p>${S[i][1]}</p><div class="tutdots">${S.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div><button class="btn" id="tn">${i<S.length-1?'Tiếp':'Bắt đầu thôi!'}</button>${i<S.length-1?'<button class="btn alt" id="ts">Bỏ qua</button>':''}`);
    $('#tn').onclick=()=>{sfx.tap();if(++i<S.length)go();else end()};$('#ts')&&($('#ts').onclick=end)};
  const end=()=>{P.tut=1;save();syncMine();closeOvl()};go()}

/* ---------- cửa hàng ---------- */
let shopTab='hat',shopF='all',tryEq=null,shopSel=null;
const fmtXP=n=>Number(n).toLocaleString('vi-VN');
/* ---------- bạn bè: theo dõi, tìm kiếm, bảng tin ---------- */
let frTab='feed',frQ='',frK='';
/* Bản thật (03/12/2026, lib/xep-hang.js): đồng bộ chỉ gửi thẻ gọn của top 50, bạn bè; hồ sơ đầy đủ một bạn tải khi mở trang (taiHoSo, client/real.js).
   gopPL: thêm/cập nhật người chơi vào PLAYERS, bản đầy đủ (_full) không bị thẻ gọn đè, các khoá follow gộp lại. */
function gopPL(ds){for(const p of ds||[]){if(!p||!p.id)continue;const i=PLAYERS.findIndex(x=>x.id===p.id),e=PLAYERS[i];
  if(!e){PLAYERS.push(p);continue}const fo={...(e.follow||{}),...(p.follow||{})};PLAYERS[i]=p._full||!e._full?{...e,...p,follow:fo}:{...e,follow:fo}}}
const xemHoSo=(id,lai)=>{if(typeof taiHoSo==='function')taiHoSo(id,lai)};
// Ai đang online (lib/online.js): SEEN = {id: lần cuối hoạt động} máy chủ cho xem (bạn bè hai chiều; giáo viên: mọi học sinh)
let SEEN={};
const onlTag=id=>{const n=onlNhan(SEEN[id]);return n?`<small class="pres${n.on?' on':''}">${n.on?'<i class="odot"></i>':''}${n.txt}</small>`:''};
const onlAva=(p,sz)=>`<span class="oava">${avatarOf(p,sz)}${onlNow(SEEN[p.id])?'<i class="odot"></i>':''}</span>`;
const myFollow=()=>(P&&P.follow)||{};
const isFollow=id=>!!myFollow()[id];
const followersOf=id=>PLAYERS.filter(p=>p.id!==id&&p.follow&&p.follow[id]);
const followingOf=p=>Object.keys((p&&p.follow)||{}).filter(id=>PLAYERS.some(x=>x.id===id));
const newFollowers=()=>ACC&&!ACC.teacher?followersOf(ACC.id).filter(p=>(p.follow[ACC.id]||'')>(P.fseen||'')).length:0;
function toggleFollow(id){if(!P.follow)P.follow={};const on=!P.follow[id];if(on)P.follow[id]=new Date().toISOString();else delete P.follow[id];save();syncMine();if(typeof seenSoon==='function')seenSoon();sfx[on?'ok':'tap']();if(on)toast('Đã theo dõi! Hoạt động của bạn sẽ hiện trong <b>Bảng tin</b>.');return on}
const ago=iso=>{const m=(Date.now()-Date.parse(iso))/6e4;return m<1?'vừa xong':m<60?Math.floor(m)+' phút trước':m<1440?Math.floor(m/60)+' giờ trước':Math.floor(m/1440)+' ngày trước'};
function personRow(p,sub){const me=ACC&&p.id===ACC.id,f=isFollow(p.id),back=p.follow&&ACC&&p.follow[ACC.id],t=tierP(p);
  return `<div class="frow"><button class="fmain" data-p="${p.id}">${onlAva(p,44)}<span class="bn"><b>${esc(p.nick||p.name||'?')}</b><small>${p.nick?esc(p.name)+' · ':''}Khối ${esc(p.khoi||'?')}${sub?' · '+sub:''}</small>${me?'':onlTag(p.id)}</span>
    <span class="fmeta">${emblem(t,22)}<i>${flame(!(p.st&&p.st.last_day),14)}${liveStreak(p.st||{},vnDay())}</i></span></button>
    ${me||!ACC||ACC.teacher?'':`<button class="fbtn${f?' on':''}" data-f="${p.id}">${f?'Đang theo dõi':back?'Theo dõi lại':'Theo dõi'}</button>`}</div>`}
function feedItems(){const ids=Object.keys(myFollow()),lim=Date.now()-14*864e5,out=[];
  for(const id of ids){const p=PLAYERS.find(x=>x.id===id);if(!p)continue;
    for(const [k,at] of Object.entries(p.ach||{})){const a=ACH.find(x=>x.id===k);if(a&&Date.parse(at)>lim)out.push({p,at,ico:achMedal(k,true,30),txt:`đạt thành tích <b>${esc(a.n)}</b>`})}
    for(const [k,b] of Object.entries(p.best||{})){if(!b||!b.t||Date.parse(b.t)<lim)continue;const [tid,i]=k.split('|'),t=TOPICS.find(x=>x.id===tid);if(!t)continue;
      out.push({p,at:b.t,ico:`<span class="fic">${star(1)}</span>`,txt:isDe(t)?`làm xong đề <b>${esc(t.title)}</b>`:`qua bài <b>${esc(t.title)}</b> ${'★'.repeat(b.st||0)}`})}
    for(const h of (p.hist||[]).slice(-5))if(h.d>0&&Date.parse(h.at)>lim)out.push({p,at:h.at,ico:emblem(tierP(p),28),txt:`thắng trận thi đấu <b>+${h.d}</b> điểm`});
    for(const [k,at] of Object.entries(p.own||{})){const it=ITEM[k];if(it&&typeof at==='string'&&Date.parse(at)>lim&&it.rar>=1)out.push({p,at,ico:`<span class="fic">🎁</span>`,txt:`sưu tầm <b>${esc(it.name)}</b> <i style="color:${RAR[it.rar].c};font-style:normal">${RAR[it.rar].n}</i>`})}}
  return out.sort((a,b)=>b.at.localeCompare(a.at)).slice(0,60)}
function friends(){show('friends');meHead('friends');const me=ACC.id,fl=followingOf(P),fw=followersOf(me),nf=newFollowers();
  const tabs=[['feed','Bảng tin'],['following',`Đang theo dõi (${fl.length})`],['followers',`Người theo dõi (${fw.length})${nf?' ●':''}`],['search','Tìm bạn']];
  let body='';
  if(frTab==='feed'){const it=feedItems();body=it.length?it.map(x=>`<button class="fitem" data-p="${x.p.id}">${avatarOf(x.p,40)}<span class="ftx"><b>${esc(x.p.nick||x.p.name)}</b> ${x.txt}<small>${ago(x.at)}</small></span>${x.ico}</button>`).join('')
      :`<div class="empty"><div style="width:100px;margin:0 auto">${owlSVG}</div><p>${fl.length?'Bạn bè của em chưa có hoạt động mới trong 2 tuần qua.':'Em chưa theo dõi ai. Vào <b>Tìm bạn</b> để theo dõi các bạn trong CLB nhé!'}</p></div>`}
  if(frTab==='following')body=fl.length?onlXep(fl.map(id=>PLAYERS.find(x=>x.id===id)),SEEN).map(p=>personRow(p)).join(''):'<div class="tempty">Em chưa theo dõi ai.</div>';
  if(frTab==='followers'){body=fw.length?onlXep(fw.sort((a,b)=>(b.follow[me]||'').localeCompare(a.follow[me]||'')),SEEN).map(p=>personRow(p,(p.follow[me]||'')>(P.fseen||'')?'<em class="newb">mới</em>':ago(p.follow[me]))).join(''):'<div class="tempty">Chưa có ai theo dõi em. Chăm học, lên bậc cao là sẽ có nhiều bạn chú ý đó!</div>';
    if(nf){P.fseen=new Date().toISOString();save();syncMine()}}
  if(frTab==='search'){const q=plain(frQ),dang=q&&typeof timBanMay==='function'&&timBanMay(frQ,frK,()=>{if(frTab==='search'&&$('#friends').classList.contains('on'))friends()});let L=PLAYERS.filter(p=>p.id!==me&&(!frK||p.khoi===frK));
    if(q)L=L.filter(p=>plain(p.name).includes(q)||plain(p.nick||'').includes(q));else L=L.filter(p=>!isFollow(p.id)).sort((a,b)=>(b.khoi===ACC.khoi)-(a.khoi===ACC.khoi)||(b.xp||0)-(a.xp||0));
    body=`<div class="fsearch"><input class="name" id="fq" placeholder="Gõ tên hoặc nickname…" value="${esc(frQ)}" autocomplete="off"></div>
      <div class="seg sm">${['',...KHOI].map(k=>`<button data-fk="${k}" class="${k===frK?'on':''}">${k||'Tất cả'}</button>`).join('')}</div>
      <p class="tnote2">${q?(dang?"Đang tìm…":`${L.length} kết quả`):'Gợi ý cho em'}</p>${L.slice(0,40).map(p=>personRow(p)).join('')||'<div class="tempty">Không tìm thấy bạn nào.</div>'}`}
  $('#frBody').innerHTML=`<div class="shtabs">${tabs.map(([k,n])=>`<button data-ft="${k}" class="${k===frTab?'on':''}">${n}</button>`).join('')}</div>${body}`;
  $$('#frBody [data-ft]').forEach(b=>b.onclick=()=>{sfx.tap();frTab=b.dataset.ft;friends()});
  $$('#frBody [data-fk]').forEach(b=>b.onclick=()=>{sfx.tap();frK=b.dataset.fk;friends()});
  $$('#frBody [data-p]').forEach(b=>b.onclick=()=>{sfx.tap();profFrom='friends';profile(b.dataset.p)});
  $$('#frBody [data-f]').forEach(b=>b.onclick=()=>{toggleFollow(b.dataset.f);const y=$('#frBody').scrollTop;friends();$('#frBody').scrollTop=y});
  const fq=$('#fq');if(fq){let tm;fq.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{frQ=fq.value;friends();const n=$('#fq');n.focus();n.setSelectionRange(n.value.length,n.value.length)},250)}}}
/* đổi mật khẩu ngay trong app (bản artifact: kiểm tra trên máy) */
async function changePin(o,n){const a=ACCS.find(x=>x.id===ACC.id);if(!a)throw new Error('Không tìm thấy tài khoản');
  if(await hashPin(a.salt,o)!==a.ph)throw new Error('Mật khẩu hiện tại chưa đúng.');await DB.doc('accounts/'+a.id).update({ph:await hashPin(a.salt,n),reset:false,isDefault:false})}
function pinForm(){overlay(`<h2>Đổi mật khẩu</h2><form id="pf" class="form"><label>Mật khẩu hiện tại${pinInput('pO')}</label><label>Mật khẩu mới (4 chữ số)${pinInput('pN','')}</label><label>Nhập lại mật khẩu mới${pinInput('pN2','')}</label><div id="pE"></div>
    <button class="btn" type="submit">Lưu mật khẩu mới</button></form><button class="btn alt" id="pC">Hủy</button>`);
  $$('#panel .pin').forEach(i=>i.oninput=()=>{i.value=i.value.replace(/\D/g,'').slice(0,4)});$('#pC').onclick=closeOvl;
  $('#pf').onsubmit=async e=>{e.preventDefault();const o=$('#pO').value,n=$('#pN').value,n2=$('#pN2').value,E=m=>$('#pE').innerHTML=`<div class="err">${m}</div>`;
    if(!pinOk(o)||!pinOk(n))return E('Mật khẩu gồm đúng 4 chữ số.');if(n!==n2)return E('Hai lần nhập mật khẩu mới chưa khớp.');if(n==='0000')return E('Em chọn mật khẩu khác 0000 nhé.');if(n===o)return E('Mật khẩu mới phải khác mật khẩu cũ.');
    try{await changePin(o,n);closeOvl();sfx.ok();toast('Đã đổi mật khẩu. Lần sau em đăng nhập bằng mật khẩu mới.')}catch(err){E(esc(err.message))}}}

/* ---------- chơi ---------- */
let G=null,TM=null;
const cur=()=>G.twin||G.qs[G.k];
function inst(q,meta,rng){const x=instantiate(q,rng);return {...x,key:q.key,raw:q.params?q:null,...meta}}
function newG(mode,qs,extra){clearInterval(TM);$('#play').classList.remove('bd-choi');$('#play').classList.toggle('sang',mode==='man'); // trạm kĩ năng: nền sáng, câu hỏi nằm thẳng trên nền, chỉ phương án có ô (thầy chốt 10/12/2026) // câu hỏi trạm kĩ năng dùng LM Sans như Ôn tập, Thi đấu (thầy chốt 10/12/2026; client/head.html)
  if(qs.some(isQ2))loadQ2().catch(()=>{});
  G={mode,qs,k:0,hearts:mode==='man'?3:99,score:0,combo:0,miss:0,t0:Date.now(),twin:null,twinUsed:{},hu:0,over:false,...extra};
  $('#playTheory').hidden=true;
  $('#hearts').style.display=mode==='man'?'':'none';$('#modeLbl').style.display=mode==='man'?'none':'';$('#modeLbl').textContent=MODE[mode]||'';$('#timer').style.display=mode==='rank'?'':'none'}
function buildMan(t){const out=[],used=new Set();
  LESSON_PLAN.forEach((n,m)=>shuffle((t.levels[m]||{qs:[]}).qs).slice(0,n).forEach(q=>{out.push({q,m});used.add(q)}));
  const want=LESSON_PLAN.reduce((a,b)=>a+b,0),extra=[];for(let m=0;m<3;m++)((t.levels[m]||{}).qs||[]).forEach(q=>{if(!used.has(q))extra.push({q,m})});
  shuffle(extra).slice(0,Math.max(0,want-out.length)).forEach(x=>out.push(x));
  return out.sort((a,b)=>a.m-b.m)}
const lessonOf=t=>{const it=mapItems(t.khoi).find(x=>x.t===t||x.t&&x.t.id===t.id);return it&&it.L&&it.L.id?it.L:null};
// Trạm luyện chia 3 phần ngắn (thầy chốt 11/12/2026): Dễ, Vừa, Trộn nhanh; mỗi phần khoảng 2 phút (lib/latex.js chiaPhan).
// P.phan[key] = {d: số phần đã xong của lượt này, s: sao từng phần}. Phần cuối xong mới tính qua trạm (passLevel).
// Trạm có \mannho (micro learning, thầy chốt 11/12/2026): chia màn nhỏ (lib/latex.js chiaMan), trang bài ở client/duong-man.js. Đang thử: chỉ giáo viên.
const manCua=(t,i)=>{const tr=hasTram(t)?t.trams[i]:null;return tr&&tr.mans?chiaMan(tr):null};
const phanCua=(t,i)=>{const tr=hasTram(t)?t.trams[i]:null;return tr&&tr.luyen&&!tr.ruong&&!manCua(t,i)?chiaPhan(tr.qs):null};
const phanTiep=(t,i)=>{const r=P&&P.phan&&P.phan[key(t,i)];return r&&r.d>0&&r.d<3?r.d:0};
function startLevel(i=0,ph,mn){const t=curT,tr=hasTram(t)?t.trams[i]:null,MN=tr&&mn!=null?manCua(t,i):null,PH=tr&&!MN?phanCua(t,i):null;if(PH&&ph==null)ph=phanTiep(t,i);
  const items=tr?(MN?MN[mn].qs:PH?PH[ph]:tr.qs).map(q=>({q,m:0})):buildMan(t),L=lessonOf(t);
  if(!items.length)return msgBox('Bài trống','Bài này chưa có câu hỏi.');
  try{newG('man',items.map(x=>inst(x.q,{tid:t.id,level:x.m,title:t.title})),{t,i:tr?i:0,...(PH?{ph}:{}),...(MN?{man:mn,manN:MN.length,manTen:MN[mn].ten}:{})});
    // Trạm luyện (thầy chốt 10/12/2026): tim chỉ cho học sinh ngoài CLB; không đếm câu, không điểm, thưởng theo chuỗi đúng dài nhất
    if(tr&&tr.luyen){G.luyen=1;G.maxC=0;if(GV()||ACC&&ACC.clb)G.hearts=99}hud()}catch(e){return msgBox('Câu hỏi lỗi',esc(e.message))}
  show('play');$('#stage').innerHTML='';$('#dock').innerHTML='';
  // Trạm luyện (chỉ câu hỏi, thầy chốt 09/12/2026): câu theo thứ tự soạn, dễ → khó; không có nút học lại cùng Cherry.
  // Thầy chốt 10/12/2026: bấm Học là vào câu 1 luôn, bỏ màn giới thiệu có nút Bắt đầu; vẫn chờ tải trước xong (có hạn giờ).
  if(tr&&tr.luyen){const g=G;$('#stage').innerHTML='<p class="tt-cho" style="text-align:center;margin-top:30vh">Đang chuẩn bị…</p>';
    choNut(null,G.qs.map(({raw,...q})=>q)).catch(()=>{}).then(()=>{if(G===g&&!G.k&&$('#play').classList.contains('on'))renderQ()});return}
  if(tr){overlay(`<div class="lvlcard"><p style="margin:0">${baiTruoc(L)}Trạm ${i+1}/${t.trams.length}</p><div class="num">${i+1}</div><h2 style="font-size:26px">${esc(tr.name)}</h2>
    <p>${tr.luyen?`Dễ dần lên khó. Đúng liên tiếp càng dài, thưởng càng lớn!${G.hearts<50?'<br>3 tim, hết tim vẫn được hồi để làm tiếp.':''}`:`${items.length} câu chấm sao. Đúng hết được 3 sao.<br>3 tim, hết tim vẫn được hồi để làm tiếp.`}</p><button class="btn" id="go">Bắt đầu</button>${tr.luyen?'':`<button class="btn alt thbtn" id="th">${bookSVG} Học lại cùng Cherry</button>`}</div>`);
    $('#go').onclick=()=>{sfx.tap();closeOvl();renderQ()};$('#th')&&($('#th').onclick=()=>{sfx.tap();closeOvl();startTram(t,i)});choG();return}
  const cnt=[0,1,2].map(m=>items.filter(x=>x.m===m).length);
  overlay(`<div class="lvlcard"><p style="margin:0">${L&&L.ch?esc(chLab(L.ch)):esc(t.title)}</p><div class="num">${L?(L.lt?L.coin:L.num):'★'}</div><h2 style="font-size:26px">${esc(L?(L.title):t.title)}</h2>
    <p>${items.length} câu, khó dần: ${cnt[0]} nhận biết · ${cnt[1]} thông hiểu · ${cnt[2]} vận dụng<br>3 tim, hết tim vẫn được hồi để làm tiếp.</p><button class="btn" id="go">Bắt đầu</button>${hasTheory(t)?`<button class="btn alt thbtn" id="th">${bookSVG} Xem lý thuyết</button>`:''}</div>`);
  $('#go').onclick=()=>{sfx.tap();closeOvl();renderQ()};$('#th')&&($('#th').onclick=()=>{sfx.tap();openTheoryReview(t)});choG()}
// Tải trước (client/tai-truoc.js) đúng các câu sắp ra (đã sinh số): nút #go chờ tải xong, có hạn giờ, không khóa học sinh.
const choG=()=>choNut($('#go'),G.qs.map(({raw,...q})=>q));
function startReview(){const ix=qIndex(new Set(Object.keys(P.rev||{}))),used=new Set(),picks=[];
  for(const [k] of nbList(ix).sort((a,b)=>String(a[1].due).localeCompare(String(b[1].due)))){if(picks.length>=10)break;const x=pickTwin(k,ix,used);if(!x)continue;used.add(x.q.key);picks.push([k,x])}
  if(!picks.length)return msgBox('Làm lại câu sai','Chưa có câu sai nào làm lại được hôm nay.');
  let items;try{items=shuffle(picks.map(([k,{q,t,li}])=>inst(q,{tid:t.id,level:li,title:t.title,_of:k})))}catch(err){return msgBox('Câu hỏi lỗi',esc(err.message))}
  newG('so',items,{});hud();show('play');$('#stage').innerHTML='';$('#dock').innerHTML='';renderQ()}
function hud(){$('#progB').style.width=((G.mode==='rank'?G.qs.filter(rkDone).length:G.k)/G.qs.length*100)+'%';
  $('#hearts').innerHTML=G.hearts>50?'':[0,1,2].map(i=>heart.replace('<svg',`<svg class="${i<G.hearts?'':'lost'}"`)).join('');
  if(G.mode==='rank')qNav();else $('#qnum').textContent=G.luyen?(G.man!=null?G.manTen:G.ph!=null?`Phần ${G.ph+1}/3`:''):`Câu ${Math.min(G.k+1,G.qs.length)}/${G.qs.length}`;
  // Thi đấu: trong trận không lộ đúng/sai (điểm, chuỗi đúng chỉ hiện sau khi nộp bài)
  const RK=G.mode==='rank';$('#score').textContent=RK||G.luyen?'':G.score+' điểm';
  // trạm luyện: không có dòng chuỗi đúng thường trực, chỉ báo một lần trên phiếu khi đạt chuỗi 3/5/10 (thầy chốt 10/12/2026)
  $('#combo').textContent=G.luyen?'':!RK&&G.combo>=2?`Chuỗi đúng ×${G.combo}`:'';$('#play .meta').style.display=G.luyen&&G.ph==null&&G.man==null?'none':''}
/* Thi đấu (thầy dặn 03/12/2026): thanh số câu thay cho nút bỏ qua cũ. Ô vàng: đang làm; ô ✓: đã làm; ô trống: chưa làm, bấm để làm trước.
   Không lộ đúng/sai. G.qs[0..G.k-1] là các câu đã làm, G.qs[G.k] đang làm; chuyển câu = đưa câu được chọn lên vị trí G.k. */
function qNav(){G.qs.forEach((q,i)=>{if(!q._no)q._no=i+1});const left=G.qs.filter(q=>!rkDone(q)).length;
  $('#qnum').innerHTML=`<span class="qnav" role="group" aria-label="Chọn câu" style="grid-template-columns:repeat(${G.qs.length>10?Math.ceil(G.qs.length/2):G.qs.length},1fr)">${G.qs.map((q,i)=>{const st=i===G.k?'on':rkDone(q)?'xong':'chua';
    return `<button class="qn ${st}" data-qn="${i}"${st==='on'?' disabled':''} aria-label="Câu ${q._no}, ${st==='xong'?'đã trả lời':st==='on'?'đang làm':'chưa làm'}">${q._no}</button>`}).join('')}</span><span class="qleft">${left?`Còn ${left} câu chưa làm · bấm số để chuyển câu`:'Đã trả lời hết · xem lại rồi nộp bài'}</span>`;
  $$('#qnum [data-qn]').forEach(b=>b.onclick=()=>goQ(+b.dataset.qn))}
/* Thi đấu (thầy dặn 03/12/2026): chưa chấm khi chọn; đáp án từng câu giữ trong q._s, sửa được đến khi nộp bài, chấm cả bài lúc nộp (rkSubmit). */
const rkDone=q=>{const s=q._s;if(!s)return false;
  if(q.type==='ex')return s.sel!=null;if(q.type==='extf')return !!s.tf&&s.tf.every(x=>x!==null);if(q.type==='exfb')return !!s.typed;
  if(q.type==='exmatch')return !!s.L&&Object.keys(s.link).length>=s.L.length;
  return isQ2(q)&&q2Full(q,s.q2)};
function rkSave(){const q=G&&G.qs[G.k];if(!q||G.mode!=='rank'||G.done)return;q._s={opts:G.opts,sel:G.sel,tf:G.tf,typed:G.typed,L:G.L,R:G.R,link:G.link,q2:G.q2}}
function goQ(i){if(!G||G.mode!=='rank'||!G.started||G.done||G.over||i===G.k||i<0||i>=G.qs.length)return;sfx.tap();rkSave();pauseTimer();G.k=i;renderQ()}
// Nút dưới cùng: Câu tiếp theo (câu chưa làm kế tiếp); không còn câu nào khác chưa làm thì thành Nộp bài
function rkBar(){if(!G||G.mode!=='rank'||G.done)return;rkSave();let b=$('#rnx');
  if(!b){$('#dock').insertAdjacentHTML('beforeend','<div class="chk"><button class="btn" id="rnx"></button></div>');b=$('#rnx');b.onclick=rkNext}
  const sub=G.qs.every((q,i)=>i===G.k||rkDone(q));b.textContent=sub?'Nộp bài':'Câu tiếp theo';b.classList.toggle('nop',sub);hud()}
function rkNext(){if(G.done)return;sfx.tap();rkSave();const n=G.qs.length,nx=[...Array(n-1)].map((_,j)=>(G.k+1+j)%n).find(i=>!rkDone(G.qs[i]));
  if(nx==null)return rkAsk();pauseTimer();G.k=nx;renderQ()}
function rkAsk(){const m=G.qs.filter(q=>!rkDone(q)).length;
  overlay(`<h2>Nộp bài?</h2><p>${m?`Còn <b>${m} câu</b> chưa làm, tính là sai. `:''}Nộp rồi thì không sửa đáp án được nữa.</p><button class="btn" id="sb1">Nộp bài</button><button class="btn alt" id="sb2">Xem lại bài</button>`);
  $('#sb1').onclick=()=>{closeOvl();rkSubmit()};$('#sb2').onclick=closeOvl}
// Chấm một câu từ đáp án đã giữ; null: chưa làm
function rkGrade(q){if(!rkDone(q))return null;const s=q._s;
  if(q.type==='ex'){const o=s.opts[s.sel];return {ok:!!o.ok,frac:0,ans:o.t}}
  if(q.type==='extf')return {ok:q.items.every((it,i)=>s.tf[i]===it.ok),frac:0,ans:q.items.map((it,i)=>`${'abcdef'[i]}) ${s.tf[i]?'Đúng':'Sai'}`).join('; ')};
  if(q.type==='exfb')return {ok:q.ans.some(a=>same(s.typed,a)),frac:0,ans:s.typed};
  if(q.type==='exmatch')return {ok:s.L.every((x,l)=>s.link[l]!=null&&x.i===s.R[s.link[l]].i),frac:0,ans:s.L.map((x,l)=>x.t+' ⟶ '+(s.link[l]!=null?s.R[s.link[l]].t:'?')).join('; ')};
  const r=q2Score(q,s.q2);return {ok:r.ok===r.tot,frac:r.tot?r.ok/r.tot:0,ans:r.ans}}
// Nộp bài (bấm Nộp, hết giờ, hoặc Thoát): chấm lần lượt theo số câu; câu chưa làm tính sai, không trừ điểm
function rkSubmit(){if(!G||G.sent)return;G.sent=1;pauseTimer();clearInterval(TM);rkSave();G.done=true;G.log=[];G.miss=0;G.combo=0;
  G.qs.forEach(q=>{const g=rkGrade(q),lv=Math.min(3,q.level||0);G.frac=g?g.frac:0;
    if(!g){G.miss++;G.combo=0;G.log.push(rankLogOf(q,false,null));return}
    recordQ(q,g.ok);if(G.promo){if(g.ok&&(q.level||0)>=2)G.ok3++;if(!g.ok&&q.key)G.wk.push(q.key)}let pts;
    if(g.ok){G.combo++;P.stats.maxCombo=Math.max(P.stats.maxCombo,G.combo);qev('chuoi5',G.combo,true);pts=RANK_PTS[lv]}
    else{G.combo=0;G.miss++;pts=G.frac>0?Math.round(RANK_PTS[lv]*G.frac):-wrongPenalty(RANK_PTS[lv])}
    G.score+=pts;G.log.push(rankLogOf(q,g.ok,g.ans))});
  G.k=G.qs.length;G.over=true;$('#dock').innerHTML='';checkAch();finish()}
function isSaved(q){return Object.values(P.saved||{}).some(s=>s.k===q.key&&s.q.stem===q.stem)}
function toggleSave(q,btn){const ex=Object.entries(P.saved||{}).find(([,s])=>s.k===q.key&&s.q.stem===q.stem);
  if(ex)delete P.saved[ex[0]];else{if(Object.keys(P.saved).length>=60)return toast('Đã lưu tối đa 60 câu. Em bỏ bớt câu cũ nhé.');
    const {raw,...q2}=q;P.saved[(q.key||'q')+'-'+Date.now().toString(36)]={k:q.key,title:q.title||(G.t&&G.t.title)||'',q:q2,at:new Date().toISOString()};toast(`${bookmark(true)}<span>Đã lưu câu hỏi và lời giải vào <b>Làm lại câu sai › Đã lưu</b></span>`)}
  save();syncMine();if(btn)btn.innerHTML=bookmark(isSaved(q))+(btn.dataset.lbl?' '+(isSaved(q)?'Đã lưu':'Lưu câu này'):'')}
// Hình trong đề tự co giãn theo chỗ trống còn lại của màn (thầy chốt 10/12/2026): rộng tới hết cột đề, cao tới hết phần màn còn trống (ít nhất 30% màn), không phóng quá 3 lần cỡ gốc. Dùng chung Trạm, Ôn tập, Thi đấu.
function qFit(){const st=$('#stage'),c=$('#qc'),sm=c&&c.querySelector('.stem');if(!sm||!G||G.done||!st.clientHeight)return;const fw=c.querySelector('.cbfig')||sm,ims=[...c.querySelectorAll('img.fig')].filter(i=>i.naturalWidth);if(!ims.length)return;
  // hình từng bước: các khung chồng lên nhau trong một ô (.hb-pic), tính là một hình
  const U=new Map;ims.forEach(i=>{const k=i.closest('.hb-pic')||i;U.has(k)||U.set(k,[]);U.get(k).push(i)});
  const cs=getComputedStyle(st),cc=getComputedStyle(c),n=parseFloat,qd=c.querySelector('.qday'),used=c.offsetHeight-(qd?Math.max(0,qd.offsetHeight-12):0)+n(cc.marginTop)+n(cc.marginBottom)-[...U.values()].reduce((s,a)=>s+Math.max(...a.map(i=>i.offsetHeight)),0);
  const room=Math.max(st.clientHeight-n(cs.paddingTop)-n(cs.paddingBottom)-used-6,st.clientHeight*.3)/U.size;
  U.forEach((a,k)=>a.forEach(i=>{const w=i.naturalWidth,h=i.naturalHeight,hb=k!==i?16:0;i.style.width=Math.max(40,Math.floor(Math.min(fw.clientWidth-hb,w*3,(room-(hb?26:0))*w/h)))+'px'}))}
// trạm luyện bóng chat: đưa hình trong đề ra ngoài bóng (.cbfig), bỏ dòng trống còn lại ở đầu/cuối câu lệnh
function cbTach(){const fg=$('#qc .cbfig'),sm=$('#qc .stem');sm.querySelectorAll('.hb,img.fig,.figmiss').forEach(e=>{if(!e.parentNode.closest('.hb'))fg.appendChild(e)});
  sm.querySelectorAll('br').forEach(b=>{if(!b.nextSibling||!b.previousSibling||b.nextSibling.nodeName==='BR')b.replaceWith()});if(!fg.children.length)fg.replaceWith()}
// Hình trong lời giải (phiếu sau khi trả lời), Xem lại, Làm lại câu sai, câu đã lưu (thầy chốt 11/12/2026): giãn tới hết cột chữ, không quá 3 lần cỡ gốc, cao không quá 45% màn (phiếu lời giải 32%, để còn thấy đề).
function figFit(i,again){const w=i.naturalWidth,h=i.naturalHeight,hb=i.closest('.hb-pic');if(!w||!h)return;const cw=(hb||i.parentElement).clientWidth-(hb?16:0);
  if(cw<=0){again||setTimeout(()=>figFit(i,1),300);return}i.style.width=Math.max(40,Math.floor(Math.min(cw,w*3,innerHeight*(i.closest('#sheet')?.32:.45)*w/h)))+'px'}
function figFitIn(el){el.querySelectorAll('img.fig').forEach(i=>i.complete?figFit(i):i.addEventListener('load',()=>figFit(i),{once:true}))}
if(window.MutationObserver)['#sheet','#redoBody','#panel'].forEach(s=>{const e=$(s);e&&new MutationObserver(()=>figFitIn(e)).observe(e,{childList:true,subtree:true})});
addEventListener('resize',()=>{clearTimeout(figFit.t);figFit.t=setTimeout(()=>['#sheet','#redoBody','#panel'].forEach(s=>{const e=$(s);e&&figFitIn(e)}),150)});
function qFitAll(){qFit();$$('#qc img.fig').forEach(i=>i.complete||i.addEventListener('load',qFit,{once:true}))}
addEventListener('resize',()=>{clearTimeout(qFit.t);qFit.t=setTimeout(qFit,120)});
function renderQ(){if(isQ2(cur())&&!window.__q2OK)return void loadQ2().then(renderQ,e=>msgBox('Chưa tải được câu hỏi',esc(e.message)+'. Em kiểm tra mạng rồi thử lại nhé.'));hud();const q=cur();const st=$('#stage');$('#dock').innerHTML='';st.style.paddingBottom='';$('#play').classList.remove('phieu');st.scrollTop=0;G.done=false;G.hu=0;G.ansTxt=null;G.frac=0;
  const reviewTopic=G.mode==='man'?G.t:['so','one'].includes(G.mode)?TOPICS.find(t=>t.id===q.tid):null;
  const reviewButton=$('#playTheory');reviewButton.hidden=!hasTheory(reviewTopic);
  reviewButton.onclick=reviewButton.hidden?null:()=>{sfx.tap();openTheoryReview(reviewTopic)};
  const nh=['man','so','one'].includes(G.mode)&&q.hints?q.hints.length:0;
  const RK=G.mode==='rank',SV=RK&&q._s,MN=G.mode==='man',saveBtn=RK||MN?'':`<button class="savebtn" id="saveB" aria-label="Lưu câu hỏi">${bookmark(isSaved(q))}</button>`;
  // trạm kĩ năng (MN): bỏ ô câu hỏi và nhãn loại câu; lưu câu chỉ có trên phiếu sau khi chọn đáp án ("Lưu câu này") (thầy chốt 10/12/2026)
  // Thầy mở cho học sinh 11/12/2026 (chốt kiểu 10/12): trạm luyện như màn theo bước: Cherry + bóng chat cố định phía trên, trong bóng chỉ câu lệnh,
  // hình đặt ngoài bóng, trọn bề ngang (.cbtalk, .cbfig ở client/tram.css)
  const BC=MN&&G.luyen;$('#play').classList.toggle('bong',!!BC);
  let h=`<div class="card qtay${G.twin?' twin':''}${MN?' tron':''}" id="qc"><div class="ctop">${MN&&!G.twin?'':`<span class="tag">${G.twin?'Câu tương tự':TYPE[q.type]}</span>`}${G.mode!=='man'?`<span class="tag tt">${esc(q.title)}</span>`:''}${G.mode==='so'&&q._of&&q.key!==q._of?'<span class="tag tt">Câu mới cùng bài</span>':''}${RK&&q._lai?`<span class="tag tt lai">${q._lai===2?'Câu tương tự câu đã sai':'Làm lại'}</span>`:''}${RK&&q._lap?'<span class="tag tt">Ôn, không tính điểm</span>':''}
    ${nh?`<button class="hintbtn" id="hintB">Gợi ý (${nh})${G.mode==='man'?' · −30 điểm':''}</button>`:''}${GV()&&q.tid?`<button class="savebtn" id="editB" aria-label="Sửa câu này">✎</button>`:''}${saveBtn}</div>
    ${BC?`<div class="cbtalk"><img class="cbface" src="${CHERRY_IMG[['suy-nghi','chi-tay','hoi-hop','y-tuong'][G.k%4]]}" alt=""><div class="cbub">`:''}<div class="stem">${tex(noiCT(q.stem))}</div>${BC?'</div></div><div class="cbfig"></div>':''}<div class="hints" id="hintsBox" style="display:none"></div><i class="qday"></i>`;
  if(q.type==='ex'){G.opts=SV?SV.opts:shuffle(q.opts);h+=`<div class="opts">${G.opts.map((o,i)=>`<button class="opt" data-i="${i}" style="animation-delay:${.08*i+.1}s"><span class="k">${'ABCDEF'[i]}</span><span class="ot">${tex(o.t)}</span></button>`).join('')}</div>`}
  if(q.type==='extf'){G.tf=SV?SV.tf:q.items.map(()=>null);h+=`<div class="tf">${q.items.map((it,i)=>`<div class="tfrow" style="animation-delay:${.07*i}s"><div class="lbl"><b>${'abcdef'[i]})</b> ${tex(it.t)}</div><div class="tfb"><button class="t" data-i="${i}" data-v="1">Đ</button><button class="f" data-i="${i}" data-v="0">S</button></div></div>`).join('')}</div>`}
  if(q.type==='exfb'){G.typed=SV&&SV.typed||'';h+=`<div class="ansbox" id="ab">${esc(G.typed)}</div>`}
  if(q.type==='exmatch'){G.L=SV?SV.L:q.pairs.map((p,i)=>({t:p[0],i}));G.R=SV?SV.R:shuffle(q.pairs.map((p,i)=>({t:p[1],i})));G.link=SV?SV.link:{};G.sel=null;const wide=q.pairs.some(p=>p[0].length>18||p[1].length>18);
    h+=`<div class="mgrid${wide?' stack':''}"><div class="mcol">${G.L.map((x,j)=>`<button class="mi" data-s="L" data-j="${j}" style="animation-delay:${.07*j}s"><span class="tx">${tex(x.t)}</span></button>`).join('')}</div>
     <div class="mcol">${G.R.map((x,j)=>`<button class="mi" data-s="R" data-j="${j}" style="animation-delay:${.07*j+.1}s"><span class="tx">${tex(x.t)}</span></button>`).join('')}</div></div>
     <div class="hint">Chạm một ô bên trái, rồi chạm ô bên phải để nối; cặp đã nối cùng màu. Chạm lại để bỏ nối.</div>`}
  if(isQ2(q))h+=`<div id="q2a"></div>`;
  st.innerHTML=h+'</div>';if(BC)cbTach();if(window.ngheQ)ngheQ(q,G.qs);
  // Câu chỉ hiện khi công thức đã vẽ (12/12/2026): đã vẽ trước thì gần như tức thì; chưa có thì chờ, quá 2,5 giây mới hiện chữ thô
  st._ts=typeset(st);ctCho(st,st._ts);if(isQ2(q)){if(SV&&SV.q2)G.q2=SV.q2;else q2Init(q);q2Draw()}
  $('#editB')&&($('#editB').onclick=()=>{const t=TOPICS.find(x=>x.id===q.tid);if(!t)return;const bs=qBlocks(t.raw),b=bs.findIndex(x=>!x.man&&parseOne(x.raw).q?.key===q.key);if(b<0)return toast('Không tìm thấy câu này trong chủ đề (có thể đã được sửa).');editQ(t,b)});
  $('#saveB')&&($('#saveB').onclick=e=>{sfx.tap();toggleSave(q,e.currentTarget)});
  if(nh)$('#hintB').onclick=()=>{if(G.done)return;sfx.tap();G.hu=Math.min(G.hu+1,nh);G.htot=(G.htot||0)+1;const box=$('#hintsBox');box.style.display='';
    box.innerHTML=q.hints.slice(0,G.hu).map((x,i)=>`<div><b>Gợi ý ${i+1}.</b> ${tex(x)}</div>`).join('');typeset(box);
    const left=nh-G.hu;if(left)$('#hintB').textContent=`Gợi ý (${left})${G.mode==='man'?' · −30 điểm':''}`;else $('#hintB').remove()};
  // Chạm đáp án chỉ để chọn (đổi được), bấm Kiểm tra mới chấm (thầy chốt 30/11/2026: tránh bấm nhầm), cả Thi đấu.
  // Trạm kĩ năng (mode 'man', thầy chốt 10/12/2026): làm xong là chấm luôn, không có nút Kiểm tra (CN = chấm ngay)
  const CN=G.mode==='man';
  if(q.type==='ex'){G.sel=SV?SV.sel:null;const paint=()=>$$('#stage .opt').forEach((x,i)=>{x.classList.toggle('sel',i===G.sel);x.setAttribute('aria-pressed',String(i===G.sel))});paint();
    $$('#stage .opt').forEach(b=>b.onclick=()=>{if(G.done)return;sfx.tap();G.sel=+b.dataset.i;paint();if(RK)return rkBar();if(CN)return setTimeout(()=>answerMC(b),250);$('#ochk').disabled=false});
    if(!RK&&!CN){$('#dock').innerHTML=`<div class="chk"><button class="btn" id="ochk" disabled>Kiểm tra</button></div>`;
    $('#ochk').onclick=()=>{if(G.done||G.sel==null)return;answerMC($$('#stage .opt')[G.sel])}}}
  if(q.type==='extf'){$$('#stage .tfb button').forEach(b=>{const i=+b.dataset.i;if(G.tf[i]!==null&&(b.dataset.v==='1')===G.tf[i])b.classList.add('on');
      b.onclick=()=>{if(G.done)return;sfx.tap();G.tf[i]=b.dataset.v==='1';
      b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));if(RK)return rkBar();if(CN){if(!G.tf.some(x=>x===null))setTimeout(()=>G.done||checkTF(),300);return}$('#tchk').disabled=G.tf.some(x=>x===null)}});
    if(!RK&&!CN){$('#dock').innerHTML=`<div class="chk"><button class="btn" id="tchk" disabled>Kiểm tra</button></div>`;$('#tchk').onclick=checkTF}}
  if(q.type==='exfb'){$('#dock').innerHTML=`<div class="pad">${['7','8','9','⌫','4','5','6','−','1','2','3','/','0',','].concat(RK?[]:['OK']).map(k=>`<button data-k="${k}" class="${k==='OK'?'go':''}">${k==='OK'?'Kiểm tra':k}</button>`).join('')}</div>`;
    $$('#dock button').forEach(b=>b.onclick=()=>keyIn(b.dataset.k))}
  if(q.type==='exmatch'){$$('#stage .mi').forEach(b=>b.onclick=()=>tapMatch(b));if(SV)paintMatch();
    if(!RK&&!CN){$('#dock').innerHTML=`<div class="chk"><button class="btn" id="mchk" disabled>Kiểm tra</button></div>`;$('#mchk').onclick=checkMatch}}
  if(RK){rkBar();startTimer(q)}
  qFitAll();const ts=st._ts;ts&&ts.then&&ts.then(qFit)}
/* Thi đấu: một đồng hồ cho cả trận (tổng thời gian chuẩn của các câu); đồng hồ dừng khi đọc lời giải. */
const qLim=q=>(RANK_TIME[Math.min(3,q.level||0)]+(q.type==='exmatch'||q.type==='extf'?15:0)+(q.type==='exsd'?SD_SLOT_S*q2Slots(q):q.type==='exsx'?SX_EXTRA_S:0))*1000;
const fmtT=ms=>{const s=Math.ceil(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const timeLeft=()=>Math.max(0,G.tot-G.used-(G.qt0?Date.now()-G.qt0:0));
function pauseTimer(){clearInterval(TM);if(G&&G.qt0){G.used+=Date.now()-G.qt0;G.qt0=0}}
function startTimer(q){clearInterval(TM);G.qt0=Date.now();
  const tick=()=>{const left=timeLeft();$('#timerB').style.width=(left/G.tot*100)+'%';$('#timer').classList.toggle('low',left<30000);$('#modeLbl').textContent=fmtT(left);
    if(left<=0&&!G.done){clearInterval(TM);if(G.mode==='rank'){G.timeUp=true;return rkSubmit()}G.done=true;G.timeUp=true;G.ansTxt='(hết giờ, chưa trả lời)';$('#qc').classList.add('lock');
      result(false,null,'',true)}};tick();TM=setInterval(tick,200)}
const whyBox=xs=>xs.length?`<div class="loi"><b>Vì sao chưa đúng?</b>${xs.map(x=>`<div>${x}</div>`).join('')}</div>`:'';
function answerMC(b){if(G.done)return;G.done=true;const o=G.opts[+b.dataset.i];G.ansTxt=o.t;$('#qc').classList.add('lock');
  const okI=G.opts.findIndex(x=>x.ok),all=$$('#qc .opt');all.forEach(x=>x.classList.remove('sel'));if(G.mode==='rank')b.classList.add('pick');else{all[okI].classList.add('ok');
  if(!o.ok)b.classList.add('no');all.forEach((x,i)=>{if(i!==okI&&x!==b)x.classList.add('dim')})}result(o.ok,b,o.ok?'':whyBox(o.why?[tex(o.why)]:[])+`Đáp án đúng: <b>${'ABCDEF'[okI]}</b>. ${tex(G.opts[okI].t)}`)}
function checkTF(){G.done=true;const q=cur();$('#qc').classList.add('lock');const rows=$$('#qc .tfrow');let all=true;
  q.items.forEach((it,i)=>{const ok=G.tf[i]===it.ok;all=all&&ok;if(G.mode!=='rank')rows[i].classList.add(ok?'ok':'no')});G.ansTxt=q.items.map((it,i)=>`${'abcdef'[i]}) ${G.tf[i]?'Đúng':'Sai'}`).join('; ');
  const ws=q.items.map((it,i)=>G.tf[i]!==it.ok&&it.why?`<b>${'abcdef'[i]})</b> ${tex(it.why)}`:'').filter(Boolean);
  result(all,$('#tchk'),all?'':whyBox(ws)+'Đáp án đúng: '+q.items.map((it,i)=>`<b>${'abcdef'[i]}) ${it.ok?'Đúng':'Sai'}</b>`).join(' &nbsp; '))}
const norm=s=>s.replace(/\s/g,'').replace(/−/g,'-').replace(/,/g,'.');
function val(s){s=norm(s);if(/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(s)){const [a,b]=s.split('/').map(Number);return b?a/b:NaN}return /^-?\d*\.?\d+$/.test(s)?Number(s):NaN}
function same(a,b){const x=val(a),y=val(b);return !isNaN(x)&&!isNaN(y)?Math.abs(x-y)<1e-9:norm(a)===norm(b)}
function keyIn(k){const ab=$('#ab');if(!ab||G.done)return;sfx.tap();
  if(k==='OK'){if(!G.typed)return;G.done=true;G.ansTxt=G.typed;const q=cur();const ok=q.ans.some(a=>same(G.typed,a));if(G.mode!=='rank')ab.classList.add(ok?'ok':'no');
    const tr=!ok&&(q.traps||[]).find(x=>same(G.typed,x.a));
    result(ok,ab,ok?'':whyBox(tr?[tex(tr.why)]:[])+`Đáp số đúng: <b>${tex(q.ans[0])}</b>`);return}
  if(k==='⌫')G.typed=G.typed.slice(0,-1);else if(G.typed.length<12)G.typed+=k;ab.textContent=G.typed;if(G.mode==='rank')rkBar()}
function tapMatch(b){if(G.done)return;sfx.tap();const s=b.dataset.s,j=+b.dataset.j;
  if(s==='L'){if(G.link[j]!=null){delete G.link[j];G.sel=null}else G.sel=G.sel===j?null:j}
  else{const owner=Object.keys(G.link).find(k=>G.link[k]===j);if(owner!=null)delete G.link[owner];else if(G.sel!=null){G.link[G.sel]=j;G.sel=null}}
  paintMatch();const xong=Object.keys(G.link).length>=G.L.length;if(G.mode==='rank')rkBar();else if(G.mode==='man'){if(xong)setTimeout(()=>G.done||checkMatch(),300)}else $('#mchk').disabled=!xong}
function paintMatch(){const it=$$('#stage .mi');it.forEach(e=>{e.classList.remove('sel');e.style.background='';e.style.boxShadow=''});
  const L=it.filter(e=>e.dataset.s==='L'),R=it.filter(e=>e.dataset.s==='R');
  if(G.sel!=null)L[G.sel].classList.add('sel');
  Object.keys(G.link).map(Number).sort((a,b)=>a-b).forEach((l,n)=>{const [bg,bd]=MPC[n%MPC.length];[L[l],R[G.link[l]]].forEach(e=>{e.style.background=bg;e.style.boxShadow=`0 4px 0 ${bd}55,inset 0 0 0 3px ${bd}`})})}
function checkMatch(){G.done=true;G.ansTxt=G.L.map((x,l)=>x.t+' ⟶ '+(G.link[l]!=null?G.R[G.link[l]].t:'?')).join('; ');$('#qc').classList.add('lock');const it=$$('#stage .mi');const L=it.filter(e=>e.dataset.s==='L'),R=it.filter(e=>e.dataset.s==='R');let all=true;
  Object.entries(G.link).forEach(([l,r])=>{const ok=G.L[l].i===G.R[r].i;all=all&&ok;if(G.mode!=='rank')[L[l],R[r]].forEach(e=>{e.style.boxShadow='';e.classList.add(ok?'ok':'no')})});
  result(all,$('#mchk'),all?'':'Cách nối đúng:'+G.L.map((x,i)=>`<div class="va"><span class="mdot" style="background:${MPC[i%MPC.length][1]}"></span>${tex(x.t)} ⟶ ${tex(G.R.find(y=>y.i===x.i).t)}</div>`).join(''))}

/* Dạng kéo/chạm thẻ (sắp xếp, sơ đồ, phân loại, tìm dòng sai, điền thẻ, nhiều ô, ước lượng): mã ở client/q2.js, tách ra public/q2.js,
   tải khi sắp gặp câu dạng này (newG tải sẵn, renderQ chờ nếu chưa xong). Thi đấu: giây cộng thêm mỗi ô sơ đồ / mỗi câu sắp xếp. */
const SD_SLOT_S=20,SX_EXTRA_S=20,Q2_T=new Set(['exsx','exsd','expl','exld','exloi','exdien','exfbs','exuoc']),isQ2=q=>!!q&&Q2_T.has(q.type);
const q2Slots=q=>q.type==='exsd'?q.hid.length+q.hidc.length:q.type==='exsx'?q.steps.length:1;
let Q2_P=null;
function loadQ2(){if(window.__q2OK)return Promise.resolve();
  return Q2_P||(Q2_P=fetch('/q2.js?v=@@Q2V@@').then(r=>{if(!r.ok)throw new Error('Chưa tải được câu hỏi');return r.text()}).then(src=>{eval(src+'\n//# sourceURL=q2.js')}).catch(e=>{Q2_P=null;throw e}))}
@@Q2@@
// Ghi nhận: lịch ôn / câu sai / thống kê / XP
// Thi đấu: không ghi vào lịch ôn / Câu sai (câu sai Thi đấu không vào Làm lại câu sai).
// Làm lại câu sai: q._of là câu sai gốc, q là câu thay thế; kết quả ghi cho câu gốc (đúng 1 lần là ra khỏi Câu sai).
/* Elo ngầm (lib/elo.js, chỉ giáo viên xem): ghi lần làm ĐẦU mỗi câu ở Hành trình, Thi đấu, Ôn tập, Bài tập cuối chương; gửi kèm lần lưu (pushMine).
   m: mức 1–4 (q.level đếm từ 0); câu trạm, cuối chương không gắn mức thì gửi 0. */
const LAM_MODE={man:1,rank:1,de:1,cc:1},LAM_GUI=100,LAMK=id=>'ltt:lam:'+id;let LAMN=0;
function lamAdd(q,ok){if(!ACC||ACC.teacher||!/^[0-9a-f]{16}$/.test(q.key||''))return;const L=store.get(LAMK(ACC.id),[]),f=Math.min(1,Math.max(0,G.frac||0));
  L.push({i:Date.now().toString(36)+(LAMN++),k:q.key,t:q.tid||'',m:G.mode==='cc'||(G.t&&typeof hasTram==='function'&&hasTram(G.t))?0:(q.level||0)+1,y:q.type||'',s:ok?1:Math.round(100*f)/100,g:q.type==='ex'&&q.opts&&q.opts.length>1?Math.round(100/q.opts.length)/100:0});
  store.set(LAMK(ACC.id),L.slice(-300))}
function recordQ(q,ok){if(!q.key)return;const today=vnDay();if(!P.wst[q.key]&&LAM_MODE[G.mode]&&!G.twin)lamAdd(q,ok);
  if(G.mode==='so'&&q._of){const o=P.rev[q._of];if(o&&o.in_notebook){const r=redoResult(o,ok,today);if(!r.in_notebook){P.stats.cleared++;addCV(CV.sua,1);ltEv('sua')}P.rev[q._of]=r}}
  else if(G.mode!=='rank'){const prev=P.rev[q.key],nx=nextReview(prev||null,ok,today);if(nx)P.rev[q.key]={...nx,tid:q.tid,level:q.level}}
  const w=P.wst[q.key]||{n:0,w:0,tid:q.tid},lai=w.dd===today;w.n++;if(!ok)w.w++;w.d=today;if(ok)w.dd=today;P.wst[q.key]=w;
  // Điểm chăm chỉ (XP, thầy chốt 11/12/2026): một câu chỉ tính lần đúng đầu trong ngày; Thi đấu câu lâu hơn nên 2× điểm câu (20–60)
  if(ok){P.stats.correct++;if(!lai)addXP(G.mode==='rank'?2*RANK_PTS[Math.min(3,q.level||0)]:10);if(!(G.mode==='man'&&G.t&&(P.best[key(G.t,G.i)]||0)>=3))wkE().c++; /* thử thách khối: không đếm làm lại bài đã 3★ */qev('dung10');if(G.mode==='so')qev('sua3')}save();syncMine()}
function bumpStreak(){const nx=nextStreak(P.st||{},vnDay());if(!nx)return null;const {shieldUsed,...p}=nx;P.st=p;nx.cv=addCV(cvChuoi(nx.streak));save();syncMine();return nx}
// Phiếu nhận xét không che phương án (thầy góp ý 11/12/2026): chừa dưới màn câu hỏi đúng chiều cao phiếu, cuộn cho phương án (đã tô đúng/sai) nằm ngay trên phiếu
function phieuNe(){const sh=$('#sheet'),st=$('#stage'),c=$('#qc');if(!sh.classList.contains('on')||!c||!st.contains(c))return;$('#play').classList.add('phieu');const s=st.getBoundingClientRect(),day=$('#play').getBoundingClientRect().bottom-sh.offsetHeight-8;st.style.paddingBottom=Math.max(0,s.bottom-day)+'px';
  const a=c.querySelector('.qday')?.nextElementSibling||c.lastElementChild,r=a.getBoundingClientRect();
  st.scrollTop+=r.height>day-s.top?r.top-s.top:Math.max(0,r.bottom-day)}
function sheetOpen(ok,title,why,q,btns){const sh=$('#sheet');sh.className='sheet '+(ok?'ok':'no');
  // Trạm luyện (thầy chốt 10/12/2026): Cherry bạn đồng hành nói một câu ngắn, không giảng bài
  const cb=G&&G.luyen?cherrySVG(!ok?'dong-vien':G.combo>=3&&[3,5,10].includes(G.combo)?'an-mung':'khen'):'';
  sh.innerHTML=`<div class="sbody">${cb?`<div class="chb">${cb}<h2>${title}</h2></div>`:`<h2>${title}</h2>`}${why?`<div class="why">${why}</div>`:''}${q.sol?`<div class="sol"><b>Lời giải.</b> ${tex(q.sol)}</div>`:''}</div>
    <div class="sbtns"><div class="srow"><button class="btn alt sv" id="svB" data-lbl="1">${bookmark(isSaved(q))} ${isSaved(q)?'Đã lưu':'Lưu câu này'}</button>${canReport(q)?repBtn(q):''}</div>${btns}</div>`;
  const ts=typeset(sh);requestAnimationFrame(()=>{sh.classList.add('on');phieuNe()});ts&&ts.then&&ts.then(phieuNe);setTimeout(phieuNe,400);$('#svB').onclick=e=>{sfx.tap();toggleSave(q,e.currentTarget)};
  $('#rpB')&&($('#rpB').onclick=e=>reportQ(q,e.currentTarget,{ok,ans:G.ansTxt}));return sh}
/* ---------- báo lỗi câu hỏi (học sinh) ---------- */
const MYREP=new Set();
const REPK={de:'Đề bài sai',dapan:'Đáp án hoặc lời giải sai',khac:'Lỗi khác (hình, chữ, …)'};
const flagSVG='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 21V4m0 0h11l-2 4 2 4H5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const canReport=q=>!GV()&&q&&q.key&&q.tid&&typeof api==='function';
const repBtn=(q,id='rpB')=>`<button class="btn alt sv rpb${MYREP.has(q.key)?' sent':''}" id="${id}" data-k="${esc(q.key)}">${flagSVG} ${MYREP.has(q.key)?'Đã báo lỗi':'Báo lỗi'}</button>`;
function reportQ(q,btn,extra){sfx.tap();let kind='';
  overlay(`<h2>Báo lỗi câu hỏi</h2><p>Em thấy câu này sai ở đâu? Thầy sẽ kiểm tra và sửa lại.</p>${MYREP.has(q.key)?'<p class="tnote">Em đã báo câu này rồi. Gửi lại sẽ cập nhật lý do và ghi chú.</p>':''}
    <div class="rpk">${Object.entries(REPK).map(([k,v])=>`<button data-rk="${k}">${v}</button>`).join('')}</div>
    <textarea class="name ta" id="rpN" maxlength="300" placeholder="Em ghi thêm vì sao (không bắt buộc). Ví dụ: đáp số đúng phải là 12"></textarea>
    <div class="err" id="rpE" style="display:none"></div><button class="btn" id="rpS" disabled>Gửi cho thầy</button><button class="btn alt" id="rpC">Huỷ</button>`);
  $$('#panel [data-rk]').forEach(b=>b.onclick=()=>{sfx.tap();kind=b.dataset.rk;$$('#panel [data-rk]').forEach(x=>x.classList.toggle('on',x===b));$('#rpS').disabled=false});
  $('#rpC').onclick=closeOvl;
  $('#rpS').onclick=async()=>{const s=$('#rpS');if(!kind||s.disabled)return;s.disabled=true;s.textContent='Đang gửi…';
    const {raw,...q2}=q,snap={type:q2.type,stem:q2.stem,opts:q2.opts,items:q2.items,ans:q2.ans,traps:q2.traps,pairs:q2.pairs,hints:q2.hints,sol:q2.sol,level:q2.level,title:q2.title,...(extra||{})};
    try{await DB.collection('reports').doc().set({tid:q.tid,qkey:q.key,kind,note:$('#rpN').value,snap});MYREP.add(q.key);closeOvl();sfx.ok();toast('Đã gửi cho thầy. Cảm ơn em!');
      if(btn){btn.classList.add('sent');btn.innerHTML=flagSVG+' Đã báo lỗi'}}
    catch(e){s.disabled=false;s.textContent='Gửi cho thầy';const er=$('#rpE');er.style.display='';er.textContent=e.message||'Chưa gửi được, em thử lại.'}}}
function result(ok,el,why,timeout){if(G.mode==='rank')pauseTimer();else clearInterval(TM);const q=cur();recordQ(q,ok);
  if(G.promo){if(ok&&(q.level||0)>=2)G.ok3++;if(!ok&&q.key)G.wk.push(q.key)}
  if(G.mode==='rank')return rankAnswered(q,ok,timeout);
  if(G.twin){const healed=ok&&G.mode==='man'&&G.hearts<3;if(healed)G.hearts++;hud();const bd=G.mode==='man';ok?(bd?sfx.dung():sfx.ok(),confetti(40,.45)):bd?sfx.sai():sfx.no();$('#dock').innerHTML='';
    const sh=sheetOpen(ok,ok?(healed?'Đúng rồi! Hồi 1 tim':'Đúng rồi!'):'Chưa đúng rồi',why,q,`<button class="btn ${ok?'':'co'}" id="nx">${G.over?'Xem kết quả':'Câu tiếp theo'}</button>`);
    $('#nx').onclick=()=>{sfx.tap();sh.classList.remove('on');G.twin=null;G.over?finish():renderQ()};return}
  let pts=0;
  if(ok){G.combo++;P.stats.maxCombo=Math.max(P.stats.maxCombo,G.combo);qev('chuoi5',G.combo,true);
    if(G.mode==='rank')pts=RANK_PTS[Math.min(3,q.level||0)];
    else pts=G.mode==='man'?Math.max(40,100+20*Math.min(G.combo-1,5)-30*G.hu):100;
    G.score+=pts;if(G.luyen)G.maxC=Math.max(G.maxC,G.combo);G.mode==='man'?sfx.dung():sfx.ok();confetti(50,.45);if(el&&!G.luyen)floatText('+'+pts,el)}
  else{// Thi đấu, câu sắp xếp / sơ đồ đúng một phần: được điểm theo tỉ lệ dòng/ô đúng
    if(G.mode==='rank'&&G.frac>0){pts=Math.round(RANK_PTS[Math.min(3,q.level||0)]*G.frac);G.score+=pts;if(pts&&el)floatText('+'+pts,el)}
    else if(G.mode==='rank'&&!timeout){pts=-wrongPenalty(RANK_PTS[Math.min(3,q.level||0)]);G.score+=pts;if(el)floatText(String(pts).replace('-','−'),el)}
    G.combo=0;G.miss++;if(G.mode==='man'&&G.hearts<50)G.hearts--;G.mode==='man'?sfx.sai():sfx.no();navigator.vibrate&&navigator.vibrate(120)}
  q._ok=ok; // đúng/sai từng câu (Bài tập cuối chương chấm theo từng bài, client/cuoi-chuong.js)
  $('#dock').innerHTML='';const wi=G.k;G.k++;if(G.timeUp){G.miss+=G.qs.length-G.k;G.k=G.qs.length}hud();checkAch();
  const out=!ok&&G.hearts<=0;G.needRevive=out;G.over=G.k>=G.qs.length;if(out){const fk=key(G.t,G.i);P.fails[fk]=(P.fails[fk]||0)+1;save()}
  const canTwin=!ok&&!G.over&&G.mode==='man'&&q.raw&&!G.twinUsed[wi];
  const praise=['Chính xác!','Tuyệt vời!','Quá đỉnh!','Giỏi lắm!'];
  const moc={3:'3 câu đúng liền! Cứ thế nhé!',5:'5 câu liền, quá đỉnh!',10:'10 câu liền! Cherry phục em luôn!'}[G.luyen&&ok?G.combo:0];
  const sh=sheetOpen(ok,ok?moc||praise[Math.random()*4|0]+(G.mode==='rank'?` +${pts}`:''):timeout?(G.timeUp?'Hết giờ cả trận!':'Hết giờ!'):out?'Hết tim rồi!':pts>0?`Đúng một phần +${pts}`:pts<0?`Chưa đúng rồi −${-pts}`:'Chưa đúng rồi',timeout?why:why,q,
    `${canTwin?`<button class="btn" id="tw">Thử câu tương tự${G.hearts<3?' (đúng được hồi 1 tim)':''}</button>`:''}<button class="btn ${ok?'':'co'}" id="nx">${out?'Tiếp tục':G.over?(G.mode==='man'?'Hoàn thành màn':'Xem kết quả'):'Câu tiếp theo'}</button>`);
  if(canTwin)$('#tw').onclick=()=>{sfx.tap();G.twinUsed[wi]=1;try{G.twin=inst(q.raw,{tid:q.tid,level:q.level,title:q.title})}catch(e){return}sh.classList.remove('on');renderQ()};
  $('#nx').onclick=()=>{sfx.tap();sh.classList.remove('on');G.needRevive?revive():G.over?finish():renderQ()}}
/* Thi đấu: chấm thầm, không hiện đúng/sai, đáp án hay lời giải; ghi lại bài làm để xem sau khi nộp. */
function rankAnswered(q,ok,timeout){const lv=Math.min(3,q.level||0);let pts=0;
  if(ok){G.combo++;P.stats.maxCombo=Math.max(P.stats.maxCombo,G.combo);qev('chuoi5',G.combo,true);pts=RANK_PTS[lv]}
  else{G.combo=0;G.miss++;pts=G.frac>0?Math.round(RANK_PTS[lv]*G.frac):timeout?0:-wrongPenalty(RANK_PTS[lv])}
  G.score+=pts;(G.log||(G.log=[])).push(rankLogOf(q,ok,timeout?null:G.ansTxt));G.k++;
  if(G.timeUp){G.qs.slice(G.k).forEach(x=>G.log.push(rankLogOf(x,false,null)));G.miss+=G.qs.length-G.k;G.k=G.qs.length}
  $('#dock').innerHTML='';hud();checkAch();G.over=G.k>=G.qs.length;if(!G.timeUp)sfx.tap();
  setTimeout(()=>{if(G.mode!=='rank')return;G.over?finish():renderQ()},G.timeUp?0:300)}
const rankLogOf=(q,ok,ans)=>{const {raw,...x}=q;return {q:x,ok:!!ok,part:!ok&&ans!=null&&G.frac>0&&G.frac<1,ans}};
function revive(){overlay(`<div style="width:96px;margin:0 auto">${cherrySVG('dong-vien')}</div><h2>Hết tim rồi!</h2><p>Không sao, Cherry hồi lại 3 tim để em làm tiếp từ câu sau. Qua màn kiểu này được tối đa 1 sao.</p><button class="btn" id="rv1">Hồi 3 tim, làm tiếp</button><button class="btn alt" id="rv2">Chơi lại từ đầu</button><button class="btn alt" id="rv3">Về bản đồ</button>`);
  $('#rv1').onclick=()=>{closeOvl();G.hearts=3;G.revived=true;G.needRevive=false;hud();G.over?finish():renderQ()};$('#rv2').onclick=()=>{closeOvl();startLevel(G.i)};$('#rv3').onclick=()=>{closeOvl();journey()}}

// Ghi kết quả một chặng/trạm (dùng chung cho màn câu hỏi và câu lấy sao trong chat của trạm). Trả về chuỗi ngày học (hoặc null).
// quiet: không phát âm/pháo giấy ở đây (màn tổng kết trạm của màn theo bước tự phát, client/chat.js showKet)
const saoTiLe=(ok,n)=>{if(!n)return 0;const r=Math.max(0,ok)/n;return r>=1?3:r>.8?2:r>=.5?1:0};
function passLevel(t,i,pass,st,score,sec,noHint,quiet){const k=key(t,i);let s=null;
  if(pass&&!(st>0)&&!(P.best[k]>0)){P.tq=P.tq||{};P.tq[k]=1} // qua với 0 sao (trạm luyện dưới 50%): vẫn mở trạm sau
  const lt=P.lvt[k]||{n:0,s:0};P.lvt[k]={n:lt.n+1,s:lt.s+sec};
  if(pass){qev('man');if(st===3)qev('sao3');if(noHint)qev('kogoiy');wkE().lv++;const rt=routeTopics(t.khoi);if(!P.stats.treasure&&rt.length&&rt.every(x=>x===t?topicPassed(t)+(bestOf(t,i)>0?0:1)>=nMan(t):topicDone(x))&&!mapItems(t.khoi).some(x=>x.L&&x.L.id&&!x.t))P.stats.treasure=1}
  if(pass){const first=!(P.best[k]>0),ob=P.best[k]||0;if(st>(P.best[k]||0))P.best[k]=st;if(score>(P.score[k]||0))P.score[k]=score;P.pt[k]=P.pt[k]||new Date().toISOString();
    if(first){P.stats.levels++;addXP(20*st)}addCV(cvSao(ob,st));if(st>=3&&ob>0&&ob<3)ltEv('sao');hwReward();if(st===3)P.stats.perfect++;if(i===nMan(t)-1)P.stats.top++;
    save();if(!quiet){st>=3?sfx.ket3():sfx.ket(st);confetti(140,.3)}/* màn bản đồ: bộ âm mới (client/fx.js) */s=bumpStreak();syncMine();checkAch()}else save();
  return s}
function streakLine(s){return s?`<div class="streakup">${flame(false,22)} <b>Chuỗi ${s.streak} ngày!</b>${s.cv?` <b class="cvp">+${s.cv}${cvIco(18)}</b>`:''}${s.shieldUsed?` ${bangSVG(18)} Đóng băng đã giữ chuỗi cho em.`:' Mai nhớ quay lại nhé.'}</div>`:''}
function finish(){clearInterval(TM);if(G.mode==='rank'&&TRAN_MC()&&!G.sv){pauseTimer();return tranKetQua()}const sec=Math.round((Date.now()-G.t0)/1000),tm=`<div><b>${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}</b>thời gian</div>`,nOk0=G.qs.length-G.miss;let nOk=nOk0;
  if(G.mode==='rank'&&G.promo){pauseTimer();return promoFinish(nOk,tm)}
  if(G.mode==='rank'){qev('rank');pauseTimer();G.score=Math.max(0,G.score);let sb,RD,t0,before=P.lp||0,d;
    if(G.sv){const r=G.sv;t0=r.t0;sb=r.sb;RD={bonus:r.bonus};G.score=r.score;nOk=r.nOk;Object.assign(P,{tier:r.tier,lp:r.lp,shield:r.shield,tdh:r.tdh,matches:r.matches,hist:r.hist});d=r.d}
    else{const lf=G.timeUp?0:timeLeft()/G.tot;sb=speedBonus(G.score,lf);G.score+=sb;
    t0=tierMe();const mx=G.qs.reduce((s,q)=>s+RANK_PTS[Math.min(3,q.level||0)]*(1+RANK_SPEED),0);RD=rankDelta({score:G.score,max:mx,correct:nOk,n:G.qs.length,tier:t0});
    const A=applyMatch({tier:t0,lp:before,shield:P.shield||0},RD.d);P.tier=A.tier;P.lp=A.lp;P.shield=A.shield;d=P.lp-before;
    if(t0>=TOP&&!A.down)P.tdh=[...(P.tdh||[]),Math.round(1000*Math.min(1,G.score/mx))/1000].slice(-PD_N);
    P.matches=(P.matches||0)+1;P.hist=[...(P.hist||[]),{at:new Date().toISOString(),s:G.score,c:nOk,n:G.qs.length,d}].slice(-20)}const cvN=addCV(cvTran(nOk,G.sv?G.sv.n:G.qs.length),1);
    const s=bumpStreak();save();syncMine();checkAch();const t1=P.tier,full=barFull(t1,P.lp);if(full&&!barFull(t0,before)){sfx.win();confetti(120,.3)}
    if(G.phong)return dauSauNop({d,cv:cvN}); // Đấu 1–1 (client/dau.js): chờ bạn nộp rồi công bố
    if(G.lop)return lopSauNop({d,cv:cvN}); // phòng thi đấu lớp (client/dau.js): chờ cả lớp nộp rồi hiện tổng kết
    const kt=G.sv&&G.sv.khongTinh,nCu=G.sv&&Array.isArray(G.sv.cu)?G.sv.cu.filter(Boolean).length:0;
    overlay(`${emblem(t1,90)}<h2>${kt?'Trận không tính điểm':t1<t0?'Xuống '+TIERS[t1].n:full?'Đầy thanh!':d>0?'Thắng điểm!':'Cố lên!'}</h2>${kt?'<p class="tnote">Em đã làm hết kho câu, các câu trận này em đều gặp rồi nên không tính điểm và không tính vào số trận. Chờ thầy thêm câu mới nhé.</p>':nCu?`<p class="tnote">${nCu} câu em đã gặp trước đây không tính điểm${G.sv.he?`, nên điểm cộng/trừ chỉ tính ${G.sv.he[0]}/${G.sv.he[1]} so với trận đủ câu mới`:''}.</p>`:''}
      <div class="lpd ${d>=0?'up':'down'}">${d>=0?'+':''}${d} điểm</div><p>${TIERS[t1].n} · ${t1>=TOP?'Phong độ '+pdOf(P.tdh):'thanh tiến trình '+barPct(t1,P.lp)+'%'}</p>
      ${full?`<p class="tnote">Thanh tiến trình đã đầy: làm bài kiểm tra để lên <b>${TIERS[t1+1].n}</b>.</p>`:''}${t1<t0?`<p class="tnote">Thanh tiến trình tụt dưới mốc ${TIERS[t0].n}. Đầy thanh lại thì thi để lên lại nhé.</p>`:''}
      <div class="stat"><div><b>${G.score}</b>điểm trận</div><div><b>${nOk}/${G.sv?G.sv.n:G.qs.length}</b>câu ${nCu?'tính điểm ':''}đúng</div>${tm}</div>
      <p style="font-size:14px">${sb?`Xong sớm, thưởng thời gian <b>+${sb}</b> điểm trận. `:''}${RD.bonus?`Thưởng chính xác <b>+${RD.bonus}</b>. `:''}</p>${streakLine(s)}
      ${full?'<button class="btn" id="r3b">Làm bài kiểm tra</button>':'<button class="btn" id="r1">Trận nữa</button>'}<button class="btn alt" id="rRv">Xem lại bài làm và đáp án</button><button class="btn alt" id="r2">Bảng xếp hạng</button><button class="btn alt" id="r3">Về thi đấu</button>`);
    rankKeep('Trận đấu');$('#rRv').onclick=()=>{closeOvl();rankReview()};
    $('#r1')&&($('#r1').onclick=()=>{closeOvl();startRank()});$('#r3b')&&($('#r3b').onclick=()=>{closeOvl();ranked()});$('#r4')&&($('#r4').onclick=()=>{closeOvl();redoTab='sai';redo()});$('#r2').onclick=()=>{closeOvl();boardT=null;board()};$('#r3').onclick=()=>{closeOvl();ranked()};return}
  if(G.mode==='de'){qev('de');ltEv('de');const t=G.t,k=key(t,0),pc=Math.round(nOk/G.qs.length*100),st=pc>=90?3:pc>=70?2:pc>=50?1:0;
    if(st>(P.best[k]||0)||P.best[k]==null)P.best[k]=Math.max(st,P.best[k]||0);if(pc>(P.score[k]??-1))P.score[k]=pc;P.pt[k]=P.pt[k]||new Date().toISOString();
    P.deh=P.deh||{};if(!(P.deh[k]||[]).length)addCV(cvDe(pc));P.deh[k]=[...(P.deh[k]||[]),{at:new Date().toISOString(),pc,c:nOk,n:G.qs.length,sec}].slice(-10); // lịch sử làm đề: giáo viên xem ở Theo dõi khối
    const s=bumpStreak();save();syncMine();checkAch();if(st>=2){sfx.win();confetti(120,.3)}
    overlay(`<h2>${pc>=90?'Xuất sắc!':pc>=70?'Làm tốt lắm!':pc>=50?'Đạt rồi!':'Cố gắng thêm nhé!'}</h2><p>${esc(t.title)}</p><div class="bigstars">${[1,2,3].map(x=>star(x<=st)).join('')}</div>
     <div class="stat"><div><b>${pc}%</b>điểm</div><div><b>${nOk}/${G.qs.length}</b>câu đúng</div>${tm}</div>${streakLine(s)}
     <p style="font-size:14px">Câu sai đã được đưa vào <b>Làm lại câu sai</b>.</p><button class="btn" id="r2">Làm lại đề</button><button class="btn alt" id="r3">Về danh sách đề</button>`);
    $('#r2').onclick=()=>{closeOvl();startDe(t)};$('#r3').onclick=()=>{closeOvl();onTap()};return}
  if(G.mode==='cc')return ccKet(tm); // Bài tập cuối chương: chấm, mở trạm khi học vượt đạt (client/cuoi-chuong.js)
  if(G.mode!=='man'){const s=G.mode==='so'&&G.qs.length>=3?bumpStreak():null;if(s)sfx.win();
    overlay(`<h2>${G.mode==='one'?'Xong!':'Xong lượt làm lại!'}</h2><p>${MODE[G.mode]}</p><div class="stat"><div><b>${nOk}/${G.qs.length}</b>câu đúng</div>${tm}</div>${streakLine(s)}
     <button class="btn" id="r3">Về danh sách</button>`);$('#r3').onclick=()=>{closeOvl();redo()};return}
  const {t,i}=G,pass=G.hearts>0,nQ=G.qs.length,LY=G.luyen,PHn=G.ph;
  // Trạm luyện, màn nhỏ: sao theo tỉ lệ câu đúng lần đầu (thầy chốt 11/12/2026, màn ngắn nên chặt để em làm lại):
  // đúng hết 3 sao, trên 80% 2 sao, 50–80% 1 sao, dưới 50% vẫn qua nhưng 0 sao (P.tq). Trước đó: theo chuỗi đúng dài nhất.
  let st=!pass?0:LY?saoTiLe(nOk,nQ):(G.revived?1:G.miss===0?3:G.miss===1?2:1);
  if(G.man!=null&&window.manKet)return manKet(t,i,pass,st,sec,nOk,nQ); // màn nhỏ: client/duong-man.js
  if(PHn!=null&&pass){const k=key(t,i),r=P.phan||(P.phan={}),o=r[k]&&r[k].d===PHn?r[k]:{d:0,s:[]};o.s=[...o.s.slice(0,PHn),st];o.d=PHn+1;r[k]=o;
    if(PHn<2){save();syncMine();return phanXong(t,i,PHn,st,tm)}
    // phần cuối: sao trạm = trung bình sao 3 phần (làm tròn); lượt sau bắt đầu lại từ phần 1
    st=Math.round(o.s.reduce((a,b)=>a+b,0)/o.s.length);o.d=0}
  const s=passLevel(t,i,pass,st,G.score,sec,!G.htot);
  // Hết bài thì về bản đồ để em tự chọn bài tiếp theo, không có nút nối thẳng sang bài kế (thầy chốt 02/12/2026)
  const L0=lessonOf(t);
  const TR=hasTram(t),ntr=TR&&pass&&i+1<nMan(t)?i+1:-1,chest=TR&&pass?tramChest(t):0;
  overlay(`${LY?`<div style="width:96px;margin:0 auto">${cherrySVG(st===3?'an-mung':pass?'khen':'co-len')}</div>`:''}<h2>${pass?(st===3?'Hoàn hảo!':TR?'Qua trạm!':'Qua bài!'):'Thử lại nhé!'}</h2><p>${TR?`Trạm ${i+1}/${nMan(t)}${PHn!=null?' · Phần 3/3':''} · ${esc(t.trams[i].name)}`:esc(L0?lessonName(L0):t.title)}</p>
   <div class="bigstars">${[1,2,3].map(x=>star(x<=st)).join('')}</div>
   ${LY?`<div class="stat"><div><b>${nOk}/${nQ}</b>câu đúng</div>${tm}</div>${st<3&&pass?`<p class="tnote">${saoNhac(st,nQ)}</p>`:''}`:`<div class="stat"><div><b>${G.score}</b>điểm</div><div><b>${nOk}/${G.qs.length}</b>câu đúng</div>${tm}</div>`}${streakLine(s)}
   ${chest?`<div class="tramchest">${chestSVG(true,64)}<p><b>Mở rương ${soBai(L0)||'bài'}!</b> Em qua hết ${nMan(t)} trạm!</p></div>`:''}
   ${ntr>=0?`<button class="btn" id="r5">Trạm ${ntr+1} ›</button>`:''}
   ${!pass||st<3?`<button class="btn ${pass?'alt':''}" id="r2">${TR?'Làm lại trạm này':'Làm lại bài này'}</button>`:''}${!TR&&hasTheory(t)?`<button class="btn alt thbtn" id="r4">${bookSVG} Xem lại lý thuyết</button>`:''}<button class="btn alt" id="r3">Về bản đồ</button>`);
  if(chest){sfx.win();confetti(160,.3)}
  $('#r4')&&($('#r4').onclick=()=>openTheoryReview(t,'Về kết quả'));
  $('#r5')&&($('#r5').onclick=()=>{closeOvl();startTram(t,ntr)});
  $('#r2')&&($('#r2').onclick=()=>{closeOvl();startLevel(i,PHn!=null&&!pass?PHn:undefined)});$('#r3').onclick=()=>{closeOvl();journey()}}
// Xong phần 1 hoặc 2 của trạm luyện: thưởng nhỏ, đi tiếp phần sau hoặc nghỉ (lần sau vào trạm là vào phần sau)
// Lời nhắc dưới phiếu khi chưa đủ 3 sao (luật tỉ lệ câu đúng)
const saoNhac=(st,n)=>st>=2?`Đúng hết ${n} câu để được 3 sao.`:st===1?`Đúng hơn 80% số câu để được 2 sao.`:`Đúng từ một nửa số câu để được 1 sao.`;
function phanXong(t,i,p,st,tm){sfx.ket(st);confetti(70,.35);
  overlay(`<div style="width:90px;margin:0 auto">${cherrySVG(st===3?'an-mung':'khen')}</div><h2>Xong phần ${p+1}/3!</h2><p>Trạm ${i+1}/${nMan(t)} · ${esc(t.trams[i].name)}</p>
   <div class="phan-cham">${[0,1,2].map(x=>`<i class="${x<=p?'on':''}"></i>`).join('')}</div>
   <div class="bigstars">${[1,2,3].map(x=>star(x<=st)).join('')}</div><div class="stat"><div><b>${G.qs.length-G.miss}/${G.qs.length}</b>câu đúng</div>${tm}</div>
   <button class="btn" id="p1">Phần ${p+2} ›</button><button class="btn alt" id="p2">Nghỉ, lát học tiếp</button>`);
  $('#p1').onclick=()=>{closeOvl();curT=t;startLevel(i,p+1)};$('#p2').onclick=()=>{closeOvl();journey()}}
$('#quit').onclick=()=>{const m=G&&G.mode;overlay(`<h2>Thoát?</h2><p>${m==='rank'?(G.promo?'Thoát giữa bài kiểm tra: tính là chưa đạt.':'Thoát giữa trận: các câu chưa làm tính là sai.'):m==='man'||m==='de'?'Kết quả lượt này sẽ không được lưu.':'Các câu đã làm vẫn được ghi nhận.'}</p><button class="btn co" id="q1">Thoát</button><button class="btn alt" id="q2">Làm tiếp</button>`);
  $('#q1').onclick=()=>{closeOvl();$('#sheet').classList.remove('on');clearInterval(TM);
    if(m==='rank'&&G.started){if(G.promo)G.quit=1;rkSubmit();return}
    m==='man'?(G.man!=null&&window.bmtMo?bmtMo(G.t):journey()):m==='rank'?ranked():m==='de'?onTap():redo()};$('#q2').onclick=closeOvl};
$('#snd').onclick=()=>setMute(!muted);

/* ---------- Công cụ giáo viên (client/gv.js, thầy chốt 02/12/2026) ----------
   Bản thật: máy học sinh không tải; thầy đăng nhập thì loadGV() tải /gv.js rồi chạy ngay trong khối mã này (eval trực tiếp: thấy mọi biến của app).
   Các hàm của gv.js được gắn lên window, nên mã ở đây gọi bank(), qedit()… như cũ. Bản artifact (một trang): gv.js được chép thẳng vào chỗ dưới. */
let QE=null,BANKON=false,GV_P=null;
function loadGV(){if(window.__gvOK)return Promise.resolve();
  return GV_P||(GV_P=fetch('/gv.js?v=@@GVV@@').then(r=>{if(!r.ok)throw new Error('Chưa tải được công cụ giáo viên');return r.text()}).then(src=>{eval(src+'\n//# sourceURL=gv.js');loadQ2().catch(()=>{})}).catch(e=>{GV_P=null;throw e}))}
/*@@GV@@*/
// Bản mới (thầy mở cho học sinh 11/12/2026): trang chủ danh sách, thanh dưới 4 mục, Thử thách. public/moi.js, tải lúc đăng nhập; chạy như gv.js
let MOI_P=null;
function loadMoi(){if(window.__moiOK)return Promise.resolve();
  return MOI_P||(MOI_P=fetch('/moi.js?v=@@MOIV@@').then(r=>{if(!r.ok)throw new Error('Chưa tải được');return r.text()}).then(src=>{eval(src+'\n//# sourceURL=moi.js')}).catch(e=>{MOI_P=null;throw e}))}
// Đấu 1–1: client/dau.js gói thành public/dau.js, chỉ tải khi em mở Đấu 1–1 (giữ app nhẹ cho máy yếu); chạy như gv.js
let DAU_P=null;
function loadDau(){if(window.__dauOK)return Promise.resolve();
  return DAU_P||(DAU_P=fetch('/dau.js?v=@@DAUV@@').then(r=>{if(!r.ok)throw new Error('Chưa tải được Đấu 1–1');return r.text()}).then(src=>{eval(src+'\n//# sourceURL=dau.js')}).catch(e=>{DAU_P=null;throw e}))}
function dauMo(cho){sfx.tap();loadDau().then(()=>dauSanh(cho)).catch(e=>msgBox('Chưa mở được Đấu 1–1',esc(e.message||'Lỗi kết nối')))}
// Lời mời Đấu 1–1 từ thông báo điện thoại (/?dau=<phòng>, lib/phong.js moiBan): về màn chính thì mở sảnh, phòng mời em nằm đầu danh sách
let DAU_MOI=new URLSearchParams(location.search).get('dau');if(DAU_MOI)history.replaceState(null,'',location.pathname);
function dauMoiMo(){if(!DAU_MOI||!ACC||ACC.teacher||(G&&!G.over))return;DAU_MOI=null;dauMo()}
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.dau){DAU_MOI=e.data.dau;if($('#subj').classList.contains('on'))dauMoiMo()}});

/* ---------- đồng bộ dữ liệu cá nhân ---------- */
/* Giảm truy cập máy chủ (30/11/2026: Vercel tạm dừng app, Supabase cảnh báo vì gọi liên tục):
   - Gom thay đổi: chờ SYNC_QUIET yên lặng rồi mới gửi; đang làm liên tục thì tối đa SYNC_MAX gửi một lần
     (trước đây gửi sau mỗi câu trả lời 1,2 giây).
   - Chỉ gửi các phần đã đổi so với lần gửi thành công trước (máy chủ gộp với bản cũ: lib/validate.js sanitize).
   - App bị ẩn, đóng hay đăng xuất thì gửi ngay phần còn chờ (keepalive để vẫn đi khi trang đóng). */
const SYNC_QUIET=20000,SYNC_MAX=120000;
let syncT=null,syncFirst=0,wq=Promise.resolve(),lastSent={};
// Gửi tiến độ ngay (trước khi vào thi: máy chủ chấm trận theo hồ sơ mới nhất)
const guiNgay=()=>{if(syncT){clearTimeout(syncT);syncT=null;pushMine()}return wq};
function syncMine(){if(!DB||!ACC||ACC.teacher||DBSTATE!=='ok')return;const now=Date.now();if(!syncT)syncFirst=now;clearTimeout(syncT);
  syncT=setTimeout(()=>{syncT=null;pushMine()},Math.max(0,Math.min(SYNC_QUIET,syncFirst+SYNC_MAX-now)))}
function myDoc(){const lim=addDays(vnDay(),-30),w={};for(const [k,v] of Object.entries(P.wst||{}))if(v.d>=lim)w[k]=v;
  return {name:ACC.name,khoi:ACC.khoi,nick:P.nick||'',avatar:P.avatar||0,xp:P.xp||0,lp:P.lp||0,matches:P.matches||0,hist:P.hist||[],st:P.st||{},stats:P.stats,ach:P.ach,achcv:P.achcv||{},
    best:Object.fromEntries(Object.keys({...P.best,...P.score}).map(k=>[k,{st:P.best[k]||0,s:P.score[k]||0,t:P.pt[k]||null}])),deh:P.deh||{},rev:P.rev,saved:P.saved,wst:w,eq:P.eq||{},sk:P.sk||{},own:P.own||{},spent:P.spent||0,dq:P.dq,wk:P.wk||{},season:P.season||'',seasons:P.seasons||[],fails:P.fails||{},lvt:P.lvt||{},ccl:P.ccl||{},tut:P.tut||0,follow:P.follow||{},fseen:P.fseen||'',tlh:P.tlh||{},thd:P.thd||{},tq:P.tq||{},nh:P.nh||{},vuot:P.vuot||{},cc:P.cc||{},tch:P.tch||{},bm:P.bm||{},tlr:P.tlr||{},tier:tierMe(),shield:P.shield||0,tdh:P.tdh||[],pr:P.pr||null,prw:P.prw||[],prh:P.prh||[],gc:P.gc||0,fzm:P.fzm||0,gcd:P.gcd||null,hwg:P.hwg||{},gct:P.gct||{},ltw:P.ltw||null,cvh:P.cvh||0,xtd:P.xtd||'',cvt:P.cvt||'',capnhat:new Date().toISOString()}}
// Dựng gói tin ngay lúc gọi (đăng xuất xong vẫn gửi đúng tài khoản cũ); không có gì đổi thì không gửi.
// lastSent ghi phần đã đưa vào hàng gửi (kể cả đang gửi dở) để hai lần gọi liền nhau không gửi trùng; gửi hỏng thì xoá để lần sau gửi lại.
function pushMine(keepalive){if(!DB||!ACC||ACC.teacher||DBSTATE!=='ok'||!P)return;const id=ACC.id;
  if(lastSent.__id!==id)lastSent={__id:id};
  const full=myDoc(),part={name:full.name,khoi:full.khoi,capnhat:full.capnhat},sig={};
  for(const [k,v] of Object.entries(full)){if(k==='name'||k==='khoi'||k==='capnhat')continue;const s=JSON.stringify(v===undefined?null:v);if(lastSent[k]!==s){part[k]=v;sig[k]=s}}
  const lam=store.get(LAMK(id),[]).slice(0,LAM_GUI);if(!Object.keys(sig).length&&!lam.length)return;if(lam.length)part.lam=lam;
  Object.assign(lastSent,sig);
  wq=wq.then(()=>DB.doc('players/'+id).set(part,{keepalive})).then(()=>{if(!lam.length)return;const xong=new Set(lam.map(x=>x.i));store.set(LAMK(id),store.get(LAMK(id),[]).filter(x=>!xong.has(x.i)))}).catch(()=>{if(lastSent.__id===id)for(const k of Object.keys(sig))if(lastSent[k]===sig[k])delete lastSent[k]})}
function flushMine(keepalive){if(syncT){clearTimeout(syncT);syncT=null;pushMine(keepalive)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushMine(true)});
window.addEventListener('pagehide',()=>flushMine(true));
/* ---------- Nút Back của điện thoại (sửa 08/12/2026: học sinh Android bấm Back là thoát app, mất bài đang làm) ----------
   App một trang nên trình duyệt không biết các màn bên trong: Back rời trang luôn. Nay giữ một mục "chặn" trong lịch sử
   (history.pushState {cherry:1}) khi em đang ở màn trong hoặc có hộp thoại. Bấm Back thì trình duyệt bỏ mục chặn (popstate),
   app tự bấm nút quay lại/đóng của màn đang hiện rồi đặt lại mục chặn. Ở trang chủ (subj) không chặn: Back thoát app như thường.
   Làm bài (màn play): Back mở hộp "Thoát?" như nút ✕; Back lần nữa = "Làm tiếp". iPhone vuốt quay lại cũng đi qua đây. */
const bkHien=el=>!!el&&el.getClientRects().length>0;
function bkChan(){try{if(!(history.state||{}).cherry)history.pushState({cherry:1},'')}catch(e){}}
function bkLam(){let b;
  if($('#ovl').classList.contains('on')){
    // nút thoát hộp thoại; hộp chỉ có một nút (Tuyệt!, Đã hiểu…) thì bấm nút đó
    const bs=$$('#panel button').filter(bkHien);
    b=bs.find(x=>/^(Làm tiếp|Đóng|Hủy|Huỷ|Quay lại|Để sau|Bỏ qua|Về)/.test(x.textContent.trim()+x.getAttribute('aria-label')))||!$('#go')&&bs.length<2&&bs[0];
    if(b)return b.click();
    // màn giới thiệu lượt làm bài (nút Bắt đầu): thoát như nút ✕, chưa làm câu nào
    if($('#go')){closeOvl();$('#quit').click();b=$('#q1');if(b)b.click()}
    return}
  const scr=$('.scr.on');if(!scr||BK_NHA.includes(scr.id))return;
  // nút trong màn, theo thứ tự ưu tiên; [data-bn]: thẻ Cá nhân, Cửa hàng… không có nút quay lại thì về màn Học vừa rời
  for(const s of['.bt-sheet:not([hidden]) .bt-x','#quit','[aria-label^="Đóng"]','[aria-label="Quay lại"]','[data-bn]'])
    if(b=[...scr.querySelectorAll(s)].find(x=>bkHien(x)&&x.dataset.bn!==scr.id))return b.click();
  if(ACC)subjects()}
window.addEventListener('popstate',e=>{if((e.state||{}).cherry)return; // đi tới (Forward): không làm gì
  try{bkLam()}catch(e){}if($('#ovl').classList.contains('on')||!BK_NHA.includes(($('.scr.on')||{}).id))bkChan()});
function mergeP(d){const m0=P.matches||0;
  // Thầy xoá tiến trình học (lib/xoa-tien-do.js): hồ sơ máy chủ mang dấu đợt xoá mới thì bỏ tiến độ bài học trong máy, lấy hẳn bản máy chủ
  if(d.xtd&&d.xtd!==P.xtd){for(const f of ['best','score','pt','tq','thd','tch','fails','nh','vuot','cc','deh','otl'])P[f]={};P.xtd=d.xtd}
  if(d.thd)P.thd={...d.thd,...(P.thd||{})}; // bài đã học lý thuyết cùng Cherry (gộp hai máy)
  if(d.tq)P.tq={...d.tq,...(P.tq||{})}; // trạm đã đi qua với 0 sao
  if(d.mo)P.mo=d.mo; // trạm thầy mở hộ: máy chủ là nguồn đúng
  if(d.vuot)P.vuot={...d.vuot,...(P.vuot||{})};if(d.cc)P.cc={...d.cc,...(P.cc||{})}; // Bài tập cuối chương
  for(const f of ['fails','nh'])if(d[f]){P[f]=P[f]||{};for(const [k,n] of Object.entries(d[f]))P[f][k]=Math.max(P[f][k]||0,+n||0)} // số lượt chưa qua, bấm nhanh: lấy số lớn hơn
  if(d.tch)P.tch={...d.tch,...(P.tch||{})}; // rương bài đã mở (không cộng XP rương hai lần trên hai máy)
  // Tự luận (gộp hai máy): mỗi bài lấy bản tiến xa hơn (đã làm trọn > nhiều câu hơn); rương đã mở giữ lại
  if(d.bm){P.bm=P.bm||{};const lv=e=>e?(tlDone(e)?1e3:0)+(Number(e.c)||0):-1;for(const [k,v] of Object.entries(d.bm))if(lv(v)>lv(P.bm[k]))P.bm[k]=v}
  if(d.tlr)P.tlr={...d.tlr,...(P.tlr||{})};
  if(d.otl){P.otl=P.otl||{};for(const [k,v] of Object.entries(d.otl)){const c=P.otl[k];if(!c)P.otl[k]=v;else if(v&&v.y){c.y={...v.y,...(c.y||{})};if(v.cu)c.cu=1}}} // đề ôn tự luận: ý đã làm ở máy kia
  if(d.rev&&Object.keys(d.rev).length>Object.keys(P.rev||{}).length)P.rev=d.rev;
  if(d.saved&&Object.keys(d.saved).length>Object.keys(P.saved||{}).length)P.saved=d.saved;
  if(d.st&&(d.st.last_day||'')>(P.st.last_day||''))P.st=d.st;
  for(const f of ['xp','matches','gc'])if((d[f]||0)>(P[f]||0))P[f]=d[f];
  for(const f of ['gc0','gcm','gcL','gcH','fzm'])if(d[f]!=null)P[f]=d[f]; // Quả Cherry vàng: phần máy chủ tính, lấy của máy chủ
  if(d.gcd&&d.gcd.d===vnDay()&&(!P.gcd||P.gcd.d!==d.gcd.d||d.gcd.n>P.gcd.n))P.gcd=d.gcd;
  if(d.hwg)P.hwg={...d.hwg,...(P.hwg||{})};if(d.gct){P.gct=P.gct||{};for(const [k,v] of Object.entries(d.gct))if(v>(P.gct[k]||0))P.gct[k]=v}
  if(d.ltw&&d.ltw.w){const a=d.ltw,b=P.ltw;if(!b||a.w>b.w)P.ltw=a;else if(a.w===b.w){b.p=b.p||{};for(const k in a.p||{})b.p[k]=Math.max(b.p[k]||0,a.p[k]||0);b.c={...(a.c||{}),...(b.c||{})};b.r=b.r||a.r}} // nhiệm vụ tuần Luyện tập
  if(d.cvh)P.cvh=1;if(d.cvt&&(!P.cvt||d.cvt<P.cvt))P.cvt=d.cvt;
  // bậc + thanh tiến trình đi cùng nhau: lấy bản ghi của máy có nhiều trận hơn (cùng mùa)
  if(!(d.season&&P.season&&d.season!==P.season)&&((d.matches||0)>m0||!Number.isInteger(P.tier))&&(Number.isInteger(d.tier)||d.lp!=null)){P.tier=tierOfP(d);P.lp=d.lp||0;if(d.shield!=null)P.shield=d.shield}
  for(const f of ['tdh','prh','prw'])if(Array.isArray(d[f])&&d[f].length>(P[f]||[]).length)P[f]=d[f];
  if(d.pr&&d.pr.d===vnDay()&&(!P.pr||P.pr.d!==d.pr.d||(d.pr.n||0)>(P.pr.n||0)))P.pr=d.pr;
  if(d.hist&&d.hist.length>(P.hist||[]).length)P.hist=d.hist;
  if(d.nick&&!P.nick)P.nick=d.nick;if(d.sk&&!P.sk)P.sk=d.sk;if(d.avatar!=null&&!P.avatar)P.avatar=d.avatar;
  if(d.ach)for(const [k,v] of Object.entries(d.ach))if(!P.ach[k])P.ach[k]=v;
  if(d.achcv)P.achcv={...d.achcv,...(P.achcv||{})}; // thành tích đã thưởng quả (không thưởng lại trên máy khác)
  if(d.stats)for(const [k,v] of Object.entries(d.stats))if((v||0)>(P.stats[k]||0))P.stats[k]=v;
  if(d.best)for(const [k,b] of Object.entries(d.best)){if((b.st||0)>(P.best[k]||0))P.best[k]=b.st;if((b.s||0)>(P.score[k]||0))P.score[k]=b.s;if(b.t&&!P.pt[k])P.pt[k]=b.t}
  if(d.deh){P.deh=P.deh||{};for(const [k,h] of Object.entries(d.deh))if(Array.isArray(h)&&h.length>(P.deh[k]||[]).length)P.deh[k]=h}
  if(d.own)for(const [k,v] of Object.entries(d.own))if(!P.own[k])P.own[k]=v;
  if((d.spent||0)>(P.spent||0))P.spent=d.spent;if(d.eq&&!Object.keys(P.eq||{}).length)P.eq=d.eq;
  if(d.wk&&d.wk.w&&(!P.wk||!P.wk.w||d.wk.w>P.wk.w||(d.wk.w===P.wk.w&&(d.wk.xp||0)>(P.wk.xp||0))))P.wk=d.wk;
  if(d.dq&&d.dq.d===vnDay()&&(!P.dq||P.dq.d!==d.dq.d))P.dq=d.dq;
  if(d.season&&!P.season)P.season=d.season;if(d.seasons&&d.seasons.length>(P.seasons||[]).length)P.seasons=d.seasons;
  for(const f of ['fails','lvt','ccl'])if(d[f])for(const [k,v] of Object.entries(d[f]))if(!P[f][k])P[f][k]=v;
  if(d.tut)P.tut=1;if(d.follow&&!Object.keys(P.follow||{}).length)P.follow=d.follow;if((d.fseen||'')>(P.fseen||''))P.fseen=d.fseen;
  if(d.tlh){P.tlh=P.tlh||{};for(const [k,v] of Object.entries(d.tlh))if((v||0)>(P.tlh[k]||0))P.tlh[k]=v}
  if(d.rseen&&typeof d.rseen==='object')P.rseen=d.rseen;if(Number.isInteger(d.tl))P.tl=d.tl; // câu đã gặp: máy chủ ghi, máy chỉ nhận
  save()}

/* ---------- mở đầu ---------- */
if(window.__TEST)window.__T={get G(){return G},cur};
$('#imas').innerHTML=introSVG;$('#brand').innerHTML=[...$('#brand').textContent].map((c,i)=>c==='|'?'<br>':`<span style="animation-delay:${.3+i*.04}s">${c===' '?'&nbsp;':c}</span>`).join('');
let started=false;
function start(){started=true;const a=store.get('ltt:acc',null);
  if(a&&(a.teacher?TEACHER:ACCS.some(x=>x.id===a.id))){enter(ACCS.find(x=>x.id===a.id)||a,false)}else if(DBSTATE==='ok'||DBSTATE==='off')login();else login()}
$('#intro').onclick=()=>{sfx.win();start()};
function refresh(){const on=$$('.scr.on')[0]?.id;
  if(curK===CHUYEN_TOAN&&((on==='ontap'&&!canOpenSpecial())||(on==='tlde'&&(!canOpenSpecial()||!TOPICS.some(t=>t.id===tlT?.id)))))return grades();
  if(on==='login'&&!$('#lName')?.value)login();else if(on==='grades')refreshGrades();else if(on==='subj')subjects();else if(on==='shop')shop();else if(on==='friends'&&!$('#fq'))friends();else if(on==='area')area();else if(on==='journey')journey();else if(on==='thidx')thIdx();else if(on==='theory'&&thT){const x=TOPICS.find(y=>y.id===thT.id);
    // Làm mới tự động (60 giây/lần, khi quay lại tab) không được vẽ lại trang lý thuyết nếu nội dung không đổi, để học sinh không bị nhảy về ý 1.
    if(x&&(showsChat(x,thVersion)!==!!$('#thBody .cherry-chat')||JSON.stringify(showsChat(x,thVersion)?x.chat:x.lesson||x.theory)!==JSON.stringify(showsChat(x,thVersion)?thT.chat:thT.lesson||thT.theory)))theory(x,true)}else if(on==='ontap')onTap();else if(on==='tlde'&&tlT&&!$('#tlBody').classList.contains('chat-host')){const x=TOPICS.find(y=>y.id===tlT.id);if(x)tlDe(x)}else if(on==='redo'&&!redoRv)redo();else if(on==='ranked')ranked();else if(on==='board')board();
}
(async()=>{if(!window.claude||!claude.use){DBSTATE='off';refresh();return}
  const tm=setTimeout(()=>{if(DBSTATE==='loading'){DBSTATE='slow';refresh()}},10000);
  try{const u=await claude.use('user');TEACHER=!!(u&&await u.canEdit())}catch(e){}
  DB=await claude.use('db');if(!DB){clearTimeout(tm);DBSTATE='off';refresh();return}
  let got=0;const ready=()=>{if(++got===3){clearTimeout(tm);DBSTATE='ok';const a=store.get('ltt:acc',null);if(started&&!ACC&&a&&(a.teacher?TEACHER:ACCS.some(x=>x.id===a.id)))enter(ACCS.find(x=>x.id===a.id)||a,false);else refresh()}};
  DB.collection('topics').onSnapshot(s=>{TOPICS=s.docs.filter(d=>d.exists).map(fromDoc);if(got<3)ready();else if(QE&&$$('.scr.on')[0]?.id==='track'&&!$('#ovl').classList.contains('on'))qedit(TOPICS.find(x=>x.id===QE)||{id:QE,raw:'',errors:[],title:''});else refresh()},()=>{DBSTATE='off';refresh()});
  DB.collection('accounts').onSnapshot(s=>{ACCS=s.docs.filter(d=>d.exists).map(d=>({...d.data(),id:d.id}));if(got<3)ready();else{const on=$$('.scr.on')[0]?.id;if(on==='track'&&$('#trTitle').textContent.startsWith('Tài khoản'))accounts();else if(on==='subj')subjects()}},()=>{});
  let pl0=true;DB.collection('players').onSnapshot(s=>{PLAYERS=s.docs.filter(d=>d.exists).map(d=>({...d.data(),id:d.id}));if(pl0){pl0=false;if(ACC&&!ACC.teacher){const d=PLAYERS.find(x=>x.id===ACC.id);if(d)mergeP(d)}ready();return}const on=$$('.scr.on')[0]?.id;if(on==='board')board();else if(on==='xhang')xepHang();else if(on==='track'&&$('#trTitle').textContent.startsWith('Theo dõi'))track()},()=>{});
  DB.collection('assignments').onSnapshot(s=>{ASG=s.docs.filter(d=>d.exists).map(d=>({...d.data(),id:d.id}));const on=$$('.scr.on')[0]?.id;if(['area','journey','ontap'].includes(on))refresh()},()=>{})})();
}
</script>
</body>
</html>
