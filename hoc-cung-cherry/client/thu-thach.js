/* ---------- Thử thách 60 giây (thầy yêu cầu 10/12/2026; mở cho học sinh 11/12/2026) ----------
   File này ghép vào public/moi.js (scripts/gv-nguon.mjs moiNguon), mọi tài khoản tải lúc đăng nhập.
   Thầy chốt: một mục ở màn chọn môn, bấm vào ra danh sách trò (31/12/2026; trước đó ở trang Thi đấu) + nhiệm vụ ngày "Chơi 1 lượt Thử thách" (D)
   + bảng xếp hạng Thử thách chỉ top 10. Lấy ý từ Góc đố của Cherry (Lật thẻ tìm cặp, Ước lượng nhanh, Phán quyết).
   3 trò, mỗi lượt 60 giây, sai trừ 3 giây, số tự sinh theo khối (thầy không phải soạn):
     nn  Nối nhanh   — hai cột thẻ, chạm hai thẻ bằng nhau; ghép xong thì thẻ mới vào chỗ trống
     nc  Nhẩm chớp   — phép tính nhẩm, chọn 1 trong 4 đáp án (thầy chốt 10/12: không gõ phím); câu khó dần theo số câu đúng
     pq  Phán quyết  — mệnh đề Toán, chọn Đúng/Sai; câu sai sinh từ lỗi hay gặp
   Chống học thuộc (thầy 10/12): mọi câu sinh từ mẫu có tham số, không có câu cố định; Nối nhanh: trái là biểu thức có tham số, phải là đáp số cuối (thầy chốt 10/12);
   máy nhớ 300 câu gần nhất em đã gặp (localStorage tt-gap-<id>) và không ra lại. Công thức vẽ bằng phông Baloo 2 ngay trên máy (ttTex), thầy chốt 10/12; mỗi khoá k của Nối nhanh là GIÁ TRỊ nên trên màn không có hai thẻ cùng giá trị.
   Điểm = số câu đúng trong 60 giây. Thưởng (mỗi trò, mỗi ngày): +1 quả lượt đầu đạt mốc, +2 quả khi phá kỷ lục của chính em
   (lần đầu chơi chỉ ghi kỷ lục). Quả tính chung trần ngày CV_NGAY với trận Thi đấu (addCV(n,1)).
   Dữ liệu: P.tt = {w: tuần, nn/nc/pq: điểm cao nhất tuần, b: {kỷ lục mọi lúc}, dm: {ngày đã nhận quả mốc}, dk: {ngày đã nhận quả kỷ lục}}.
   Bảng xếp hạng: máy chủ chép P.tt vào thẻ gọn (lib/xep-hang.js theOf) và gửi top 10 tuần của khối em. */
const TT_GIAY=60,TT_PHAT=3,TT_XP=3; // TT_XP: XP (bảng Chăm chỉ tuần) mỗi điểm Thử thách: câu 2–3 giây, 1 phút ≈ 1 phút học trạm (11/12/2026)
const TT_TRO={
  nn:{n:'Nối nhanh',c:'#3aa8e0',d:'#2584b8',moc:8,ico:'⇄',m:'Chạm hai thẻ bằng nhau'},
  nc:{n:'Nhẩm chớp',c:'#ff7a59',d:'#e85a3a',moc:10,ico:'7×8',m:'Tính nhẩm, chọn đáp án đúng',an:1},
  pq:{n:'Phán quyết',c:'#8d7bff',d:'#6a57e0',moc:12,ico:'Đ/S',m:'Đúng hay sai?',an:1},
  // Đố IQ (thầy yêu cầu 12/12/2026, client/do-iq.js): 10 câu, điểm theo số câu đúng và thời gian, thang 100 ± 15; mở cho học sinh 12/12
  iq:{n:'Đố IQ',c:'#2fd18b',d:'#1fa56b',moc:100,ico:'IQ',m:'Tìm quy luật'}};
// Thầy chốt 12/12/2026: TẠM ẩn Nhẩm chớp và Phán quyết (an:1), chỉ giữ Nối nhanh. Mã còn nguyên: bỏ an:1 là trò hiện lại.
const ttHien=()=>Object.entries(TT_TRO).filter(([,X])=>!X.an&&(!X.gv||ACC&&ACC.teacher));
let TT=null; // lượt đang chơi

// Có Thử thách không (mở cho mọi tài khoản 11/12/2026)
function ttMo(){return true}
const ttRnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const ttPick=a=>a[Math.floor(Math.random()*a.length)];
// khối của em; thầy: khối đang xem (màn chọn môn chưa mở khối nào thì khối xem lần trước)
const ttK0=()=>parseInt(ACC&&ACC.khoi||(parseInt(curK,10)?curK:store.get('ltt:k',9)),10);
const ttKhoi=()=>{const k=ttK0();return k>=6&&k<=9?k:k>9?9:6};
const ttTuan=()=>weekId();
// mốc chương cho lượt chơi (khối 10–12 dùng bộ lớp 9 đầy đủ)
const ttMocCua=k=>{const t=ttK0();return t>=6&&t<=9?ttMocKhoi(k):0}; // thứ Hai đầu tuần, như bảng Tiến bộ tuần
function ttData(){if(!P.tt||typeof P.tt!=='object')P.tt={};const t=P.tt,w=ttTuan();
  if(t.w!==w){t.w=w;for(const g in TT_TRO)t[g]=0}t.b=t.b||{};t.dm=t.dm||{};t.dk=t.dk||{};return t}
// Gộp P.tt của máy chủ (máy khác đã chơi) vào máy này (21/12/2026: trước đó P.tt không được gửi lên, đổi máy là mất kỷ lục).
// Kỷ lục mọi lúc, điểm tuần cùng tuần, điểm Đố IQ cao nhất: lấy số lớn hơn; tuần mới hơn thì lấy cả tuần đó; ngày đã nhận quả: gộp.
function ttGop(d){if(!d||typeof d!=='object')return;const t=ttData(),mx=(a,b)=>{for(const g in b)if((+b[g]||0)>(+a[g]||0))a[g]=b[g]};
  mx(t.b,d.b||{});t.dm={...(d.dm||{}),...t.dm};t.dk={...(d.dk||{}),...t.dk};if((+d.iqm||0)>(+t.iqm||0))t.iqm=d.iqm;
  if(d.tc){t.tc=t.tc||{};for(const n in d.tc){const a=t.tc[n]||'',b=String(d.tc[n]);let s='';for(let i=0;i<Math.max(a.length,b.length);i++)s+=a[i]==='1'||b[i]==='1'?1:0;t.tc[n]=s}} // Đố thế cờ đã giải: gộp hai máy
  if(d.w===t.w)for(const g in TT_TRO){const o={};o[g]=d[g];mx(t,o)}
  if(d.dns||d.dn){const x=ttDnSao(d),y=ttDnSao(t);t.dns=[...x].map((c,i)=>c>y[i]?c:y[i]).join('')} // Đong nước: màn nào cũng giữ số sao cao hơn
  for(const f of['iqd','iqr'])if(Array.isArray(d[f])&&d[f].length>(Array.isArray(t[f])?t[f].length:0))t[f]=d[f]}

/* ---------- học tới đâu, câu tới đó (thầy 10/12): mỗi mẫu câu gắn chương (theo SGK) ----------
   Mốc lấy như Thi đấu: mocOf(khối) = "đã học hết chương N" thầy đặt; 0 = chưa đặt thì không giới hạn.
   Khối đang học còn ít hơn 3 mẫu hợp lệ thì lấy thêm mẫu của khối dưới (ôn lại, không giới hạn chương). */
let TT_MOC=0;
const ttCo=c=>!TT_MOC||c<=TT_MOC;
const ttMocKhoi=k=>{try{return typeof mocOf==='function'?mocOf(String(k))||mocOf(+k)||0:0}catch(e){return 0}};
function ttCu(f){const m=TT_MOC;TT_MOC=0;try{return f()}finally{TT_MOC=m}}
function ttMau(D,k){const ds=D[k].filter(([c])=>ttCo(c)).map(([,f])=>f);const cu=ds.length<3&&D[k-1]?D[k-1].map(([,f])=>()=>ttCu(f)):[];
  const all=ds.concat(cu);return all.length?ttPick(all)():null}

/* ---------- viết công thức (TeX, app vẽ bằng bộ công thức chung: phông Computer Modern như Thi đấu) ---------- */
const ttGcd=(a,b)=>b?ttGcd(b,a%b):Math.abs(a);
const ttS=n=>(n<0?'-':'')+String(Math.abs(n)).replace('.','{,}'); // số (dấu phẩy thập phân)
const ttP=n=>n<0?`(${ttS(n)})`:ttS(n); // số âm thì có ngoặc
const ttF=(a,b)=>`${a*b<0?'-':''}\\dfrac{${Math.abs(a)}}{${Math.abs(b)}}`;
const ttFr=(a,b)=>{const g=ttGcd(a,b);a/=g;b/=g;if(b<0){a=-a;b=-b}return b===1?ttS(a):ttF(a,b)};
const ttKF=(a,b)=>{const g=ttGcd(a,b);a/=g;b/=g;if(b<0){a=-a;b=-b}return a+'/'+b};
const ttM=s=>`$${s}$`;
// chữ biến ngẫu nhiên; riêng Nối nhanh cả lượt dùng CHUNG một chữ (TT_CHU), không thì em chỉ cần ghép hai thẻ cùng chữ (25/12/2026)
let TT_CHU='';
const ttLe=()=>TT_CHU||ttPick(['x','y','t','a','b','m','n']);
// đa thức: t = [[hệ số, số mũ], ...] theo biến v
const ttDa=(t,v='x')=>{let s='';t.forEach(([c,m])=>{if(!c)return;const a=Math.abs(c),h=m&&a===1?'':String(a),b=m?v+(m>1?`^{${m}}`:''):'';
  s+=(s?(c<0?' - ':' + '):(c<0?'-':''))+h+b});return s||'0'};
const ttUoc=v=>{const o=[];for(let d=2;d*d<=Math.abs(v);d++)if(v%d===0)o.push(d);return o};
const ttNT=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
const ttXao=a=>shuffle(a.slice());

/* ---------- máy nhớ câu đã gặp: 300 câu gần nhất (mỗi tài khoản, trên máy), để chơi đi chơi lại không gặp lại câu cũ ---------- */
const TT_NHO=300;let TT_GAP=null;
const ttGapKhoa=()=>'tt-gap-'+(ACC&&ACC.id||'');
function ttGap(){if(!TT_GAP){let a=[];try{a=JSON.parse(localStorage.getItem(ttGapKhoa())||'[]')}catch(e){}TT_GAP={a:Array.isArray(a)?a:[],s:new Set(a)}}return TT_GAP}
function ttGapLuu(){try{localStorage.setItem(ttGapKhoa(),JSON.stringify(ttGap().a.slice(-TT_NHO)))}catch(e){}}
// lấy một câu chưa gặp (thử tối đa 60 lần; tránh cả các khoá đang trên màn)
function ttMoi(f,tranh){const G=ttGap();let c=null;for(let i=0;i<60;i++){const x=f();if(!x)continue;if(tranh&&tranh.has(x.k))continue;c=x;if(!G.s.has(x.id))break} // hết câu mới thì dùng lại câu cũ, không bao giờ trả câu đang có trên màn
  if(c){G.a.push(c.id);G.s.add(c.id);if(G.a.length>TT_NHO*1.5){G.a=G.a.slice(-TT_NHO);G.s=new Set(G.a)}}return c}

