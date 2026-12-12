// Trang cá nhân, Thành tích, Cửa hàng và Sân khấu của em (05/12/2026). File riêng public/ca-nhan.js (scripts/build-app.mjs),
// app tải sẵn khi bản đồ hiện (client/app.js loadCN). Chạy trong phạm vi app.js (eval), nên dùng thẳng P, ACC, ITEM, $… của app.
// Biến trạng thái (shopTab, shopSel, tryEq, achOf, profId…) để ở app.js vì app.js cũng đọc/ghi chúng.
function achList_(id){const own=ACC&&id===ACC.id,p=own?P:(PLAYERS.find(x=>x.id===id)||{});if(!own)xemHoSo(id,()=>{if(achOf===id&&$('#achv').classList.contains('on'))achList_(id)});const ach=p.ach||{},k=ACH.filter(x=>ach[x.id]).length;achOf=id;show('achv');
  own?meHead('achv'):meHead('achv',()=>profile(id),'Thành tích · '+String(p.nick||p.name||'').slice(0,18));
  const fd=s=>{const d=new Date(s);return isNaN(d)?'':String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')};
  const card=x=>{const on=!!ach[x.id],[v,m]=(ACH_TD[x.id]||(()=>[0,1]))(p),pc=Math.max(0,Math.min(100,v/m*100)),tier=['gold','dia','chal'].includes(x.id);
    const cv=on?(p.achcv||{})[x.id]:cvAch(x.id),chip=cv&&!(own&&ACC.teacher)?`<span class="achcv${on?' da':''}">+${cv}${cvIco(13)}</span>`:'';
    return `<div class="ach2${on?' on':''}">${chip}${achMedal(x.id,on,38)}<b>${x.n}</b>${on?`<small class="ok">✓ Đạt${fd(ach[x.id])?' '+fd(ach[x.id]):''}</small>`
      :`<small>${x.d}</small><i class="achpb"><i style="width:${pc}%"></i></i><em>${tier?'Đang: '+(TIERS[Math.min(v,TIERS.length-1)]||TIERS[0]).n:Math.min(v,m)+'/'+m}</em>`}</div>`};
  $('#achBody').innerHTML=`<div class="achtop"><span>${achMedal('start',true,44)}</span><div><b>${k}<small>/${ACH.length}</small></b><i class="achpb"><i style="width:${k/ACH.length*100}%"></i></i></div></div>
    ${ACH_NHOM.map(N=>{const xs=N.ids.map(i=>ACH.find(a=>a.id===i)).filter(Boolean);return `<h3 class="achg">${N.n}<small>${xs.filter(x=>ach[x.id]).length}/${xs.length}</small></h3><div class="achs2">${xs.map(card).join('')}</div>`}).join('')}`}

/* ---------- Sân khấu của em (thầy chọn 05/12/2026, ảnh mô phỏng docs/trang-ca-nhan/y-tuong-ca-tinh/1-san-khau.jpg) ----------
   Nhân vật cỡ lớn trước cảnh nền (P.eq.canh), 2 đạo cụ bay hai bên (P.sk.dc), kiểu chào khi mở trang hay chạm vào (P.sk.chao),
   tối đa 3 thẻ tính cách chọn từ danh sách có sẵn (P.sk.tag, không chữ tự do). Máy chủ lọc ở lib/validate.js. Ảnh Codex vẽ: public/san-khau/. */
const SK_DIR='/san-khau/';
// Lưu theo số thứ tự: chỉ thêm vào CUỐI danh sách, không đổi chỗ, không xoá (máy chủ nhận số 0..63).
const SK_TAG=[['📐','Mê hình học'],['🧮','Mê đại số'],['🔢','Mê số học'],['📊','Thích thống kê'],['💡','Thích giải mẹo'],['🧗','Càng khó càng vui'],
 ['🐢','Chậm mà chắc'],['⚡','Nhanh như chớp'],['🦉','Cú đêm'],['🌅','Dậy sớm học bài'],['🎯','Không bỏ cuộc'],['🤝','Thích giúp bạn'],
 ['⚽','Mê bóng đá'],['🏸','Mê thể thao'],['🎮','Mê game'],['🎵','Mê âm nhạc'],['🎨','Mê vẽ'],['📚','Mọt truyện'],
 ['🍜','Mê ăn ngon'],['🐱','Hội yêu mèo'],['🐶','Hội yêu cún'],['🌱','Yêu thiên nhiên'],['🚀','Mê vũ trụ'],['🤖','Mê công nghệ']];
const SK_CHAO=[['nhun','Nhún nhảy'],['lac','Lắc lư'],['bay','Bay bổng'],['xoay','Xoay vòng'],['rung','Rung rinh'],['cao','Bật cao']];
const skOf=p=>{const s=p&&p.sk||{},a=x=>Array.isArray(x)?x:[];
  return {dc:a(s.dc).filter(id=>ITEM[id]&&ITEM[id].slot==='dc').slice(0,2),chao:SK_CHAO[s.chao|0]?s.chao|0:0,tag:a(s.tag).filter(i=>SK_TAG[i]).slice(0,3)}};
const skCanh=p=>{const id=p&&p.eq&&p.eq.canh;return ITEM[id]&&ITEM[id].slot==='canh'?id:'canh-dem'};
const skAnh=id=>SK_DIR+(id.slice(0,5)==='canh-'?'c-'+id.slice(5):'p-'+id.slice(3))+'.webp';
const skNho=id=>SK_DIR+'c-'+id.slice(5)+'-n.webp';
const skMienPhi=x=>x&&!x.special&&!x.price;
// Nhân vật không khung tròn: ảnh lớn public/avatar/lon/, đồ đặt như avatarAnh (client/avatar-anh.js). Khung, nền tròn không dùng ở sân khấu.
// Ảnh cả người: mặc trang phục (slot tp) thì dùng ảnh đã ghép sẵn cho nhân vật đó
const skAva=p=>{let i=(p&&p.avatar)|0;if(i<AVA_MOI)i=AVA_MOI+i%AVA_SO;const n='a'+(i-AVA_MOI+1);return AVA_NEO[n]?n:'a1'};
const skThan=(n,tp)=>tp&&ITEM[tp]&&ITEM[tp].slot==='tp'?`/avatar/tp/${tp.slice(3)}-${n}.webp`:`/avatar/than/${n}.webp`;
function skNguoi(p){let i=(p&&p.avatar)|0;if(i<AVA_MOI)i=AVA_MOI+i%AVA_SO;const n='a'+(i-AVA_MOI+1);if(!AVA_NEO[n])return avatarOf(p,200);const eq=p.eq||{};
  let h='';
  // Đồ đeo trên thân (mèo trên vai, huy hiệu): thân vẽ lại hẹp hơn ảnh nửa người nên kéo vào giữa 30%
  const thu=d=>d[1]!=='than'?d:(d=d.slice(),d[3]=50+(d[3]+d[5]/2-50)*.7-d[5]/2,d);
  ['acc','glass','hat'].forEach(k=>{const m=avaMon(eq[k]);if(m&&m[0][3]!=null)h+=`<img src="${AVA_DIR}do/${m[0][0]}.webp" style="${avaDat(thu(m[0]),n)+avaF(avaLoc(m[0],m[1]))}" alt="">`});
  return `<span class="avx sk-than"><img class="b" src="${skThan(n,eq.tp)}" alt=""${eq.tp?` onerror="this.onerror=null;this.src='/avatar/than/${n}.webp'"`:''}><span class="sk-vg">${h}</span></span>`}
// Nhân vật trên sân khấu là ảnh cả người /avatar/than/aN.webp (assets/avatar/xuat-than.py): giữ đầu và cổ của ảnh gốc, Codex vẽ lại
// từ cổ xuống cho cân đối (cao ~3 đầu). Ảnh 1024x1640 = khung 1024x1800 bỏ 160px trên, nên đồ đeo đặt theo AVA_NEO trong ô vuông .sk-vg lùi lên 160/1024 = 15,625%.
// Mép sân khấu (mep.webp, Codex vẽ): dải đèn chân + viền rèm mỏng (~9% chiều cao) đứng trước chân nhân vật. Thẻ tên nằm dưới sân khấu.
// o: {t: bậc thi đấu, sua: hiện nút Chỉnh sân khấu, nho: bản xem trước nhỏ}
function skStage(p,o){o=o||{};const k=skOf(p),t=o.t|0,T=TIERS[t]||TIERS[0],tt=titleOf(p);
  return `<div class="sk${o.nho?' nho':''}" style="background-image:url(${skAnh(skCanh(p))})">
    <div class="sk-hang" style="--c:${T.c}">${emblem(t,22)}<b>${T.n}</b></div>${o.sua?'<button type="button" class="sk-sua" id="skSua">✏️ Chỉnh sân khấu</button>':''}
    <button type="button" class="sk-nv" aria-label="Chạm để nhân vật chào"><span class="sk-in chao-${SK_CHAO[k.chao][0]}">${skNguoi(p)}</span></button>
    <img class="sk-mep" src="${SK_DIR}mep.webp" alt="">
    ${k.dc.map((id,i)=>`<button type="button" class="sk-dc d${i}" aria-label="${esc(ITEM[id].name)}"><img src="${skAnh(id)}" alt=""></button>`).join('')}</div>
    ${o.nho?'':`<div class="sk-ten"><b>${esc(p.nick||p.name||'')}</b>${tt?`<em>${esc(tt)}</em>`:''}</div>`}`}
const skTags=(p,own)=>{const k=skOf(p);return k.tag.length||own?`<div class="sk-tags">${k.tag.map(i=>`<span>${SK_TAG[i][0]} ${SK_TAG[i][1]}</span>`).join('')}${own&&k.tag.length<3?'<button type="button" class="sk-them" id="skThem">+ Thẻ tính cách</button>':''}</div>`:''};
const skEm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function skChao(root){const e=root&&root.querySelector('.sk-in');if(!e||skEm())return;e.classList.remove('go');void e.offsetWidth;e.classList.add('go');e.onanimationend=()=>e.classList.remove('go')}
function skSao(root,b){if(skEm())return;const r=root.getBoundingClientRect(),q=b.getBoundingClientRect(),x=q.left-r.left+q.width/2,y=q.top-r.top+q.height/2;
  for(let i=0;i<9;i++){const s=document.createElement('i'),a=i/9*Math.PI*2,d=34+Math.random()*26;s.className='sk-sao';s.style.cssText=`left:${x}px;top:${y}px;--x:${(Math.cos(a)*d).toFixed(0)}px;--y:${(Math.sin(a)*d).toFixed(0)}px`;root.appendChild(s);setTimeout(()=>s.remove(),800)}}
function skBind(root){if(!root)return;const nv=root.querySelector('.sk-nv');nv&&(nv.onclick=()=>{sfx.tap();skChao(root)});
  root.querySelectorAll('.sk-dc').forEach(b=>b.onclick=()=>{sfx.ok();b.classList.remove('bam');void b.offsetWidth;b.classList.add('bam');skSao(root,b)});setTimeout(()=>skChao(root),250)}
// Chỉnh sân khấu: bản nháp d, xem trước ngay; Lưu mới ghi vào P. Món chưa có: chuyển sang Cửa hàng (lưu nháp trước).
let skTab='nv';
function skLuu(d){P.avatar=d.avatar;P.eq=P.eq||{};P.own=P.own||{};const c=ITEM[d.canh];
  if(c&&(P.own[c.id]||skMienPhi(c))){if(!P.own[c.id])P.own[c.id]=new Date().toISOString();P.eq.canh=c.id}
  P.sk={dc:d.dc.filter(id=>P.own[id]),chao:d.chao,tag:d.tag};save();syncMine();checkAch()}
function skSua(tab){if(tab)skTab=tab;const k=skOf(P),d={avatar:P.avatar,canh:skCanh(P),dc:[...k.dc],chao:k.chao,tag:[...k.tag]};
  const moShop=x=>{skLuu(d);closeOvl();shopTab=x.slot;shopF='all';shopSel=x.id;tryEq={...P.eq};if(x.slot==='canh')tryEq.canh=x.id;shop()};
  const the=(x,on,anh,nhan)=>`<button type="button" class="sk-o${on?' on':''}" data-x="${x.id}">${anh}<b>${esc(x.name)}</b><small>${nhan}</small></button>`;
  const ve=()=>{const pv={...P,avatar:d.avatar,eq:{...(P.eq||{}),canh:d.canh},sk:d},own=P.own||{},y=$('#panel')?$('#panel').scrollTop:0;let body='';
    if(skTab==='nv'){const ds=Object.keys(AVA_NEO).map((k,j)=>[AVA_MOI+j,AVA_TEN[k]]).sort((a,b)=>avaDuoc(b[0])-avaDuoc(a[0]));
      body=`<div class="avas">${ds.map(([i,n])=>`<button data-a="${i}" class="${i===d.avatar?'on':''}${avaDuoc(i)?'':' khoa'}">${avatar(i,64,P.eq)}<small>${avaDuoc(i)?n:'🔒 CLB'}</small></button>`).join('')}</div>${avaCLB()?'':'<p class="avclb">🔒 Dành cho học sinh CLB</p>'}`}
    else if(skTab==='canh')body=`<div class="sk-ds">${ITEMS.filter(x=>x.slot==='canh').map(x=>the(x,d.canh===x.id,`<span class="sk-anh" style="background-image:url(${skNho(x.id)})"></span>`,
      d.canh===x.id?'Đang dùng':own[x.id]?'Đã có':skMienPhi(x)?'Miễn phí':fmtXP(x.price)+' '+cvIco(13))).join('')}</div>`;
    else if(skTab==='dc')body=`<p class="sk-goi">Chọn tối đa 2 đạo cụ. Chạm vào đạo cụ trên sân khấu sẽ có hiệu ứng.</p><div class="sk-ds">${ITEMS.filter(x=>x.slot==='dc').map(x=>{const j=d.dc.indexOf(x.id),ok=x.special&&x.cond&&x.cond(P);
      return the(x,j>=0,`<img class="sk-anh" src="${skAnh(x.id)}" alt="">`,j>=0?'Đang đặt':own[x.id]?'Đã có':x.special?(ok?'Nhận được!':'🔒 '+esc(x.txt)):fmtXP(x.price)+' '+cvIco(13))}).join('')}</div>`;
    else if(skTab==='chao')body=`<p class="sk-goi">Nhân vật làm động tác này khi ai đó mở trang của em hoặc chạm vào nhân vật.</p><div class="sk-chao">${SK_CHAO.map(([c,n],i)=>`<button type="button" class="${d.chao===i?'on':''}" data-c="${i}">${n}</button>`).join('')}</div>`;
    else body=`<p class="sk-goi">Chọn tối đa 3 thẻ nói về em (${d.tag.length}/3).</p><div class="sk-chon">${SK_TAG.map(([e,n],i)=>`<button type="button" class="${d.tag.includes(i)?'on':''}" data-g="${i}">${e} ${n}</button>`).join('')}</div>`;
    overlay(`<h2>Chỉnh sân khấu</h2><div class="sk-thu">${skStage(pv,{t:tierMe(),nho:1})}</div>
      <div class="seg sm sk-tab">${[['nv','Nhân vật'],['canh','Cảnh'],['dc','Đạo cụ'],['chao','Chào'],['tag','Thẻ']].map(([k,n])=>`<button type="button" data-t="${k}" class="${k===skTab?'on':''}">${n}</button>`).join('')}</div>
      ${body}<div class="sk-nut"><button class="btn alt" id="skHuy">Hủy</button><button class="btn" id="skOk">Lưu</button></div>`);
    $('#panel').scrollTop=y;skBind($('#panel .sk'));
    $$('#panel [data-t]').forEach(b=>b.onclick=()=>{sfx.tap();skTab=b.dataset.t;ve();$('#panel').scrollTop=0});
    $$('#panel [data-a]').forEach(b=>b.onclick=()=>{const i=+b.dataset.a;if(!avaDuoc(i))return;sfx.tap();d.avatar=i;ve()});
    $$('#panel [data-c]').forEach(b=>b.onclick=()=>{sfx.tap();d.chao=+b.dataset.c;ve()});
    $$('#panel [data-g]').forEach(b=>b.onclick=()=>{sfx.tap();const i=+b.dataset.g,j=d.tag.indexOf(i);if(j>=0)d.tag.splice(j,1);else{d.tag.push(i);if(d.tag.length>3)d.tag.shift()}ve()});
    $$('#panel [data-x]').forEach(b=>b.onclick=()=>{const x=ITEM[b.dataset.x];sfx.tap();
      if(x.slot==='canh'){if(own[x.id]||skMienPhi(x)){d.canh=x.id;ve()}else moShop(x);return}
      const j=d.dc.indexOf(x.id);if(j>=0){d.dc.splice(j,1);ve();return}
      if(!own[x.id]&&x.special&&x.cond&&x.cond(P)){P.own[x.id]=new Date().toISOString();save();syncMine();sfx.win();confetti(80,.3)}
      if(!own[x.id]&&!P.own[x.id])return moShop(x);
      d.dc.unshift(x.id);d.dc=d.dc.slice(0,2);ve()});
    $('#skHuy').onclick=()=>{sfx.tap();closeOvl()};
    $('#skOk').onclick=()=>{skLuu(d);sfx.win();closeOvl();profile(ACC.id)}};
  ve()}
document.head.insertAdjacentHTML('beforeend',`<style>
.sk{position:relative;aspect-ratio:10/9;border-radius:24px;overflow:hidden;background:#17394a center/cover no-repeat;margin-top:8px;box-shadow:0 6px 0 #0003;isolation:isolate}
.sk::before{content:'';position:absolute;left:10%;right:10%;top:18%;bottom:-10%;background:radial-gradient(closest-side,#fff7,#fff0);pointer-events:none}
.sk-nv{position:absolute;left:27.5%;width:45%;bottom:5%;padding:0;margin:0;background:none;border:0;z-index:2;-webkit-tap-highlight-color:transparent}
.sk-nv .avx{width:100%;height:auto;aspect-ratio:1024/1640}.sk-vg{position:absolute;left:0;top:0;width:100%;aspect-ratio:1;margin-top:-15.625%}
.sk-in{display:block;transform-origin:50% 100%;animation:skTho 3.4s ease-in-out infinite}
.sk-mep{position:absolute;left:0;bottom:0;width:100%;z-index:3;pointer-events:none;display:block}
.sk-dc{position:absolute;width:23%;aspect-ratio:1;padding:0;margin:0;background:none;border:0;z-index:4;animation:skBay 3.6s ease-in-out infinite;-webkit-tap-highlight-color:transparent}
.sk-dc img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 4px 3px #0005)}
.sk-dc.d0{left:3%;top:36%}.sk-dc.d1{right:3%;top:17%;animation-delay:-1.8s}
.sk-ten{position:relative;display:table;margin:-16px auto 0;z-index:5;background:#fff8ec;color:var(--cink);border-radius:14px;padding:2px 16px 5px;text-align:center;box-shadow:0 4px 0 #0003;max-width:88%}
.sk-ten b{display:block;font:800 23px/1.15 "Baloo 2";white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sk-ten em{display:inline-block;font-style:normal;font-size:12px;font-weight:800;background:var(--sun);color:#3a2a00;border-radius:99px;padding:0 10px;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:top}
.sk-hang{position:absolute;left:8px;top:8px;z-index:4;display:flex;align-items:center;gap:4px;background:#0009;color:#fff;border-radius:99px;padding:3px 10px 3px 4px;font-size:13px;box-shadow:inset 0 0 0 2px var(--c)}
.sk-sua{position:absolute;right:8px;top:8px;z-index:4;background:#fff8ec;color:var(--cink);border:0;border-radius:99px;padding:6px 12px;font-weight:800;font-size:13px;box-shadow:0 3px 0 #0003}
.sk.nho{max-width:230px;margin:4px auto 10px;border-radius:18px}.sk.nho .sk-hang{transform:scale(.8);transform-origin:0 0}
@keyframes skTho{50%{transform:scale(1.015,.985)}}
@keyframes skBay{50%{transform:translateY(-8px) rotate(4deg)}}
.sk-in.go.chao-nhun{animation:cNhun .45s ease-in-out 3}@keyframes cNhun{40%{transform:translateY(-14px) scale(.97,1.04)}80%{transform:scale(1.04,.95)}}
.sk-in.go.chao-lac{animation:cLac .7s ease-in-out 2}@keyframes cLac{25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}
.sk-in.go.chao-bay{animation:cBay 1.6s ease-in-out}@keyframes cBay{35%,65%{transform:translateY(-22px) rotate(-2deg)}}
.sk-in.go.chao-xoay{animation:cXoay .9s ease-in-out}@keyframes cXoay{to{transform:rotateY(360deg)}}
.sk-in.go.chao-rung{animation:cRung .8s}@keyframes cRung{20%{transform:scale(1.1,.9)}40%{transform:scale(.92,1.08)}60%{transform:scale(1.05,.95)}80%{transform:scale(.98,1.02)}}
.sk-in.go.chao-cao{animation:cCao .8s cubic-bezier(.3,0,.3,1)}@keyframes cCao{15%{transform:scale(1.06,.9)}45%{transform:translateY(-30px) scale(.96,1.05)}75%{transform:scale(1.05,.94)}}
.sk-dc.bam{animation:skBam .6s}@keyframes skBam{30%{transform:scale(1.35) rotate(-15deg)}60%{transform:scale(.9) rotate(10deg)}}
.sk-sao{position:absolute;z-index:5;pointer-events:none;font-style:normal;animation:skSao .75s ease-out forwards}
.sk-sao::before{content:'✦';position:absolute;left:-8px;top:-10px;color:#ffe066;font-size:17px;text-shadow:0 0 6px #fff}
@keyframes skSao{to{transform:translate(var(--x),var(--y)) scale(.4);opacity:0}}
.sk-tags{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:12px 0 2px}
.sk-tags span,.sk-them{background:#0004;border:1.5px solid #fff4;color:#fff;border-radius:99px;padding:4px 12px;font-weight:700;font-size:14px}
.sk-them{border-style:dashed;background:none;color:#ffe9a8}
.sk-tab{margin-bottom:10px;background:#e3ecef}.sk-tab button{white-space:nowrap;font-size:13px;padding-left:4px;padding-right:4px;color:#2f4a52}.sk-tab button.on{color:#3a2a00}.sk-goi{font-size:13px;margin:0 0 8px;opacity:.85}
.sk-ds{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.sk-o{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px;border-radius:14px;background:#fff;color:var(--cink);border:0;box-shadow:inset 0 0 0 2px #d6e2e6}
.sk-o.on{box-shadow:inset 0 0 0 4px var(--sun)}.sk-o b{font-size:11px;line-height:1.15;text-align:center}.sk-o small{font-size:11px;font-weight:800;color:#a55cff}
.sk-anh{display:block;width:64px;height:64px;border-radius:10px;background:center/cover;object-fit:contain}
.sk-chao,.sk-chon{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.sk-chao button,.sk-chon button{border:0;border-radius:99px;padding:7px 12px;font-weight:700;font-size:14px;background:#eef3f5;color:var(--cink)}
.sk-chao button.on,.sk-chon button.on{background:var(--sun);color:#3a2a00}
.sk-nut{display:flex;gap:8px;margin-top:12px;position:sticky;bottom:-1px;padding:8px 0 2px;background:inherit}.sk-nut .btn{margin:0}
.shcanh{display:block;width:62px;height:62px;border-radius:12px;background:center/cover}.shdc{width:60px;height:60px;object-fit:contain}.shtp{width:62px;height:84px;object-fit:cover;object-position:50% 12%}
.shsk{width:150px}.shsk .sk.nho{margin:0}
@media (prefers-reduced-motion:reduce){.sk-in,.sk-dc{animation:none!important}}
</style>`);

function profile_(id){show('profile');profId=id;const own=ACC&&id===ACC.id;const p=own?{...P,id:ACC.id,name:ACC.name,khoi:ACC.khoi}:(PLAYERS.find(x=>x.id===id)||{});
  if(!own)xemHoSo(id,()=>{if(profId===id&&$('#profile').classList.contains('on'))profile(id)});
  own?meHead('profile'):meHead('profile',()=>(({board,friends,xh:window.xepHang})[profFrom]||friends)(),'Trang của bạn');
  const st=p.st||{},t=own?tierMe():tierP(p),T=TIERS[t],lv=level(p.xp),[a,b]=lvBounds(lv),ach=p.ach||{},stats=p.stats||{};
  $('#profBody').innerHTML=`${skStage(p,{t,sua:own})}${skTags(p,own)}<div class="pcard"><div class="preal">${esc(p.name||'')} · Khối ${esc(p.khoi||'?')}</div>${own?'':onlTag(id)}<div class="pfol"><a data-pf="following">${followingOf(p).length} đang theo dõi</a> · <a data-pf="followers">${followersOf(id).length} người theo dõi</a></div>${!own&&ACC&&!ACC.teacher?`<button class="fbtn big${isFollow(id)?' on':''}" id="pFol">${isFollow(id)?'Đang theo dõi':p.follow&&p.follow[ACC.id]?'Theo dõi lại':'Theo dõi'}</button>`:''}${own?'<div class="pbtns"><button class="btn sm alt" id="pNick">Đặt nickname</button></div>':`<small class="pcol">Bộ sưu tập: ${Object.keys(p.own||{}).length} vật phẩm</small>`}</div>
   <div class="pstats"><div>${flame(!st.last_day,26)}<b>${liveStreak(st,vnDay())}</b><small>chuỗi ngày (kỷ lục ${st.best_streak||0})</small></div>
     
     <div style="--c:${T.c}">${emblem(t,30)}<b>${t>=TOP?pdOf(p.tdh):barPct(t,p.lp)+'%'}</b><small>${T.n} · ${p.matches||0} trận</small></div></div>
   <div class="tbox"><div class="row2"><span>Câu làm đúng</span><b>${stats.correct||0}</b></div><div class="row2"><span>Chuỗi đúng dài nhất</span><b>${stats.maxCombo||0}</b></div><div class="row2"><span>Bài đã qua</span><b>${stats.levels||0}</b></div>${p.dk?`<div class="row2"><span>Đối kháng 1–1</span><b>${dkTxt(p.dk)}</b></div>`:''}</div>
   ${(()=>{const got=ACH.filter(x=>ach[x.id]).sort((x,y)=>String(ach[y.id]).localeCompare(String(ach[x.id]))),k=got.length;
     return `<button type="button" class="achsum" id="pAch"><span class="achsum-h"><b>Thành tích</b><small>${k}/${ACH.length}</small><i class="go">Xem tất cả ›</i></span>
       <i class="achpb"><i style="width:${k/ACH.length*100}%"></i></i><span class="achsum-m">${k?got.slice(0,6).map(x=>achMedal(x.id,true,34)).join(''):`<small>Chưa có thành tích nào.${own?' Qua trạm đầu tiên là có ngay!':''}</small>`}</span></button>`})()}
   ${(Array.isArray(p.seasons)?p.seasons:[]).length?`<h2 class="sect">Các mùa thi đấu</h2><div class="tbox">${p.seasons.slice().reverse().map(x=>`<div class="row2"><span>${esc(x.s)}</span><b>${TIERS[x.t!=null?x.t:tierOf(x.lp)].n}</b></div>`).join('')}</div>`:''}
   ${own?`<h2 class="sect">Tài khoản của em</h2><div class="tbox"><div class="row2"><span>Họ và tên<br><small>Theo đăng kí với thầy, không đổi được</small></span><b>${esc(ACC.name)}</b></div><div class="row2"><span>Khối · Môn</span><b>${esc(ACC.khoi||'')} · ${(ACC.mon||['toan']).map(m=>m===CHUYEN_TOAN?'Chuyên Toán':MON[m]?MON[m].n:m).join(', ')}</b></div>${ACC.teacher?'':`<div class="row2"><span>Mật khẩu</span><button class="btn sm alt" id="pPin">Đổi mật khẩu</button></div>`}<div class="row2"><span>Âm thanh</span><button class="btn sm alt" id="pSnd">${muted?'Đang tắt · Bật':'Đang bật · Tắt'}</button></div></div>`:''}
   ${own?'<button class="btn alt" id="pOut" style="margin-top:14px">Đăng xuất</button>':''}`;
  $$('#profBody [data-pf]').forEach(b=>b.onclick=()=>{if(!own||ACC.teacher)return;sfx.tap();frTab=b.dataset.pf;friends()});
  $('#pFol')&&($('#pFol').onclick=()=>{toggleFollow(id);profile(id)});
  $('#pAch').onclick=()=>{sfx.tap();achList(id)};
  skBind($('#profBody .sk'));
  if(!own)return;
  $('#skSua')&&($('#skSua').onclick=()=>{sfx.tap();skSua()});$('#skThem')&&($('#skThem').onclick=()=>{sfx.tap();skSua('tag')});
  $('#pPin')&&($('#pPin').onclick=()=>{sfx.tap();pinForm()});
  $('#pNick').onclick=()=>{overlay(`<h2>Nickname</h2><p>Bạn bè thấy nickname cùng họ tên thật của em.</p><form id="nf"><input class="name" id="nm" maxlength="20" value="${esc(P.nick)}" placeholder="Ví dụ: Cherry 8A"><button class="btn" type="submit">Lưu</button></form><button class="btn alt" id="nc">Hủy</button>`);
    $('#nc').onclick=closeOvl;$('#nf').onsubmit=e=>{e.preventDefault();P.nick=$('#nm').value.trim().slice(0,20);save();syncMine();closeOvl();profile(id)}};
  $('#pSnd').onclick=()=>{setMute(!muted);profile(id)};
  $('#pOut')&&($('#pOut').onclick=()=>logout())}

// Đạo cụ không nằm trong P.eq mà trong P.sk.dc (đặt 2 món cùng lúc); các mục khác: P.eq[slot]
const shOn=x=>x.slot==='dc'?skOf(P).dc.includes(x.id):!!(P.eq&&P.eq[x.slot]===x.id);
function shDung(x,on){if(x.slot==='dc'){const k=skOf(P);k.dc=k.dc.filter(i=>i!==x.id);if(on)k.dc=[x.id,...k.dc].slice(0,2);P.sk=k;return}if(on)P.eq[x.slot]=x.id;else delete P.eq[x.slot]}
function shop_(){show('shop');meHead('shop');if(!tryEq)tryEq={...(P.eq||{})};const own=P.own||{},nOwn=Object.keys(own).length;
  const list=ITEMS.filter(x=>shopTab==='special'?x.special:x.slot===shopTab&&!x.special).filter(x=>shopF==='all'||(shopF==='own')===!!own[x.id]);
  const sel=shopSel&&ITEM[shopSel];
  $('#shopBody').innerHTML=`<div class="shhead">${shopTab==='canh'||shopTab==='dc'||shopTab==='tp'?`<div class="shsk">${skStage({...P,eq:{...tryEq,canh:tryEq.canh||skCanh(P)},sk:{...skOf(P),dc:sel&&sel.slot==='dc'?[sel.id,...skOf(P).dc.filter(i=>i!==sel.id)].slice(0,2):skOf(P).dc}},{t:tierMe(),nho:1})}</div>`:`<div class="shprev">${avatar(P.avatar,112,tryEq)}</div>`}<div class="shinfo"><b>${esc(P.nick||ACC.name)}</b>${tryEq.title&&ITEM[tryEq.title]?`<em class="ttl">${esc(ITEM[tryEq.title].name)}</em>`:''}
      <div class="wallet"><span>Ví</span><b>${cvIco(22)} ${fmtXP(bal())}</b></div><button class="shfz" data-fz aria-label="Đóng băng chuỗi">${bangSVG(20)} Đóng băng ${Math.min(FZ_MAX,(P.st||{}).shields??1)}/${FZ_MAX}</button><small>Đã sưu tầm ${nOwn}/${ITEMS.length}</small><i class="hbar"><i style="width:${nOwn/ITEMS.length*100}%"></i></i></div></div>
   <div class="shtabs">${SLOTS.map(([k,n])=>`<button data-st="${k}" class="${k===shopTab?'on':''}">${n}</button>`).join('')}</div>
   <div class="seg sm">${[['all','Tất cả'],['no','Chưa có'],['own','Đã có']].map(([k,n])=>`<button data-sf="${k}" class="${k===shopF?'on':''}">${n}</button>`).join('')}</div>
   <div class="shgrid">${list.map(x=>{const o=!!own[x.id],on=shOn(x),R=RAR[x.rar||0],ok=x.special&&x.cond&&x.cond(P);
     return `<button class="shit${x.id===shopSel?' sel':''}${o?' own':''}" data-it="${x.id}" style="--r:${R.c}">${x.slot==='title'?`<span class="shtt">${esc(x.name)}</span>`:x.slot==='canh'?`<span class="shcanh" style="background-image:url(${skNho(x.id)})"></span>`:x.slot==='dc'?`<img class="shdc" src="${skAnh(x.id)}" alt="">`:x.slot==='tp'?`<img class="shtp" src="${skThan(skAva(P),x.id)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='/avatar/than/${skAva(P)}.webp'">`:avatar(P.avatar,62,{[x.slot]:x.id})}
       <span class="shn">${esc(x.name)}</span><span class="shp">${on?'Đang dùng':o?'Đã có':x.special?(ok?'Nhận được!':'🔒 '+esc(x.txt)):skMienPhi(x)?'Miễn phí':fmtXP(x.price)+' '+cvIco(14)}</span><i class="rdot">${R.n}</i></button>`}).join('')||'<div class="tempty">Chưa có món nào ở mục này.</div>'}</div>
   <div style="height:120px"></div>`;
  const bar=$('#shopBar');
  if(sel){const o=!!own[sel.id],on=shOn(sel),R=RAR[sel.rar||0],ok=sel.special&&sel.cond&&sel.cond(P),need=sel.price-bal();
    bar.innerHTML=`<div class="sbinfo"><b>${esc(sel.name)}</b><small style="color:${R.c}">${R.n}${sel.special?' · '+esc(sel.txt):''}</small></div>
      ${on?'<button class="btn alt" id="sbA">Bỏ ra</button>':o?'<button class="btn" id="sbA">Dùng</button>':sel.special?(ok?'<button class="btn" id="sbA">Nhận miễn phí</button>':'<button class="btn" disabled>Chưa mở khóa</button>'):need>0?`<button class="btn" disabled>Thiếu ${fmtXP(need)} ${cvIco(16)}</button>`:skMienPhi(sel)?'<button class="btn" id="sbA">Lấy miễn phí</button>':`<button class="btn" id="sbA">Mua · ${fmtXP(sel.price)} ${cvIco(16)}</button>`}`;bar.classList.add('on');
    $('#sbA')&&($('#sbA').onclick=()=>{if(on){shDung(sel,0);tryEq={...P.eq}}
      else if(o){shDung(sel,1);tryEq={...P.eq}}
      else if(sel.special){P.own[sel.id]=new Date().toISOString();shDung(sel,1);tryEq={...P.eq};sfx.win();confetti(100,.3)}
      else{if(bal()<sel.price)return;P.own[sel.id]=new Date().toISOString();shDung(sel,1);tryEq={...P.eq};sfx.win();confetti(80,.3);toast(`Đã ${sel.price?'mua':'lấy'} <b>${esc(sel.name)}</b>!`)}
      save();syncMine();checkAch();shop()})}else bar.classList.remove('on');
  const fzb=$('#shopBody [data-fz]');if(fzb)fzb.onclick=()=>{sfx.tap();window.chuoiMo&&chuoiMo()};
  $$('#shopBody [data-st]').forEach(b=>b.onclick=()=>{sfx.tap();shopTab=b.dataset.st;shopSel=null;tryEq={...P.eq};shop()});
  $$('#shopBody [data-sf]').forEach(b=>b.onclick=()=>{sfx.tap();shopF=b.dataset.sf;shop()});
  $$('#shopBody [data-it]').forEach(b=>b.onclick=()=>{sfx.tap();const x=ITEM[b.dataset.it];shopSel=x.id;tryEq={...P.eq,[x.slot]:x.id};const y=$('#shopBody').scrollTop;shop();$('#shopBody').scrollTop=y});}

