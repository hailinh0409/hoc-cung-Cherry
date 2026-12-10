/* ---------- Thử thách 60 giây (thầy yêu cầu 10/12/2026; bản thử CHỈ TÀI KHOẢN GIÁO VIÊN) ----------
   File này ghép vào public/gv.js (scripts/gv-nguon.mjs), nên máy học sinh không tải và không thấy gì khác.
   Thầy chốt: đặt trong trang Thi đấu, dưới nút Thi đấu đơn (phương án A) + nhiệm vụ ngày "Chơi 1 lượt Thử thách" (D)
   + bảng xếp hạng Thử thách chỉ top 10. Lấy ý từ Góc đố của Cherry (Lật thẻ tìm cặp, Ước lượng nhanh, Phán quyết).
   3 trò, mỗi lượt 60 giây, sai trừ 3 giây, số tự sinh theo khối (thầy không phải soạn):
     nn  Nối nhanh   — hai cột thẻ, chạm hai thẻ bằng nhau; ghép xong thì thẻ mới vào chỗ trống
     nc  Nhẩm chớp   — phép tính nhẩm, gõ đáp số bằng bàn phím số; câu khó dần theo số câu đúng
     pq  Phán quyết  — mệnh đề Toán, chọn Đúng/Sai
   Điểm = số câu đúng trong 60 giây. Thưởng (mỗi trò, mỗi ngày): +1 quả lượt đầu đạt mốc, +2 quả khi phá kỷ lục của chính em
   (lần đầu chơi chỉ ghi kỷ lục). Quả tính chung trần ngày CV_NGAY với trận Thi đấu (addCV(n,1)).
   Dữ liệu: P.tt = {w: tuần, nn/nc/pq: điểm cao nhất tuần, b: {kỷ lục mọi lúc}, dm: {ngày đã nhận quả mốc}, dk: {ngày đã nhận quả kỷ lục}}.
   Bảng xếp hạng: máy chủ chép P.tt vào thẻ gọn (lib/xep-hang.js theOf) và gửi top 10 tuần của khối em.
   Khi thầy chốt cho học sinh: chuyển file này sang app (hoặc tải riêng như luyen-tap.js), bỏ điều kiện GV() ở ttMo. */
const TT_GIAY=60,TT_PHAT=3;
const TT_TRO={
  nn:{n:'Nối nhanh',c:'#3aa8e0',d:'#2584b8',moc:8,ico:'⇄',m:'Chạm hai thẻ bằng nhau'},
  nc:{n:'Nhẩm chớp',c:'#ff7a59',d:'#e85a3a',moc:10,ico:'7×8',m:'Gõ đáp số thật nhanh'},
  pq:{n:'Phán quyết',c:'#8d7bff',d:'#6a57e0',moc:12,ico:'Đ/S',m:'Đúng hay sai?'}};
const TT_BOLT=s=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><path d="M13.5 2L4 13.5h6.5L9 22l10-12h-6.6z" fill="#ff7a59" stroke="#b8285c" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
let TT=null; // lượt đang chơi

// Có Thử thách không (bản thử: chỉ giáo viên). Khi mở cho học sinh: return true
function ttMo(){return GV()}
const ttRnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const ttPick=a=>a[Math.floor(Math.random()*a.length)];
const ttKhoi=()=>{const k=parseInt(curK||ACC&&ACC.khoi,10);return k>=6&&k<=9?k:k>9?9:6};
const ttTuan=()=>weekId(); // thứ Hai đầu tuần, như bảng Tiến bộ tuần
function ttData(){if(!P.tt||typeof P.tt!=='object')P.tt={};const t=P.tt,w=ttTuan();
  if(t.w!==w){t.w=w;for(const g in TT_TRO)t[g]=0}t.b=t.b||{};t.dm=t.dm||{};t.dk=t.dk||{};return t}

/* ---------- viết số, phân số, căn ---------- */
const ttS=n=>String(n).replace('-','−').replace('.',',');
const ttGcd=(a,b)=>b?ttGcd(b,a%b):Math.abs(a);
const ttF=(a,b)=>{const s=a*b<0?'−':'';return `${s}<span class="ttf"><b>${Math.abs(a)}</b><i>${Math.abs(b)}</i></span>`};
const ttFr=(a,b)=>{const g=ttGcd(a,b);a/=g;b/=g;if(b<0){a=-a;b=-b}return b===1?ttS(a):ttF(a,b)};
const ttKF=(a,b)=>{const g=ttGcd(a,b);a/=g;b/=g;if(b<0){a=-a;b=-b}return 'f'+a+'/'+b};
const ttCan=(x,k)=>`<span class="ttc">${k?`<sup>${k}</sup>`:''}√<span>${x}</span></span>`;
const ttMu=(b,e)=>`${b}<sup>${e}</sup>`;
const ttX=(c,m)=>{if(!m)return ttS(c);const h=c===1?'':c===-1?'−':ttS(c);return `${h}<i>x</i>${m>1?`<sup>${m}</sup>`:''}`};
const ttDa=(...t)=>{let s='';t.forEach(([c,m],i)=>{if(!c)return;if(s)s+=c<0?' − ':' + ';else if(c<0)s+='−';s+=ttX(Math.abs(c),m)});return s||'0'};
const TT_TP=[[1,2,'0,5'],[1,4,'0,25'],[3,4,'0,75'],[1,5,'0,2'],[2,5,'0,4'],[3,5,'0,6'],[4,5,'0,8'],[1,8,'0,125'],[3,8,'0,375'],[3,10,'0,3'],[7,10,'0,7'],[1,20,'0,05'],[3,20,'0,15'],[9,10,'0,9']];

