/* ---------- Đong nước, trò giải đố trong mục Thử thách (thầy yêu cầu 31/12/2026) ----------
   Rót qua lại giữa các bình để được đúng số lít. Lấy nước, rót, đổ bỏ đều tính 1 lần, KHÔNG giới hạn số lần, không có gợi ý,
   chỉ lùi và làm lại. Chấm sao (thầy chốt 31/12): bằng số lần ít nhất máy giải ra (lib/dong-nuoc.js) 3 sao, hơn 1 lần 2 sao, hơn từ 2 lần 1 sao.
   Lùi thì trừ lại số lần. 6 nhóm × 5 màn, mỗi màn nhiều bộ số cùng độ khó
   (client/dong-nuoc-man.js), mỗi em nhận ngẫu nhiên một bộ để không chép đáp án.
   Tiến độ: P.tt.dns = chuỗi 30 kí tự, mỗi kí tự là số sao 0–3; bản đầu 31/12 lưu ở P.tt.dn, qua màn nào cũng là đủ 3 sao (lib/validate.js lọc, ttGop gộp hai máy).
   Bộ số đang dùng chỉ nhớ trong máy. CHƯA có quả, XP, bảng xếp hạng. Mở cho học sinh 31/12/2026: client/thu-thach.js ttDnMo().
   File riêng public/dong-nuoc.js (scripts/build-app.mjs), tải khi mở (ttDongNuoc). */
const DN_MAU=['#ff7a59','#3aa8e0','#8d7bff','#e0567f','#1f9e68','#c77d12'];
const DN_MAN=DN_KHO.flatMap(([ten,n])=>n.map(kho=>({ten,kho})));
const DN_ICO={voi:'<path d="M4 11h14a7 7 0 0 1 7 7v2M12 11V5M7 5h10M4 7v8M25 25v4"/>',bo:'<path d="M17 4v13m-6-5 6 6 6-6M5 23c4 0 4 4 8 4s4-4 8-4 4 4 8 4"/>'};
const dnIco=k=>`<svg viewBox="0 0 34 34" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${DN_ICO[k]}</svg>`;
const dnNghi=t=>new Promise(r=>setTimeout(r,t));
const dnOn=()=>!!$('#dongnuoc.on');
const dnTd=ttDnSao; // client/thu-thach.js
const dnSaoCua=(n,gh)=>n<=gh?3:n===gh+1?2:1;
const dnSaoHtml=n=>[1,2,3].map(i=>`<i class="${i<=n?'co':''}">★</i>`).join('');
const dnMoKhoa=(k,t)=>ACC.teacher||k%5===0||t[k-1]>'0'; // học sinh: nhóm nào cũng mở, trong nhóm lần lượt
const dnBoKey=()=>'dn-bo-'+ACC.id;
let DN=null; // {k màn, v bộ số, m, gh, s, su:[các thế trước], chon, ban, cho}

function dnMan(){let s=$('#dongnuoc');if(!s){s=document.createElement('section');s.className='scr';s.id='dongnuoc';s.innerHTML='<div class="scrollv" id="dnBody"></div><div id="dnPhieu"></div>';$('#app').insertBefore(s,$('#ovl'));
    window.addEventListener('resize',()=>{if(dnOn()&&DN&&!DN.ban){dnDung();dnVe()}})}
  $('#dnPhieu').innerHTML='';show('dongnuoc');return $('#dnBody')}
function dnDs(){DN=null;const el=dnMan(),t=dnTd();let n=0;
  el.className='scrollv';el.innerHTML=`<div class="tthd"><button type="button" class="ttlui" id="dnLui" aria-label="Quay lại">‹</button><h2>Đong nước</h2></div>
   ${DN_KHO.map(([ten,ms],g)=>`<div class="dnnhom" style="--c:${DN_MAU[g]}"><h3>${ten}</h3><div>${ms.map(()=>{const k=n++,x=t[k],mo=dnMoKhoa(k,t);
     return `<button type="button" data-dn="${k}" class="${x>'0'?'qua':''}"${mo?'':' disabled'} aria-label="Màn ${k+1}${x>'0'?`, ${x} sao`:mo?'':', chưa mở'}">${k+1}<span class="dnsao">${dnSaoHtml(+x)}</span></button>`}).join('')}</div></div>`).join('')}`;
  $('#dnLui').onclick=()=>{sfx.tap();ttDs()};
  $$('#dnBody [data-dn]').forEach(b=>b.onclick=()=>{sfx.tap();dnVao(+b.dataset.dn)})}