/* ---------- Nối nhanh: mỗi mẫu chọn một giá trị {dap: đáp số cuối, cach: [các cách viết giá trị đó]} ---------- */
const TT_CAP={
  6:[[1,()=>{const v=ttRnd(6,40);return {k:'v'+v,dap:ttS(v),cach:[
       ()=>{const u=ttUoc(v).filter(d=>d<=12);if(!u.length)return null;const d=ttPick(u);return `${d} \\times ${v/d}`},
       ()=>{const a=ttRnd(3,v-3);return `${a} + ${v-a}`},
       ()=>{const b=ttRnd(2,20);return `${v+b} - ${b}`},
       ()=>{const m=ttRnd(2,5);return v*m<=100?`${v*m} : ${m}`:null},
       ()=>{const a=ttRnd(2,6),b=ttRnd(2,9),c=v-a*b;return c>0?`${a} \\cdot ${b} + ${c}`:null},
       ()=>{for(const [b,e] of [[2,4],[2,5],[2,6],[3,3],[3,4],[4,3],[5,2],[6,2],[7,2],[8,2],[9,2]])if(b**e===v)return `${b}^{${e}}`;return null}]}}],
     [6,()=>{const q=ttPick([2,3,4,5,6,8,10]),p=ttPick([...Array(2*q).keys()].filter(x=>x>0&&ttGcd(x,q)===1&&x!==q));
       const tp={2:[5,1],4:[25,2],5:[2,1],8:[125,3],10:[1,1]}[q];
       return {k:'f'+ttKF(p,q),dap:ttFr(p,q),cach:[
       ()=>ttF(p,q),()=>{const m=ttRnd(2,4);return ttF(p*m,q*m)},()=>{const m=ttRnd(2,3);return ttF(p*m,q*m)},
       ()=>tp&&ttCo(7)?ttS(+(p/q).toFixed(tp[1])):null,
       ()=>p>=2?(a=>`${ttF(a,q)} + ${ttF(p-a,q)}`)(ttRnd(1,p-1)):null,
       ()=>`${p} : ${q}`]}}]],
  7:[[1,()=>{let v=ttRnd(-20,20);if(Math.abs(v)<2)v=-7;return {k:'v'+v,dap:ttS(v),cach:[
       ()=>{const u=ttUoc(Math.abs(v)).filter(d=>d<=12);if(!u.length)return null;const d=ttPick(u),s=ttPick([1,-1]);return `${ttP(s*d)} \\cdot ${ttP(v/d/s)}`},
       ()=>{const a=ttRnd(-15,15)||9;return `${ttS(a)} + ${ttP(v-a)}`},
       ()=>{const b=ttRnd(-10,10)||-7;return `${ttS(v+b)} - ${ttP(b)}`},
       ()=>{const m=ttRnd(2,4);return `${ttP(-v*m)} : ${ttP(-m)}`},
       ()=>!ttCo(2)?null:v>0?`\\left|${-v}\\right|`:`-\\left|${v}\\right|`,
       ()=>v>0&&v<=12&&ttCo(2)?`\\sqrt{${v*v}}`:null,
       ()=>{for(const [b,e] of [[-2,3],[-2,4],[-2,5],[-3,2],[-3,3],[-4,2],[-5,2],[-6,2],[-7,2]])if(b**e===v)return `(${b})^{${e}}`;return null}]}}],
     [1,()=>{const q=ttPick([2,3,4,5,6,8,10]),s=ttPick([1,-1]),p=s*ttPick([...Array(2*q).keys()].filter(x=>x>0&&ttGcd(x,q)===1&&x!==q));
       const tp={2:1,4:2,5:1,8:3,10:1}[q];return {k:'f'+ttKF(p,q),dap:ttFr(p,q),cach:[
       ()=>ttF(p,q),()=>{const m=ttRnd(2,4);return ttF(p*m,q*m)},()=>{const m=ttRnd(2,3);return `\\dfrac{${-p*m}}{${-q*m}}`},
       ()=>tp?ttS(+(p/q).toFixed(tp)):null,
       ()=>{const a=ttRnd(-5,5)||1;return `${ttF(a,q)} + ${ttF(p-a,q).replace(/^-/,'(-')+(p-a<0?')':'')}`},
       ()=>{const m=ttRnd(2,4);return `${ttF(p*m,q)} \\cdot ${ttF(1,m)}`},
       ()=>`${ttF(2*p,q)} : 2`]}}]],
  8:[[1,()=>{const v=ttLe(),a=ttRnd(1,5),k=ttPick([1,1,1,2]),t=ttCo(2)?ttRnd(0,4):ttRnd(3,4),b=ttRnd(1,6);
       const K=k===1?'':String(k);
       if(t===0)return {k:`p0${v}${k}_${a}`,cach:[()=>`(${K}${v} + ${a})^{2}`,()=>ttDa([[k*k,2],[2*k*a,1],[a*a,0]],v)]};
       if(t===1)return {k:`p1${v}${k}_${a}`,cach:[()=>`(${K}${v} - ${a})^{2}`,()=>ttDa([[k*k,2],[-2*k*a,1],[a*a,0]],v)]};
       if(t===2)return {k:`p2${v}${k}_${a}`,cach:[()=>`(${K}${v} - ${a})(${K}${v} + ${a})`,()=>ttDa([[k*k,2],[-a*a,0]],v)]};
       if(t===3)return {k:`p3${v}${a}_${b}`,cach:[()=>`(${v} + ${a})(${v} + ${b})`,()=>ttDa([[1,2],[a+b,1],[a*b,0]],v)]};
       return {k:`p4${v}${a}_${b}`,cach:[()=>`${a===1?'':a}${v}(${v} + ${b})`,()=>ttDa([[a,2],[a*b,1]],v)]}}],
     [2,()=>{const a=10,d=ttRnd(1,4),v=a*a-d*d;return {k:'v'+v,dap:ttS(v),cach:[
       ()=>`${a+d} \\cdot ${a-d}`,()=>`${a}^{2} - ${d}^{2}`,()=>ttS(v)]}}],
     [2,()=>{const a=ttRnd(4,10),b=ttRnd(1,a-2);const v=(a+b)*(a-b);return {k:'v'+v,dap:ttS(v),cach:[()=>`${a}^{2} - ${b}^{2}`,()=>`${a+b} \\cdot ${a-b}`,()=>ttS(v)]}}]],
  9:[[3,()=>{const a=ttRnd(2,5),b=ttPick(a>3?[2,3,5]:[2,3,5,6,7]),s=ttPick(ttUoc(a).concat([1]));return {k:`r${a}_${b}`,dap:`${a}\\sqrt{${b}}`,cach:[
       ()=>`\\sqrt{${a*a*b}}`,()=>`${a}\\sqrt{${b}}`,
       ()=>{const m=ttRnd(1,a-1);return `${m===1?'':m}\\sqrt{${b}} + ${a-m===1?'':a-m}\\sqrt{${b}}`},
       ()=>{const c=ttPick([2,3]);return c===b||a*a*b*c>150?null:`\\dfrac{\\sqrt{${a*a*b*c}}}{\\sqrt{${c}}}`},
       ()=>s>1?`${a/s===1?'':a/s}\\sqrt{${b*s*s}}`:`\\sqrt{${a*a}} \\cdot \\sqrt{${b}}`, // viết tự nhiên 3√20, không viết √20 · 3 (thầy 10/12)
       ()=>{const m=ttRnd(1,3);return `${a+m}\\sqrt{${b}} - ${m===1?'':m}\\sqrt{${b}}`}]}}],
     [3,()=>{const v=ttRnd(2,10);return {k:'v'+v,dap:ttS(v),cach:[
       ()=>`\\sqrt{${v*v}}`,()=>v<=5?`\\sqrt[3]{${v**3}}`:null,
       ()=>{const p=ttPick([2,3]);return v<=6?`\\dfrac{\\sqrt{${p*v*v}}}{\\sqrt{${p}}}`:null},
       ()=>{const p=ttPick([2,3]);return v<=6?`\\sqrt{${p*v*v}} : \\sqrt{${p}}`:null},
       ()=>v<=6?`\\sqrt{${v*v*4}} : 2`:null,()=>`\\left|${-v}\\right|`]}}],
     [3,()=>{const [x,y]=ttPick([[3,2],[5,2],[5,3],[6,5],[7,2],[7,3],[7,5],[10,3]]);const v=x-y;return {k:'v'+v,dap:ttS(v),cach:[
       ()=>`(\\sqrt{${x}} - \\sqrt{${y}})(\\sqrt{${x}} + \\sqrt{${y}})`,()=>`${x} - ${y}`,()=>`\\sqrt{${v*v}}`]}}]]};
/* ---------- Nối nhanh khó dần (thầy yêu cầu tăng độ khó 25/12/2026) ----------
   Mức theo THỨ TỰ cặp ra trong lượt, giống nhau cho mọi em: 6 cặp đầu mức 0 (TT_CAP), 8 cặp tiếp mức 1, từ cặp 15 mức 2.
   Mức 1: hai phép tính hoặc quy tắc dễ nhầm. Mức 2: thứ tự thực hiện phép tính, hai ba quy tắc cùng lúc; mỗi cặp 2 điểm
   (để kỷ lục cũ, lập lúc đề còn dễ, vẫn phá được). Khó ở số BƯỚC và quy tắc, không ở số to: vẫn theo trần 150 / 200 của 11/12.
   Từ mức 1, một nửa số cặp mới được chọn để đáp số giống đáp số đang có trên màn (hơn kém 1–2, trái dấu, cùng dạng) nên không đoán bằng mắt được. */
const TT_MUC=[6,14],TT_DIEM=[1,1,2];
const ttMucCap=i=>i<TT_MUC[0]?0:i<TT_MUC[1]?1:2;
const ttTim=f=>()=>{for(let i=0;i<60;i++){const x=f();if(x)return x}return null}; // thử tham số tới khi hợp lệ
const ttTrong=(x,a,b)=>x>=a&&x<=b;
const ttCong=c=>c<0?`- ${-c}`:`+ ${c}`; // "+ 5" hoặc "- 5" viết sau một biểu thức
const ttFN=(a,b)=>{const t=ttFr(a,b);return a*b<0?`(${t})`:t}; // phân số âm thì có ngoặc
const ttHeSo=(m,b)=>`${m===1?'':m}\\sqrt{${b}}`;
const ttCapSo=(v,cach)=>({dap:ttS(v),cach:cach.map(ttTim)});
const ttCapDa=(t,v,...cach)=>({dap:ttDa(t,v),cach:cach.map(x=>()=>x)});
// giá trị phân số p/q viết thành phép tính hai phân số; am: được dùng số âm
const ttPsNgau=am=>{const q=ttPick([2,3,4,5,6,8]);let p;do p=ttRnd(1,2*q-1);while(ttGcd(p,q)!==1);return[(am&&Math.random()<.5?-1:1)*p,q]};
const ttPsGon=(a,b)=>{const g=ttGcd(a,b)||1;a/=g;b/=g;return b<0?[-a,-b]:[a,b]};
const ttPsNho=([a,b],am)=>a!==0&&b<=12&&Math.abs(a)<=9&&(am||a>0);
function ttCapPs(am,phep){const [p,q]=ttPsNgau(am);return {dap:ttFr(p,q),cach:phep.map(o=>ttTim(()=>{const [r,s]=ttPsNgau(am);let x;
  if(o==='+'){x=ttPsGon(p*s-r*q,q*s);return x[1]!==s&&ttPsNho(x,am)?`${ttFr(r,s)} + ${ttFN(...x)}`:null}
  if(o==='-'){x=ttPsGon(p*s+r*q,q*s);return x[1]!==s&&ttPsNho(x,am)?`${ttFr(...x)} - ${ttFN(r,s)}`:null}
  if(o==='*'){x=ttPsGon(p*s,q*r);return ttPsNho(x,am)?`${ttFr(r,s)} \\cdot ${ttFN(...x)}`:null}
  if(o===':'){x=ttPsGon(p*r,q*s);return ttPsNho(x,am)&&x[1]>1?`${ttFr(...x)} : ${ttFN(r,s)}`:null}
  const m=ttRnd(1,3),y=ttPsGon(m*q-p,q);return ttPsNho(y,am)&&y[1]>1?`${m} - ${ttFN(...y)}`:null}))}}