/* ---------- Nối nhanh: cặp {a, b, k} (k = giá trị chung; hai thẻ cùng k là một cặp) ---------- */
const TT_CAP={
  6:[()=>{const x=ttRnd(3,12),y=ttRnd(3,12);return {a:`${x} × ${y}`,b:ttS(x*y),k:'v'+x*y}},
     ()=>{const [b,e]=ttPick([[2,ttRnd(3,7)],[3,ttRnd(2,4)],[4,ttRnd(2,3)],[5,ttRnd(2,3)],[10,ttRnd(2,4)],[ttRnd(6,9),2]]);return {a:ttMu(b,e),b:ttS(b**e),k:'v'+b**e}},
     ()=>{const [p,q]=ttPick([[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[4,5],[5,6],[3,7],[5,8],[4,9],[7,10]]),m=ttRnd(2,6);return {a:ttF(p,q),b:ttF(p*m,q*m),k:ttKF(p,q)}},
     ()=>{const [p,q,d]=ttPick(TT_TP);return {a:ttF(p,q),b:d,k:ttKF(p,q)}},
     ()=>{const x=ttRnd(2,9)*ttRnd(2,9),y=ttPick([2,3,4,5,6]);return {a:`${x*y} : ${y}`,b:ttS(x),k:'v'+x}}],
  7:[()=>{const x=ttRnd(2,9),y=ttRnd(2,9),s=ttPick([[-1,1],[1,-1],[-1,-1]]);return {a:`${s[0]<0?`(−${x})`:x} · ${s[1]<0?`(−${y})`:y}`,b:ttS(s[0]*s[1]*x*y),k:'v'+s[0]*s[1]*x*y}},
     ()=>{const [p,q,d]=ttPick(TT_TP),s=ttPick([1,-1]);return {a:ttF(s*p,q),b:(s<0?'−':'')+d,k:ttKF(s*p,q)}},
     ()=>{const n=ttRnd(2,15);return {a:ttCan(n*n),b:ttS(n),k:'v'+n}},
     ()=>{const [b,e]=ttPick([[-2,ttRnd(2,5)],[-3,ttRnd(2,3)],[-1,ttRnd(3,8)],[-5,2],[-10,ttRnd(2,3)]]);return {a:ttMu(`(${ttS(b)})`,e),b:ttS(b**e),k:'v'+b**e}},
     ()=>{const [p,q]=ttPick([[1,2],[2,3],[3,4],[1,3],[2,5],[3,5]]),s=ttPick([1,-1]);return {a:ttMu(`(${ttF(s*p,q)})`,2),b:ttF(p*p,q*q),k:ttKF(p*p,q*q)}}],
  8:[()=>{const a=ttRnd(1,7),t=ttRnd(0,2),A=t===0?ttDa([1,2],[2*a,1],[a*a,0]):t===1?ttDa([1,2],[-2*a,1],[a*a,0]):ttDa([1,2],[-a*a,0]);
       return {a:t===0?`(<i>x</i> + ${a})<sup>2</sup>`:t===1?`(<i>x</i> − ${a})<sup>2</sup>`:`(<i>x</i> − ${a})(<i>x</i> + ${a})`,b:A,k:'p'+t+'_'+a}},
     ()=>{const a=ttRnd(2,5),b=ttRnd(2,5),m=ttRnd(1,3),n=ttRnd(1,3);return {a:`${ttX(a,m)} · ${ttX(b,n)}`,b:ttX(a*b,m+n),k:'m'+a*b+'_'+(m+n)}},
     ()=>{const x=ttPick([11,12,13,14,15,19,21,25,31,41,51,99,101]);return {a:ttMu(x,2),b:ttS(x*x),k:'v'+x*x}},
     ()=>{const a=ttPick([20,30,40,50,60,100]),d=ttRnd(1,3);return {a:`${a+d} · ${a-d}`,b:ttS(a*a-d*d),k:'v'+(a*a-d*d)}},
     ()=>{const a=ttRnd(2,6),b=ttRnd(1,6);return {a:`${ttX(a,1)}(<i>x</i> + ${b})`,b:ttDa([a,2],[a*b,1]),k:'q'+a+'_'+b}}],
  9:[()=>{const a=ttRnd(2,6),b=ttPick([2,3,5,6,7]);return {a:ttCan(a*a*b),b:`${a}${ttCan(b)}`,k:'r'+a+'_'+b}},
     ()=>{const [p,q]=ttPick([[2,8],[3,12],[2,18],[5,20],[3,27],[2,32],[6,24],[7,28],[5,45],[2,50]]);return {a:`${ttCan(p)} · ${ttCan(q)}`,b:ttS(Math.sqrt(p*q)),k:'v'+Math.sqrt(p*q)}},
     ()=>{const n=ttRnd(1,9);return {a:ttCan('0,'+String(n*n).padStart(2,'0')),b:'0,'+n,k:'d'+n}},
     ()=>{const n=ttRnd(2,5),s=ttPick([1,-1]);return {a:ttCan(ttS(s*n**3),3),b:ttS(s*n),k:'v'+s*n}},
     ()=>{const [a,b,k]=ttPick([['sin 30°',ttF(1,2),'h'],['cos 60°',ttF(1,2),'h'],['tan 45°','1','1'],['sin 45°',`${ttF(1,2).replace('<b>1</b>','<b>'+ttCan(2)+'</b>')}`,'s2'],
       ['cos 45°',`${ttF(1,2).replace('<b>1</b>','<b>'+ttCan(2)+'</b>')}`,'s2'],['cos 30°',ttF(1,2).replace('<b>1</b>','<b>'+ttCan(3)+'</b>'),'s3'],['sin 60°',ttF(1,2).replace('<b>1</b>','<b>'+ttCan(3)+'</b>'),'s3'],
       ['tan 60°',ttCan(3),'t3'],['cot 30°',ttCan(3),'t3'],['cot 45°','1','1']]);return {a,b,k:'g'+k}}]};

/* ---------- Nhẩm chớp: câu {q, a} (a nguyên), mức L = 0..3 tăng theo số câu đúng ---------- */
const TT_NHAM={
  6:[()=>{const a=ttRnd(12,89),b=ttRnd(11,89);return ttPick([{q:`${a} + ${b}`,a:a+b},{q:`${a+b} − ${b}`,a}])},
     ()=>{const a=ttRnd(3,12),b=ttRnd(3,12);return ttPick([{q:`${a} × ${b}`,a:a*b},{q:`${a*b} : ${a}`,a:b}])},
     ()=>{const a=ttRnd(12,49),b=ttRnd(3,9);return ttPick([{q:`${a} × ${b}`,a:a*b},{q:ttMu(ttRnd(11,15),2),a:null}])},
     ()=>{const x=ttRnd(5,60),a=ttRnd(5,40);return ttPick([{q:`<i>x</i> + ${a} = ${x+a}<br><small><i>x</i> = ?</small>`,a:x},{q:`<i>x</i> − ${a} = ${x}<br><small><i>x</i> = ?</small>`,a:x+a},{q:ttMu(2,ttRnd(4,10)),a:null}])}],
  7:[()=>{const a=ttRnd(2,30),b=ttRnd(2,30);return ttPick([{q:`(−${a}) + ${b}`,a:b-a},{q:`${a} − ${b}`,a:a-b},{q:`${a} − (−${b})`,a:a+b}])},
     ()=>{const a=ttRnd(2,12),b=ttRnd(2,12);return ttPick([{q:`(−${a}) · ${b}`,a:-a*b},{q:`(−${a}) · (−${b})`,a:a*b},{q:`(−${a*b}) : ${b}`,a:-a}])},
     ()=>{const [b,e]=ttPick([[-2,ttRnd(2,6)],[-3,ttRnd(2,4)],[-1,ttRnd(5,9)],[-4,2],[-5,ttRnd(2,3)]]);return ttPick([{q:ttMu(`(${ttS(b)})`,e),a:b**e},{q:ttCan(ttRnd(2,20)**2),a:null}])},
     ()=>{const x=ttRnd(-20,20)||7,a=ttRnd(2,15);return ttPick([{q:`<i>x</i> − (−${a}) = ${ttS(x+a)}<br><small><i>x</i> = ?</small>`,a:x},{q:`2<i>x</i> = ${ttS(2*x)}<br><small><i>x</i> = ?</small>`,a:x},{q:`|${ttS(x)}| + |−${a}|`,a:Math.abs(x)+a}])}],
  8:[()=>{const x=ttRnd(11,25);return {q:ttMu(x,2),a:x*x}},
     ()=>{const a=ttPick([20,30,40,50,60,70,100]),d=ttRnd(1,3);return {q:`${a+d} · ${a-d}`,a:a*a-d*d}},
     ()=>{const a=ttRnd(30,80),d=ttRnd(1,5);return {q:`${ttMu(a+d,2)} − ${ttMu(a-d,2)}`,a:4*a*d}},
     ()=>{const k=ttRnd(9,30);return ttPick([{q:`<i>x</i><sup>2</sup> + 2<i>x</i> + 1 tại <i>x</i> = ${k}`,a:(k+1)**2},{q:`<i>x</i><sup>2</sup> − 2<i>x</i> + 1 tại <i>x</i> = ${k+1}`,a:k*k},{q:ttMu(ttPick([99,101,98,102,49,51]),2),a:null}])}],
  9:[()=>{const n=ttRnd(4,20);return ttPick([{q:ttCan(n*n),a:n},{q:`${ttCan(n*n)} − ${ttCan(ttRnd(1,9)**2)}`,a:null}])},
     ()=>{const [a,b,c]=ttPick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20],[7,24,25]]);return {q:ttCan(`${ttMu(a,2)} + ${ttMu(b,2)}`),a:c}},
     ()=>{const n=ttRnd(2,6),s=ttPick([1,-1]);return ttPick([{q:ttCan(ttS(s*n**3),3),a:s*n},{q:`${ttCan('<i>x</i>')} = ${n+4}<br><small><i>x</i> = ?</small>`,a:(n+4)**2}])},
     ()=>{const x=ttRnd(-12,12)||5,a=ttRnd(2,6),b=ttRnd(1,20);return {q:`${a}<i>x</i> − ${b} = ${ttS(a*x-b)}<br><small><i>x</i> = ?</small>`,a:x}}]};