function dnVao(k,doi){const kho=DN_MAN[k].kho,bo=store.get(dnBoKey(),{});let v=bo[k];
  if(!(v>=0&&v<kho.length))v=Math.floor(Math.random()*kho.length);else if(doi)v=(v+1)%kho.length;
  bo[k]=v;store.set(dnBoKey(),bo);const m=kho[v],el=dnMan();DN={k,v,m,gh:dnGiai(m).it};
  el.className='scrollv dnchoi';el.innerHTML=`<div class="tthd"><button type="button" class="ttlui" id="dnLui" aria-label="Quay lại">‹</button><h2>Màn ${k+1}<small>${DN_MAN[k].ten}</small></h2></div>
   <div class="dnde"><img id="dnAnh" alt=""><div id="dnDe" aria-live="polite"></div></div>
   <div class="dndem"><span id="dnCon">&nbsp;</span><small id="dnMoc"></small><div id="dnGiot" class="dnsao"></div></div>
   <div id="dnSan"></div>
   ${m.voi?`<div class="dnhang"><button type="button" class="dnto" id="dnVoi"></button><button type="button" class="dnto bo" id="dnBo">${dnIco('bo')}<span>Đổ bỏ</span></button></div>`:''}
   <div class="dnhang"><button type="button" class="dnnho" id="dnLui1">Lùi 1 lần</button><button type="button" class="dnnho" id="dnLai">Làm lại</button></div>`;
  $('#dnLui').onclick=()=>{sfx.tap();dnDs()};
  if(m.voi){$('#dnVoi').onclick=()=>dnCham('v');$('#dnBo').onclick=()=>dnCham('x')}
  $('#dnLui1').onclick=()=>{const D=DN;if(D.ban||!D.su.length)return;D.s=D.su.pop();D.chon=null;dnVe()};
  $('#dnLai').onclick=()=>{if(!DN.ban)dnMoi()};dnMoi()}
function dnMoi(){Object.assign(DN,{s:dnDau(DN.m),su:[],chon:null,ban:false,cho:[]});$('#dnDe').innerHTML=dnDe();dnDung();dnVe()}
function dnDe(){const{dich:d,voi}=DN.m;
  return (d.length===1?`Đong được đúng <b>${d[0]}&nbsp;lít</b> trong một bình.`:`Hai bình, mỗi bình đúng <b>${d[0]}&nbsp;lít</b>.`)
    +(voi===0?'<small>Không có vòi, không được đổ bỏ.</small>':voi>0?`<small>Bể chỉ có ${voi} lít, đổ bỏ là mất.</small>`:'')}
// Vẽ bình: dung tích lớn thì vừa cao vừa rộng hơn, vừa chỗ trống của màn
function dnDung(){const san=$('#dnSan'),b=DN.m.b,W=Math.min(san.clientWidth,480),H=Math.max(100,Math.min(san.clientHeight-62,300)),mx=Math.max(...b),
    rong=c=>Math.pow(c/mx,.4),w0=Math.min(130,(W-b.length*20)/b.reduce((a,c)=>a+rong(c),0));
  san.innerHTML=b.map((c,j)=>`<button type="button" class="dnbinh" data-b="${j}"><span class="dnnhan">${c} lít</span><span class="dnthan" style="width:${w0*rong(c)}px;height:${Math.max(48,H*Math.pow(c/mx,.6))}px"><span class="dnnuoc"></span><span class="dnso"></span></span></button>`).join('');
  $$('#dnSan .dnbinh').forEach(x=>x.onclick=()=>dnCham(+x.dataset.b))}
const dnB=j=>$('#dnSan').children[j];
const dnMuc=j=>100-100*DN.s[j]/DN.m.b[j]+'%';
function dnVe(loi){const{m,s,su,gh,chon}=DN,ok=dnDat(m,s),het=m.voi>0&&!s[m.b.length]&&!dnGiai(m,s); // het: bể cạn, từ đây không thể đong được nữa
  m.b.forEach((c,j)=>{const b=dnB(j);b.querySelector('.dnnuoc').style.top=dnMuc(j);b.querySelector('.dnso').textContent=s[j];
    b.classList.toggle('chon',chon===j);b.classList.toggle('dich',m.dich.includes(s[j])&&(ok||m.dich.length>1));b.setAttribute('aria-label',`Bình ${c} lít, đang có ${s[j]} lít`)});
  if(m.voi){const v=$('#dnVoi');v.classList.toggle('chon',chon==='v');v.disabled=m.voi>0&&!s[m.b.length];
    v.innerHTML=`${dnIco('voi')}<span>Lấy nước${m.voi>0?`<small>bể còn ${s[m.b.length]} lít</small>`:''}</span>`}
  $('#dnCon').textContent=`Đã đong ${su.length} lần`;$('#dnMoc').textContent=`3 sao: ${gh} lần`;
  $('#dnGiot').innerHTML=dnSaoHtml(dnSaoCua(su.length,gh));
  $('#dnLui1').disabled=$('#dnLai').disabled=!su.length;
  for(const i of['#dnLui1','#dnLai'])$(i).classList.toggle('nhap',het);
  $('#dnAnh').src=CHERRY_IMG[het?'dong-vien':'suy-nghi'];
  $('#dnDe').innerHTML=loi||(het?'Không đủ nước nữa rồi!<small>Lùi lại hoặc làm lại nhé.</small>':dnDe())}