const TT_CAP1={
  6:[[1,()=>{const v=ttRnd(8,60);return ttCapSo(v,[
       ()=>{const a=ttRnd(2,9),b=ttRnd(3,9),c=a*b-v;return ttTrong(c,1,20)?`${a} \\cdot ${b} - ${c}`:null},
       ()=>{const a=ttRnd(3,8),c=v-a*a;return c&&ttTrong(c,-20,20)?`${a}^{2} ${ttCong(c)}`:null},
       ()=>{const d=ttRnd(2,9),t=v/d;if(!Number.isInteger(t)||t<4)return null;const a=ttRnd(1,t-1);return `${d} \\cdot (${a} + ${t-a})`},
       ()=>{const a=ttRnd(2,9),q=ttRnd(2,9),c=v-q;return ttTrong(c,2,40)?`${c} + ${a*q} : ${a}`:null}])}],
     [3,()=>{const v=ttRnd(-20,20);return ttCapSo(v,[
       ()=>{const a=ttRnd(2,20),b=-v-a;return b>1?`(-${a}) + (-${b})`:null},
       ()=>{const a=ttRnd(2,20),b=v+a;return b>1?`(-${a}) - (-${b})`:null},
       ()=>{const a=ttRnd(2,6),b=ttRnd(2,6),c=v+a*b;return c&&ttTrong(c,-20,20)?`(-${a}) \\cdot ${b} ${ttCong(c)}`:null}])}],
     [6,()=>ttCapPs(false,['+','-','*'])]],
  7:[[1,()=>{const v=ttRnd(-20,20);return ttCapSo(v,[
       ()=>{const a=ttRnd(2,6),b=ttRnd(2,6),c=v+a*b;return c&&ttTrong(c,-20,20)?`(-${a}) \\cdot ${b} ${ttCong(c)}`:null},
       ()=>{const a=ttRnd(2,6),c=v-a*a;return c&&ttTrong(c,-20,20)?`(-${a})^{2} ${ttCong(c)}`:null},
       ()=>{const a=ttRnd(2,5),c=v+a*a;return c&&ttTrong(c,-20,20)?`-${a}^{2} ${ttCong(c)}`:null}])}],
     [1,()=>ttCapPs(true,['+','-','*',':'])],
     [1,()=>{const b=ttPick([2,3,5]),e=ttRnd(2,b===2?6:b===3?4:2),n=ttRnd(2,5);return ttCapSo(b**e,[()=>`${b}^{${e+n}} : ${b}^{${n}}`,()=>{const m=ttRnd(1,e-1);return m>1&&e-m>1?`${b}^{${m}} \\cdot ${b}^{${e-m}}`:null}])}],
     [2,()=>{const v=ttRnd(-9,15);return ttCapSo(v,[
       ()=>{const a=ttRnd(2,10),b=v-a;return ttTrong(b,2,10)?`\\sqrt{${a*a}} + \\sqrt{${b*b}}`:null},
       ()=>{const a=ttRnd(2,10),b=a-v;return ttTrong(b,2,12)?`\\sqrt{${a*a}} - \\left|${-b}\\right|`:null},
       ()=>{const a=ttRnd(2,10),b=v+a;return ttTrong(b,2,15)?`\\left|${-b}\\right| - \\sqrt{${a*a}}`:null}])}],
     [7,()=>{const v=ttLe(),a=ttRnd(2,6),b=ttRnd(1,9),c=ttRnd(1,a-1),d=ttRnd(1,9);return ttPick([
       ()=>ttCapDa([[a-c,1],[b+d,0]],v,`(${ttDa([[a,1],[b,0]],v)}) - (${ttDa([[c,1],[-d,0]],v)})`),
       ()=>ttCapDa([[c,2],[-c*b,1]],v,`${ttDa([[c,1]],v)}(${v} - ${b})`)])()}]],
  8:[[1,()=>{const v=ttLe(),a=ttRnd(1,6),b=ttRnd(1,6);return a===b?null:ttCapDa([[1,2],[a-b,1],[-a*b,0]],v,`(${v} + ${a})(${v} - ${b})`)}],
     [1,()=>{const v=ttLe(),a=ttRnd(1,6),b=ttRnd(1,6);return a===b?null:ttCapDa([[1,2],[-a-b,1],[a*b,0]],v,`(${v} - ${a})(${v} - ${b})`)}],
     [2,()=>{const v=ttLe(),k=ttRnd(2,3),a=ttRnd(1,5),d=ttPick([1,-1]);return ttCapDa([[k*k,2],[2*k*a*d,1],[a*a,0]],v,`(${k}${v} ${ttCong(a*d)})^{2}`)}],
     [2,()=>{const v=ttLe(),k=ttRnd(2,4),a=ttRnd(1,6);return ttCapDa([[k*k,2],[-a*a,0]],v,`(${k}${v} - ${a})(${k}${v} + ${a})`)}],
     [6,()=>{const v=ttLe(),a=ttRnd(1,9),d=ttPick([1,-1]);return ttCapDa([[1,1],[a*d,0]],v,`\\dfrac{${v}^{2} - ${a*a}}{${v} ${ttCong(-a*d)}}`)}]],
  9:[[3,()=>{const b=ttPick([2,3,5]),v=ttRnd(1,7),n=b===2?8:b===3?7:6;return {dap:ttHeSo(v,b),cach:[
       ()=>{const a=ttRnd(2,n),c=v-a;return ttTrong(c,2,n)?`\\sqrt{${a*a*b}} + \\sqrt{${c*c*b}}`:null},
       ()=>{const a=ttRnd(2,n),c=a-v;return ttTrong(c,2,n)?`\\sqrt{${a*a*b}} - \\sqrt{${c*c*b}}`:null},
       ()=>{const a=ttRnd(2,n),c=v-a;return c>0&&c<=6?`\\sqrt{${a*a*b}} + ${ttHeSo(c,b)}`:null},
       ()=>v*b<=30?`\\dfrac{${v*b}}{\\sqrt{${b}}}`:null].map(ttTim)}}],
     [3,()=>{const b=ttPick([2,3,5,6,7]),a=ttRnd(2,b<4?5:3),v=a*a*b;return ttCapSo(v,[()=>`(${a}\\sqrt{${b}})^{2}`,()=>v<=60?`\\sqrt{${b}} \\cdot ${a*a}\\sqrt{${b}}`:null])}],
     [3,()=>{const b=ttPick([2,3,5,6,7,10]),a=ttRnd(1,4),v=b-a*a;return ttCapSo(v,[()=>`(\\sqrt{${b}} - ${a})(\\sqrt{${b}} + ${a})`])}],
     [3,()=>{const v=ttRnd(-4,8);return ttCapSo(v,[
       ()=>{const a=ttRnd(2,5),b=v-a;return ttTrong(b,2,9)?`\\sqrt[3]{${a**3}} + \\sqrt{${b*b}}`:null},
       ()=>{const a=ttRnd(2,5),b=v+a;return ttTrong(b,2,9)?`\\sqrt{(-${b})^{2}} - \\sqrt[3]{${a**3}}`:null}])}]]};
const TT_CAP2={
  6:[[1,()=>{const v=ttRnd(5,60);return ttCapSo(v,[
       ()=>{const a=ttRnd(2,9),b=ttRnd(2,9),c=ttRnd(2,9),d=(v-a*b)/c;return Number.isInteger(d)&&ttTrong(d,2,9)?`${a} \\cdot ${b} + ${c} \\cdot ${d}`:null},
       ()=>{const a=ttRnd(5,9),b=ttRnd(2,9),c=(a*a-v)/b;return Number.isInteger(c)&&ttTrong(c,2,9)?`${a}^{2} - ${b} \\cdot ${c}`:null},
       ()=>{const a=ttRnd(1,7),b=ttRnd(1,7),c=ttRnd(2,9),d=(a+b)*c-v;return ttTrong(d,1,20)?`(${a} + ${b}) \\cdot ${c} - ${d}`:null},
       ()=>{const a=ttRnd(4,9),b=ttRnd(2,a-1),c=ttRnd(1,20);return (a-b)**2+c===v?`${c} + (${a} - ${b})^{2}`:null},
       ()=>{const e=ttRnd(3,6),b=ttRnd(2,9),c=(2**e-v)/b;return Number.isInteger(c)&&ttTrong(c,2,9)?`2^{${e}} - ${b} \\cdot ${c}`:null}])}],
     [3,()=>{const v=ttRnd(-25,25);return ttCapSo(v,[
       ()=>{const a=ttRnd(2,7),b=ttRnd(2,7),c=a*b-v;return ttTrong(c,2,25)?`(-${a}) \\cdot (-${b}) - ${c}`:null},
       ()=>{const a=ttRnd(2,6),t=v/a,b=ttRnd(1,9),c=b-t;return Number.isInteger(t)&&t<0&&ttTrong(c,2,15)?`${a} \\cdot (${b} - ${c})`:null},
       ()=>{const a=ttRnd(2,7),b=ttRnd(2,7),c=v+a*b;return ttTrong(c,2,25)?`${c} - (-${a}) \\cdot (-${b})`:null}])}],
     [6,()=>ttCapPs(false,['-',':','n'])]],
  7:[[1,()=>{const v=ttRnd(-25,25);return ttCapSo(v,[
       ()=>{const a=ttRnd(2,6),b=ttRnd(2,6),c=(v-a*a)/b;return Number.isInteger(c)&&ttTrong(c,-7,-2)?`(-${a})^{2} + ${b} \\cdot (${c})`:null},
       ()=>{const a=ttRnd(2,3),c=v+a**3;return c&&ttTrong(c,-20,20)?`(-${a})^{3} ${ttCong(c)}`:null},
       ()=>{const a=ttRnd(2,7),b=ttRnd(2,7),c=v+a*b;return ttTrong(c,-20,20)&&c?`${ttS(c)} - (-${a}) \\cdot (-${b})`:null}])}],
     [1,()=>ttCapPs(true,['-',':','n'])],
     [1,()=>{const q=ttRnd(2,5),p=ttRnd(1,q-1),n=1;if(ttGcd(p,q)!==1)return null;return ttPick([
       ()=>({dap:ttFr(p*p-n*q*q,q*q),cach:[()=>`(${ttFr(-p,q)})^{2} - ${n}`]}),
       ()=>({dap:ttFr(n*q*q-p*p,q*q),cach:[()=>`${n} - (${ttFr(-p,q)})^{2}`]})])()}],
     [2,()=>{const v=ttRnd(-15,25);return ttCapSo(v,[
       ()=>{const a=ttRnd(2,7),b=ttRnd(2,5),c=a*b-v;return ttTrong(c,2,20)?`${b}\\sqrt{${a*a}} - ${c}`:null},
       ()=>{const [a,b,h]=ttPick([[9,16,5],[36,64,10]]),c=v-h;return c&&ttTrong(c,-15,15)?`\\sqrt{${a} + ${b}} ${ttCong(c)}`:null},
       ()=>{const a=ttRnd(1,6),b=ttRnd(a+1,12),c=ttRnd(2,10);return b-a-c===v?`\\left|${a} - ${b}\\right| - \\sqrt{${c*c}}`:null}])}],
     [7,()=>{const v=ttLe(),a=ttRnd(1,6),b=ttRnd(1,6),d=ttPick([1,-1]);return a===b?null:ttCapDa([[1,2],[(a-b)*d,1],[-a*b,0]],v,`(${v} ${ttCong(a*d)})(${v} ${ttCong(-b*d)})`)}]],
  8:[[1,()=>{const v=ttLe(),a=ttRnd(1,4),b=ttRnd(1,4),d=ttPick([1,-1]);return b===2*a?null:ttCapDa([[2,2],[(b-2*a)*d,1],[-a*b,0]],v,`(2${v} ${ttCong(b*d)})(${v} ${ttCong(-a*d)})`)}],
     [2,()=>{const v=ttLe(),a=ttRnd(1,6),d=ttPick([1,-1]);return ttPick([
       ()=>ttCapDa([[2*a*d,1],[a*a,0]],v,`(${v} ${ttCong(a*d)})^{2} - ${v}^{2}`),
       ()=>ttCapDa([[2,2],[2*a*a,0]],v,`(${v} + ${a})^{2} + (${v} - ${a})^{2}`),
       ()=>ttCapDa([[4*a*d,1]],v,`(${v} ${ttCong(a*d)})^{2} - (${v} ${ttCong(-a*d)})^{2}`)])()}],
     [2,()=>{const v=ttLe(),a=ttRnd(2,6),b=ttRnd(1,a-1);return ttCapDa([[1,2],[2*a,1],[a*a-b*b,0]],v,`(${v} + ${a})^{2} - ${b*b}`)}],
     [2,()=>{const v=ttLe(),a=ttRnd(1,4),d=ttPick([1,-1]);return ttCapDa([[1,3],[a**3*d,0]],v,`(${v} ${ttCong(a*d)})(${ttDa([[1,2],[-a*d,1],[a*a,0]],v)})`)}],
     [6,()=>{const v=ttLe(),a=ttRnd(1,8),d=ttPick([1,-1]);return ttCapDa([[1,1],[a*d,0]],v,`\\dfrac{${ttDa([[1,2],[2*a*d,1],[a*a,0]],v)}}{${v} ${ttCong(a*d)}}`)}]],
  9:[[3,()=>{const b=ttPick([2,3]),n=b===2?7:6,v=ttRnd(1,8);return {dap:ttHeSo(v,b),cach:[
       ()=>{const a=ttRnd(2,n),c=ttRnd(2,n),d=a+c-v;return a!==c&&ttTrong(d,2,n)&&d!==a&&d!==c?`\\sqrt{${a*a*b}} + \\sqrt{${c*c*b}} - \\sqrt{${d*d*b}}`:null},
       ()=>{const m=ttRnd(2,3),a=ttRnd(2,4),c=m*a-v;return ttTrong(c,2,n)?`${m}\\sqrt{${a*a*b}} - \\sqrt{${c*c*b}}`:null}].map(ttTim)}}],
     [3,()=>{const [x,y]=ttPick([[2,1],[3,1],[5,1],[6,1],[7,1],[3,2],[5,2],[7,2],[5,3],[7,3]]),d=ttPick(['+','-']);
       return {dap:`${x+y} ${d} 2\\sqrt{${x*y}}`,cach:[()=>`(\\sqrt{${x}} ${d} ${y===1?'1':`\\sqrt{${y}}`})^{2}`]}}],
     [3,()=>{const x=ttPick([2,3,5,6,7,8,10,11]),n=Math.floor(Math.sqrt(x)),c=x===8?'2\\sqrt{2}':`\\sqrt{${x}}`,y=n+(Math.random()<.5?0:1); // \sqrt{(a - \sqrt{x})^2} = |a - \sqrt{x}|
       return y===0?null:{dap:y>n?`${y} - ${c}`:`${c} - ${y}`,cach:[()=>`\\sqrt{(${y} - ${c})^{2}}`,()=>`\\sqrt{(${c} - ${y})^{2}}`]}}],
     [3,()=>{const [x,a]=ttPick([[2,1],[3,1],[5,1],[5,2],[6,2],[7,2],[10,3],[11,3]]),d=ttPick(['+','-']);
       return {dap:`\\sqrt{${x}} ${d} ${a}`,cach:[()=>`\\dfrac{${x-a*a}}{\\sqrt{${x}} ${d==='+'?'-':'+'} ${a}}`]}}]]};