// câu có a:null là luỹ thừa/căn: tự tính đáp số từ chữ (tránh viết hai lần)
function ttNham(k,L){for(let i=0;i<20;i++){const c=TT_NHAM[k][Math.min(3,L)]();if(c.a!=null)return c;
  const m=c.q.match(/^(\d+)<sup>(\d+)<\/sup>$/);if(m)return {q:c.q,a:(+m[1])**(+m[2])};
  const r=c.q.match(/√<span>(\d+)<\/span><\/span> − <span class="ttc">√<span>(\d+)/);if(r)return {q:c.q,a:Math.sqrt(+r[1])-Math.sqrt(+r[2])};
  const s=c.q.match(/√<span>(\d+)<\/span>/);if(s)return {q:c.q,a:Math.round(Math.sqrt(+s[1]))}}
  return {q:'7 × 8',a:56}}

/* ---------- Phán quyết: mệnh đề {s, t} (t = đúng/sai), khoảng một nửa đúng ---------- */
const ttNT=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
const ttLech=v=>v+ttPick([-2,-1,1,2,10,-10].filter(d=>v+d!==v));
const TT_PHAN={
  6:[()=>{const n=ttRnd(100,999),k=ttPick([3,9]);return {s:`${n} chia hết cho ${k}`,t:n%k===0}},
     ()=>{const n=ttPick([ttRnd(2,97),ttPick([2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]),ttPick([51,57,87,91,93,49,77,39,27,1])]);return {s:`${n} là số nguyên tố`,t:ttNT(n)}},
     ()=>{let a,b,c,d;do{a=ttRnd(1,9);b=ttRnd(a+1,12);c=ttRnd(1,9);d=ttRnd(c+1,12)}while(a*d===b*c);return {s:`${ttF(a,b)} > ${ttF(c,d)}`,t:a*d>b*c}},
     ()=>{const g=ttRnd(2,9),a=g*ttRnd(2,7),b=g*ttRnd(2,7),G=ttGcd(a,b),v=ttPick([G,G,g===G?G*2:g]);return {s:`ƯCLN(${a}, ${b}) = ${v}`,t:v===G}},
     ()=>{const b=ttRnd(2,5),e=ttRnd(2,4),v=ttPick([b**e,b*e,ttLech(b**e)]);return {s:`${ttMu(b,e)} = ${v}`,t:v===b**e}},
     ()=>ttPick([{s:'Hình vuông có bốn cạnh bằng nhau',t:true},{s:'Hình chữ nhật có bốn cạnh bằng nhau',t:false},{s:'Hình thoi có hai đường chéo vuông góc',t:true},{s:'Số 0 là số tự nhiên nhỏ nhất',t:true},{s:'Mọi số chẵn đều là hợp số',t:false},{s:'Số 1 là số nguyên tố',t:false}])],
  7:[()=>{let a,b,c,d;do{a=ttRnd(1,9);b=ttRnd(2,12);c=ttRnd(1,9);d=ttRnd(2,12)}while(a*d===b*c);return {s:`${ttF(-a,b)} < ${ttF(-c,d)}`,t:-a*d<-c*b}},
     ()=>{const a=ttRnd(2,9),e=ttRnd(2,5);return {s:`${ttMu(`(−${a})`,e)} là số âm`,t:e%2===1}},
     ()=>{const [a,b]=ttPick([[3,4],[6,8],[5,12],[1,1],[2,3]]),t=ttRnd(0,1);return t?{s:`${ttCan(`${ttMu(a,2)} + ${ttMu(b,2)}`)} = ${a} + ${b}`,t:false}:{s:`${ttCan(ttMu(a,2))} = ${a}`,t:true}},
     ()=>{const a=ttRnd(30,80),b=ttRnd(30,90),c=180-a-b,v=ttPick([c,c,c+10]);return {s:`Tam giác có hai góc ${a}° và ${b}° thì góc còn lại bằng ${v}°`,t:v===c}},
     ()=>{const x=ttRnd(-9,9)||4,a=ttRnd(2,9),v=ttPick([x,x,-x||3]);return {s:`Nếu <i>x</i> + ${a} = ${ttS(x+a)} thì <i>x</i> = ${ttS(v)}`,t:v===x}},
     ()=>ttPick([{s:'|<i>x</i>| ≥ 0 với mọi số <i>x</i>',t:true},{s:'|−5| = −5',t:false},{s:'Hai góc đối đỉnh thì bằng nhau',t:true},{s:'Hai góc bằng nhau thì đối đỉnh',t:false},{s:'0,(3) = '+ttF(1,3),t:true},{s:'Số hữu tỉ âm nhỏ hơn số hữu tỉ dương',t:true}])],
  8:[()=>{const a=ttRnd(2,7),m=ttPick([2*a,2*a,a,a*a]);return {s:`(<i>x</i> + ${a})<sup>2</sup> = ${ttDa([1,2],[m,1],[a*a,0])}`,t:m===2*a}},
     ()=>{const a=ttRnd(2,7);return ttPick([{s:`(<i>x</i> + ${a})<sup>2</sup> = <i>x</i><sup>2</sup> + ${a*a}`,t:false},{s:`<i>x</i><sup>2</sup> − ${a*a} = (<i>x</i> − ${a})(<i>x</i> + ${a})`,t:true},{s:`<i>x</i><sup>2</sup> − ${a*a} = (<i>x</i> − ${a})<sup>2</sup>`,t:false}])},
     ()=>{const a=ttRnd(30,70),d=ttRnd(1,4),v=ttPick([4*a*d,4*a*d,2*a*d]);return {s:`${ttMu(a+d,2)} − ${ttMu(a-d,2)} = ${v}`,t:v===4*a*d}},
     ()=>{const a=ttRnd(60,120),b=ttRnd(60,110),c=ttRnd(50,100),d=360-a-b-c,v=ttPick([d,d,d+20]);return d>20&&d<170?{s:`Tứ giác có ba góc ${a}°, ${b}°, ${c}° thì góc thứ tư bằng ${v}°`,t:v===d}:{s:'Tổng các góc của một tứ giác bằng 360°',t:true}},
     ()=>ttPick([{s:'Hình bình hành có hai đường chéo bằng nhau',t:false},{s:'Hình chữ nhật có hai đường chéo bằng nhau',t:true},{s:'Hình thoi có hai đường chéo vuông góc',t:true},{s:'Hình thang cân có hai đường chéo bằng nhau',t:true},{s:'Tứ giác có hai đường chéo bằng nhau là hình chữ nhật',t:false},{s:'Hình vuông vừa là hình chữ nhật vừa là hình thoi',t:true}]),
     ()=>{const a=ttRnd(2,6),b=ttRnd(2,6),m=ttRnd(1,3),n=ttRnd(1,3),e=ttPick([m+n,m+n,m*n===m+n?m+n+1:m*n]);return {s:`${ttX(a,m)} · ${ttX(b,n)} = ${ttX(a*b,e)}`,t:e===m+n}}],
  9:[()=>{const [a,b]=ttPick([[9,16],[16,9],[36,64],[25,144],[4,9]]);return ttPick([{s:`${ttCan(a+b)} = ${ttCan(a)} + ${ttCan(b)}`,t:false},{s:`${ttCan(a*b)} = ${ttCan(a)} · ${ttCan(b)}`,t:true}])},
     ()=>{const a=ttRnd(2,6),b=ttPick([2,3,5,6,7]),v=ttPick([a,a,a*a,a+1]);return {s:`${ttCan(a*a*b)} = ${v}${ttCan(b)}`,t:v===a}},
     ()=>{const a=ttRnd(2,9);return ttPick([{s:`${ttCan(`(−${a})<sup>2</sup>`)} = −${a}`,t:false},{s:`${ttCan(`(−${a})<sup>2</sup>`)} = ${a}`,t:true}])},
     ()=>ttPick([{s:'sin 30° = cos 60°',t:true},{s:'sin 30° = cos 30°',t:false},{s:'tan 45° = 1',t:true},{s:'sin 60° = '+ttF(1,2),t:false},{s:'Với góc nhọn α: sin α < 1',t:true},{s:'Với góc nhọn α: tan α · cot α = 1',t:true},{s:'sin<sup>2</sup> α + cos<sup>2</sup> α = 2',t:false}]),
     ()=>{const x=ttRnd(-6,6)||2,a=ttRnd(2,5),b=ttRnd(1,9),v=ttPick([x,x,-x||3,x+1]);return {s:`<i>x</i> = ${ttS(v)} là nghiệm của ${a}<i>x</i> − ${b} = ${ttS(a*x-b)}`,t:v===x}},
     ()=>ttPick([{s:'Đường kính là dây lớn nhất của đường tròn',t:true},{s:'Góc nội tiếp bằng góc ở tâm cùng chắn một cung',t:false},{s:'Góc nội tiếp chắn nửa đường tròn là góc vuông',t:true},{s:'Tứ giác nội tiếp có tổng hai góc đối bằng 180°',t:true},{s:'Mọi hình thang đều nội tiếp được đường tròn',t:false}])]};
