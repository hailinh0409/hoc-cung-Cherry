/* ---------- Đố IQ (thầy yêu cầu 12/12/2026), một trò của Thử thách (client/thu-thach.js, TT_TRO.iq) ----------
   Ghép vào public/moi.js ngay sau thu-thach.js (scripts/gv-nguon.mjs moiNguon).
   6 dạng đố kiểu IQ, máy tự sinh câu (thầy không soạn): hình khác loại, hình tiếp theo, số khác loại, số tiếp theo,
   hệ thức sai quy luật, hệ thức theo quy luật (phép ★ bí ẩn). Thầy dặn 12/12: KHÔNG QUÁ ĐÁNH ĐỐ.
   Nguyên tắc thầy chốt 12/12:
   - Kiến thức không vượt chương trình: mỗi mẫu gắn [khối, chương]; em lớp K chỉ gặp mẫu của khối < K, hoặc của khối K
     đến hết chương mốc thầy đặt (mocOf, như Thi đấu). Lớp 10–12 dùng toàn bộ lớp 6–9.
   - Điểm theo cả số câu đúng và thời gian (điểm thô): câu đúng 100, trả lời nhanh thưởng thêm
     (≤ 5 giây +50, ≤ 10 giây +25); sai 0 điểm và hiện quy luật đúng. Thưởng nhanh chỉ có khi đúng nên bấm bừa không lợi.
     Điểm thô tối đa 1500. Thời gian tính từ lúc câu hiện đến lúc chạm, không tính lúc chờ chuyển câu.
   - Thầy chốt 12/12: điểm hiện cho em theo THANG THAM CHIẾU CỦA IQ (trung bình 100, độ lệch chuẩn 15, từ 55 đến 145)
     nhưng chỉ gọi là "Điểm", KHÔNG nói là điểm IQ (bộ câu không chuẩn hoá như bài trắc nghiệm IQ thật).
     Điểm = 100 + 15·(thô − μ)/σ theo khối; μ, σ (IQ_CHUAN) là ước lượng ban đầu, đủ dữ liệu thì tính lại từ P.tt.iqr
     (20 điểm thô gần nhất của mỗi em).
   - Mọi em cùng một đường độ khó (câu 1 dễ nhất, câu 10 khó nhất, như bài trắc nghiệm) để điểm so được với nhau.
   - Thầy chốt 12/12: em tư duy tốt mới điểm cao, KHÔNG phải em cày nhiều lượt. Nên điểm xếp hạng của Đố IQ là
     TRUNG BÌNH 5 LƯỢT GẦN NHẤT (cần ít nhất 3 lượt), không phải lượt cao nhất: chơi thêm không tự lên điểm, một lượt may
     cũng bị kéo về trung bình. Điểm này ghi vào T.b.iq nên top 10 (lib/xep-hang.js) dùng chung đường với Nối nhanh.
   - Sai thì chỉ tô đáp án đúng, KHÔNG hiện quy luật (thầy chốt 12/12). Trường loi của câu chỉ để kiểm thử, đọc mã. */