// hai đáp số dễ lẫn: số nguyên hơn kém nhau 1–2 hoặc trái dấu; còn lại là cùng dạng (chỉ khác các con số, khác dấu)
const ttDang=k=>k.replace(/\d+/g,'#').replace(/[-+]/g,'±').replace(/^d±/,'d');
function ttGan(a,b){const x=/^d(-?\d+)$/.exec(a),y=/^d(-?\d+)$/.exec(b);
  if(x&&y)return Math.abs(x[1]-y[1])<=2||+x[1]===-y[1];return !x&&!y&&ttDang(a)===ttDang(b)}
// Thầy chốt 10/12: thẻ bên phải chỉ là ĐÁP SỐ CUỐI (số, phân số tối giản, căn đã rút gọn, đa thức đã khai triển);
// thẻ bên trái là một cách viết khác (có tham số nên không lặp). Khoá k = đáp số (bỏ tên biến: y²+7y+6 và a²+7a+6 coi là trùng), nên trên màn không có hai đáp số trùng nhau.
// Nối nhanh không lộ cặp (lỗi thầy báo 10/12: cặp mới rơi đúng hai chỗ vừa trống nên em chỉ cần bấm hai ô mới hiện).
// Thầy chốt: mở màn đủ 4 cặp; từ lần ghép đầu, hai ô trống nhận thẻ của HAI cặp khác nhau (lệch nhịp), nên màn luôn có
// 3 cặp ghép được + 1 thẻ trái "đang chờ bạn" + 1 thẻ phải "đang chờ bạn". Mỗi lần ghép: ngẫu nhiên hoặc thẻ trái mới là bạn
// của thẻ phải đang chờ (thẻ phải mới là cặp mới), hoặc ngược lại. Hai thẻ mới hiện không bao giờ ghép với nhau; không xáo lại màn.
function ttThay(L,R,li,ri,c,c2){const co=(A,x,b)=>A.some((y,j)=>j!==b&&y.k===x.k);
  const lo=L.find((x,j)=>j!==li&&!co(R,x,ri)),ro=R.find((x,j)=>j!==ri&&!co(L,x,li));
  if(ro&&(!lo||Math.random()<.5)){L[li]=ro;R[ri]=c}else if(lo){R[ri]=lo;L[li]=c}else{L[li]=c;R[ri]=(c2&&c2())||c}}
function ttCap(k,tranh,muc=0){const mot=()=>{const g=ttMau([TT_CAP,TT_CAP1,TT_CAP2][muc],k);if(!g)return null;const dap=g.dap!=null?g.dap:g.cach[g.cach.length-1]();
    const trai=ttXao(g.cach.map(f=>f()).filter(x=>x&&x!==dap));if(!trai.length)return null;
    return {k:'d'+dap.replace(/(^|[^\\a-z])[a-z](?![a-z])/g,'$1X'),a:ttM(trai[0]),b:ttM(dap),id:'n'+trai[0],muc}};
  const giong=c=>c&&tranh&&!tranh.has(c.k)&&[...tranh].some(x=>ttGan(x,c.k));
  return ttMoi(()=>{let c=mot();if(muc&&Math.random()<.5)for(let i=0;i<10&&!giong(c);i++)c=mot()||c;return c},tranh)}

/* ---------- Nhẩm chớp: câu {q, a, nh} (đáp án đúng a và 3 đáp án nhiễu nh, đều là TeX), chọn 1 trong 4 ----------
   Đáp án nhiễu ưu tiên lỗi hay gặp (sai dấu, quên nhân 2, cộng tử với tử mẫu với mẫu…), rồi mới đến số sát đáp án. */
function ttNhieu(v,loi,gan){const o=[],co=new Set([String(v)]);
  for(const x of loi.concat(ttXao(gan||[v+1,v-1,v+2,v-2,v+10,v-10]))){const s=String(x);if(!Number.isInteger(x)||co.has(s))continue;co.add(s);o.push(x);if(o.length===3)break}
  return o}
// đáp án là chữ TeX (phân số, căn): lấy 3 đáp án nhiễu khác nhau, khác đáp án đúng
const ttPhanSo=(q,a,loi)=>{const nh=[...new Set(loi)].filter(x=>x!==a).slice(0,3);return nh.length===3?{q,a,nh,id:'c'+q}:null};
const ttSo=(q,v,loi,gan)=>({q,a:ttS(v),nh:ttNhieu(v,loi,gan).map(ttS),id:'c'+q});
const TT_NHAM={
  6:[()=>{const a=ttRnd(6,40),b=ttRnd(5,40);return ttPick([ttSo(`${a} + ${b}`,a+b,[a+b+10,a+b-10]),ttSo(`${a+b} - ${b}`,a,[a+10,a-10])])},
     ()=>{const a=ttRnd(3,9),b=ttRnd(3,9);return ttPick([ttSo(`${a} \\times ${b}`,a*b,[a*b+a,a*b-b,a*(b+1)]),ttSo(`${a*b} : ${a}`,b,[b+1,b-1,a])])},
     ()=>{const a=ttRnd(11,15),b=ttRnd(2,5),c=ttRnd(2,4),e=ttRnd(2,c===2?6:c===3?3:2);const x=ttRnd(2,20),y=ttRnd(2,20);return ttPick([ttSo(`${a} \\times ${b}`,a*b,[a*b+10,a*b-10,a*b+b]),ttSo(`${c}^{${e}}`,c**e,[c*e,c**(e+1),c**(e-1)]),ttCo(3)&&ttSo(`(-${x}) + ${y}`,y-x,[x-y,-x-y])].filter(Boolean))},
     ()=>{const x=ttRnd(3,30),a=ttRnd(2,20),g=ttRnd(2,6),m=ttRnd(2,5),n=ttRnd(2,5);
       return ttPick([ttSo(`x + ${a} = ${x+a} \\Rightarrow x = ?`,x,[x+2*a,x+a]),ttSo(`x - ${a} = ${x} \\Rightarrow x = ?`,x+a,[x-a,x]),
         ttGcd(m,n)===1&&m!==n&&ttCo(2)?ttSo(`ƯCLN$(${g*m}, ${g*n})$`,g,[g*m*n,1,g*Math.min(m,n)]):ttSo(`${g} \\cdot ${m} + ${g} \\cdot ${n}`,g*(m+n),[g*m+n,g*(m+n)+g]),
         ttCo(6)&&(q=>{const p=ttRnd(1,q-1),r=ttRnd(1,q-1);return ttPhanSo(`${ttF(p,q)} + ${ttF(r,q)}`,ttFr(p+r,q),[ttF(p+r,2*q),ttFr(p*r,q),ttFr(p+r+1,q),ttFr(p+r-1,q),ttFr(p+r,q+1)])})(ttPick([3,4,5,6,7,8,9,10]))].filter(Boolean))}],
  7:[()=>{const a=ttRnd(2,20),b=ttRnd(2,20);return ttPick([ttSo(`(-${a}) + ${b}`,b-a,[a-b,-a-b]),ttSo(`${a} - ${b}`,a-b,[b-a,a+b]),ttSo(`${a} - (-${b})`,a+b,[a-b,-a-b])])},
     ()=>{const a=ttRnd(2,9),b=ttRnd(2,9);return ttPick([ttSo(`(-${a}) \\cdot ${b}`,-a*b,[a*b,-a-b]),ttSo(`(-${a}) \\cdot (-${b})`,a*b,[-a*b,a+b]),ttSo(`(-${a*b}) : ${b}`,-a,[a,-b])])},
     ()=>{const [b,e]=ttPick([[2,ttRnd(2,6)],[3,ttRnd(2,3)],[1,ttRnd(5,9)],[4,2],[5,2],[ttRnd(6,9),2]]),n=ttRnd(2,12);
       const u=ttRnd(2,5),w=ttRnd(2,5),z=ttRnd(2,3);return ttPick([ttSo(`(-${u}) \\cdot ${w} \\cdot (-${z})`,u*w*z,[-u*w*z,u*w+z,u*w*z+u]),ttSo(`(-${b})^{${e}}`,(-b)**e,[-((-b)**e),-b*e,b*e]),ttCo(2)&&ttSo(`\\sqrt{${n*n}}`,n,[-n,2*n,n*n])].filter(Boolean))},
     ()=>{const x=ttRnd(-12,12)||7,a=ttRnd(2,10),q=ttPick([3,4,5,6,8,10]),p=ttRnd(1,q-1),r=ttRnd(1,q-1);
       return ttPick([ttSo(`x - (-${a}) = ${ttS(x+a)} \\Rightarrow x = ?`,x,[x+2*a,-x]),ttSo(`2x = ${ttS(2*x)} \\Rightarrow x = ?`,x,[-x,4*x,2*x]),
         ttPhanSo(`${ttF(p,q)} + ${ttF(r,q)}`,ttFr(p+r,q),[ttF(p+r,2*q),ttFr(p*r,q),ttFr(p+r+1,q),ttFr(p+r-1,q),ttFr(p+r,q+1)])])}],
  8:[()=>{const x=ttRnd(11,13),a=ttRnd(11,15);return ttPick([ttSo(`${x}^{2}`,x*x,[x*2,x*x+10,x*x-10,(x-1)*(x+1)]),ttSo(`${a} \\cdot 11`,a*11,[a*10,a*11+10,a*11-10])])},
     ()=>{const a=10,d=ttRnd(1,4),m=ttRnd(2,9),b=ttRnd(1,9);return ttPick([ttCo(2)&&ttSo(`${a+d} \\cdot ${a-d}`,a*a-d*d,[a*a+d*d,a*a-2*d,a*a-d]),
       ttSo(`${m} \\cdot ${b} + ${m} \\cdot ${10-b}`,m*10,[m+10,m*b+10-b,m*10+m])].filter(Boolean))},
     ()=>{const a=10,d=ttRnd(1,3),v=ttLe(),p=ttRnd(2,6),q=ttRnd(2,6),m=ttRnd(1,4),n=ttRnd(1,4);return ttPick([ttCo(2)&&ttSo(`${a+d}^{2} - ${a-d}^{2}`,4*a*d,[2*a*d,4*d*d,2*d*d]),
       ttSo(`Hệ số của $${v}^{${m+n}}$ trong $${p}${v}^{${m}} \\cdot ${q}${v}^{${n}}$`,p*q,[p+q,p*q+1,p*q-1])].filter(Boolean))},
     ()=>{const a=ttRnd(1,5),k=10-a,v=ttLe(),c=ttRnd(1,4);return ttPick([ttCo(2)&&ttSo(`$${v}^{2} + ${2*a}${v} + ${a*a}$ tại $${v} = ${k}$`,(k+a)**2,[k*k+a*a,(k+a)*2,(k+a)**2+a]),
       ttCo(2)&&ttSo(`$${v}^{2} - ${2*c}${v} + ${c*c}$ tại $${v} = ${10+c}$`,100,[(10+c)**2,100+c,100-c*c]),
       ttSo(`Hệ số của $${v}$ trong $(${v} + ${a})(${v} + ${c+1})$`,a+c+1,[a*(c+1),a+c+2,2*(a+c+1)])].filter(Boolean))}],
  9:[()=>{const n=ttRnd(4,12),m=ttRnd(1,3);if(!ttCo(3))return null;return ttPick([ttSo(`\\sqrt{${n*n}}`,n,[-n,n*n/2|0,n+1]),ttSo(`\\sqrt{${n*n}} - \\sqrt{${m*m}}`,n-m,[n+m,Math.round(Math.sqrt(n*n-m*m)),n-m+1])])},
     ()=>{const [a,b,c]=ttPick([[3,4,5],[6,8,10],[5,12,13],[4,3,5],[8,6,10]]);const p=ttPick([2,3,5]),q=ttRnd(2,4);if(!ttCo(3))return null;
       return ttPick([ttSo(`\\sqrt{${a}^{2} + ${b}^{2}}`,c,[a+b,c+1,c-1]),ttSo(`\\sqrt{${p}} \\cdot \\sqrt{${p*q*q}}`,p*q,[q,p*q*q,p+q])])},
     ()=>{const n=ttRnd(2,5),s=ttPick([1,-1]),a=ttRnd(2,6),m=ttRnd(1,a-1),b=ttPick([2,3,5,6,7]);if(!ttCo(3))return null;
       return ttPick([ttSo(`\\sqrt[3]{${s*n**3}}`,s*n,[-s*n,s*n*n,s*3*n]),ttSo(`\\sqrt{x} = ${n+3} \\Rightarrow x = ?`,(n+3)**2,[2*(n+3),n+3,(n+3)**2+1]),
         {q:`${m===1?'':m}\\sqrt{${b}} + ${a-m===1?'':a-m}\\sqrt{${b}}`,a:`${a}\\sqrt{${b}}`,nh:[`${a}\\sqrt{${2*b}}`,`\\sqrt{${a*b}}`,`${a+1}\\sqrt{${b}}`],id:`cr${m}+${a}/${b}`}])},
     ()=>{const x=ttRnd(-6,6)||5,a=ttRnd(2,5),b=ttRnd(1,10),u=ttRnd(-6,6),w=ttRnd(-6,6)||4;
       const X=ttRnd(-5,9),Y=ttRnd(-5,9);
       return ttPick([ttCo(2)&&ttSo(`${a}x - ${b} = ${ttS(a*x-b)} \\Rightarrow x = ?`,x,[-x,x+1,x-1]),ttCo(6)&&ttSo(`${ttDa([[1,2],[-(u+w),1],[u*w,0]],'x')} = 0 \\Rightarrow x_1 + x_2 = ?`,u+w,[-(u+w),u*w,-(u*w)]),
         ttSo(`\\begin{cases} x + y = ${X+Y} \\\\ x - y = ${X-Y} \\end{cases} \\Rightarrow x = ?`,X,[Y,X+Y,X-Y,-X])].filter(Boolean))}]};
