/* minh-hoa: hình minh họa vector cho tình huống thực tế */
const MH={
 haiNha(o={}){const A=[50,150],B=[250,150],nh=(x,t)=>`<rect x="${x-22}" y="128" width="44" height="34" fill="#f6e3c6" stroke="#8a5a2b" stroke-width="2"/><path d="M${x-28} 130L${x} 106L${x+28} 130Z" fill="#d9634c" stroke="#8a5a2b" stroke-width="2" stroke-linejoin="round"/><rect x="${x-6}" y="144" width="12" height="18" fill="#9b6a3f"/>`+chu([x,184],t),gy=o.gy||150,g=`<ellipse cx="150" cy="${gy+8}" rx="16" ry="5" fill="#7a8a99"/><rect x="134" y="${gy-8}" width="32" height="16" fill="#9aa7b4" stroke="var(--ink)" stroke-width="1.6"/><ellipse cx="150" cy="${gy-8}" rx="16" ry="5" fill="#5aa0d8" stroke="var(--ink)" stroke-width="1.6"/>`;
  let s=`<rect x="0" y="162" width="300" height="38" fill="#cfe8c4"/>`+nh(A[0],'Nhà A')+nh(B[0],'Nhà B');
  if(o.tt)s+=`<path d="M150 8V196" stroke="${MAU.do}" stroke-width="2.2" stroke-dasharray="7 5"/>`+chu([162,20],'d');
  if(o.noi)s+=`<path d="M${A[0]+22} 145L150 ${gy}L${B[0]-22} 145" fill="none" stroke="${MAU.lam}" stroke-width="2" stroke-dasharray="5 4"/>`;
  if(o.kc)s+=`<path d="M${A[0]} 88H${B[0]}M${A[0]} 82v12M${B[0]} 82v12" stroke="${MAU.lam}" stroke-width="2"/>`+chu([150,78],o.kc,{cls:'sd'});
  if(o.gieng!==false)s+=g+(o.hoi?chu([150,gy-22],'?'):'');
  if(o.them)s+=o.them;return svgH(s,200)},
 nha(o={}){const A=[150,30],B=[52,104],C=[248,104];return svgH(`<rect x="0" y="176" width="300" height="24" fill="#cfe8c4"/><circle cx="262" cy="34" r="16" fill="#ffd45c"/>
<rect x="70" y="104" width="160" height="74" fill="#f6e3c6" stroke="#8a5a2b" stroke-width="2"/><path d="M${A}L${B}L${C}Z" fill="#d9634c" stroke-linejoin="round"/>
<rect x="134" y="134" width="32" height="44" rx="3" fill="#9b6a3f"/><circle cx="160" cy="157" r="2.2" fill="#ffd45c"/><rect x="88" y="122" width="30" height="26" fill="#bfe1f5" stroke="#8a5a2b" stroke-width="2"/><rect x="182" y="122" width="30" height="26" fill="#bfe1f5" stroke="#8a5a2b" stroke-width="2"/>
<path class="ln" d="M${A}L${B}L${C}Z" stroke-linejoin="round"/>`+gach(A,B,1)+gach(A,C,1)+chuO(A,14,90,'A')+chuO(B,15,200,'B')+chuO(C,15,340,'C')+(o.gA?`<path d="M131 39.5A21 21 0 0 0 169 39.5" fill="none" stroke="#fff" stroke-width="2.2"/><text x="150" y="78" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">${o.gA}°</text>`:'')+(o.hoiB?`<text x="84" y="98" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">?</text><text x="216" y="98" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">?</text>`:''),200)},
 hopBanh(){return veHop({dinh:1}).replace('</svg>',`<rect x="111" y="95" width="18" height="85" fill="#e5484d" opacity=".75"/><path d="M111 95l60-38h18l-60 38z" fill="#e5484d" opacity=".75"/><path d="M150 76q-22-20-30-4q8 12 30 4q22-20 30-4q-8 12-30 4z" fill="#e5484d" stroke="#a52a2e" stroke-width="1.5"/></svg>`).replace(/#eaf3fb/g,'#fbe7c6')},
 phoMai(){return veLT({dinh:1,toDay:1}).replace(/#eaf3fb/g,'#ffd970').replace('</svg>',`<path d="M55 182L195 182L195 87L55 87Z" fill="#ffd970" opacity=".55"/><ellipse cx="90" cy="120" rx="10" ry="8" fill="#e9b93c"/><ellipse cx="150" cy="150" rx="13" ry="10" fill="#e9b93c"/><ellipse cx="120" cy="165" rx="6" ry="5" fill="#e9b93c"/><ellipse cx="170" cy="108" rx="7" ry="6" fill="#e9b93c"/></svg>`)},
 xx(x,y,s,n,mau='#fff'){const P={1:[[.5,.5]],2:[[.25,.25],[.75,.75]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.25,.25],[.75,.25],[.25,.75],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],6:[[.27,.22],[.73,.22],[.27,.5],[.73,.5],[.27,.78],[.73,.78]]}[n];
  return `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s*.18}" fill="${mau}" stroke="var(--ink)" stroke-width="2.2"/>`+P.map(([u,v])=>`<circle cx="${x+u*s}" cy="${y+v*s}" r="${s*.08}" fill="${n===1?'#e5484d':'var(--ink)'}"/>`).join('')},
 xucXac(L=[1,2,3,4,5,6]){const s=40,g=8,w=L.length*(s+g)-g,x0=(300-w)/2;return svgH(L.map((n,i)=>MH.xx(x0+i*(s+g),70,s,n)).join(''),180)},
 hopBi(d,x){let s=`<path d="M60 60h180l-14 110h-152z" fill="#eaf3fb" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/>`;const L=mix(Array(d).fill(MAU.do).concat(Array(x).fill(MAU.lam)));
  L.forEach((m,i)=>{const r=Math.floor(i/6),c=i%6;s+=`<circle cx="${92+c*23+(r%2)*10}" cy="${152-r*22}" r="10" fill="${m}" stroke="rgba(0,0,0,.25)"/>`});return svgH(s,190)},
 dongXu(){const xu=(x,t)=>`<circle cx="${x}" cy="95" r="44" fill="#f2c94c" stroke="#b8860b" stroke-width="3"/><circle cx="${x}" cy="95" r="34" fill="none" stroke="#b8860b" stroke-width="1.5"/>`+chu([x,96],t,{mau:'#8a5a14'})+chu([x,160],t==='S'?'Mặt sấp':'Mặt ngửa');return svgH(xu(85,'S')+xu(215,'N'),180)},
 coc(x,tu,mau,nhan){const h=120,muc=tu;return `<path d="M${x} 40L${x+12} 165H${x+68}L${x+80} 40" fill="#f3f8fc" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/><path d="M${x+12-12*(1-muc)*0+12*0} ${165-h*muc}L${x+12} 165H${x+68}L${x+68+12*0} ${165-h*muc}Z" fill="${mau}" opacity=".85"/>`+chu([x+40,185],nhan)},
 cocCam(a,b,c,d){return svgH(MH.coc(40,.45,'#f5a623',`${a} cốt + ${b} nước`)+MH.coc(180,.9,'#f5a623',`${c} cốt + ${d} nước`),200)},
 tao(x,y,r=13){return `<circle cx="${x-r*.35}" cy="${y}" r="${r}" fill="#e5484d"/><circle cx="${x+r*.35}" cy="${y}" r="${r}" fill="#e5484d"/><path d="M${x} ${y-r*.8}q1-8 5-10" stroke="#7a4b20" stroke-width="2.2" fill="none"/><path d="M${x+3} ${y-r-4}q10-6 14 2q-9 4-14-2z" fill="#4caf50"/>`},
 nhomTao(n,x0,y0,cot=4){let s='';for(let i=0;i<n;i++)s+=MH.tao(x0+(i%cot)*32,y0+Math.floor(i/cot)*32);return s},
 taoCong(a,b){return svgH(MH.nhomTao(a,30,80,2)+chu([120,95],'+',{cls:'to'})+MH.nhomTao(b,150,70,3)+chu([65,170],a+' quả')+chu([182,170],b+' quả'),190)},
 gioTao(gia){return svgH(`<path d="M60 90h150l-18 80h-114z" fill="#d9a066" stroke="#8a5a2b" stroke-width="2.4" stroke-linejoin="round"/><path d="M80 90q55-70 110 0" fill="none" stroke="#8a5a2b" stroke-width="4"/>`+MH.nhomTao(4,98,80,4)+`<rect x="208" y="40" width="80" height="44" rx="8" fill="#fff6d5" stroke="#b8860b" stroke-width="2"/>`+chu([248,56],gia)+chu([248,73],'1 kg'),190)},
 banh(x,y,r=11){return `<circle cx="${x}" cy="${y}" r="${r}" fill="#d9a066" stroke="#8a5a2b" stroke-width="1.6"/><circle cx="${x-4}" cy="${y-3}" r="1.8" fill="#5b3a1a"/><circle cx="${x+4}" cy="${y+2}" r="1.8" fill="#5b3a1a"/><circle cx="${x-1}" cy="${y+5}" r="1.6" fill="#5b3a1a"/>`},
 keo(x,y){return `<path d="M${x-14} ${y-6}l6 6-6 6zM${x+14} ${y-6}l-6 6 6 6z" fill="#8e5bd0"/><ellipse cx="${x}" cy="${y}" rx="9" ry="7" fill="#b48ae6"/>`},
 nguoi(x,y,m){return `<circle cx="${x}" cy="${y}" r="9" fill="#f2c7a5"/><path d="M${x-12} ${y+32}q0-20 12-20q12 0 12 20z" fill="${m}"/>`},
 banBanh(n,ban){const M=[MAU.lam,MAU.xanh,MAU.tim,MAU.vang,MAU.do,'#3bb3c3'];let s=`<ellipse cx="150" cy="70" rx="120" ry="40" fill="#f6e3c6" stroke="#8a5a2b" stroke-width="2"/>`;for(let i=0;i<n;i++)s+=MH.banh(60+(i%10)*20,55+Math.floor(i/10)*16,8);
  for(let i=0;i<ban;i++)s+=MH.nguoi(300/(ban+1)*(i+1),140,M[i%6]);return svgH(s,190)},
 keoBanh(k,b,ban){const M=[MAU.lam,MAU.xanh,MAU.tim,MAU.vang,MAU.do,'#3bb3c3'];let s='';for(let i=0;i<k;i++)s+=MH.keo(30+(i%8)*32,30+Math.floor(i/8)*24);for(let i=0;i<b;i++)s+=MH.banh(40+(i%12)*20,112,8);
  for(let i=0;i<ban;i++)s+=MH.nguoi(300/(ban+1)*(i+1),145,M[i%6]);return svgH(s,190)},
 sanTruong(n){const M=[MAU.lam,MAU.xanh,MAU.tim,MAU.vang,MAU.do,'#3bb3c3'];let s=`<rect x="10" y="60" width="280" height="120" rx="10" fill="#d8ecd0"/><path d="M30 80h240" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/>`;
  for(let i=0;i<n;i++){const x=300/(n+1)*(i+1);s+=MH.nguoi(x,110,M[i%6])+`<path d="M${x+12} 118l14 38" stroke="#8a5a2b" stroke-width="3"/><path d="M${x+20} 154l12 4-4 10-12-4z" fill="#e0a400"/>`}return svgH(s,190)},
 mayIn(){return svgH(`<rect x="70" y="40" width="130" height="30" fill="#fff" stroke="var(--ink)" stroke-width="2"/><rect x="50" y="70" width="170" height="70" rx="10" fill="#b9c4cc" stroke="var(--ink)" stroke-width="2.4"/><rect x="80" y="125" width="110" height="50" fill="#fff" stroke="var(--ink)" stroke-width="2"/><path d="M92 140h86M92 152h86M92 164h60" stroke="#9aa6ae" stroke-width="2"/><circle cx="200" cy="88" r="5" fill="${MAU.xanh}"/>
<circle cx="250" cy="110" r="30" fill="#fff" stroke="var(--ink)" stroke-width="2.2"/><path d="M250 110V88M250 110l14 8" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>`,190)},
 noi(x,y,loai,ten){const ic={nha:`<path d="M${x-16} ${y}l16-14 16 14v16h-32z" fill="#d9634c" stroke="var(--ink)" stroke-width="1.6"/>`,truong:`<rect x="${x-18}" y="${y-12}" width="36" height="26" fill="#f6e3c6" stroke="var(--ink)" stroke-width="1.6"/><path d="M${x} ${y-12}v-14l12 5-12 5" fill="#e5484d" stroke="var(--ink)" stroke-width="1.4"/>`,san:`<rect x="${x-20}" y="${y-12}" width="40" height="26" fill="#7cc576" stroke="#fff" stroke-width="2"/><circle cx="${x}" cy="${y+1}" r="6" fill="none" stroke="#fff" stroke-width="2"/>`}[loai];return ic+chu([x,y+32],ten)},
 baNoi(k){const X=k?{nha:30,truong:195,san:255}:{nha:30,san:195,truong:255},dim=(x1,x2,y,t)=>`<path d="M${x1} ${y}H${x2}M${x1} ${y-5}v10M${x2} ${y-5}v10" stroke="${MAU.lam}" stroke-width="1.8"/>`+chu([(x1+x2)/2,y-9],t,{cls:'sd'});
  return svgH(`<path d="M15 110H285" stroke="#c9c9c9" stroke-width="10" stroke-linecap="round"/>`+MH.noi(X.nha,85,'nha','')+MH.noi(X.truong,85,'truong','')+MH.noi(X.san,85,'san','')+chu([X.nha,132],'Nhà')+chu([X.truong,k?132:150],'Trường')+chu([X.san,k?150:132],'Sân bóng')+dim(X.nha,X.truong,39,'3 km')+dim(Math.min(X.truong,X.san),Math.max(X.truong,X.san),60,'1 km')+dim(X.nha,X.san,18,'?').replace(/stroke="#3b7dd8"/,'stroke="#e5484d"'),195)},
 que(L){const M=[MAU.do,MAU.lam,MAU.xanh],k=Math.min(26,260/Math.max(...L));return svgH(L.map((d,i)=>`<rect x="20" y="${40+i*45}" width="${d*k}" height="12" rx="6" fill="${M[i%3]}"/>`+chu([20+d*k+24,46+i*45],d+' cm',{cls:'sd'})).join(''),180)},
 so(x,y,ten,dong){return `<rect x="${x}" y="${y}" width="125" height="150" rx="8" fill="#fff" stroke="var(--ink)" stroke-width="2"/><rect x="${x+35}" y="${y-8}" width="55" height="16" rx="5" fill="#b9c4cc"/>`+chu([x+62,y+26],ten)+dong.map((t,i)=>`<path d="M${x+14} ${y+48+i*24}h97" stroke="#e3e8ec"/>`+chu([x+62,y+42+i*24],t,{cls:'sd'})).join('')},
 haiSo(){return svgH(MH.so(20,25,'An',['148','152','155','…'])+MH.so(155,25,'Bình',['Toán','Văn','Vẽ','…']),185)},
 phieu(){return svgH(MH.so(88,22,'Phiếu hỏi',['☐ Đi bộ','☐ Xe đạp','☐ Được đưa','☐ Xe buýt']),185)},
 kePhut(){let s=`<rect x="15" y="130" width="270" height="10" fill="#9b6a3f"/><path d="M25 140v40M275 140v40" stroke="#9b6a3f" stroke-width="6"/>`;for(let i=0;i<9;i++)s+=`<rect x="${22+i*14}" y="80" width="12" height="50" rx="2" fill="${[MAU.lam,MAU.xanh,MAU.vang][i%3]}" stroke="var(--ink)" stroke-width="1.2"/>`;
  return svgH(s+`<path d="M15 160H285" stroke="${MAU.do}" stroke-width="1.6"/>`+chu([150,174],'90 cm',{cls:'sd'})+chu([210,104],'mỗi hộp 1,8 cm',{cls:'sd'}),190)},
 thang1(ox,o={}){const W=ox+(o.w||140),G=175,d=o.d||70,h=o.h||120,F=[W-d,G],T=[W,G-h],L=Math.hypot(d,h),ux=d/L,uy=-h/L,nx=-uy*5,ny=ux*5;
  let s=`<rect x="${W}" y="18" width="16" height="${G-18}" fill="#e7b98f" stroke="#8a5a2b" stroke-width="1.6"/>`;for(let y=30;y<G;y+=16)s+=`<path d="M${W} ${y}h16" stroke="#c99063" stroke-width="1"/>`;
  s+=`<rect x="${ox+4}" y="${G}" width="${W-ox+12}" height="12" fill="#cfe8c4"/><path d="M${ox+4} ${G}H${W+16}" stroke="var(--ink)" stroke-width="2"/>`;
  s+=`<path d="M${W-12} ${G}v-12h12" fill="none" stroke="${MAU.do}" stroke-width="2"/>`;
  s+=`<path d="M${F[0]+nx} ${F[1]+ny}L${T[0]+nx} ${T[1]+ny}M${F[0]-nx} ${F[1]-ny}L${T[0]-nx} ${T[1]-ny}" stroke="#b07a3c" stroke-width="3.4" stroke-linecap="round"/>`;
  for(let k=1;k<Math.floor(L/18);k++){const x=F[0]+ux*k*18,y=F[1]+uy*k*18;s+=`<path d="M${x+nx} ${y+ny}L${x-nx} ${y-ny}" stroke="#b07a3c" stroke-width="2.4"/>`}
  if(o.mau)s+=`<path d="M${F}L${T}" stroke="${o.mau}" stroke-width="2" stroke-dasharray="5 4"/>`;
  if(o.goc)s+=`<path d="M${F[0]+24} ${G}A24 24 0 0 0 ${F[0]+24*ux} ${G+24*uy}" fill="none" stroke="${MAU.do}" stroke-width="2.4"/>`+chu([F[0]+40,G-10],o.goc,{cls:'sd'});
  if(o.thang)s+=chu([(F[0]+T[0])/2-22,(F[1]+T[1])/2-6],o.thang,{cls:'sd'});
  if(o.cao)s+=chu([W+32,G-h/2],o.cao,{cls:'sd'});
  if(o.chan)s+=chu([(F[0]+W)/2,G+24],o.chan,{cls:'sd'});
  return s},
 thang(o={}){return svgH(MH.thang1(60,{w:150,...o}),205)},
 haiThang(a={},b={}){return svgH(MH.thang1(-6,{w:110,d:60,h:110,...a})+MH.thang1(144,{w:110,d:60,h:110,...b}),205)},
 ke1(ox,o={}){const W=ox+20,T=40,G=40+(o.h||100),R2=W+(o.d||96);
  let s=`<rect x="${ox}" y="20" width="20" height="170" fill="#e7b98f" stroke="#8a5a2b" stroke-width="1.6"/><rect x="${W}" y="${T-14}" width="${(o.d||96)+12}" height="12" rx="2" fill="#c99063" stroke="#8a5a2b" stroke-width="1.6"/>`;
  s+=`<path d="M${W} ${T}H${R2}L${W} ${G}Z" fill="#9bb7d4" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M${W} ${T+12}h12v-12" fill="none" stroke="${MAU.do}" stroke-width="2"/>`;
  if(o.a)s+=chu([(W+R2)/2,T+14],o.a,{cls:'sd'});if(o.b)s+=`<text x="${W-10}" y="${(T+G)/2}" text-anchor="middle" dominant-baseline="middle" class="sd" transform="rotate(-90 ${W-10} ${(T+G)/2})">${o.b}</text>`;if(o.c)s+=chu([(W+R2)/2+18,(T+G)/2+16],o.c,{cls:'sd'});
  s+=`<path d="M${(W+R2)/2-14} ${T-28}h28v14h-28z" fill="#f2c94c" stroke="#b8860b" stroke-width="1.4"/>`;return s},
 haiKe(a={},b={}){return svgH(MH.ke1(8,a)+MH.ke1(158,b),200)},
 doc1(ox,o={}){const G=170,d=o.d||110,h=o.h||64,A=[ox+8,G],B=[ox+8+d,G],C=[ox+8+d,G-h];
  let s=`<rect x="${ox}" y="${G}" width="${d+24}" height="14" fill="#cfe8c4"/><path d="M${A}L${B}L${C}Z" fill="#d9c3a0" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M${B[0]-12} ${G}v-12h12" fill="none" stroke="${MAU.do}" stroke-width="2"/>`;
  const a=Math.atan2(h,d);s+=`<path d="M${A[0]+30} ${G}A30 30 0 0 0 ${A[0]+30*Math.cos(a)} ${G-30*Math.sin(a)}" fill="none" stroke="${MAU.do}" stroke-width="2.4"/>`;
  if(o.goc)s+=chu([A[0]+48,G-9],o.goc,{cls:'sd'});if(o.chan)s+=chu([(A[0]+B[0])/2,G+26],o.chan,{cls:'sd'});s+=chu([B[0]+16,G-h/2],o.cao||'',{cls:'sd'});
  s+=`<circle cx="${C[0]-6}" cy="${C[1]-16}" r="7" fill="#f2c7a5"/><path d="M${C[0]-14} ${C[1]}q0-10 8-10q8 0 8 10z" fill="${MAU.lam}"/>`;return s},
 haiDoc(a={},b={}){return svgH(MH.doc1(4,a)+MH.doc1(152,b),205)},
};
