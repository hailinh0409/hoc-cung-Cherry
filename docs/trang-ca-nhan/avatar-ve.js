/* Vẽ avatar ảnh + đồ ảnh. Dùng chung cho avatar-codex.html và avatar-kiem-tra.html.
   Cần avatar-do.js (AV, DO) nạp trước. Phiên chính có thể chép nguyên hàm này sang client/. */
const P='../../hoc-cung-cherry/public/avatar/';
const MAU=['Đỏ','Cam','Vàng','Lá','Biển','Tím','Hồng','Đen','Trắng','Kim'];
const MAU_HEX=['#ef3b55','#ff8a3d','#ffd23f','#4fbf6a','#3aa8e0','#8d7bff','#ff7eb6','#3a3f4b','#f4f4f6','#f5c542'];
/* mọi món "đổi màu" được vẽ màu đỏ; 10 màu cửa hàng = 10 bộ lọc CSS */
const LOC=['','hue-rotate(25deg) saturate(1.1)','hue-rotate(50deg) saturate(1.4) brightness(1.3)','hue-rotate(125deg) saturate(.9)',
 'hue-rotate(200deg)','hue-rotate(255deg)','hue-rotate(330deg) saturate(.8) brightness(1.15)','grayscale(1) brightness(.45) contrast(1.4)',
 'grayscale(1) brightness(1.9) contrast(.85)','grayscale(1) sepia(1) saturate(3) hue-rotate(5deg) brightness(1.2)'];
const LOC_KC='grayscale(1) sepia(1) hue-rotate(160deg) saturate(2.5) brightness(1.35)';
const COLS_BY={hat:[0,1,2,3,4,5,6,7,9],glass:[0,4,5,6,7,9],acc:[0,2,3,4,5,6,9],frame:[0,2,3,4,5,6,9],bg:[]};
const RAR=[{n:'Thường',c:'#9fb3b8'},{n:'Hiếm',c:'#3aa8e0'},{n:'Sử thi',c:'#a55cff'},{n:'Huyền thoại',c:'#ffb800'}];
const rarOf=p=>p<300?0:p<900?1:p<2500?2:3;
/* mã món = mã kiểu cũ của items.js (bỏ số màu ở cuối): hat-len, glass-tron, frame-tron…; món đặc biệt giữ nguyên mã */
const KEY=d=>d.cu&&d.cu[0]==='#'?d.cu.slice(1):d.slot+'-'+(d.cu||d.anh);
/* mã cũ trong P.own / P.eq ("hat-len-4") -> {k:'hat-len', c:4} */
const tuMaCu=id=>{const m=/^(.*)-(\d)$/.exec(id);return m&&DOK[m[1]]?{k:m[1],c:+m[2]}:DOK[id]?{k:id,c:0}:null};
const DOK={};DO.forEach(d=>DOK[KEY(d)]=d);
const doiMau=d=>d.mau==='R'&&!d.codinh&&COLS_BY[d.slot].length>0;
function loc(d,c){if(d.codinh==='kc')return LOC_KC;if(d.codinh)return LOC[+d.codinh];return doiMau(d)?LOC[c||0]:''}
const src=d=>P+(d.loai==='khung'?'khung/':d.loai==='nen'?'nen/':'do/')+d.anh+'.webp';
/* đồ vẽ trên ma-nơ-canh a2 -> dời sang avatar a theo điểm neo */
function dat(d,a){
 const R=AV.a2;let s=1,X,Y;
 if(d.loai==='dau'){s=(a.hr-a.hl)/(R.hr-R.hl);X=(a.hl+a.hr)/2+(d.x-(R.hl+R.hr)/2)*s;Y=a.top+(d.y-R.top)*s}
 else if(d.loai==='mat'){s=(a.ex2-a.ex1)/(R.ex2-R.ex1);X=(a.ex1+a.ex2)/2+(d.x-(R.ex1+R.ex2)/2)*s;Y=a.ey+(d.y-R.ey)*s}
 else{X=d.x+(a.hl+a.hr)/2-(R.hl+R.hr)/2;Y=d.y+a.ey-R.ey}
 return `left:${X.toFixed(2)}%;top:${Y.toFixed(2)}%;width:${(d.w*s).toFixed(2)}%`}
const THU=['acc','glass','hat'];
/* eq = {hat:{k,c}, glass:{k,c}, acc:{k,c}, frame:{k,c}, bg:{k}} */
function ava(id,sz,eq={}){
 const a=AV[id];let h=`<img class="base" src="${P+id}.webp" alt="">`;
 THU.forEach(sl=>{const e=eq[sl],d=e&&DOK[e.k];if(!d)return;const f=loc(d,e.c);
  h+=`<img src="${src(d)}" style="${dat(d,a)}${f?';filter:'+f:''}" alt="">`});
 const bg=eq.bg&&DOK[eq.bg.k],fr=eq.frame&&DOK[eq.frame.k];
 const bgs=bg?`background:url(${src(bg)}) center/cover`:`background:${(eq.bg&&eq.bg.css)||'#cfe3ff'}`;
 const frh=fr?`<img class="fr" src="${src(fr)}" style="${loc(fr,eq.frame.c)?'filter:'+loc(fr,eq.frame.c):''}" alt="">`:'';
 return `<div class="av" style="width:${sz}px;height:${sz}px"><div class="cl" style="${bgs}"><div class="in">${h}</div></div>${frh}</div>`}
const AVA_CSS=`.av{position:relative;flex:none}.av .cl{position:absolute;inset:0;border-radius:50%;overflow:hidden}
.av .in{position:absolute;left:5%;top:10%;width:90%;height:90%}.av img{position:absolute;display:block;pointer-events:none;user-select:none}
.av .base{left:0;top:0;width:100%;height:100%}.av .fr{inset:-4%;width:108%;height:108%}`;
document.head.insertAdjacentHTML('beforeend',`<style>${AVA_CSS}</style>`);