function ttPhan(k,cu){for(let i=0;i<30;i++){const c=ttPick(TT_PHAN[k])();if(c&&c.s!==cu)return c}return {s:'2 + 2 = 4',t:true}}

/* ---------- Dải Thử thách trong trang Thi đấu (client/app.js ranked gọi) ---------- */
function ttDai(khoa){if(!ttMo())return;const B=$('#rankedBody');if(!B)return;const T=ttData();
  const neo=B.querySelector('#rPlay,#rPromo,#rHw')||B.querySelector('.rlock');if(!neo)return;
  const d=document.createElement('div');d.className='ttdai'+(khoa?' khoa':'');
  d.innerHTML=`<div class="tthd"><span class="ttbo">${TT_BOLT(34)}</span><span><b>Thử thách 60 giây</b><small>${khoa?'Làm xong bài thầy giao để mở':'Phá kỷ lục của chính em'}</small></span>
    <button type="button" class="tttop" id="ttTop" aria-label="Bảng xếp hạng Thử thách">🏆<small>Top 10</small></button></div>
    <div class="ttgs">${Object.entries(TT_TRO).map(([g,X])=>`<button type="button" class="ttg" data-tt="${g}" style="--c:${X.c}"${khoa?' disabled':''}><i>${X.ico}</i><b>${X.n}</b><em>${T.b[g]?'Kỷ lục '+T.b[g]:'Chưa chơi'}</em></button>`).join('')}</div>`;
  neo.after(d);
  d.querySelectorAll('[data-tt]').forEach(b=>b.onclick=()=>{sfx.tap();ttVao(b.dataset.tt)});
  $('#ttTop').onclick=()=>{sfx.tap();ttBang('nn')}}