const IQ_CAU=10,IQ_DIEM=100,IQ_NHANH=50;
const iqR=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const iqPick=a=>a[Math.floor(Math.random()*a.length)];
const iqTron=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=iqR(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const iqAm=n=>n<0?'−'+(-n):''+n;
const iqSup=n=>`<sup>${n}</sup>`;
// phân số, căn vẽ giống Nối nhanh (lớp .txf, .txr và móc SVG TT_CANSVG ở client/thu-thach.js; thầy báo 12/12 công thức hiện chưa đẹp)
const iqFr=(a,b)=>`<span class="txf"><span>${a}</span><span>${b}</span></span>`;
const iqCan=n=>typeof TT_CANSVG==='string'?`<span class="txr">${TT_CANSVG}<span>${n}</span></span>`:`√<span>${n}</span>`;
// học tới đâu đố tới đó: K = khối của em, IQ_MOC = mốc chương của khối K (0 = chưa đặt)
let IQ_K=9,IQ_MOC=0;
const iqCo=(k,c)=>k<IQ_K||k===IQ_K&&(!IQ_MOC||c<=IQ_MOC);
// điểm thô một câu đúng theo số giây đã nghĩ
// Thầy dặn 12/12: cách tính phải rõ ràng, công bằng. Thưởng nhanh theo 3 bậc dễ nhớ: ≤ 5 giây +50, ≤ 10 giây +25, chậm hơn +0.
const iqNhanh=giay=>giay<=5?IQ_NHANH:giay<=10?IQ_NHANH/2:0;
const iqDiem=giay=>IQ_DIEM+iqNhanh(giay);
// đổi điểm thô của lượt sang thang 100 ± 15 (ước lượng ban đầu: em trung bình đúng 7/10, nghĩ khoảng 8 giây một câu)
// 25/12/2026 đề khó hơn: hạ mức trung bình 850 → 750 (ước lượng: đúng 6/10, chậm hơn) để điểm mới vẫn so được với điểm cũ.
// Khi tính lại từ P.tt.iqr nhớ rằng các lượt trước 25/12 là đề dễ.
const IQ_CHUAN={6:[750,215],7:[750,215],8:[750,215],9:[750,215]};
const iqThang=(tho,k)=>{const [mu,sd]=IQ_CHUAN[k]||IQ_CHUAN[9];return Math.max(55,Math.min(145,Math.round(100+15*(tho-mu)/sd)))};
// mức độ khó của câu thứ i (0–9): cùng một đường cho mọi em, dễ dần lên. Thầy yêu cầu tăng độ khó 25/12/2026: nâng từ 1–8 lên 2–10
const iqMucCau=i=>[2,3,4,5,6,7,8,8,9,10][i]||10;

/* ===== vẽ hình (SVG) ===== */
const IQ_MAU=['#e8364f','#ffd23f','#3aa8e0','#2fd18b','#b07cf0'];
const IQ_CANH=[0,3,4,5,6,0]; // 0 tròn, 1 tam giác, 2 vuông, 3 ngũ giác, 4 lục giác, 5 ngôi sao
const IQ_CHAM={0:[],1:[[0,0]],2:[[-8,0],[8,0]],3:[[0,-8],[-8,6],[8,6]],4:[[-7,-7],[7,-7],[-7,7],[7,7]],5:[[-8,-8],[8,-8],[0,0],[-8,8],[8,8]],6:[[-8,-9],[8,-9],[-8,0],[8,0],[-8,9],[8,9]]};
let iqGid=0;
function iqDuong(k,r){
  if(k===0)return null;const p=[];
  if(k===5){for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p.push([50+rr*Math.cos(a),52+rr*Math.sin(a)])}}
  else{const n=IQ_CANH[k];for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n+(k===2?Math.PI/4:0);p.push([50+r*Math.cos(a),(k===1?56:50)+r*Math.sin(a)])}}
  return p.map(q=>q.map(x=>x.toFixed(1)).join(',')).join(' ');
}
function iqHinh(o){
  const C=IQ_MAU[o.c],id='iqg'+(++iqGid),r=o.k===2?33:o.k===1?36:32;
  const fill=o.f===0?C:o.f===1?'none':`url(#${id})`,net=`stroke="${C}" stroke-width="5" stroke-linejoin="round" fill="${fill}"`,p=iqDuong(o.k,r);
  let s=`<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset=".5" stop-color="${C}"/><stop offset=".5" stop-color="${C}" stop-opacity="0"/></linearGradient></defs>`;
  s+=p?`<polygon points="${p}" ${net}/>`:`<circle cx="50" cy="50" r="31" ${net}/>`;
  const dc=o.f===0?'#fff':'#173b43',dy=o.k===1?8:o.k===5?2:0;
  s+=(IQ_CHAM[o.d]||[]).map(([x,y])=>`<circle cx="${50+x}" cy="${50+y+dy}" r="4.2" fill="${dc}"/>`).join('');
  if(o.m!=null&&o.m>=0){const a=-Math.PI/2+o.m*Math.PI/4;s+=`<circle cx="${(50+45*Math.cos(a)).toFixed(1)}" cy="${(50+45*Math.sin(a)).toFixed(1)}" r="5" fill="#173b43"/>`}
  return s+'</svg>';
}
const iqKhoaH=o=>[o.k,o.c,o.f,o.d,o.m].join('|');

/* ===== 1. Hình khác loại: ba hình giống nhau ở một thuộc tính, một hình khác ===== */
function iqChia(n,kieu,odd){const v=iqTron([...Array(n).keys()]);
  if(kieu==='cung')return[v[0],v[0],v[0],v[0]];if(kieu==='cap')return iqTron([v[0],v[0],v[1],v[1]]);if(kieu==='khac')return v.slice(0,4);
  const a=[v[0],v[0],v[0],v[0]];a[odd]=v[1];return a}
