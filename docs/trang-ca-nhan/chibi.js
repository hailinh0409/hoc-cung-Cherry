/* Bản mẫu: nhân vật ghép bộ phận (chibi), vẽ bằng SVG, khung 100×100.
   Mốc để đặt đồ cũ của cửa hàng: mắt y=49 (kính), đỉnh đầu ~y=24 (mũ), cổ áo y≈80 (phụ kiện). */
const SKIN=[['#ffe2cc','#f3c6a8'],['#f8d0b0','#e5b08c'],['#e9b48a','#d0966c'],['#c98b5e','#ad7148'],['#8d5a3b','#744629']];
const HAIRC=[['Đen','#2a2230'],['Nâu','#6b3f2a'],['Hạt dẻ','#9a4f2c'],['Vàng','#e8b84a'],['Xanh','#3b6fd6'],['Hồng','#ff7eb6'],['Bạc','#cfd6e0']];
const OUTC=[['#ef3b55','#b81a37'],['#3aa8e0','#2276a8'],['#4fbf6a','#2f8a47'],['#8d7bff','#6151d6'],['#3a3f4b','#1f232b'],['#ff8a3d','#d9631c'],['#f4f4f6','#c9cdd4']];

/* tóc: [tên, lớp sau đầu, lớp trước] */
const HAIR=[
 ['Ngắn',c=>'',c=>`<path d="M29 47C26 26 40 21 51 21c12 0 22 6 21 26-3-6-6-9-9-10 1 3 0 5-1 6-4-4-10-6-17-6 1 2 1 4 0 5-4-2-7 0-9 2-2 1-4 2-7 3z" fill="${c}"/>`],
 ['Dựng',c=>'',c=>`<path d="M29 47c-3-12 0-20 5-23l-2-7 8 4 3-8 5 7 6-8 3 8 8-5-1 8c6 3 9 10 7 24-3-6-7-9-11-10-6 2-13 2-20 0-5 1-8 5-11 10z" fill="${c}"/>`],
 ['Mái bằng',c=>`<path d="M27 46c-2-18 8-26 23-26s25 8 23 26l2 22c-4 4-10 5-14 4V48H40v24c-4 1-10 0-14-4z" fill="${c}"/>`,c=>`<path d="M28 46c-1-17 9-24 22-24s23 7 22 24c-1-3-2-5-3-6H31c-1 1-2 3-3 6z" fill="${c}"/><path d="M31 40h38v-3c-6-4-32-4-38 0z" fill="${c}"/>`],
 ['Tóc dài',c=>`<path d="M27 44c-2-17 8-24 23-24s25 7 23 24l5 44c-8 6-48 6-56 0z" fill="${c}"/>`,c=>`<path d="M28 50c-2-19 9-28 22-28 14 0 24 9 22 28-4-9-12-14-22-16-6 4-15 9-22 16z" fill="${c}"/>`],
 ['Đuôi ngựa',c=>`<path d="M68 30c12 2 16 14 12 30-2 8-6 12-9 13 2-8 2-16-1-24z" fill="${c}"/><circle cx="68" cy="31" r="3.5" fill="#ef3b55"/>`,c=>`<path d="M28 48c-2-18 9-26 22-26 14 0 24 8 22 26-6-8-13-11-21-11-9 0-17 4-23 11z" fill="${c}"/>`],
 ['Buộc hai bên',c=>`<circle cx="25" cy="34" r="9" fill="${c}"/><circle cx="75" cy="34" r="9" fill="${c}"/><circle cx="31" cy="32" r="2.8" fill="#ffd23f"/><circle cx="69" cy="32" r="2.8" fill="#ffd23f"/>`,c=>`<path d="M28 48c-2-18 9-26 22-26 14 0 24 8 22 26-3-6-6-9-10-10l-12 4-12-4c-4 1-7 4-10 10z" fill="${c}"/>`],
 ['Búi tó',c=>`<circle cx="50" cy="17" r="9" fill="${c}"/>`,c=>`<path d="M28 48c-2-18 9-26 22-26 14 0 24 8 22 26-6-8-13-12-22-12S34 40 28 48z" fill="${c}"/>`],
 ['Xoăn',c=>`<g fill="${c}">${[[28,40],[26,52],[72,40],[74,52],[34,28],[66,28],[50,22],[42,23],[58,23]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8"/>`).join('')}</g>`,c=>`<g fill="${c}">${[[34,36],[44,32],[56,32],[66,36]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6"/>`).join('')}</g>`]];

const EYES=[
 ['Tròn',()=>`<ellipse cx="42" cy="49" rx="3" ry="3.8" fill="#2a1a14"/><ellipse cx="58" cy="49" rx="3" ry="3.8" fill="#2a1a14"/><circle cx="43.1" cy="47.6" r="1.2" fill="#fff"/><circle cx="59.1" cy="47.6" r="1.2" fill="#fff"/>`],
 ['Cười',()=>`<path d="M38.5 50q3.5-4.5 7 0M54.5 50q3.5-4.5 7 0" stroke="#2a1a14" stroke-width="2.2" fill="none" stroke-linecap="round"/>`],
 ['Nháy mắt',()=>`<ellipse cx="42" cy="49" rx="3" ry="3.8" fill="#2a1a14"/><circle cx="43.1" cy="47.6" r="1.2" fill="#fff"/><path d="M54.5 49.5h7" stroke="#2a1a14" stroke-width="2.2" stroke-linecap="round"/><path d="M55 46l6-1.5" stroke="#2a1a14" stroke-width="1.5" stroke-linecap="round"/>`],
 ['Quyết tâm',()=>`<path d="M37 43.5l8 2M63 43.5l-8 2" stroke="#2a1a14" stroke-width="2" stroke-linecap="round"/><ellipse cx="42" cy="50" rx="2.8" ry="3.2" fill="#2a1a14"/><ellipse cx="58" cy="50" rx="2.8" ry="3.2" fill="#2a1a14"/><circle cx="43" cy="49" r="1" fill="#fff"/><circle cx="59" cy="49" r="1" fill="#fff"/>`],
 ['Lấp lánh',()=>`<ellipse cx="42" cy="49" rx="3.6" ry="4.4" fill="#2a1a14"/><ellipse cx="58" cy="49" rx="3.6" ry="4.4" fill="#2a1a14"/><circle cx="43.4" cy="47.2" r="1.6" fill="#fff"/><circle cx="59.4" cy="47.2" r="1.6" fill="#fff"/><circle cx="41" cy="51" r=".8" fill="#fff"/><circle cx="57" cy="51" r=".8" fill="#fff"/>`]];

const MOUTH=[
 ['Cười',()=>`<path d="M46 57q4 4 8 0" stroke="#b5303f" stroke-width="2" fill="none" stroke-linecap="round"/>`],
 ['Cười to',()=>`<path d="M45 56h10q-1 6-5 6t-5-6z" fill="#b5303f"/><path d="M47 60q3-2 6 0q-3 2-6 0z" fill="#ff9fb0"/>`],
 ['Hì hì',()=>`<path d="M46 57q2 2.5 4 0q2 2.5 4 0" stroke="#b5303f" stroke-width="1.8" fill="none" stroke-linecap="round"/>`],
 ['Ồ!',()=>`<ellipse cx="50" cy="58" rx="2.5" ry="3" fill="#b5303f"/>`],
 ['Tự tin',()=>`<path d="M45 57q5 3 10-1" stroke="#b5303f" stroke-width="2" fill="none" stroke-linecap="round"/>`]];

/* áo: phần thân dưới cổ */
const OUTFIT=[
 ['Đồng phục',(c,d)=>`<path d="M16 100c0-16 12-24 34-24s34 8 34 24z" fill="#fbfbfd"/><path d="M42 76l8 10 8-10" fill="none" stroke="#d6dbe3" stroke-width="2"/><path d="M43 78l7 6 7-6-3 16-4-6-4 6z" fill="#ef3b55"/><circle cx="50" cy="92" r="1.3" fill="#c9cdd4"/>`],
 ['Hoodie',(c,d)=>`<path d="M15 100c0-17 12-26 35-26s35 9 35 26z" fill="${c}"/><path d="M34 76c4 8 28 8 32 0" fill="none" stroke="${d}" stroke-width="4"/><path d="M45 82v10M55 82v10" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><path d="M38 93h24v7H38z" fill="${d}" opacity=".5"/>`],
 ['Áo thể thao',(c,d)=>`<path d="M16 100c0-16 12-24 34-24s34 8 34 24z" fill="${c}"/><path d="M16 100c2-10 8-16 16-19l4 19zM84 100c-2-10-8-16-16-19l-4 19z" fill="#fff" opacity=".85"/><path d="M42 76l8 8 8-8" fill="none" stroke="#fff" stroke-width="3"/><text x="50" y="97" font-size="10" font-weight="900" text-anchor="middle" fill="#fff" font-family="Arial">7</text>`],
 ['Áo len',(c,d)=>`<path d="M16 100c0-16 12-24 34-24s34 8 34 24z" fill="${c}"/><path d="M40 76q10 8 20 0" fill="none" stroke="${d}" stroke-width="5"/><g stroke="${d}" stroke-width="1.4" opacity=".6">${[24,34,44,56,66,76].map(x=>`<path d="M${x} 88l3 4 3-4"/>`).join('')}</g>`],
 ['Khoác jean',(c,d)=>`<path d="M16 100c0-16 12-24 34-24s34 8 34 24z" fill="#4b77b8"/><path d="M42 76h16l-8 24z" fill="${c}"/><path d="M42 76l-6 8 6 4M58 76l6 8-6 4" fill="#3a5f97"/><circle cx="34" cy="94" r="1.4" fill="#e8c26a"/><circle cx="66" cy="94" r="1.4" fill="#e8c26a"/>`]];

const DEF={skin:0,hair:0,hc:0,eyes:0,mouth:0,outfit:0,oc:0,blush:1};
function chibi(o={},sz=100,eq={},opt={}){o={...DEF,...o};const [sk,sd]=SKIN[o.skin],hc=HAIRC[o.hc][1],[oc,od]=OUTC[o.oc];
  const it=k=>eq[k]&&typeof ITEM!=='undefined'&&ITEM[eq[k]];const bg=it('bg'),hat=it('hat'),gl=it('glass'),ac=it('acc'),fr=it('frame');
  const id='c'+Math.random().toString(36).slice(2,7);
  const body=`<g transform="translate(-6 -3) scale(1.12)">${HAIR[o.hair][1](hc)}${OUTFIT[o.outfit][1](oc,od)}
   <path d="M44 64h12v14q-6 4-12 0z" fill="${sd}"/>
   <ellipse cx="29.5" cy="50" rx="4" ry="5" fill="${sk}"/><ellipse cx="70.5" cy="50" rx="4" ry="5" fill="${sk}"/>
   <path d="M30 46c0-14 9-22 20-22s20 8 20 22c0 13-9 22-20 22S30 59 30 46z" fill="${sk}"/>
   ${o.blush?`<ellipse cx="37" cy="55" rx="3.6" ry="2.2" fill="#ff9fb0" opacity=".8"/><ellipse cx="63" cy="55" rx="3.6" ry="2.2" fill="#ff9fb0" opacity=".8"/>`:''}
   ${EYES[o.eyes][1]()}${MOUTH[o.mouth][1]()}${HAIR[o.hair][2](hc)}
   ${ac?ac.svg():''}${gl?gl.svg(49):''}${hat?`<g transform="translate(0 -12)">${hat.svg()}</g>`:''}</g>`;
  if(opt.bare)return `<svg viewBox="0 0 100 100" width="${sz}" height="${sz}">${body}</svg>`;
  return `<svg viewBox="0 0 100 100" width="${sz}" height="${sz}"><defs><clipPath id="${id}"><circle cx="50" cy="50" r="50"/></clipPath></defs>
   <g clip-path="url(#${id})">${bg?bg.svg():`<rect width="100" height="100" fill="${opt.bgc||'#cdeffd'}"/>`}${body}</g>${fr?fr.svg():''}</svg>`}

/* con vật cũ thành thú cưng: vẽ lại ANIMALS[i] không nền */
const pet=(i,sz=60)=>typeof ANIMALS!=='undefined'?`<svg viewBox="0 0 100 100" width="${sz}" height="${sz}">${ANIMALS[i%ANIMALS.length].d}</svg>`:'';

/* khung theo hạng Thi đấu (màu lấy từ TIERS trong app.js) */
const TIERC=[['Đồng','#c08457','#8a5a33'],['Bạc','#c3ced6','#8a9aa6'],['Vàng','#ffd23f','#c99a08'],['Bạch Kim','#4fd1c5','#2a9d93'],['Kim Cương','#6aa8ff','#3f78d6'],['Cao Thủ','#b36bff','#8442d6'],['Đại Cao Thủ','#ff5d6c','#c8323f'],['Thách Đấu','#ffb800','#b97f00']];
function tierRing(t,sz=120,inner=''){const [n,c,d]=TIERC[t];const wings=t>=5,crown=t>=7,gems=t>=3;
  return `<svg viewBox="-20 -20 140 140" width="${sz}" height="${sz}" style="overflow:visible">
  ${wings?`<g fill="${c}" stroke="${d}" stroke-width="1.5"><path d="M-2 50c-14-6-18-22-14-34 6 8 12 10 18 10-8 6-8 16-4 24z"/><path d="M-4 66c-12 0-18-10-18-18 6 6 12 6 18 4-4 6-2 10 0 14z"/><path d="M102 50c14-6 18-22 14-34-6 8-12 10-18 10 8 6 8 16 4 24z"/><path d="M104 66c12 0 18-10 18-18-6 6-12 6-18 4 4 6 2 10 0 14z"/></g>`:''}
  <circle cx="50" cy="50" r="56" fill="${d}"/><circle cx="50" cy="50" r="52" fill="${c}"/><circle cx="50" cy="50" r="49" fill="${d}"/>
  ${gems?[0,90,180,270].map(a=>`<g transform="rotate(${a} 50 50)"><path d="M50 -9l5 6-5 6-5-6z" fill="#fff" stroke="${d}" stroke-width="1.2"/></g>`).join(''):''}
  ${crown?`<path d="M30 -10l8 10 12-14 12 14 8-10-4 18H34z" fill="#ffd23f" stroke="#b97f00" stroke-width="1.5"/><circle cx="50" cy="-1" r="2.5" fill="#ff4d6d"/>`:''}
  <foreignObject x="2" y="2" width="96" height="96"><div xmlns="http://www.w3.org/1999/xhtml" style="width:96px;height:96px;border-radius:50%;overflow:hidden">${inner}</div></foreignObject>
  <g transform="translate(50 104)"><rect x="-36" y="-8" width="72" height="16" rx="8" fill="${d}"/><text y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="system-ui">${n}</text></g></svg>`}

/* biểu tượng dùng chung */
const flame=(sz=22,on=1)=>`<svg viewBox="0 0 24 24" width="${sz}" height="${sz}"><path d="M12 2c1 4 6 6 6 12a6 6 0 01-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="${on?'#ff7a1a':'#55707a'}"/><path d="M12 12c1 2 3 3 3 5a3 3 0 01-6 0c0-2 2-3 3-5z" fill="${on?'#ffd23f':'#7d959c'}"/></svg>`;
const xpIco=(sz=20)=>`<svg viewBox="0 0 24 24" width="${sz}" height="${sz}"><path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="#ffd23f" stroke="#c99a08" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
const SYM={
 streak:'<path d="M0-13c1 5 8 7 8 14a8 8 0 01-16 0c0-4 3-6 4-8 0 3 1 4 2 4 0-5-1-7 2-10z" fill="#fff"/>',
 aim:'<circle r="10" fill="none" stroke="#fff" stroke-width="3"/><circle r="4" fill="#fff"/><path d="M4-4l9-9" stroke="#fff" stroke-width="2.5"/>',
 sword:'<path d="M-9 9l14-14 3-4 1 6-4 3L-9 14zM-11 6l5 5" stroke="#fff" stroke-width="3" fill="#fff" stroke-linecap="round"/>',
 book:'<path d="M-11-8q6-3 11 1q5-4 11-1v17q-6-3-11 1q-5-4-11-1z" fill="#fff"/><path d="M0-7v17" stroke="#0003" stroke-width="1.5"/>',
 pi:'<text y="8" text-anchor="middle" font-size="24" font-weight="900" fill="#fff" font-family="Georgia,serif">π</text>',
 chest:'<rect x="-11" y="-5" width="22" height="14" rx="2" fill="#fff"/><path d="M-11-5q0-8 11-8t11 8z" fill="#fff" opacity=".8"/><rect x="-2" y="-3" width="4" height="6" fill="#0004"/>',
 friend:'<circle cx="-5" cy="-4" r="5" fill="#fff"/><circle cx="6" cy="-3" r="4" fill="#fff" opacity=".8"/><path d="M-14 11q0-9 9-9t9 9zM2 11q1-7 6-7t7 7z" fill="#fff"/>',
 bolt:'<path d="M3-13L-8 2h7l-2 11 11-15H1z" fill="#fff"/>'};
const BADGEC=[['#c08457','#8a5a33'],['#b8c4cc','#7f8f9b'],['#ffc21a','#c99a08'],['#6aa8ff','#3f78d6']];
/* huy hiệu nhiều bậc: lv 0 = chưa có, 1..4 = đồng/bạc/vàng/kim cương */
function badge(sym,lv=1,sz=56,main){const [c,d]=lv?BADGEC[lv-1]:['#3d5a63','#2c464e'];const col=main||c;
  return `<svg viewBox="-30 -30 60 64" width="${sz}" height="${sz*64/60}"><path d="M0-28l24 13v28L0 27-24 13v-28z" fill="${d}"/><path d="M0-23l19.5 10.5v23L0 21-19.5 10.5v-23z" fill="${lv?col:'#3d5a63'}"/>
  <g opacity="${lv?1:.35}">${SYM[sym]}</g>${lv?`<g transform="translate(0 28)">${Array.from({length:lv},(_,i)=>`<path d="${starD((i-(lv-1)/2)*9,0,4)}" fill="#ffd23f" stroke="${d}" stroke-width=".8"/>`).join('')}</g>`:''}</svg>`}
function starD(cx,cy,r){let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;d+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)}return d+'Z'}