/* ---------- màn chơi ---------- */
function ttMan(){let s=$('#thuthach');if(!s){s=document.createElement('section');s.className='scr';s.id='thuthach';
    s.innerHTML='<div class="scrollv" id="ttBody"></div>';$('#app').insertBefore(s,$('#ovl'))}return $('#ttBody')}
function ttVe(){if(TT&&TT.dong)TT.dong();TT=null;ranked()}
function ttDau(g){const X=TT_TRO[g];return `<div class="ttbar"><button type="button" class="ttlui" id="ttLui" aria-label="Quay lại">‹</button><b>${X.n}</b>
  <span class="ttdiem"><small>Điểm</small><b id="ttDiem">0</b></span></div>
  <div class="ttgio"><i id="ttGio"></i><span id="ttGs">${TT_GIAY}</span></div>`}
function ttVao(g){const X=TT_TRO[g],T=ttData(),el=ttMan();show('thuthach');
  el.innerHTML=ttDau(g)+`<div class="ttsan"><div class="ttbatdau" style="--c:${X.c};--d:${X.d}"><i>${X.ico}</i><b>${X.n}</b><p>${X.m}</p>
    <p class="ttluat">60 giây · sai trừ ${TT_PHAT} giây · Kỷ lục: <b>${T.b[g]||0}</b></p><button type="button" class="btn big" id="ttGo">Bắt đầu</button></div></div>`;
  $('#ttLui').onclick=()=>{sfx.tap();ttVe()};$('#ttGo').onclick=()=>{sfx.tap();ttDem(g)}}