const iqLa31=a=>{const m={};a.forEach(x=>m[x]=(m[x]||0)+1);const ks=Object.keys(m);return ks.length===2&&ks.some(k=>m[k]===1)};
function iqHinhKhac(L){
  for(let t=0;t<500;t++){
    const odd=iqR(0,3),luat=L<8?iqPick(['k','c','f']):iqPick(['k','c','f','canh']);
    // mức thấp: chỉ một thuộc tính khác đổi (dạng, hoặc màu khi luật là dạng), còn lại giống hết nên nhìn là thấy
    const on=luat==='k'?5:6,nhieu=n=>L<4?(n===on?'khac':'cung'):iqPick(n>=4&&L>=7?['cung','cap','khac']:['cung','cap']);
    let K,C,F,D;
    if(luat==='canh'){K=iqChia(4,nhieu(4)).map(x=>x+1);D=K.map(k=>IQ_CANH[k]);D[odd]=IQ_CANH[K[odd]]+iqPick([-1,1]);C=iqChia(5,nhieu(5));F=iqChia(3,nhieu(3))}
    else{K=luat==='k'?iqChia(6,'31',odd):iqChia(6,nhieu(6));C=luat==='c'?iqChia(5,'31',odd):iqChia(5,nhieu(5));
      F=luat==='f'?iqChia(3,'31',odd):iqChia(3,nhieu(3));D=L<6?[0,0,0,0]:iqChia(4,nhieu(4))}
    const ds=[0,1,2,3].map(i=>({k:K[i],c:C[i],f:F[i],d:D[i]}));
    const cho=luat==='canh'?null:luat;
    if([['k',K],['c',C],['f',F],['d',D]].some(([n,a])=>n!==cho&&iqLa31(a)))continue; // không có quy luật thứ hai
    if(luat==='canh'&&(D[odd]<1||D[odd]>6))continue;
    if(new Set(ds.map(iqKhoaH)).size<4)continue;
    return{lenh:'Hình nào khác loại?',chon:ds.map(iqHinh),dung:odd,hinh:1,
      loi:{k:'Ba hình kia cùng dạng',c:'Ba hình kia cùng màu',f:'Ba hình kia cùng kiểu tô',canh:'Ba hình kia có số chấm bằng số cạnh'}[luat]};
  }
}

/* ===== 2. Hình tiếp theo: dãy 4 hình, một (mức 5: hai, mức 9: ba) thuộc tính đổi đều ===== */
function iqHinhTiep(L){
  for(let t=0;t<300;t++){
    const doi=iqTron(['m','d','c','k']).slice(0,L<5?1:L<9?2:3);
    const g={k:iqR(0,5),c:iqR(0,4),f:iqR(0,1),d:0,m:-1};
    const st=iqPick([1,2]),m0=iqR(0,7),d0=iqR(0,1),per=L<5?2:iqPick([2,3]);
    const cs=iqTron([0,1,2,3,4]).slice(0,per),ks=iqTron([0,1,2,4,5]).slice(0,per);
    const f=i=>{const o={...g};if(doi.includes('m'))o.m=(m0+st*i)%8;if(doi.includes('d'))o.d=d0+i;
      if(doi.includes('c'))o.c=cs[i%per];if(doi.includes('k'))o.k=ks[i%per];return o};
    const dung=f(4),nh=[];
    const them=o=>{if(iqKhoaH(o)!==iqKhoaH(dung)&&!nh.some(x=>iqKhoaH(x)===iqKhoaH(o)))nh.push(o)};
    for(const a of iqTron(doi)){const o={...dung};
      if(a==='m'){them({...o,m:(o.m+1)%8});them({...o,m:(o.m+7)%8});them({...o,m:f(3).m})}
      if(a==='d'){them({...o,d:Math.min(6,o.d+1)});them({...o,d:Math.max(0,o.d-1)})}
      if(a==='c'){them({...o,c:f(3).c});them({...o,c:(o.c+1)%5})}
      if(a==='k'){them({...o,k:f(3).k});them({...o,k:(o.k+2)%6})}}
    if(nh.length<3)them({...dung,f:1-dung.f});
    if(nh.length<3)continue;
    const ds=iqTron([dung,...iqTron(nh).slice(0,3)]);
    return{lenh:'Hình nào điền vào dấu ?',day:[0,1,2,3].map(i=>iqHinh(f(i))),dayHinh:1,chon:ds.map(iqHinh),dung:ds.indexOf(dung),hinh:1,
      loi:'Nhìn xem thứ gì đổi đều qua từng hình'};
  }
}

/* ===== 3. Số khác loại ===== */
const iqNT=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
const iqLT=b=>n=>{if(n<b)return false;while(n%b===0)n/=b;return n===1};
// [tên, hàm, khối, chương]; mọi tính chất đều dùng để kiểm "không có quy luật thứ hai"
const IQ_TC=[['nguyên tố',iqNT,6,2],['chính phương',n=>Number.isInteger(Math.sqrt(n)),6,1],['chia hết cho 3',n=>n%3===0,6,2],
  ['chia hết cho 5',n=>n%5===0,6,2],['chia hết cho 9',n=>n%9===0,6,2],['lũy thừa của 2',iqLT(2),6,1],['lập phương',n=>Math.round(Math.cbrt(n))**3===n,6,1]];