function ttNham(k,L){const ok=c=>c&&c.nh&&c.nh.length===3?c:null;return ttMoi(()=>{for(let l=Math.min(3,L);l>=0;l--){const c=ok(TT_NHAM[k][l]());if(c)return c}
  return k>6?ttCu(()=>ok(TT_NHAM[k-1][Math.min(3,L)]())):null})}

/* ---------- Phán quyết: mệnh đề {s, t}; câu sai sinh từ lỗi hay gặp, không có câu cố định ---------- */
const ttMd=(s,t)=>({s,t,id:'p'+s});
const ttDS=(dung,sai)=>Math.random()<.5||dung===sai?ttMd(dung,true):ttMd(sai,false); // một nửa đúng, một nửa sai
const TT_PHAN={
  6:[[2,()=>{const k=ttPick([3,9]);let n=ttRnd(100,999);if(Math.random()<.5)n-=n%k;return ttMd(`$${n}$ chia hết cho $${k}$`,n%k===0)}],
     [2,()=>{const n=ttPick([ttRnd(11,99)|1,ttPick([11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97])]);return ttMd(`$${n}$ là số nguyên tố`,ttNT(n))}],
     [6,()=>{let a,b,c,d;do{a=ttRnd(1,7);b=ttRnd(a+1,9);c=ttRnd(1,7);d=ttRnd(c+1,9)}while(a*d===b*c);return ttMd(ttM(`${ttF(a,b)} \\gt ${ttF(c,d)}`),a*d>b*c)}],
     [2,()=>{const g=ttRnd(2,8);let m,n;do{m=ttRnd(2,5);n=ttRnd(2,5)}while(m===n||ttGcd(m,n)!==1);const c=ttPick(ttUoc(g).concat([1]));return ttDS(`ƯCLN$(${g*m}, ${g*n}) = ${g}$`,`ƯCLN$(${g*m}, ${g*n}) = ${c===1?g*Math.min(m,n):c}$`)}],
     [2,()=>{const g=ttRnd(2,3);let m,n;do{m=ttRnd(2,5);n=ttRnd(2,5)}while(m===n||ttGcd(m,n)!==1||g*g*m*n>150);return ttDS(`BCNN$(${g*m}, ${g*n}) = ${g*m*n}$`,`BCNN$(${g*m}, ${g*n}) = ${g*g*m*n}$`)}],
     [1,()=>{const b=ttRnd(2,9),e=ttRnd(2,b===2?6:b<6?3:2);return ttDS(ttM(`${b}^{${e}} = ${b**e}`),ttM(`${b}^{${e}} = ${ttPick([b*e,b**(e+1),b**e+b].filter(x=>x!==b**e&&x<=150))}`))}],
     [1,()=>{const a=ttRnd(2,9),m=ttRnd(2,9),n=ttRnd(2,9);return ttDS(ttM(`${a}^{${m}} \\cdot ${a}^{${n}} = ${a}^{${m+n}}`),ttM(`${a}^{${m}} \\cdot ${a}^{${n}} = ${a}^{${m*n===m+n?m+n+1:m*n}}`))}],
     [7,()=>{const [p,q,d]=ttPick([[1,2,'0{,}5'],[1,4,'0{,}25'],[3,4,'0{,}75'],[1,5,'0{,}2'],[2,5,'0{,}4'],[3,5,'0{,}6'],[4,5,'0{,}8'],[1,10,'0{,}1'],[3,10,'0{,}3'],[7,10,'0{,}7']]),m=ttRnd(1,3);
       return ttDS(ttM(`${ttF(p*m,q*m)} = ${d}`),ttM(`${ttF(p*m,q*m)} = 0{,}${p}${q}`))}],
     [3,()=>{const a=ttRnd(2,20),b=ttRnd(2,20);return ttDS(ttM(`(-${a}) + ${b} = ${ttS(b-a)}`),ttM(`(-${a}) + ${b} = ${ttS(a-b===b-a?a+b:a-b)}`))}],
     [1,()=>{const a=ttRnd(2,15),b=ttRnd(2,8),c=10-b;return ttDS(ttM(`${a} \\cdot ${b} + ${a} \\cdot ${c} = ${a*10}`),ttM(`${a} \\cdot ${b} + ${a} \\cdot ${c} = ${a*b+c}`))}],
     [1,()=>{const a=ttRnd(2,10),b=ttRnd(2,5),c=ttRnd(2,5);return ttDS(ttM(`${a} + ${b} \\cdot ${c} = ${a+b*c}`),ttM(`${a} + ${b} \\cdot ${c} = ${(a+b)*c}`))}],
     [4,()=>{const a=ttRnd(3,10),b=ttRnd(2,a-1);return ttDS(`Hình chữ nhật dài $${a}$ cm, rộng $${b}$ cm có diện tích $${a*b}$ cm²`,`Hình chữ nhật dài $${a}$ cm, rộng $${b}$ cm có diện tích $${2*(a+b)===a*b?a*b+1:2*(a+b)}$ cm²`)}]],
  7:[[1,()=>{let a,b,c,d;do{a=ttRnd(1,7);b=ttRnd(2,9);c=ttRnd(1,7);d=ttRnd(2,9)}while(a*d===b*c);return ttMd(ttM(`${ttF(-a,b)} \\lt ${ttF(-c,d)}`),-a*d<-c*b)}],
     [1,()=>{const a=ttRnd(2,5),e=a===2?ttRnd(2,5):ttRnd(2,3);const v=(-a)**e;return ttDS(ttM(`(-${a})^{${e}} = ${ttS(v)}`),ttM(`(-${a})^{${e}} = ${ttS(-v)}`))}],
     [2,()=>{const n=ttRnd(2,12);return ttDS(ttM(`\\sqrt{${n*n}} = ${n}`),ttM(`\\sqrt{${n*n}} = ${ttPick([n*n/2,2*n,-n].filter(x=>Number.isInteger(x)&&x!==n))}`))}],
     [4,()=>{const a=ttRnd(25,85),b=ttRnd(25,95-Math.max(0,a-60)),c=180-a-b;return c<5?ttMd(ttM(`${a}^\\circ + ${b}^\\circ \\lt 180^\\circ`),a+b<180):ttDS(`Tam giác có hai góc $${a}^\\circ$ và $${b}^\\circ$ thì góc còn lại bằng $${c}^\\circ$`,`Tam giác có hai góc $${a}^\\circ$ và $${b}^\\circ$ thì góc còn lại bằng $${c+ttPick([10,20])}^\\circ$`)}],
     [1,()=>{const x=ttRnd(-10,10)||4,a=ttRnd(2,10);return ttDS(ttM(`x + ${a} = ${ttS(x+a)} \\Rightarrow x = ${ttS(x)}`),ttM(`x + ${a} = ${ttS(x+a)} \\Rightarrow x = ${ttS(x+2*a)}`))}],
     [2,()=>{const a=ttRnd(2,30)*ttPick([1,-1]);return ttDS(ttM(`\\left|${ttS(a)}\\right| = ${Math.abs(a)}`),ttM(`\\left|${ttS(a)}\\right| = ${ttS(-Math.abs(a))}`))}],
     [7,()=>{const v=ttLe(),m=ttRnd(2,7),n=ttRnd(2,7);return ttPick([ttDS(ttM(`${v}^{${m}} \\cdot ${v}^{${n}} = ${v}^{${m+n}}`),ttM(`${v}^{${m}} \\cdot ${v}^{${n}} = ${v}^{${m*n===m+n?m+n+1:m*n}}`)),
       ttDS(ttM(`(${v}^{${m}})^{${n}} = ${v}^{${m*n}}`),ttM(`(${v}^{${m}})^{${n}} = ${v}^{${m*n===m+n?m*n+1:m+n}}`))])}],
     [1,()=>{const b=ttRnd(3,9),a=ttRnd(1,b-1),c=ttRnd(1,b-1);return ttDS(ttM(`${ttF(a,b)} + ${ttF(c,b)} = ${ttF(a+c,b)}`),ttM(`${ttF(a,b)} + ${ttF(c,b)} = ${ttF(a+c,2*b)}`))}],
     [3,()=>{const x=ttRnd(20,160);return ttDS(`Hai góc $${x}^\\circ$ và $${180-x}^\\circ$ có thể là hai góc kề bù`,`Hai góc $${x}^\\circ$ và $${180-x+ttPick([10,-10,20])}^\\circ$ có thể là hai góc kề bù`)}],
     [6,()=>{const b=ttRnd(2,9),a=ttRnd(1,b-1),k=ttRnd(2,4);return ttDS(ttM(`${ttF(a,b)} = ${ttF(a*k,b*k)}`),ttM(`${ttF(a,b)} = ${ttF(a+k,b+k)}`))}],
     [4,()=>{const a=2*ttRnd(10,80);return ttDS(`Tam giác cân có góc ở đỉnh $${a}^\\circ$ thì góc ở đáy bằng $${(180-a)/2}^\\circ$`,`Tam giác cân có góc ở đỉnh $${a}^\\circ$ thì góc ở đáy bằng $${180-a}^\\circ$`)}],
     [7,()=>{const m=ttRnd(1,5),n=ttRnd(2,5),c=ttRnd(2,9);return ttDS(`Đơn thức ${ttM(`${c}x^{${m}}y^{${n}}`)} có bậc $${m+n}$`,`Đơn thức ${ttM(`${c}x^{${m}}y^{${n}}`)} có bậc $${m*n===m+n?m+n+1:m*n}$`)}]],
  8:[[2,()=>{const v=ttLe(),a=ttRnd(2,9);return ttDS(ttM(`(${v} + ${a})^{2} = ${ttDa([[1,2],[2*a,1],[a*a,0]],v)}`),ttM(ttPick([`(${v} + ${a})^{2} = ${ttDa([[1,2],[a*a,0]],v)}`,`(${v} + ${a})^{2} = ${ttDa([[1,2],[a,1],[a*a,0]],v)}`,`(${v} + ${a})^{2} = ${ttDa([[1,2],[2*a,1],[a===2?2:2*a,0]],v)}`])))}],
     [2,()=>{const v=ttLe(),a=ttRnd(2,9);return ttDS(ttM(`${v}^{2} - ${a*a} = (${v} - ${a})(${v} + ${a})`),ttM(ttPick([`${v}^{2} - ${a*a} = (${v} - ${a})^{2}`,`${v}^{2} - ${a*a} = (${v} - ${a*a})(${v} + ${a*a})`])))}],
     [2,()=>{const a=10,d=ttRnd(1,3);return ttDS(ttM(`${a+d}^{2} - ${a-d}^{2} = ${4*a*d}`),ttM(`${a+d}^{2} - ${a-d}^{2} = ${ttPick([2*a*d,4*d*d,(2*d)**2])}`))}],
     [3,()=>{const a=ttRnd(60,120),b=ttRnd(60,110),c=ttRnd(50,100),d=360-a-b-c;return d>20&&d<170?ttDS(`Tứ giác có ba góc $${a}^\\circ$, $${b}^\\circ$, $${c}^\\circ$ thì góc còn lại bằng $${d}^\\circ$`,`Tứ giác có ba góc $${a}^\\circ$, $${b}^\\circ$, $${c}^\\circ$ thì góc còn lại bằng $${d+ttPick([20,-20,10])}^\\circ$`):null}],
     [1,()=>{const v=ttLe(),a=ttRnd(2,5),b=ttRnd(2,5),m=ttRnd(1,4),n=ttRnd(1,4);return ttDS(ttM(`${a}${v}^{${m}} \\cdot ${b}${v}^{${n}} = ${a*b}${v}^{${m+n}}`),ttM(`${a}${v}^{${m}} \\cdot ${b}${v}^{${n}} = ${ttPick([`${a+b===a*b?a*b+1:a+b}${v}^{${m+n}}`,`${a*b}${v}^{${m*n===m+n?m+n+1:m*n}}`])}`))}],
     [2,()=>{const v=ttLe(),a=ttRnd(1,3);return ttDS(ttM(`(${v} + ${a})^{3} = ${ttDa([[1,3],[3*a,2],[3*a*a,1],[a**3,0]],v)}`),ttM(`(${v} + ${a})^{3} = ${ttPick([ttDa([[1,3],[a**3,0]],v),ttDa([[1,3],[a,2],[a*a,1],[a**3,0]],v)])}`))}],
     [2,()=>{const v=ttLe(),a=ttRnd(1,4);return ttDS(ttM(`${v}^{3} - ${a**3} = (${v} - ${a})(${ttDa([[1,2],[a,1],[a*a,0]],v)})`),ttM(`${v}^{3} - ${a**3} = (${v} - ${a})(${ttDa([[1,2],[2*a,1],[a*a,0]],v)})`))}],
     [9,()=>{const [a,b,c]=ttPick([[3,4,5],[5,12,13],[6,8,10]]),k=ttRnd(1,2);const sai=Math.random()<.5;const C=k*c+(sai?ttPick([1,-1,2]):0);
       return ttMd(`Tam giác có ba cạnh $${k*a}$ cm, $${k*b}$ cm, $${C}$ cm là tam giác vuông`,!sai)}],
     [1,()=>{const v=ttLe(),a=ttRnd(1,9);return ttDS(ttM(`\\frac{${v}^{2} - ${a*a}}{${v} - ${a}} = ${v} + ${a}`),ttM(`\\frac{${v}^{2} - ${a*a}}{${v} - ${a}} = ${v} - ${a}`))}],
     [6,()=>{const v=ttLe(),a=ttRnd(1,6),b=ttRnd(1,6);return ttDS(ttM(`(${v} + ${a})(${v} + ${b}) = ${ttDa([[1,2],[a+b,1],[a*b,0]],v)}`),ttM(`(${v} + ${a})(${v} + ${b}) = ${ttDa([[1,2],[a*b===a+b?a+b+1:a*b,1],[a+b,0]],v)}`))}],
     [7,()=>{const a=ttRnd(-5,5)||2,b=ttRnd(-9,9),m=ttRnd(-5,5),n=a*m+b;return ttDS(`Điểm $(${m}; ${n})$ thuộc đồ thị hàm số $y = ${ttDa([[a,1],[b,0]],'x')}$`,`Điểm $(${m}; ${n+ttPick([1,-1,2*a||3])})$ thuộc đồ thị hàm số $y = ${ttDa([[a,1],[b,0]],'x')}$`)}]],
  9:[[3,()=>{const [p,q]=ttPick([[9,16],[16,9],[4,9],[9,4],[1,4],[4,25],[4,16],[1,9]]);
       return ttPick([ttMd(ttM(`\\sqrt{${p} + ${q}} = \\sqrt{${p}} + \\sqrt{${q}}`),false),ttMd(ttM(`\\sqrt{${p} \\cdot ${q}} = \\sqrt{${p}} \\cdot \\sqrt{${q}}`),true),ttMd(ttM(`\\sqrt{${p*q}} = ${Math.sqrt(p*q)}`),true),ttMd(ttM(`\\sqrt{${p+q}} = ${Math.sqrt(p)+Math.sqrt(q)}`),false)])}],
     [3,()=>{const a=ttRnd(2,5),b=ttPick([2,3,5]);return ttDS(ttM(`\\sqrt{${a*a*b}} = ${a}\\sqrt{${b}}`),ttM(`\\sqrt{${a*a*b}} = ${ttPick([`${a*a}\\sqrt{${b}}`,a===b?`${a}\\sqrt{${a+1}}`:`${b}\\sqrt{${a}}`,`${a+1}\\sqrt{${b}}`])}`))}],
     [3,()=>{const a=ttRnd(2,12);return ttDS(ttM(`\\sqrt{(-${a})^{2}} = ${a}`),ttM(`\\sqrt{(-${a})^{2}} = -${a}`))}],
     // lớp 9 chỉ có tỉ số lượng giác GÓC NHỌN (thầy 10/12: không ra góc tù, sin 120°… của lớp 10): mọi góc trong mẫu đều từ 5° đến 85°
     [4,()=>{const a=ttRnd(5,85);if(a===45)return null;const [f,g]=ttPick([['sin','cos'],['cos','sin'],['tan','cot'],['cot','tan']]);
       return ttDS(ttM(`\\${f} ${a}^\\circ = \\${g} ${90-a}^\\circ`),ttM(`\\${f} ${a}^\\circ = \\${g} ${a}^\\circ`))}],
     [2,()=>{const x=ttRnd(-6,6)||2,a=ttRnd(2,5),b=ttRnd(1,10);return ttDS(`$x = ${ttS(x)}$ là nghiệm của $${a}x - ${b} = ${ttS(a*x-b)}$`,`$x = ${ttS(-x)}$ là nghiệm của $${a}x - ${b} = ${ttS(a*x-b)}$`)}],
     [1,()=>{const x=ttRnd(-6,9),y=ttRnd(-6,9);return ttDS(`$(${x}; ${y})$ là nghiệm của hệ $\\begin{cases} x + y = ${x+y} \\\\ x - y = ${x-y} \\end{cases}$`,`$(${y}; ${x})$ là nghiệm của hệ $\\begin{cases} x + y = ${x+y} \\\\ x - y = ${x-y===0?1:x-y} \\end{cases}$`)}],
     [6,()=>{let u=ttRnd(-6,6)||3,w=ttRnd(-6,6)||-2;if(u+w===0)w++;const pt=ttDa([[1,2],[-(u+w),1],[u*w,0]],'x');return ttDS(`Phương trình $${pt} = 0$ có hai nghiệm $${ttS(u)}$ và $${ttS(w)}$`,`Phương trình $${pt} = 0$ có hai nghiệm $${ttS(-u)}$ và $${ttS(-w)}$`)}],
     [9,()=>{const a=2*ttRnd(15,85);return ttDS(`Góc nội tiếp chắn cung $${a}^\\circ$ có số đo $${a/2}^\\circ$`,`Góc nội tiếp chắn cung $${a}^\\circ$ có số đo $${a}^\\circ$`)}],
     [9,()=>{const A=ttRnd(50,130);return ttDS(`Tứ giác $ABCD$ nội tiếp, $\\widehat{A} = ${A}^\\circ$ thì $\\widehat{C} = ${180-A}^\\circ$`,`Tứ giác $ABCD$ nội tiếp, $\\widehat{A} = ${A}^\\circ$ thì $\\widehat{C} = ${A===90?100:A}^\\circ$`)}],
     [3,()=>{const a=ttRnd(2,5);return ttDS(ttM(`\\sqrt[3]{-${a**3}} = -${a}`),ttM(`\\sqrt[3]{-${a**3}} = ${a}`))}],
     [3,()=>{const a=ttPick([2,3,5]),k=ttRnd(2,4);return ttDS(ttM(`\\frac{${k*a}}{\\sqrt{${a}}} = ${k}\\sqrt{${a}}`),ttM(`\\frac{${k*a}}{\\sqrt{${a}}} = ${k}`))}],
     [2,()=>{const a=ttRnd(2,5),b=ttRnd(-9,9),c=ttRnd(-9,20),x=ttRnd(-5,8);return ttMd(`$x = ${ttS(x)}$ thỏa mãn $${ttDa([[a,1],[b,0]],'x')} \\gt ${ttS(c)}$`,a*x+b>c)}]]};