function ttDem(g){const s=$('#thuthach .ttsan');let n=3;const b=()=>{if(!$('#thuthach.on'))return;if(n===0)return ttChoi(g);s.innerHTML=`<div class="ttdem">${n}</div>`;sfx.tiep();n--;setTimeout(b,650)};b()}
function ttChoi(g){const k=ttKhoi(),het=Date.now()+TT_GIAY*1000;
  TT={g,k,diem:0,nsai:0,chuoi:0,het,xong:false};const st=TT;
  const tick=()=>{if(TT!==st||st.xong)return;const con=Math.max(0,st.het-Date.now());$('#ttGio').style.width=con/(TT_GIAY*10)+'%';
    $('#ttGs').textContent=Math.ceil(con/1000);$('#thuthach .ttgio').classList.toggle('gap',con<10000);if(con<=0)return ttHet();st.t=requestAnimationFrame(tick)};
  st.dong=()=>{st.xong=true;cancelAnimationFrame(st.t);document.removeEventListener('keydown',st.phim||(()=>{}))};
  st.dung=el=>{st.diem++;st.chuoi++;sfx.dung();$('#ttDiem').textContent=st.diem;if(el){el.classList.remove('ttno');void el.offsetWidth;el.classList.add('ttok')}
    if(st.chuoi>0&&st.chuoi%5===0)ttBay(`Chuỗi ${st.chuoi}!`)};
  st.loi=el=>{st.nsai++;st.chuoi=0;st.het-=TT_PHAT*1000;sfx.sai();ttBay(`−${TT_PHAT} giây`,1);if(el){el.classList.remove('ttno');void el.offsetWidth;el.classList.add('ttno')}};
  ({nn:ttNoi,nc:ttNhamChop,pq:ttPhanQuyet})[g](st);tick()}