const IQ_TC_KIEM=[...IQ_TC.map(([,f])=>f),n=>n%2===0,n=>n>=10,n=>n%4===0,n=>n%6===0,n=>n%7===0,n=>n%10===0];
function iqSoNguyen(L=1){// mức 7 trở lên: bỏ dấu hiệu nhìn chữ số cuối, số tới 100
  const tc=L<7?IQ_TC:IQ_TC.filter(([p])=>p!=='chia hết cho 5');
  for(let t=0;t<800;t++){
    const [p,f]=iqPick(tc),tren=p==='lập phương'?70:L<7?50:100,so=[...Array(tren-1)].map((_,i)=>i+2);
    const tot=iqTron(so.filter(f));if(tot.length<3)continue;
    const xau=iqTron(so.filter(n=>!f(n)&&(p==='nguyên tố'?n%2:1))),odd=iqR(0,3),a=tot.slice(0,3);a.splice(odd,0,xau[0]);
    const ok=IQ_TC_KIEM.every(g=>{if(g===f)return true;const S=a.map(g),c=S.filter(Boolean).length;
      return c===1?S.indexOf(true)===odd:c===3?S.indexOf(false)===odd:true});
    if(!ok)continue;
    return{lenh:'Số nào khác loại?',chon:a.map(String),dung:odd,loi:`Ba số kia là số ${p}`};
  }
}
const IQ_SO_KHAC=[
  [6,1,L=>iqSoNguyen(L)],
  [6,6,()=>{const odd=iqR(0,3),[x,y]=iqPick([[1,2],[2,3],[3,4],[1,3],[2,5],[3,5]]),m=iqTron([2,3,4,5,6]).slice(0,4);
    const a=m.slice(0,3).map(q=>iqFr(x*q,y*q)),q=m[3];a.splice(odd,0,Math.random()<.5?iqFr(x*q+1,y*q):iqFr(x*q,y*q+1));
    return{lenh:'Phân số nào khác loại?',chon:a,dung:odd,loi:`Ba phân số kia bằng ${iqFr(x,y)}`}}],
  [7,2,()=>{const odd=iqR(0,3),a=iqTron([4,9,16,25,36,49,64,81]).slice(0,3).map(iqCan);a.splice(odd,0,iqCan(iqPick([8,12,18,20,24,27,32,45,50])));
    return{lenh:'Số nào khác loại?',chon:a,dung:odd,loi:'Ba căn bậc hai kia có giá trị là số tự nhiên'}}],
  [8,1,()=>{const odd=iqR(0,3),x='x',y='y',[ga,gb]=iqPick([[x+iqSup(2)+y,x+y+iqSup(2)],[x+y+iqSup(2),x+iqSup(2)+y],[x+iqSup(2),x+iqSup(3)],[x+y,x+iqSup(2)+y],[x+iqSup(3)+y,x+y+iqSup(3)],[x+iqSup(3),x+iqSup(2)]]);
    const vb=(c,t)=>(c===1?'':c===-1?'−':iqAm(c))+t,he=iqTron([2,3,4,5,-2,-3,7]).slice(0,4),a=he.slice(0,3).map(c=>vb(c,ga));a.splice(odd,0,vb(he[3],gb));
    return{lenh:'Đơn thức nào khác loại?',chon:a,dung:odd,loi:'Ba đơn thức kia đồng dạng'}}]];

/* ===== 4. Số tiếp theo: 4 số, tìm số thứ năm ===== */
function iqDayMcq(day,ok,nh,loi){const ds=iqTron([ok,...iqTron([...new Set(nh)].filter(x=>x!==ok&&!day.includes(x))).slice(0,3)]);
  return ds.length===4?{lenh:'Số nào điền vào dấu ?',day,chon:ds,dung:ds.indexOf(ok),loi}:null}
const IQ_DAY=[ // [khối, chương, mức tối thiểu, sinh 5 số, lời quy luật]
  [6,1,1,()=>{const a=iqR(1,20),d=iqR(2,9);return[[0,1,2,3,4].map(i=>a+d*i),`Mỗi số hơn số trước ${d}`]}],
  [6,3,5,()=>{const a=iqR(4,20),d=-iqR(2,7);return[[0,1,2,3,4].map(i=>a+d*i),`Mỗi số kém số trước ${-d}`]}],
  [6,1,1,()=>{const a=iqR(1,5),r=iqPick([2,3]);return[[0,1,2,3,4].map(i=>a*r**i),`Mỗi số gấp ${r} lần số trước`]}],
  [6,1,2,()=>{const a=iqR(1,8);return[[0,1,2,3,4].map(i=>(a+i)**2),'Các số chính phương liên tiếp']}],
  [6,1,3,()=>{const a=iqR(1,6),c=iqPick([1,-1]);return[[0,1,2,3,4].map(i=>(a+i)**2+c),`Số chính phương liên tiếp ${c>0?'cộng':'trừ'} 1`]}],
  [6,1,3,()=>{const a=iqR(1,15),b=iqPick([1,2]);let x=a;return[[0,1,2,3,4].map(i=>{const y=x;x+=b*(i+1);return y}),b===1?'Lần lượt cộng 1, 2, 3, 4':'Lần lượt cộng 2, 4, 6, 8']}],
  [6,1,6,()=>{const a=iqR(1,3),b=iqR(1,4),o=[a,b];while(o.length<5)o.push(o[o.length-1]+o[o.length-2]);return[o,'Mỗi số bằng tổng hai số đứng trước']}],
  [6,1,6,()=>{const a=iqR(5,12),u=iqR(3,6),d=iqR(1,u-1);let x=a;return[[0,1,2,3,4].map(i=>{const y=x;x+=i%2?-d:u;return y}),`Xen kẽ cộng ${u}, trừ ${d}`]}],
  [6,3,5,()=>{const a=iqPick([1,-1]);return[[0,1,2,3,4].map(i=>a*(-2)**i),'Mỗi số bằng số trước nhân −2']}],
  [6,1,4,()=>{const a=iqR(1,2);return[[0,1,2,3,4].map(i=>(a+i)**3),'Lập phương các số tự nhiên liên tiếp']}],
  [6,1,7,()=>{const a=iqR(1,12),b=iqR(2,4);return[[0,1,2,3,4].map(i=>a+b*(2**i-1)),`Khoảng cách gấp đôi dần: ${b}, ${2*b}, ${4*b}, ${8*b}`]}],
  [6,1,8,()=>{const a=iqR(1,2),c=iqPick([1,-1]);return[[0,1,2,3,4].map(i=>(a+i)**3+c),`Lập phương liên tiếp ${c>0?'cộng':'trừ'} 1`]}]];