function ttPhan(k){return ttMoi(()=>ttMau(TT_PHAN,k))}

/* ---------- Mục Thử thách ở màn chọn môn (client/app.js subjects gọi) ----------
   Thầy chốt 31/12/2026: màn chọn môn có MỘT thẻ Thử thách ngang hàng Toán, Tiếng Anh; bấm vào ra danh sách trò (ttDs).
   Thêm trò: thêm một dòng vào TT_TRO, hàng tự hiện. */
const TT_ICO='<svg viewBox="0 0 64 64" width="64" height="64"><rect x="8" y="8" width="48" height="48" rx="12" fill="#fff" opacity=".25"/><path d="M35 14L20 35h10l-3 15 17-22H33z" fill="#fff" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/></svg>';
function ttDai(){const neo=$('#subjBody .mons');if(!ttMo()||!neo)return;const b=document.createElement('button');
  b.className='mon';b.id='ttMuc';b.style.cssText='--c:#8d7bff;--d:#6a57e0;animation-delay:.2s';
  b.innerHTML=`${TT_ICO}<b>Thử thách</b><span>${ttHien().length+1+(ttDnMo()?1:0)} trò chơi ›</span>`;
  neo.appendChild(b);b.onclick=()=>{sfx.tap();ttDs()}}
function ttDs(){let s=$('#ttds');if(!s){s=document.createElement('section');s.className='scr';s.id='ttds';
    s.innerHTML='<div class="ubar" data-ubar></div><div class="scrollv" id="ttdsBody"></div>';$('#app').insertBefore(s,$('#ovl'))}
  window.MON_ANH=0;const T=ttData();
  $('#ttdsBody').innerHTML=`<div class="tthd"><button type="button" class="ttlui" id="ttDsLui" aria-label="Quay lại">‹</button><h2>Thử thách</h2><button type="button" class="tttop" id="ttTop">🏆 Top 10</button></div>
    <div class="ttgs">${ttHien().map(([g,X])=>`<button type="button" class="ttg" data-tt="${g}" style="--c:${X.c};--d:${X.d}"><i>${X.ico}</i><span><b>${X.n}</b><em>${T.b[g]?(g==='iq'?'Điểm ':'Kỷ lục ')+T.b[g]:'Chưa chơi'}</em></span><u>›</u></button>`).join('')}
    <button type="button" class="ttg" id="ttCo" style="--c:#4c8fe0;--d:#2f6cb8"><i>♞</i><span><b>Cờ vua</b><em>Với bạn · với máy · đố</em></span><u>›</u></button>
    ${ttDnMo()?`<button type="button" class="ttg" id="ttDn" style="--c:#1fa3b0;--d:#137985"><i>${TT_DNICO}</i><span><b>Đong nước</b><em>${[...ttDnSao(T)].reduce((a,c)=>a+ +c,0)}/90 sao</em></span><u>›</u></button>`:''}</div>`;
  show('ttds');$('#ttCo').onclick=()=>{sfx.tap();ttCoVua()};if($('#ttDn'))$('#ttDn').onclick=()=>{sfx.tap();ttDongNuoc()};
  $('#ttDsLui').onclick=()=>{sfx.tap();subjects()};
  $$('#ttdsBody [data-tt]').forEach(b=>b.onclick=()=>{sfx.tap();ttVao(b.dataset.tt)});
  $('#ttTop').onclick=()=>{sfx.tap();ttBang(ttHien()[0][0])}}

// Cờ vua (client/co-vua.js, 31/12/2026): file riêng public/co-vua.js, chỉ tải khi em mở. Không có điểm nên không nằm trong TT_TRO và Top 10.
let TT_CO=null;
function ttCoVua(ban){(window.__coOK?Promise.resolve():TT_CO||(TT_CO=fetch('/co-vua.js?v=@@COVUAV@@').then(r=>{if(!r.ok)throw new Error('Chưa tải được Cờ vua');return r.text()}).then(src=>{eval(src+'\n//# sourceURL=co-vua.js')}).catch(e=>{TT_CO=null;throw e})))
  .then(()=>coVuaMo(ban)).catch(e=>msgBox('Chưa mở được Cờ vua',esc(e.message||'Lỗi kết nối')))}