function ttBay(t,xau){const s=$('#thuthach .ttsan');if(!s)return;const d=document.createElement('div');d.className='ttbay'+(xau?' xau':'');d.textContent=t;s.appendChild(d);setTimeout(()=>d.remove(),900)}

// Nối nhanh: 4 hàng, chạm một thẻ cột trái và một thẻ cột phải cùng giá trị
function ttNoi(st){const s=$('#thuthach .ttsan'),N=4,L=[],R=[];
  const moi=()=>{const co=new Set([...L,...R].filter(Boolean).map(x=>x.k));for(let i=0;i<40;i++){const c=ttPick(TT_CAP[st.k])();if(!co.has(c.k))return c}return null};
  for(let i=0;i<N;i++){const c=moi();L.push(c);R.push(c)}
  const Rv=shuffle(R.map((c,i)=>i)).map(i=>R[i]);R.splice(0,N,...Rv);
  s.innerHTML=`<div class="ttnoi"><div class="ttcot" id="ttL"></div><div class="ttcot" id="ttR"></div></div>`;
  const ve=(id,A,ben)=>{$(id).innerHTML=A.map((c,i)=>`<button type="button" class="ttthe" data-b="${ben}" data-i="${i}">${c.a===undefined?'':ben==='l'?c.a:c.b}</button>`).join('')};
  ve('#ttL',L,'l');ve('#ttR',R,'r');let chon=null;
  s.onclick=e=>{const b=e.target.closest('.ttthe');if(!b||st.xong||b.classList.contains('di'))return;const ben=b.dataset.b,i=+b.dataset.i;
    if(!chon||chon.ben===ben){if(chon)chon.el.classList.remove('on');chon={ben,i,el:b};b.classList.add('on');sfx.chon();return}
    const li=ben==='l'?i:chon.i,ri=ben==='r'?i:chon.i,lb=ben==='l'?b:chon.el,rb=ben==='r'?b:chon.el;chon.el.classList.remove('on');chon=null;
    if(L[li].k===R[ri].k){st.dung();lb.classList.add('di');rb.classList.add('di');
      setTimeout(()=>{if(st.xong)return;const c=moi();if(!c)return;L[li]=c;R[ri]=c;lb.innerHTML=c.a;rb.innerHTML=c.b;lb.classList.remove('di');rb.classList.remove('di');lb.classList.add('vao');rb.classList.add('vao');
        setTimeout(()=>{lb.classList.remove('vao');rb.classList.remove('vao')},300)},220)}
    else{st.loi(lb);rb.classList.remove('ttno');void rb.offsetWidth;rb.classList.add('ttno')}}}

// Nhẩm chớp: bàn phím số, câu khó dần (mỗi 5 câu đúng lên một mức)
function ttNhamChop(st){const s=$('#thuthach .ttsan');let c=null,go='';
  s.innerHTML=`<div class="ttcau" id="ttCau"></div><div class="ttgo" id="ttGo2"><span class="ph">Gõ đáp số</span></div>
    <div class="ttphim">${['1','2','3','⌫','4','5','6','−','7','8','9','0'].map(x=>`<button type="button" data-k="${x}">${x}</button>`).join('')}<button type="button" class="ttok2" data-k="ok">OK</button></div>`;
  const ve=()=>{$('#ttGo2').innerHTML=go?ttS(go).replace('-','−'):'<span class="ph">Gõ đáp số</span>'};
  const cau=()=>{let n;do{n=ttNham(st.k,Math.floor(st.diem/5))}while(c&&n.q===c.q);c=n;$('#ttCau').innerHTML=`<div>${c.q}</div>`;go='';ve()};
  const bam=k=>{if(st.xong)return;if(k==='⌫')go=go.slice(0,-1);else if(k==='−')go=go.startsWith('-')?go.slice(1):'-'+go;
    else if(k==='ok'){if(!go||go==='-')return;if(+go===c.a){st.dung($('#ttCau'));cau()}else{st.loi($('#ttGo2'));go='';ve()}return}
    else if(go.replace('-','').length<6)go+=k;sfx.tap();ve()};
  s.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>bam(b.dataset.k));
  st.phim=e=>{if(/^\d$/.test(e.key))bam(e.key);else if(e.key==='Backspace')bam('⌫');else if(e.key==='-')bam('−');else if(e.key==='Enter')bam('ok')};
  document.addEventListener('keydown',st.phim);cau()}