function iqSoTiep(L){
  const phan=iqCo(6,6)&&Math.random()<.2,can=iqCo(7,2)&&Math.random()<.25;
  if(phan){const d=iqPick([2,3]),s=[0,1,2,3,4].map(i=>d**i),v=s.map(x=>x===1?'1':iqFr(1,x));
    return iqDayMcq(v.slice(0,4),v[4],[iqFr(1,s[4]+1),iqFr(1,s[4]*d),iqFr(1,s[4]+2),iqFr(1,s[4]-1)],`Mỗi số bằng số trước chia ${d}`)}
  if(can){const a=iqR(1,3),d=iqR(1,3),s=[0,1,2,3,4].map(i=>a+d*i),c=n=>Number.isInteger(Math.sqrt(n))?''+Math.sqrt(n):iqCan(n);
    return iqDayMcq(s.slice(0,4).map(c),c(s[4]),[c(s[4]+1),c(s[4]+d),c(s[4]-1),c(s[4]+2),c(s[4]*2)],`Số dưới dấu căn tăng đều ${d}: ${s.slice(0,4).join(', ')}`)}
  const ds=IQ_DAY.filter(([k,c,m])=>iqCo(k,c)&&L>=m&&(L<6||m>=3)); // mức 6 trở lên bỏ các dãy quá dễ
  for(let t=0;t<200;t++){const [s,loi]=iqPick(ds)[3]();if(s.some(x=>Math.abs(x)>250))continue;
    const ok=s[4],d=s[3]-s[2],q=iqDayMcq(s.slice(0,4).map(iqAm),iqAm(ok),[ok+1,ok-1,s[3]+d,ok+2,s[3]+s[2],ok-d+1].map(iqAm),loi);if(q)return q}
}

/* ===== 5–6. Hệ thức: phép ★ bí ẩn và quy tắc trong bài ===== */
const IQ_PHEP=[ // [tên, hàm, khối, chương, mức tối thiểu]
  ['a + b',(a,b)=>a+b,6,1,1],['a · b',(a,b)=>a*b,6,1,1],['2a + b',(a,b)=>2*a+b,6,1,1],['a + 2b',(a,b)=>a+2*b,6,1,1],['a · b + 1',(a,b)=>a*b+1,6,1,1],
  ['a · b − 1',(a,b)=>a*b-1,6,1,3],['2(a + b)',(a,b)=>2*(a+b),6,1,3],['a · b + a',(a,b)=>a*b+a,6,1,4],
  ['a² + b',(a,b)=>a*a+b,6,1,7],['a² + b²',(a,b)=>a*a+b*b,6,1,7],['(a + b)²',(a,b)=>(a+b)**2,6,1,8],['a · b + b',(a,b)=>a*b+b,6,1,6],['a + b²',(a,b)=>a+b*b,6,1,8],['3a + b',(a,b)=>3*a+b,6,1,5],['a + 3b',(a,b)=>a+3*b,6,1,5]];