// Đong nước (client/dong-nuoc.js, 31/12/2026): file riêng public/dong-nuoc.js, chỉ tải khi mở. Thầy chốt: thầy xem trước,
// duyệt rồi mới mở cho học sinh (đổi ttDnMo thành return true). Số sao T.dns, chưa có trong Top 10.
// 30 kí tự, số sao 0–3 mỗi màn. Bản đầu (31/12, có giới hạn số lần) lưu ở dn: màn nào qua cũng là đong ít nhất, tính 3 sao.
function ttDnSao(t=ttData()){return /^[0-3]{30}$/.test(t.dns)?t.dns:/^[012]{30}$/.test(t.dn)?t.dn.replace(/[12]/g,'3'):'0'.repeat(30)}
function ttDnMo(){return !!(ACC&&ACC.teacher)}
const TT_DNICO='<svg viewBox="0 0 40 40" width="40" height="40"><path d="M9 19h22v12a5 5 0 0 1-5 5H14a5 5 0 0 1-5-5z" fill="#2aa5e8"/><path d="M9 7v24a5 5 0 0 0 5 5h12a5 5 0 0 0 5-5V7M6 7h28" fill="none" stroke="#137985" stroke-width="3.5" stroke-linecap="round"/></svg>';
let TT_DN=null;
function ttDongNuoc(){(window.__dnOK?Promise.resolve():TT_DN||(TT_DN=fetch('/dong-nuoc.js?v=@@DONGNUOCV@@').then(r=>{if(!r.ok)throw new Error('Chưa tải được Đong nước');return r.text()}).then(src=>{eval(src+'\n//# sourceURL=dong-nuoc.js')}).catch(e=>{TT_DN=null;throw e})))
  .then(()=>dongNuocMo()).catch(e=>msgBox('Chưa mở được Đong nước',esc(e.message||'Lỗi kết nối')))}

/* ---------- màn chơi ---------- */
function ttMan(){let s=$('#thuthach');if(!s){s=document.createElement('section');s.className='scr';s.id='thuthach';
    s.innerHTML='<div class="scrollv" id="ttBody"></div>';$('#app').insertBefore(s,$('#ovl'))}return $('#ttBody')}
function ttVe(){if(TT&&TT.dong)TT.dong();TT=null;ttDs()}
function ttDau(g){const X=TT_TRO[g];return `<div class="ttbar"><button type="button" class="ttlui" id="ttLui" aria-label="Quay lại">‹</button><b>${X.n}</b>
  <span class="ttdiem"><small>Điểm</small><b id="ttDiem">0</b></span></div>
  <div class="ttgio"><i id="ttGio"></i><span id="ttGs">${g==='iq'?'':TT_GIAY}</span></div>`}
function ttVao(g){const X=TT_TRO[g],T=ttData(),el=ttMan();show('thuthach');
  el.innerHTML=ttDau(g)+`<div class="ttsan"><div class="ttbatdau" style="--c:${X.c};--d:${X.d}"><i>${X.ico}</i><b>${X.n}</b><p>${X.m}</p>
    <p class="ttluat">${g==='iq'?`${IQ_CAU} câu · đúng +${IQ_DIEM}, trong 5 giây thêm +${IQ_NHANH}, trong 10 giây thêm +${IQ_NHANH/2}`:`60 giây · sai trừ ${TT_PHAT} giây${g==='nn'?` · thẻ viền vàng ${TT_DIEM[2]} điểm`:''}`} · ${g==='iq'?'Điểm của em':'Kỷ lục'}: <b>${T.b[g]||0}</b>${(m=>m?`<br>Câu hỏi đến hết Chương ${m}`:'')(ttMocCua(ttKhoi()))}</p><button type="button" class="btn big" id="ttGo">Bắt đầu</button></div></div>`;
  $('#ttLui').onclick=()=>{sfx.tap();ttVe()};$('#ttGo').onclick=()=>{sfx.tap();ttDem(g)}}
function ttDem(g){const s=$('#thuthach .ttsan');let n=3;const b=()=>{if(!$('#thuthach.on'))return;if(n===0)return ttChoi(g);s.innerHTML=`<div class="ttdem">${n}</div>`;sfx.tiep();n--;setTimeout(b,650)};b()}
function ttChoi(g){const k=ttKhoi(),het=Date.now()+TT_GIAY*1000;TT_MOC=ttMocCua(k);
  TT={g,k,diem:0,nsai:0,chuoi:0,het,xong:false};const st=TT;
  const tick=()=>{if(TT!==st||st.xong)return;const con=Math.max(0,st.het-Date.now());$('#ttGio').style.width=con/(TT_GIAY*10)+'%';
    $('#ttGs').textContent=Math.ceil(con/1000);$('#thuthach .ttgio').classList.toggle('gap',con<10000);if(con<=0)return ttHet();st.t=requestAnimationFrame(tick)};
  st.dong=()=>{st.xong=true;cancelAnimationFrame(st.t);document.removeEventListener('keydown',st.phim||(()=>{}))};
  st.dung=(el,d=1)=>{st.diem+=d;st.chuoi++;sfx.dung();$('#ttDiem').textContent=st.diem;if(el){el.classList.remove('ttno');void el.offsetWidth;el.classList.add('ttok')}
    if(st.chuoi>0&&st.chuoi%5===0)ttBay(`Chuỗi ${st.chuoi}!`)};
  st.loi=el=>{st.nsai++;st.chuoi=0;st.het-=TT_PHAT*1000;sfx.sai();ttBay(`−${TT_PHAT} giây`,1);if(el){el.classList.remove('ttno');void el.offsetWidth;el.classList.add('ttno')}};
  if(g==='iq')return iqChoi(st); // Đố IQ: 10 câu, không đếm ngược 60 giây (client/do-iq.js)
  ({nn:ttNoi,nc:ttNhamChop,pq:ttPhanQuyet})[g](st);tick()}
function ttBay(t,xau){const s=$('#thuthach .ttsan');if(!s)return;const d=document.createElement('div');d.className='ttbay'+(xau?' xau':'');d.textContent=t;s.appendChild(d);setTimeout(()=>d.remove(),900)}

/* ---------- vẽ công thức bằng phông trò chơi Baloo 2 (thầy chốt 10/12: trò chơi và giao diện dùng Baloo 2, chữ to) ----------
   Đổi TeX gọn của các mẫu câu thành HTML: phân số đứng, dấu căn vẽ bằng một nét SVG kéo theo chiều cao, số mũ, hệ.
   Không qua máy chủ, không MathJax: hiện ngay, cùng phông với trò chơi. */
const TT_KH={cdot:'·',times:'×',gt:'>',lt:'<',Rightarrow:'⇒',circ:'°',left:'',right:''};
const TT_OPS=new Set(['+','−','=','>','<','⇒','·','×',':']);
const ttEsc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TT_CANSVG='<svg viewBox="0 0 10 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0.5 60 L2.6 54 L5.4 97 L10 1.5"/></svg>';
function ttTex(s){let i=0,out='',truoc='',lmo=0;// truoc: loại mảnh vừa viết ('' đầu, 'op' dấu, 'mo' ngoặc mở, 'x' còn lại)
  const nhom=()=>{let d=1,j=i;while(j<s.length&&d){if(s[j]==='\\'){j+=2;continue}if(s[j]==='{')d++;else if(s[j]==='}')d--;j++}const t=s.slice(i,j-1);i=j;return t};
  const doi=()=>{while(s[i]===' ')i++;if(s[i]==='{'){i++;return nhom()}if(s[i]==='\\'){const m=/^\\([a-zA-Z]+|.)/.exec(s.slice(i));i+=m[0].length;return m[0]}return s[i++]||''};
  const viet=(h,loai)=>{out+=h;truoc=loai};
  const dau=c=>{const mot=(c==='−'||c==='+')&&(truoc===''||truoc==='op'||truoc==='mo');viet(mot?c:`<span class="txo">${c}</span>`,mot?'x':'op')};
  while(i<s.length){const c=s[i];
    if(c==='\\'){const m=/^\\([a-zA-Z]+|.)/.exec(s.slice(i));i+=m[0].length;const n=m[1];
      if(n==='frac'||n==='dfrac'){const a=doi(),b=doi();viet(`<span class="txf"><span>${ttTex(a)}</span><span>${ttTex(b)}</span></span>`,'x')}
      else if(n==='sqrt'){let k='';if(s[i]==='['){const j=s.indexOf(']',i);k=s.slice(i+1,j);i=j+1}const a=doi();
        viet(`<span class="txr${k?' txrk':''}">${TT_CANSVG}${k?`<sup>${ttEsc(k)}</sup>`:''}<span>${ttTex(a)}</span></span>`,'x')}
      else if(n==='widehat'){viet(`<span class="txh">${ttTex(doi())}</span>`,'x')}
      else if(n==='sin'||n==='cos'||n==='tan'||n==='cot'){viet(`<span class="txn">${n}</span>`,'x')}
      else if(n==='begin'){const env=doi(),end='\\end{'+env+'}',j=s.indexOf(end,i),body=s.slice(i,j);i=j+end.length;
        viet(`<span class="txcs"><b>{</b><span>${body.split('\\\\').map(r=>`<span>${ttTex(r.trim())}</span>`).join('')}</span></span>`,'x')}
      else if(n===','||n===' '||n===';'){out+=' '}
      else if(n in TT_KH){const t=TT_KH[n];if(n==='left')lmo=1;if(!t)continue;if(TT_OPS.has(t))dau(t);else viet(t,'x')}
      else viet(ttEsc(n),'x');continue}
    if(c==='^'){i++;const a=doi();viet(`<sup>${ttTex(a)}</sup>`,'x');continue}
    if(c==='{'){i++;const g=nhom();if(g===',')viet(',','x');else viet(ttTex(g),'x');continue}
    if(c==='}'||c===' '){i++;continue}
    if(c==='-'||c==='−'){i++;dau('−');continue}
    if('+=:<>'.includes(c)){i++;dau(c);continue}
    if(c==='|'){i++;viet('<span class="txab">|</span>',lmo||truoc===''||truoc==='op'||truoc==='mo'?'mo':'x');lmo=0;continue}// \left| luôn là | mở (−|−5| không thành − | − 5 |, thầy 12/12)
    if(c==='('||c==='['){i++;viet(c,'mo');continue}
    if(/[A-Za-z]/.test(c)){i++;viet(`<i>${c}</i>`,'x');continue}
    if(c===','){i++;viet(', ','x');continue}
    if(c===';'){i++;viet('; ','x');continue}
    i++;viet(ttEsc(c),'x')}
  return out}
// chuỗi lẫn chữ và $…$: phần trong $ là công thức
// chỗ được xuống dòng (thầy 10/12: công thức dài bị co nhỏ): trước dấu = và ⇒ ở ngoài cùng, giữa hai ngoặc )( ; còn lại không ngắt
function ttTach(t){const o=[];let d=0,a=0;for(let i=0;i<t.length;i++){const c=t[i];
    if(c==='{')d++;else if(c==='}')d--;else if(t.startsWith('\\begin',i))d++;else if(t.startsWith('\\end',i))d--;
    else if(!d&&i>a&&(c==='='||t.startsWith('\\Rightarrow',i)||(c==='('&&t[i-1]===')'))){o.push(t.slice(a,i));a=i}}
  o.push(t.slice(a));return o.filter(x=>x.trim())}
const ttHtml=s=>String(s).split('$').map((t,j)=>j%2?ttTach(t).map(x=>`<span class="txm">${ttTex(x)}</span>`).join('<wbr>'):ttEsc(t)).join('');
// thu nhỏ chữ khi công thức rộng hơn thẻ
function ttVua(el){el.style.fontSize='';let f=parseFloat(getComputedStyle(el).fontSize),n=0;while(el.scrollWidth>el.clientWidth+1&&f>11&&n++<14){f*=.92;el.style.fontSize=f+'px'}}
function ttCT(el,s){el.innerHTML=ttHtml(s);ttVua(el);return Promise.resolve()}
// hàng chờ: luôn có sẵn vài câu đã vẽ trước
function ttHang(tao,veTruoc,n=3){const h=[];const them=()=>{const c=tao();if(c){h.push(c);veTruoc(c)}};for(let i=0;i<n;i++)them();
  return ()=>{const c=h.shift()||tao();them();return c}}

