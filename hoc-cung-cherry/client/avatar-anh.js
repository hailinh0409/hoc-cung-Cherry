/* ---------- avatar ảnh (Codex vẽ): P.avatar 12..19 = bạn a1..a8 ----------
   Dữ liệu: client/avatar-du-lieu.js (AVA_TEN, AVA_NEO, AVA_DO). Ảnh: public/avatar/ (tải riêng, không nhúng).
   Mã món giữ như cũ (hat-len-4 = mũ len màu 4): mỗi kiểu 1 ảnh đỏ, 10 màu = 10 bộ lọc CSS.
   Đồ vẽ trên ma-nơ-canh a2, dời sang từng bạn theo neo (đầu / mắt / thân).
   Món chưa có ảnh (nền hoa văn, vài khung) vẽ bằng SVG cũ. */
const AVA_MOI=12,AVA_DIR='/avatar/';
const AVA_LOC=['','hue-rotate(25deg) saturate(1.1)','hue-rotate(50deg) saturate(1.4) brightness(1.3)','hue-rotate(125deg) saturate(.9)',
 'hue-rotate(200deg)','hue-rotate(255deg)','hue-rotate(330deg) saturate(.8) brightness(1.15)','grayscale(1) brightness(.45) contrast(1.4)',
 'grayscale(1) brightness(1.9) contrast(.85)','grayscale(1) sepia(1) saturate(3) hue-rotate(5deg) brightness(1.2)'];
const AVA_KC='grayscale(1) sepia(1) hue-rotate(160deg) saturate(2.5) brightness(1.35)';
/* "hat-len-4" -> [dữ liệu ảnh, màu] ; không có ảnh -> null */
function avaMon(id){if(!id)return null;let d=AVA_DO[id],c=0;
 if(!d){const m=/^(.*)-(\d)$/.exec(id);if(m&&AVA_DO[m[1]]){d=AVA_DO[m[1]];c=+m[2]}}
 return d?[d,c]:null}
function avaLoc(d,c){const m=d[2];return m==='kc'?AVA_KC:m==='R'?AVA_LOC[c]||'':/^\d$/.test(m)?AVA_LOC[+m]:''}
function avaDat(d,n){const a=AVA_NEO[n],R=AVA_NEO.a2;let s=1,X,Y;const x=d[3],y=d[4],w=d[5];
 if(d[1]==='dau'){s=(a[5]-a[4])/(R[5]-R[4]);X=(a[4]+a[5])/2+(x-(R[4]+R[5])/2)*s;Y=a[3]+(y-R[3])*s}
 else if(d[1]==='mat'){s=(a[1]-a[0])/(R[1]-R[0]);X=(a[0]+a[1])/2+(x-(R[0]+R[1])/2)*s;Y=a[2]+(y-R[2])*s}
 else{X=x+(a[4]+a[5])/2-(R[4]+R[5])/2;Y=y+a[2]-R[2]}
 return `left:${X.toFixed(1)}%;top:${Y.toFixed(1)}%;width:${(w*s).toFixed(1)}%`}
const avaF=f=>f?`;filter:${f}`:'';
function avatarAnh(n,sz,eq,vip){eq=eq||{};const it=k=>eq[k]&&ITEM[eq[k]];
 let h=`<img class="b" src="${AVA_DIR+n}.webp" alt="">`;
 ['acc','glass','hat'].forEach(k=>{const m=avaMon(eq[k]);if(m&&m[0][3]!=null)h+=`<img src="${AVA_DIR}do/${m[0][0]}.webp" style="${avaDat(m[0],n)+avaF(avaLoc(m[0],m[1]))}" alt="">`});
 const mb=avaMon(eq.bg),bg=it('bg'),mf=avaMon(eq.frame),fr=it('frame');
 const nen=mb?`background:url(${AVA_DIR}nen/${mb[0][0]}.webp) center/cover`:'';
 const nenSvg=!mb&&bg?`<svg viewBox="0 0 100 100">${bg.svg()}</svg>`:'';
 const khung=mf?`<img class="k" src="${AVA_DIR}khung/${mf[0][0]}.webp" style="${avaF(avaLoc(mf[0],mf[1])).slice(1)}" alt="">`:fr?`<svg class="k0" viewBox="0 0 100 100">${fr.svg()}</svg>`:'';
 return `<span class="ava avx" style="width:${sz}px;height:${sz}px"><span class="c" style="${nen}">${nenSvg}<span class="i">${h}</span></span>${khung}${vip?avaVip(sz):''}</span>`}