const iqPhepMuc=L=>IQ_PHEP.filter(p=>iqCo(p[2],p[3])&&L>=p[4]&&(L<6||p[4]>=3)); // mức 6 trở lên bỏ a + b, a · b…
// thư viện kiểm "không có phép thứ hai cũng khớp" (rộng hơn bộ ra đề)
const IQ_PHEP_KIEM=[...IQ_PHEP.map(p=>p[1]),(a,b)=>a-b,(a,b)=>a*b-a,(a,b)=>a*a-b,(a,b)=>a*a-b*b,(a,b)=>(a-b)**2,(a,b)=>a+b+1,(a,b)=>a+b-1];
const iqDongPhep=(a,b,c)=>`${a} <b class="iqsao">★</b> ${b} = ${c}`;
const iqCap=n=>{const o=[];while(o.length<n){const a=iqR(1,7),b=iqR(1,5);if(a!==b&&!o.some(([x,y])=>x===a&&y===b))o.push([a,b])}return o};
function iqHeTheo(L){
  if(iqCo(8,9)&&L>=6&&Math.random()<.3){ // bộ ba Pythagore (lớp 8, định lí Pythagore)
    const s=iqTron([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20]]).slice(0,4),ok=s[3][2];
    const ds=iqTron([ok,...[...new Set([ok+1,s[3][0]+s[3][1],ok-1,ok+2])].filter(x=>x!==ok).slice(0,3)]);
    return{lenh:'★ là phép gì? Tìm ?',dong:s.slice(0,3).map(([a,b,c])=>iqDongPhep(a,b,c)),hoi:iqDongPhep(s[3][0],s[3][1],'?'),chon:ds.map(String),dung:ds.indexOf(ok),loi:'a ★ b = √(a² + b²)'}}
  const ds=iqPhepMuc(L);
  for(let t=0;t<500;t++){
    const [ten,f]=iqPick(ds),cap=iqCap(4),vd=cap.slice(0,3),[qa,qb]=cap[3],ok=f(qa,qb);
    if([...vd.map(([a,b])=>f(a,b)),ok].some(x=>x<0||x>60))continue;
    if(IQ_PHEP_KIEM.some(g=>g!==f&&vd.every(([a,b])=>g(a,b)===f(a,b))&&g(qa,qb)!==ok))continue;
    const gan=IQ_PHEP_KIEM.filter(g=>g!==f&&vd.some(([a,b])=>g(a,b)===f(a,b))).map(g=>g(qa,qb));
    const nh=iqTron([...new Set([...gan,ok+1,ok-1,ok+qa])].filter(x=>x!==ok&&x>=0));if(nh.length<3)continue;
    const chon=iqTron([ok,...nh.slice(0,3)]);
    return{lenh:'★ là phép gì? Tìm ?',dong:vd.map(([a,b])=>iqDongPhep(a,b,f(a,b))),hoi:iqDongPhep(qa,qb,'?'),chon:chon.map(String),dung:chon.indexOf(ok),loi:`a ★ b = ${ten}`};
  }
}
const IQ_HE_SAI=[ // hệ thức theo quy tắc trong bài, một dòng sai: [khối, chương, sinh]
  [6,1,()=>{const odd=iqR(0,3),op=iqPick(['·',':']),bs=iqTron([2,3,5,7,10]).slice(0,4);
    const a=bs.map((b,i)=>{let m=iqR(2,5),n=iqR(2,4);if(op===':')m=n+iqR(2,4);const ok=op==='·'?m+n:m-n;// không có số mũ 1
      let sai=op==='·'?m*n:Math.round(m/n);if(sai===ok||sai<2)sai=ok+1;return `${b}${iqSup(m)} ${op} ${b}${iqSup(n)} = ${b}${iqSup(i===odd?sai:ok)}`});
    return{chon:a,dung:odd,loi:op==='·'?'Nhân hai lũy thừa cùng cơ số: giữ cơ số, cộng số mũ':'Chia hai lũy thừa cùng cơ số: giữ cơ số, trừ số mũ'}}],
  [8,2,()=>{const odd=iqR(0,3),dau=iqPick(['+','−']),ns=iqTron([1,2,3,4,5,6]).slice(0,4);
    const a=ns.map((n,i)=>{const s=i===odd?iqPick([n,2*n+2]):2*n;return `(x ${dau} ${n})${iqSup(2)} = x${iqSup(2)} ${dau} ${s===1?'':s}x + ${n*n}`});
    return{chon:a,dung:odd,loi:`(x ${dau} b)${iqSup(2)} = x${iqSup(2)} ${dau} 2bx + b${iqSup(2)}`}}],
  [9,3,()=>{const odd=iqR(0,3),ps=iqTron([[2,8,4],[3,12,6],[2,18,6],[5,20,10],[3,27,9],[2,32,8]]).slice(0,4);
    return{chon:ps.map(([x,y,z],i)=>`${iqCan(x)} · ${iqCan(y)} = ${i===odd?z+iqPick([1,-1]):z}`),dung:odd,loi:'√a · √b = √(a · b)'}}]];