// Phán quyết: thẻ mệnh đề, hai nút Sai / Đúng (bàn phím: ← sai, → đúng)
function ttPhanQuyet(st){const s=$('#thuthach .ttsan');let c=null;
  s.innerHTML=`<div class="ttmd" id="ttMd"></div><div class="ttds"><button type="button" class="ttsai" data-d="0">Sai</button><button type="button" class="ttdung" data-d="1">Đúng</button></div>`;
  const cau=()=>{c=ttPhan(st.k,c&&c.s);const m=$('#ttMd');m.innerHTML=`<div>${c.s}</div>`;m.classList.remove('vao');void m.offsetWidth;m.classList.add('vao')};
  const chon=d=>{if(st.xong)return;if(d===c.t){st.dung();cau()}else{st.loi($('#ttMd'));cau()}};
  s.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>chon(b.dataset.d==='1'));
  st.phim=e=>{if(e.key==='ArrowLeft')chon(false);else if(e.key==='ArrowRight')chon(true)};document.addEventListener('keydown',st.phim);cau()}

/* ---------- hết giờ: kỷ lục, quả, nhiệm vụ ngày ---------- */
function ttHet(){const st=TT;if(!st||st.xong)return;st.dong();const g=st.g,X=TT_TRO[g],T=ttData(),d=vnDay(),cu=T.b[g]||0;
  let q=0;const moc=st.diem>=X.moc&&T.dm[g]!==d,ky=cu>0&&st.diem>cu&&T.dk[g]!==d;
  if(moc){q+=1;T.dm[g]=d}if(ky){q+=2;T.dk[g]=d}
  if(st.diem>cu)T.b[g]=st.diem;if(st.diem>(T[g]||0))T[g]=st.diem;
  const nhan=q?addCV(q,1):0;try{qev('tt')}catch(e){}save();syncMine();
  if(st.diem>cu&&cu>0){sfx.thuong();confetti(120,.35)}else sfx.luot();
  $('#thuthach .ttgio').style.visibility='hidden';$('#thuthach .ttsan').innerHTML=`<div class="ttket" style="--c:${X.c};--d:${X.d}"><small>${X.n}</small><b class="ttso">${st.diem}</b>
    <p>${st.diem>cu&&cu>0?'🎉 Kỷ lục mới!':st.diem===0?'Chưa có câu đúng, thử lại nhé!':cu===0?'Kỷ lục đầu tiên của em!':`Kỷ lục: ${cu}`}</p>
    ${q?`<p class="ttq">+${nhan||q} ${cvIco(22)}${ACC.teacher?' <small>(học sinh nhận; tài khoản thầy không nhận quả)</small>':''}</p>`:st.diem<X.moc?`<p class="ttgoi">Đạt ${X.moc} điểm để nhận quả hôm nay</p>`:''}
    <div class="ttnut"><button type="button" class="btn big" id="ttLai">Chơi lại</button><button type="button" class="btn alt" id="ttBXH">Bảng xếp hạng</button><button type="button" class="btn alt" id="ttVe">Về Thi đấu</button></div></div>`;
  $('#ttLai').onclick=()=>{sfx.tap();ttVao(g)};$('#ttVe').onclick=()=>{sfx.tap();ttVe()};$('#ttBXH').onclick=()=>{sfx.tap();ttBang(g)}}

/* ---------- Bảng xếp hạng Thử thách: top 10 tuần, khối của em, mỗi trò một bảng ---------- */
function ttBang(g){const w=ttTuan(),k=String(ACC.teacher?curK:ACC.khoi||curK),me=ACC.id,T=ttData();
  const ds=PLAYERS.filter(p=>p.id!==me&&String(p.khoi)===k&&p.tt&&p.tt.w===w&&(+p.tt[g]||0)>0).map(p=>({p,v:+p.tt[g]}));
  if(!ACC.teacher&&(T[g]||0)>0)ds.push({p:{id:me,name:ACC.name,nick:P.nick,avatar:P.avatar,eq:P.eq,khoi:ACC.khoi},v:T[g]});
  ds.sort((a,b)=>b.v-a.v);const top=ds.slice(0,10),toi=ds.findIndex(x=>x.p.id===me);
  overlay(`<h2 class="tth2">🏆 Top 10 tuần này</h2><div class="seg tttab">${Object.entries(TT_TRO).map(([x,X])=>`<button type="button" data-tb="${x}" class="${x===g?'on':''}">${X.n}</button>`).join('')}</div>
    <p class="tnote2">Khối ${esc(k)} · điểm cao nhất từ thứ Hai, làm mới mỗi tuần</p>
    <div class="ttbxh">${top.length?top.map((x,i)=>`<div class="brow${x.p.id===me?' me':''}${i<3?' top'+i:''}"><span class="bno">${i<3?['🥇','🥈','🥉'][i]:i+1}</span>${avatarOf(x.p,34)}<span class="bn"><b>${esc(x.p.nick||x.p.name||'?')}</b></span><b class="blp">${x.v}</b></div>`).join('')
      :'<div class="tempty">Tuần này chưa ai chơi. Em mở hàng nhé!</div>'}</div>
    ${toi>=10?`<p class="tnote2">Em đang hạng ${toi+1} với ${ds[toi].v} điểm.</p>`:''}<button class="btn alt" id="ttDong">Đóng</button>`);
  $$('#panel [data-tb]').forEach(b=>b.onclick=()=>{sfx.tap();ttBang(b.dataset.tb)});$('#ttDong').onclick=closeOvl}