// Nối nhanh: 4 hàng, chạm một thẻ cột trái và một thẻ cột phải có cùng giá trị
function ttNoi(st){const s=$('#thuthach .ttsan'),N=4,L=[],R=[];
  const tranh=()=>new Set([...L,...R].filter(Boolean).map(x=>x.k));
  const sau=[];let dem=0;TT_CHU='';TT_CHU=ttLe(); // cả lượt chung một chữ biến
  const moi=()=>{const t=tranh();for(const x of sau)t.add(x.k);return ttCap(st.k,t,ttMucCap(dem++))};
  for(let i=0;i<N;i++){const c=moi();L.push(c);R.push(c)}
  const Rv=shuffle(R.map((c,i)=>i)).map(i=>R[i]);R.splice(0,N,...Rv);
  const day=()=>{while(sau.length<3){const x=moi();if(!x)break;sau.push(x)}};
  const lay=()=>{let c=null;const t=tranh();while(sau.length&&!c){const x=sau.shift();if(!t.has(x.k))c=x}c=c||moi();day();return c};
  day();
  const kho=(b,c)=>b.classList.toggle('tt2d',c.muc===2); // viền vàng ở thẻ trái: cặp khó, 2 điểm
  s.innerHTML=`<div class="ttnoi"><div class="ttcot" id="ttL"></div><div class="ttcot" id="ttR"></div></div>`;
  const ve=(id,A,ben)=>{$(id).innerHTML=A.map((c,i)=>`<button type="button" class="ttthe" data-b="${ben}" data-i="${i}"><span></span></button>`).join('');
    $(id).querySelectorAll('.ttthe>span').forEach((e,i)=>ttCT(e,ben==='l'?A[i].a:A[i].b))};
  ve('#ttL',L,'l');ve('#ttR',R,'r');let chon=null;
  s.onclick=e=>{const b=e.target.closest('.ttthe');if(!b||st.xong||b.classList.contains('di'))return;const ben=b.dataset.b,i=+b.dataset.i;
    if(!chon||chon.ben===ben){if(chon)chon.el.classList.remove('on');chon={ben,i,el:b};b.classList.add('on');sfx.chon();return}
    const li=ben==='l'?i:chon.i,ri=ben==='r'?i:chon.i,lb=ben==='l'?b:chon.el,rb=ben==='r'?b:chon.el;chon.el.classList.remove('on');chon=null;
    if(L[li].k===R[ri].k){const d=TT_DIEM[L[li].muc||0];st.dung(null,d);if(d>1)ttBay(`+${d}`);lb.classList.add('di');rb.classList.add('di');L[li]=R[ri]={k:'·'};
      setTimeout(()=>{if(st.xong)return;const c=lay();if(!c)return;ttThay(L,R,li,ri,c,()=>lay());kho(lb,L[li]);
        Promise.all([ttCT(lb.firstChild,L[li].a),ttCT(rb.firstChild,R[ri].b)]).then(()=>{lb.classList.remove('di');rb.classList.remove('di');lb.classList.add('vao');rb.classList.add('vao');
        setTimeout(()=>{lb.classList.remove('vao');rb.classList.remove('vao')},300)})},220)}
    else{st.loi(lb);rb.classList.remove('ttno');void rb.offsetWidth;rb.classList.add('ttno')}}}

// Nhẩm chớp: chọn 1 trong 4 đáp án (thầy chốt 10/12: không gõ phím), câu khó dần (mỗi 5 câu đúng lên một mức)
function ttNhamChop(st){const s=$('#thuthach .ttsan');let c=null,khoa=false;
  s.innerHTML=`<div class="ttcau" id="ttCau"><span></span></div><div class="ttchon">${[0,1,2,3].map(i=>`<button type="button" data-c="${i}"><span></span></button>`).join('')}</div>`;
  const mt=x=>x.includes('$')?x:ttM(x);
  const tao=()=>ttNham(st.k,Math.floor(st.diem/5));
  let sau=[];const lay=()=>{const L=Math.floor(st.diem/5);sau=sau.filter(x=>x.L===Math.min(3,L));const x=sau.shift()||tao();
    while(sau.length<2){const y=tao();if(!y)break;y.L=Math.min(3,L);sau.push(y)}return x};
  const cau=()=>{c=lay();c.ds=ttXao([c.a,...c.nh]);khoa=true;
    Promise.all([ttCT($('#ttCau>span'),mt(c.q)),...[...s.querySelectorAll('[data-c]')].map((b,i)=>{b.classList.remove('ttno','sai');return ttCT(b.firstChild,ttM(c.ds[i]))})])
      .then(()=>{khoa=false;const m=$('#ttCau');m.classList.remove('vao');void m.offsetWidth;m.classList.add('vao')})};
  const chon=i=>{if(st.xong||khoa||!c)return;const b=s.querySelector(`[data-c="${i}"]`);
    if(c.ds[i]===c.a){st.dung($('#ttCau'));cau()}else{st.loi(b);b.classList.add('sai')}};
  s.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>chon(+b.dataset.c));
  st.phim=e=>{if(/^[1-4]$/.test(e.key))chon(+e.key-1)};document.addEventListener('keydown',st.phim);cau()}

// Phán quyết: thẻ mệnh đề, hai nút Sai / Đúng (bàn phím: ← sai, → đúng)
function ttPhanQuyet(st){const s=$('#thuthach .ttsan');let c=null,khoa=false;
  s.innerHTML=`<div class="ttmd" id="ttMd"><div></div></div><div class="ttds"><button type="button" class="ttsai" data-d="0">Sai</button><button type="button" class="ttdung" data-d="1">Đúng</button></div>`;
  const sau=[];const lay=()=>{const x=sau.shift()||ttPhan(st.k);while(sau.length<3){const y=ttPhan(st.k);if(!y)break;sau.push(y)}return x};
  const cau=()=>{c=lay();khoa=true;ttCT($('#ttMd>div'),c.s).then(()=>{khoa=false;const m=$('#ttMd');m.classList.remove('vao');void m.offsetWidth;m.classList.add('vao')})};
  const chon=d=>{if(st.xong||khoa||!c)return;if(d===c.t){st.dung();cau()}else{st.loi($('#ttMd'));cau()}};
  s.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>chon(b.dataset.d==='1'));
  st.phim=e=>{if(e.key==='ArrowLeft')chon(false);else if(e.key==='ArrowRight')chon(true)};document.addEventListener('keydown',st.phim);cau()}

/* ---------- hết giờ: kỷ lục, quả, nhiệm vụ ngày ---------- */
function ttHet(){const st=TT;if(!st||st.xong)return;st.dong();if(st.g==='iq')return iqHet(st);const g=st.g,X=TT_TRO[g],T=ttData(),d=vnDay(),cu=T.b[g]||0;
  let q=0;const moc=st.diem>=X.moc&&T.dm[g]!==d,ky=cu>0&&st.diem>cu&&T.dk[g]!==d;
  if(moc){q+=1;T.dm[g]=d}if(ky){q+=2;T.dk[g]=d}
  if(st.diem>cu)T.b[g]=st.diem;if(st.diem>(T[g]||0))T[g]=st.diem;
  ttGapLuu();const nhan=q?addCV(q,1):0,xp=ACC.teacher?0:g==='iq'?6*st.dungSo:TT_XP*st.diem;if(xp)addXP(xp);try{qev('tt')}catch(e){}save();syncMine();
  if(st.diem>cu&&cu>0){sfx.thuong();confetti(120,.35)}else sfx.luot();
  $('#thuthach .ttgio').style.visibility='hidden';$('#thuthach .ttsan').innerHTML=`<div class="ttket" style="--c:${X.c};--d:${X.d}"><small>${X.n}</small><b class="ttso">${st.diem}</b>${g==='iq'?`<p class="iqdung">Đúng ${st.dungSo} câu × ${IQ_DIEM} + nhanh ${st.nhanh} = ${st.tho}<br><small>100 là mức trung bình, cao nhất 145</small></p>`:''}
    ${xp?`<p class="ttcc">+${xp} XP</p>`:''}<p>${st.diem>cu&&cu>0?'🎉 Kỷ lục mới!':st.diem===0?'Chưa có câu đúng, thử lại nhé!':cu===0?'Kỷ lục đầu tiên của em!':`Kỷ lục: ${cu}`}</p>
    ${q?`<p class="ttq">+${nhan||q} ${cvIco(22)}${ACC.teacher?' <small>(học sinh nhận; tài khoản thầy không nhận quả)</small>':''}</p>`:st.diem<X.moc?`<p class="ttgoi">Đạt ${X.moc} điểm để nhận quả hôm nay</p>`:''}
    <div class="ttnut"><button type="button" class="btn big" id="ttLai">Chơi lại</button><button type="button" class="btn alt" id="ttBXH">Bảng xếp hạng</button><button type="button" class="btn alt" id="ttVe">Trò khác</button></div></div>`;
  $('#ttLai').onclick=()=>{sfx.tap();ttVao(g)};$('#ttVe').onclick=()=>{sfx.tap();ttVe()};$('#ttBXH').onclick=()=>{sfx.tap();ttBang(g)}}

/* ---------- Bảng xếp hạng Thử thách: top 10 tuần, mỗi trò một bảng ---------- */
// Top 10 tuần CHUNG mọi khối (thầy chốt 11/12/2026), mỗi trò một bảng; tên kèm khối.
// Thầy chốt 12/12/2026: bảng là tab thứ ba trong mục Xếp hạng (client/trang-chu.js xhTab), thay cho bảng nổi trong trang Thi đấu;
// nút 🏆 Top 10 và nút Bảng xếp hạng sau lượt chơi mở thẳng tab này. Còn một trò thì tab mang tên trò, nhiều trò thì có nút chọn trò.
let ttXhG='nn';
function ttBang(g){ttXhG=g;xhMon='toan';xepHang('tt')} // bảng Thử thách nằm bên Toán; em chỉ học Tiếng Anh vẫn xem được (xepHang)
// Thầy chốt 12/12/2026: xếp theo KỶ LỤC MỌI THỜI GIAN (T.b, máy chủ gửi p.tt.b), không làm mới theo tuần, để các em nhìn kỷ lục mà phá.
function ttXh(){const H=ttHien();if(!H.some(([x])=>x===ttXhG))ttXhG=H[0][0];const g=ttXhG,me=ACC.id,T=ttData(),kl=p=>p.tt&&p.tt.b&&+p.tt.b[g]||0;
  const ds=PLAYERS.filter(p=>p.id!==me&&kl(p)>0).map(p=>({p,v:kl(p)}));
  if(!ACC.teacher&&(T.b[g]||0)>0)ds.push({p:{id:me,name:ACC.name,nick:P.nick,avatar:P.avatar,eq:P.eq,khoi:ACC.khoi},v:T.b[g]});
  ds.sort((a,b)=>b.v-a.v);const top=ds.slice(0,10),toi=ds.findIndex(x=>x.p.id===me);
  $('#xhBody').innerHTML=`${H.length>1?`<div class="seg tttab">${H.map(([x,X])=>`<button type="button" data-tb="${x}" class="${x===g?'on':''}">${X.n}</button>`).join('')}</div>`:''}
    <p class="xh-sub">${g==='iq'?'Điểm là trung bình 5 lượt gần nhất của mỗi bạn, mọi khối.':'Kỷ lục mọi thời gian, mọi khối. Ai phá được kỷ lục?'}</p>
    <div class="xh-ds">${top.length?top.map((x,i)=>`<button type="button" class="brow xhr${x.p.id===me?' me':''}${i<3?' top'+i:''}" data-p="${x.p.id}"><span class="bno">${i<3?['🥇','🥈','🥉'][i]:i+1}</span>${avatarOf(x.p,36)}<span class="bn"><b>${esc(x.p.id===me?'Em':x.p.nick||x.p.name||'?')}</b>${x.p.khoi?`<small>Lớp ${esc(String(x.p.khoi))}</small>`:''}</span><b class="blp">${x.v}</b></button>`).join('')
      :'<div class="tempty">Chưa ai lập kỷ lục. Em mở hàng nhé!</div>'}</div>
    ${toi>=10?`<p class="xh-muc">${g==='iq'?'Điểm':'Kỷ lục'} của em: ${ds[toi].v} điểm.</p>`:''}
    <button type="button" class="btn big" id="ttChoiXh" style="margin-top:14px">Chơi ${esc(TT_TRO[g].n)}</button>`;
  xhTab('tt');show('xhang');
  $$('#xhBody [data-tb]').forEach(b=>b.onclick=()=>{sfx.tap();ttXhG=b.dataset.tb;ttXh()});
  $('#ttChoiXh').onclick=()=>{sfx.tap();ttVao(g)};
  $$('#xhBody [data-p]').forEach(b=>b.onclick=()=>{sfx.tap();profFrom='xh';profile(b.dataset.p)})}