function iqHeSai(L){
  const ds=IQ_HE_SAI.filter(([k,c])=>iqCo(k,c));
  if(Math.random()<.5&&ds.length){const q=iqPick(ds)[2]();return{lenh:'Hệ thức nào sai?',dongChon:1,...q}}
  const ps=iqPhepMuc(L);
  for(let t=0;t<500;t++){
    const [ten,f]=iqPick(ps),cap=iqCap(4),odd=iqR(0,3),c=cap.map(([a,b],i)=>f(a,b)+(i===odd?iqPick(L<8?[2,-2,3]:[1,-1,2,-2]):0));
    if(c.some(x=>x<0||x>60))continue;
    if(IQ_PHEP_KIEM.some(g=>g!==f&&cap.filter(([a,b],i)=>g(a,b)===c[i]).length>=3))continue;
    return{lenh:'Dòng nào sai quy luật ★?',chon:cap.map(([a,b],i)=>iqDongPhep(a,b,c[i])),dung:odd,dongChon:1,loi:`a ★ b = ${ten}`};
  }
}
const IQ_DANG={hk:L=>iqHinhKhac(L),ht:L=>iqHinhTiep(L),sk:L=>{const ds=IQ_SO_KHAC.filter(([k,c])=>iqCo(k,c));return(Math.random()<.5?ds[0]:iqPick(ds))[2](L)},
  st:iqSoTiep,hs:iqHeSai,hq:iqHeTheo};
// một câu: thử lại nếu mẫu hiếm khi không sinh được
function iqCau(dang,L){for(let i=0;i<20;i++){const q=IQ_DANG[dang](L);if(q&&q.chon&&q.chon.length===4&&new Set(q.chon).size===4&&q.dung>=0)return q}return iqHinhKhac(1)}
// thứ tự dạng của một lượt: trộn đủ 6 dạng, không hai câu liền cùng dạng
function iqThuTu(){const ks=['hk','ht','sk','st','hs','hq'];let o=[];while(o.length<IQ_CAU){const a=iqTron(ks);if(o.length&&a[0]===o[o.length-1])a.push(a.shift());o=o.concat(a)}return o.slice(0,IQ_CAU)}

/* ===== chống lặp (thầy hỏi 12/12): máy nhớ 1000 câu gần nhất em đã gặp, câu mới trùng thì sinh câu khác ===== */
const IQ_NHO=1000,iqGapKhoa=()=>'iq-gap-'+(typeof ACC!=='undefined'&&ACC&&ACC.id||'');
const iqBam=q=>{const t=JSON.stringify([q.day,q.dong,q.hoi,[...q.chon].sort()]).replace(/iqg\d+/g,'');let h=0;for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return(h>>>0).toString(36)};
function iqGap(){let a=[];try{a=JSON.parse(localStorage.getItem(iqGapKhoa())||'[]')}catch(e){}return Array.isArray(a)?a:[]}
function iqCauMoi(dang,L,gap){let q=null;for(let i=0;i<40;i++){q=iqCau(dang,L);if(!gap.has(iqBam(q)))break}gap.add(iqBam(q));q.id=iqBam(q);return q}
function iqGapLuu(ids){try{localStorage.setItem(iqGapKhoa(),JSON.stringify([...iqGap(),...ids].slice(-IQ_NHO)))}catch(e){}}