/* huy hiệu học sinh CLB (tài khoản miễn phí không có): to thì ★ CLB, nhỏ thì ngôi sao vàng ở góc trên phải */
const avaVip=sz=>sz>=56?`<i class="vip" style="font-size:${Math.round(sz*.13)}px">★ CLB</i>`:`<i class="vip vs" style="width:${Math.round(sz*.36)}px;height:${Math.round(sz*.36)}px;font-size:${Math.round(sz*.24)}px">★</i>`;
/* chặn avatar() cũ: số >= 12 là bạn mới. Thầy bỏ avatar con vật (01/12/2026, con vật để dành làm pet):
   em nào còn số 0..11 (con vật cũ, kể cả tài khoản mới mặc định 0) thì hiện một bạn mới tương ứng. avatarConVat giữ cho pet sau này. */
const avatarConVat=avatar,AVA_SO=8;/* số 0..11 cũ đổi sang a1..a8 như trước, thêm bạn mới cũng không đổi */
/* a1, a2 áo trắng (P.avatar 12, 13): avatar mặc định, ai cũng dùng được. Còn lại chỉ học sinh CLB (tài khoản thầy tạo). */
const AVA_MD=[12,13],avaCLB=()=>!ACC||ACC.clb!==false,avaDuoc=i=>avaCLB()||AVA_MD.includes(i);
avatar=function(i,sz,eq,vip){i=i|0;sz=sz||44;if(i<AVA_MOI)i=AVA_MOI+i%AVA_SO;return AVA_NEO['a'+(i-AVA_MOI+1)]?avatarAnh('a'+(i-AVA_MOI+1),sz,eq,vip):avatarConVat(i,sz,eq)};
document.head.insertAdjacentHTML('beforeend',`<style>.avx{position:relative;display:block;flex:none}.avx .c{position:absolute;top:0;left:0;right:0;bottom:0;border-radius:50%;overflow:hidden;background:#cfe3ff}
.avx .c>svg{position:absolute;top:0;left:0;width:100%;height:100%}.avx .i{position:absolute;left:5%;top:10%;width:90%;height:90%}
.avx img{position:absolute;display:block;pointer-events:none}.avx .b{left:0;top:0;width:100%;height:100%}
.avx .k{left:-4%;top:-4%;width:108%;height:108%}.avx .k0{position:absolute;top:0;left:0;width:100%;height:100%}
.avx .vip{position:absolute;left:50%;bottom:-6%;transform:translateX(-50%);font-style:normal;font-weight:800;line-height:1;white-space:nowrap;letter-spacing:.03em;color:#5a3a00;background:linear-gradient(#ffe27a,#f5b324);border:1.5px solid #fff;border-radius:999px;padding:.28em .6em;box-shadow:0 1px 3px rgba(0,0,0,.3)}
.avx .vs{left:auto;right:-4%;top:-4%;bottom:auto;transform:none;padding:0;display:flex;align-items:center;justify-content:center;color:#fff;border-width:1.5px}</style>`);
/* học sinh CLB: chính em thì theo ACC, bạn khác thì theo hồ sơ (tài khoản tự đăng ký có ngoaiClb) */
const laCLB=p=>!!p&&(p===P||(ACC&&p.id===ACC.id)?avaCLB():!p.ngoaiClb);