// Chạm nguồn rồi chạm đích; bình và vòi bấm cái nào trước cũng được
function dnCham(x){const D=DN;if(!D)return;if(D.ban){if(D.cho.length<3)D.cho.push(x);return}
  if(dnDat(D.m,D.s))return;
  if(D.chon===null){if(x==='x')return dnVe('Chọn bình trước, rồi bấm Đổ bỏ.');D.chon=x;return dnVe()}
  if(D.chon===x){D.chon=null;return dnVe()}
  let a=D.chon,z=x;if(x==='v'){a='v';z=D.chon}
  const t=dnLam(D.m,D.s,a,z);if(!t){D.chon=typeof x==='number'&&typeof a==='number'&&!D.s[a]?x:null;return dnVe()}
  D.chon=null;dnRot(a,z,t)}
async function dnRot(a,z,t){const D=DN,con=()=>DN===D&&dnOn();D.ban=true;D.su.push(D.s);$$('#dongnuoc .chon').forEach(x=>x.classList.remove('chon'));
  if(!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)){
    const san=$('#dnSan'),S=san.getBoundingClientRect(),than=j=>dnB(j).querySelector('.dnthan').getBoundingClientRect(),nuoc=j=>dnB(j).querySelector('.dnnuoc'),
      dong=(x,y,h)=>{const d=document.createElement('div');d.className='dndong';d.style.cssText=`left:${x-S.left-4}px;top:${y-S.top}px;height:${Math.max(10,h)}px`;san.appendChild(d);return d};
    if(a==='v'){const r=than(z),d=dong(r.left+r.width/2,r.top-46,r.height+40);D.s=t;nuoc(z).style.top=dnMuc(z);await dnNghi(340);d.remove();if(!con())return}
    else{const e=dnB(a),r=than(a),q=z==='x'?null:than(z);let dx=0,dy=-30,g=r.left+r.width/2<S.left+S.width/2?-62:62;
      if(q){g=q.left>r.left?62:-62; // đưa mép miệng bình rót tới ngay trên miệng bình nhận
        const k=g*Math.PI/180,vx=Math.sign(g)*r.width/2,vy=-r.height*.1;
        dx=q.left+q.width/2-(r.left+r.width/2+vx*Math.cos(k)-vy*Math.sin(k));dy=q.top-26-(r.top+r.height*.1+vx*Math.sin(k)+vy*Math.cos(k))}
      e.style.zIndex=5;e.style.transform=`translate(${dx}px,${dy}px) rotate(${g}deg)`;nuoc(a).style.transform=`rotate(${-g}deg)`;e.querySelector('.dnso').textContent='';
      await dnNghi(280);if(!con())return;
      const d=q&&dong(q.left+q.width/2,q.top-26,q.height+18);D.s=t;nuoc(a).style.top=dnMuc(a);if(q)nuoc(z).style.top=dnMuc(z);
      await dnNghi(310);if(d)d.remove();if(!con())return;e.style.transform='';nuoc(a).style.transform='';await dnNghi(200);if(!con())return;e.style.zIndex=''}}
  D.s=t;dnVe();D.ban=false;
  if(dnDat(D.m,D.s)){D.cho=[];dnGhi();await dnNghi(450);if(con())dnThang();return}
  if(D.cho.length)dnCham(D.cho.shift())}
function dnGhi(){const T=ttData(),t=dnTd(),c=String(dnSaoCua(DN.su.length,DN.gh));if(c>t[DN.k]||!T.dns)T.dns=t.slice(0,DN.k)+(c>t[DN.k]?c:t[DN.k])+t.slice(DN.k+1);try{qev('tt')}catch(e){}save();syncMine()}
function dnThang(){const{k,m,gh,su}=DN,n=su.length,sao=dnSaoCua(n,gh),d=document.createElement('div');d.className='dnxong';
  if(sao===3){sfx.thuong();confetti(80,.35)}else sfx.luot();
  d.innerHTML=`<div><img alt="" src="${CHERRY_IMG['an-mung']}"><h2>${m.dich.length>1?'Đong chuẩn cả hai bình!':`Đúng ${m.dich[0]} lít!`}</h2><div class="dnsao to" aria-label="${sao} sao">${dnSaoHtml(sao)}</div><p>${sao===3?`Em đong ${n} lần, ít nhất có thể!`:`Em đong ${n} lần, ít nhất là ${gh} lần.`}</p>
   ${k<DN_MAN.length-1?'<button type="button" class="btn big" id="dnTiep">Màn tiếp</button>':''}${sao<3?'<button type="button" class="btn alt" id="dnLaiSao">Làm lại lấy 3 sao</button>':''}<button type="button" class="btn alt" id="dnKhac">Màn này, bộ số khác</button><button type="button" class="btn alt" id="dnChon">Chọn màn</button></div>`;
  $('#dnPhieu').appendChild(d);
  if($('#dnTiep'))$('#dnTiep').onclick=()=>{sfx.tap();dnVao(k+1)};if($('#dnLaiSao'))$('#dnLaiSao').onclick=()=>{sfx.tap();dnVao(k)};$('#dnKhac').onclick=()=>{sfx.tap();dnVao(k,1)};$('#dnChon').onclick=()=>{sfx.tap();dnDs()}}