/* ===== màn chơi (client/thu-thach.js ttChoi gọi khi g = 'iq') ===== */
function iqChoi(st){
  IQ_K=st.k;IQ_MOC=TT_MOC;
  const s=$('#thuthach .ttsan'),thu=iqThuTu(),gap=new Set(iqGap()),da=[];
  st.cau=0;st.dungSo=0;st.tho=0;st.nhanh=0;const nh=$('#thuthach .ttdiem small');if(nh)nh.textContent='Đúng';
  const g=$('#thuthach .ttgio');g.classList.add('iq');
  const cau=()=>{
    if(st.xong)return;if(st.cau>=IQ_CAU){iqGapLuu(da);return iqKet(st)}
    const q=iqCauMoi(thu[st.cau],iqMucCau(st.cau),gap);st.q=q;da.push(q.id);
    $('#ttGio').style.width=(st.cau*100/IQ_CAU)+'%';$('#ttGs').textContent=`Câu ${st.cau+1}/${IQ_CAU}`;
    const day=q.day?`<div class="iqday">${q.day.map(x=>`<span class="${q.dayHinh?'iqo':'iqso'}"><span>${x}</span></span>`).join('')}<span class="${q.dayHinh?'iqo':'iqso'} hoi">?</span></div>`:'';
    const dong=q.dong?`<div class="iqdong">${q.dong.map(x=>`<p>${x}</p>`).join('')}<p class="hoi">${q.hoi}</p></div>`:'';
    s.innerHTML=`<div class="iqman"><p class="iqlenh">${q.lenh}</p>${day}${dong}</div>
      <div class="iqchon${q.dongChon?' dong':''}${q.hinh?' hinh':''}">${q.chon.map((x,i)=>`<button type="button" data-q="${i}"><span>${x}</span></button>`).join('')}</div>`;
    st.t0=Date.now();st.khoa=false;
    s.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>chon(+b.dataset.q,b));
  };
  const chon=(i,b)=>{
    if(st.xong||st.khoa)return;st.khoa=true;const q=st.q,giay=(Date.now()-st.t0)/1000;
    if(i===q.dung){const d=iqDiem(giay);st.dungSo++;st.tho+=d;st.nhanh+=d-IQ_DIEM;st.chuoi++;sfx.dung();$('#ttDiem').textContent=st.dungSo;ttBay(d>IQ_DIEM?`Nhanh +${d-IQ_DIEM}`:'Đúng!');b.classList.add('iqok');st.cau++;setTimeout(cau,500)}
    else{st.nsai++;st.chuoi=0;sfx.sai();b.classList.add('ttno','iqsai');s.querySelector(`[data-q="${q.dung}"]`).classList.add('iqok');
      st.cau++;setTimeout(cau,1300)} // thầy chốt 12/12: chỉ hiện đáp án đúng, không hiện quy luật
  };
  st.phim=e=>{if(/^[1-4]$/.test(e.key)){const b=s.querySelector(`[data-q="${+e.key-1}"]`);if(b)b.click()}};document.addEventListener('keydown',st.phim);
  cau();
}
const IQ_TB=5,IQ_TB_IT=3; // điểm xếp hạng = trung bình IQ_TB lượt gần nhất, cần ít nhất IQ_TB_IT lượt
const iqTB=a=>a.length>=IQ_TB_IT?Math.round(a.slice(-IQ_TB).reduce((x,y)=>x+y,0)/Math.min(IQ_TB,a.length)):0;
function iqKet(st){
  st.diem=iqThang(st.tho,st.k);const T=ttData();T.iqr=[...(Array.isArray(T.iqr)?T.iqr:[]),st.tho].slice(-20);
  $('#thuthach .ttgio').classList.remove('iq');ttHet();
}
// phiếu kết quả (client/thu-thach.js ttHet gọi khi g = 'iq'): quả +1 lượt đầu trong ngày đạt 100, +2 khi điểm trung bình lên mức cao nhất mới
function iqHet(st){
  const X=TT_TRO.iq,T=ttData(),d=vnDay(),ds=[...(Array.isArray(T.iqd)?T.iqd:[]),st.diem].slice(-IQ_TB);T.iqd=ds;
  const tb=iqTB(ds),cao=T.iqm||0,moi=tb>0&&tb>cao;T.b.iq=tb;T.iq=tb;if(moi)T.iqm=tb;
  let q=0;if(st.diem>=X.moc&&T.dm.iq!==d){q+=1;T.dm.iq=d}if(moi&&cao>0&&T.dk.iq!==d){q+=2;T.dk.iq=d}
  const nhan=q?addCV(q,1):0,xp=ACC.teacher?0:6*st.dungSo;if(xp)addXP(xp);try{qev('tt')}catch(e){}save();syncMine();
  if(moi&&cao>0){sfx.thuong();confetti(120,.35)}else sfx.luot();
  $('#thuthach .ttgio').style.visibility='hidden';
  $('#thuthach .ttsan').innerHTML=`<div class="ttket" style="--c:${X.c};--d:${X.d}"><small>Điểm lượt này</small><b class="ttso">${st.diem}</b>
    <p class="iqdung">Đúng ${st.dungSo} câu × ${IQ_DIEM} + nhanh ${st.nhanh} = ${st.tho}<br><small>100 là mức trung bình, cao nhất 145</small></p>
    <p class="iqtb">${tb?`Điểm của em: <b>${tb}</b><small>Trung bình ${Math.min(IQ_TB,ds.length)} lượt gần nhất${moi&&cao>0?' · cao nhất từ trước tới nay!':''}</small>`
      :`Chơi thêm ${IQ_TB_IT-ds.length} lượt để có điểm xếp hạng<small>Điểm xếp hạng là trung bình ${IQ_TB} lượt gần nhất</small>`}</p>
    ${xp?`<p class="ttcc">+${xp} XP</p>`:''}
    ${q?`<p class="ttq">+${nhan||q} ${cvIco(22)}${ACC.teacher?' <small>(học sinh nhận; tài khoản thầy không nhận quả)</small>':''}</p>`:st.diem<X.moc?`<p class="ttgoi">Lượt đạt ${X.moc} điểm để nhận quả hôm nay</p>`:''}
    <div class="ttnut"><button type="button" class="btn big" id="ttLai">Chơi lại</button><button type="button" class="btn alt" id="ttBXH">Bảng xếp hạng</button><button type="button" class="btn alt" id="ttVe">Về Thi đấu</button></div></div>`;
  $('#ttLai').onclick=()=>{sfx.tap();ttVao('iq')};$('#ttVe').onclick=()=>{sfx.tap();ttVe()};$('#ttBXH').onclick=()=>{sfx.tap();ttBang('iq')};
}
