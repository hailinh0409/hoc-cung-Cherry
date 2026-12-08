import { ctSvg, ctNoi } from './ctsvg.js';
const CAT_COLORS={cam:'#f28c28',lam:'#3b7be0',luc:'#2fa36b',tim:'#8b5cf6',do:'#e0475a'};
const CAT_NUMBERS=[3,2,1,4];
const CAT_SCALE=56;
const catEsc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function catIntersection([a,b],[c,d]){
  const x=b[0]-a[0],y=b[1]-a[1],u=d[0]-c[0],v=d[1]-c[1];
  const fraction=((c[0]-a[0])*v-(c[1]-a[1])*u)/(x*v-y*u);
  return [a[0]+x*fraction,a[1]+y*fraction];
}

function catAngles(point,rays){
  const boundaries=rays.map(([x,y])=>Math.atan2(y-point[1],x-point[0]));
  for(let i=1;i<boundaries.length;i++){
    while(boundaries[i]<boundaries[i-1])boundaries[i]+=2*Math.PI;
  }
  return boundaries.map((from,i)=>({from,to:boundaries[i+1]??boundaries[0]+2*Math.PI,number:CAT_NUMBERS[i]}));
}

function catText(x,y,value,kind){
  return `<text class="cat-${kind}" x="${x}" y="${y}" dy=".35em" text-anchor="middle">${catEsc(value)}</text>`;
}

export function catTuyen(params={},state={}, {tap=false,region=false,slide=false}={}){
  const [a,b,c]=params.duong||['a','b','c'];
  const [A,B]=params.diem||['A','B'];
  const isParallel=String(params['song-song'])==='1', direction=params.c==='phai'?-1:1;
  const lines=isParallel?[[[-2.8,2],[3.3,2]],[[-2.8,0],[3.3,0]]]:
    [[[-2.8,2.3],[3.3,2.75]],[[-2.8,.3],[3.3,-.12]]];
  const cut=[[-.85*direction,3.75],[1.75*direction,-1.5]];
  const vertices=lines.map((line,i)=>{
    const point=catIntersection(line,cut);
    return {point,name:[A,B][i],angles:catAngles(point,[line[1],cut[0],line[0],cut[1]])};
  });
  const pointX=x=>Number(((x+3.1)*CAT_SCALE).toFixed(1));
  const pointY=y=>Number(((4.05-y)*CAT_SCALE).toFixed(1));
  const XY=([x,y])=>[pointX(x),pointY(y)];
  const vector=(origin,radius,theta)=>XY([origin[0]+radius*Math.cos(theta),origin[1]+radius*Math.sin(theta)]);
  const pointList=points=>points.map(p=>XY(p).join(',')).join(' ');

  function sector(point,{from,to},radius){
    const [cx,cy]=XY(point), [sx,sy]=vector(point,radius,from), [ex,ey]=vector(point,radius,to);
    const r=radius*CAT_SCALE;
    return `M${cx} ${cy}L${sx} ${sy}A${r} ${r} 0 ${to-from>Math.PI?1:0} 0 ${ex} ${ey}Z`;
  }

  function drawAngle(vertex,angle,{number,color,value}){
    const {point}=vertex,{from,to}=angle, middle=(from+to)/2;
    let out=color?`<path d="${sector(point,angle,.55)}" fill="${color}" fill-opacity=".33" stroke="${color}" stroke-width="2"/>`:'';
    if(number){
      const [x,y]=vector(point,.38,middle);
      out+=`<g fill="${color||'#111'}">${catText(x,y,angle.number,'number')}</g>`;
    }
    if(value){
      const [x,y]=vector(point,.86,middle);
      out+=`<g fill="${color||CAT_COLORS.do}">${catText(x,y,value,'value')}</g>`;
    }
    return out;
  }

  const [top,bottom]=lines;
  const regions={
    tren:[[-2.8,4.05],[3.3,4.05],top[1],top[0]],
    giua:[top[0],top[1],bottom[1],bottom[0]],
    duoi:[bottom[0],bottom[1],[3.3,-1.75],[-2.8,-1.75]],
  };
  let out=state.vung&&regions[state.vung]?`<polygon points="${pointList(regions[state.vung])}" fill="#ffe08a" fill-opacity=".5"/>`:'';
  for(const [start,end] of [...lines,cut]){
    const [x1,y1]=XY(start),[x2,y2]=XY(end);
    out+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#111" stroke-width="2.2" stroke-linecap="round"/>`;
  }
  for(const vertex of vertices){
    for(const angle of vertex.angles){
      const key=vertex.name+angle.number;
      out+=drawAngle(vertex,angle,{number:state.so!=='an'&&(!slide||vertex!==vertices[0]),
        color:CAT_COLORS[state.to?.[key]],value:state.do?.[key]});
    }
    const [x,y]=XY(vertex.point), [nx,ny]=vector(vertex.point,1,98*Math.PI/180);
    out+=`<circle cx="${x}" cy="${y}" r="4.5"/>${catText(nx+10,ny,vertex.name,'label')}`;
  }
  for(const [index, [start,end]] of [...lines,cut].entries()){
    const [first,last]=[a,b,c][index].split('-'),[x1,y1]=XY(start),[x2,y2]=XY(end);
    const cutLine=index===2;
    out+=catText(x1+(cutLine?12:-6),y1+(cutLine?4:-14),first,'label');
    if(last)out+=catText(x2+(cutLine?-12:6),y2+(cutLine?-4:14),last,'label');
  }

  if(slide){
    const [from,to]=vertices,[x1,y1]=XY(from.point),[x2,y2]=XY(to.point);
    const moving=from.angles.map(angle=>drawAngle(from,angle,{number:true,color:Object.values(CAT_COLORS)[angle.number-1]})).join('');
    out+=`<g class="cat-slide" data-dx="${x2-x1}" data-dy="${y2-y1}"${slide==='to'?` style="transform:translate(${x2-x1}px,${y2-y1}px)"`: ''}>${moving}</g>`;
  }
  if(tap){
    for(const vertex of vertices){
      for(const angle of vertex.angles){
        const key=catEsc(vertex.name+angle.number);
        out+=`<path class="cat-hit" data-angle="${key}" d="${sector(vertex.point,angle,1)}" fill="transparent" tabindex="0" role="button" aria-label="Góc ${key}"/>`;
      }
    }
  }
  if(region){
    const regionLabels={tren:'Phía trên đường thứ nhất',giua:'Giữa hai đường thẳng',duoi:'Phía dưới đường thứ hai'};
    for(const [key,points] of Object.entries(regions)){
      out+=`<polygon class="cat-hit" data-region="${key}" points="${pointList(points)}" fill="transparent" tabindex="0" role="button" aria-label="${regionLabels[key]}"/>`;
    }
  }
  return `<svg viewBox="0 0 395 325" role="${tap||region?'group':'img'}" aria-label="${catEsc('Đường thẳng '+c+' cắt '+a+' và '+b+' tại '+A+' và '+B)}">
    <style>.cat-label{font:italic 19px "NewCM Toan","Times New Roman",serif}.cat-number{font:16px "NewCM Toan","Times New Roman",serif}.cat-value{font:700 14px var(--nd-phong,"LM Sans"),system-ui,sans-serif}</style>${out}</svg>`;
}

const CHAT_FIG_INK='#14323a';
function scaleItem(it,x,y,w,h){
  if(it.k==='w')return `<circle cx="${x}" cy="${y}" r="11" fill="#9fb4c2" stroke="#4d6372" stroke-width="1.5"/><text x="${x}" y="${y}" dy=".35em" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" style="font-family:var(--nd-phong,'LM Sans'),system-ui,sans-serif">${catEsc(it.label||'1')}</text>`;
  if(it.k==='big')return `<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="7" fill="#9fb4c2" stroke="#4d6372" stroke-width="1.5"/><text x="${x}" y="${y}" dy=".35em" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" style="font-family:var(--nd-phong,'LM Sans'),system-ui,sans-serif">${catEsc(it.label)}</text>`;
  if(it.k==='pom')return `<circle cx="${x}" cy="${y}" r="22" fill="#d7e87a" stroke="#8aa536" stroke-width="2"/><path d="M${x} ${y-22}q6 -10 14 -8q-4 8 -14 8" fill="#4fa34a"/><text x="${x}" y="${y+2}" dy=".35em" text-anchor="middle" font-size="22" font-weight="700" fill="${CHAT_FIG_INK}" style="font-family:var(--nd-phong,'LM Sans'),system-ui,sans-serif">${catEsc(it.label||'?')}</text>`;
  return `<path d="M${x-18} ${y+20}q-6 -22 8 -30l-2 -8h24l-2 8q14 8 8 30z" fill="#f2b14a" stroke="#b9770e" stroke-width="2"/><text x="${x}" y="${y+8}" text-anchor="middle" font-size="22" font-style="italic" font-family="NewCM Toan,Times New Roman,serif" fill="${CHAT_FIG_INK}">${catEsc(it.label||'x')}</text>`;
}
function drawScale(o={}){
  const cx=210,py=60,half=140,a=(({bal:0,L:-9,R:9})[o.tilt||'bal'])*Math.PI/180;
  const Lx=cx-half*Math.cos(a),Ly=py-half*Math.sin(a),Rx=cx+half*Math.cos(a),Ry=py+half*Math.sin(a);
  const dims=it=>it.k==='w'?[24,24]:it.k==='big'?[70,28]:it.k==='pom'?[46,46]:[44,40];
  const pan=(ex,ey,items)=>{
    const p2=ey+80;let g=`<line x1="${ex}" y1="${ey}" x2="${ex-52}" y2="${p2}" stroke="#7a5a2f" stroke-width="2"/><line x1="${ex}" y1="${ey}" x2="${ex+52}" y2="${p2}" stroke="#7a5a2f" stroke-width="2"/>`;
    const rows=[];let row=[],wr=0;
    items.forEach(it=>{const[w,h]=dims(it);if(row.length&&wr+w+4>108){rows.push(row);row=[];wr=0}row.push({it,w,h});wr+=w+4});if(row.length)rows.push(row);
    let y=p2-3;
    rows.forEach(r=>{const rh=Math.max(...r.map(q=>q.h)),tw=r.reduce((t,q)=>t+q.w+4,-4);let x=ex-tw/2;r.forEach(q=>{g+=scaleItem(q.it,x+q.w/2,y-q.h/2,q.w,q.h);x+=q.w+4});y-=rh+3});
    return g+`<path d="M${ex-60} ${p2}A60 24 0 0 0 ${ex+60} ${p2}Z" fill="#efe3c6" stroke="#9a7b4f" stroke-width="2.5"/>`};
  let s=`<polygon points="140,238 280,238 258,216 162,216" fill="#d9c7a0" stroke="#9a7b4f" stroke-width="2"/><rect x="203" y="${py}" width="14" height="${216-py}" fill="#b08d5a"/>`;
  s+=pan(Lx,Ly,o.L||[])+pan(Rx,Ry,o.R||[]);
  s+=`<line x1="${Lx}" y1="${Ly}" x2="${Rx}" y2="${Ry}" stroke="#7a5a2f" stroke-width="9" stroke-linecap="round"/><circle cx="${cx}" cy="${py}" r="10" fill="#b08d5a" stroke="#7a5a2f" stroke-width="2"/>`;
  if(o.note)s+=`<text x="210" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="${(o.tilt||'bal')==='bal'?'#1f8a57':'#c2410c'}" style="font-family:var(--nd-phong,'LM Sans'),system-ui,sans-serif">${catEsc(o.note)}</text>`;
  return `<svg viewBox="0 0 420 250" role="img" aria-label="${catEsc(o.label||'Cân đĩa')}">${s}</svg>`;
}
/* Hạng tử có số mũ (30/11/2026): 3x^2y, -x^3, x^{10}. Sau ^ lấy {…}, hoặc cả dãy chữ số, hoặc một kí tự.
   Chữ cái Latin in nghiêng như MathJax; số mũ là chữ nhỏ nâng lên bằng dy (máy cũ không hỗ trợ baseline-shift). */
export function termPieces(b){
  const out=[];let i=0;
  while(i<b.length){
    if(b[i]!=='^'){out.push({t:b[i]});i++;continue}
    let e;
    if(b[i+1]==='{'){const j=b.indexOf('}',i+2);e=b.slice(i+2,j<0?b.length:j);i=j<0?b.length:j+1}
    else if(/\d/.test(b[i+1]||'')){e=/^\d+/.exec(b.slice(i+1))[0];i+=1+e.length}
    else{e=b[i+1]||'';i+=2}
    for(const ch of e.replace(/-/g,'−'))out.push({t:ch,sup:true});
  }
  return out;
}
export function termSpans(b,{sup=18,rise=11}={}){
  let s='',up=false;
  for(const q of termPieces(b)){
    const it=/[A-Za-z]/.test(q.t)?' font-style="italic"':'';
    const dy=!!q.sup!==up?` dy="${q.sup?-rise:rise}"`:'';
    s+=`<tspan${dy}${it}${q.sup?` font-size="${sup}"`:''}>${catEsc(q.t)}</tspan>`;up=!!q.sup;
  }
  return s;
}
export const termSpeak=t=>String(t)
  .replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g,' $1 phần $2 ').replace(/\\sqrt\[\s*3\s*\]\{([^{}]*)\}/g,' căn bậc ba của $1 ').replace(/\\sqrt\[([^\]]*)\]\{([^{}]*)\}/g,' căn bậc $1 của $2 ').replace(/\\sqrt\{([^{}]*)\}/g,' căn $1 ')
  .replace(/\^\{([^}]*)\}|\^(\d+|.)/g,(_,a,b)=>' mũ '+(a??b)+' ').replace(/\s+/g,' ').trim();
/* Phân thức chứa ẩn và căn (30/11/2026): \frac{x+1}{x-2}, (x+1)/(x-2), x/2, \sqrt{x+1}, \sqrt{\frac{1}{x}}.
   Dàn chữ kiểu MathJax bằng "hộp" {w, up, dn, draw(x, y, màu)}: y là đường chân chữ, up/dn là phần trên/dưới đường chân. */
const MB_SYM={cdot:'·',times:'×',pi:'π',le:'≤',leq:'≤',ge:'≥',geq:'≥',ne:'≠',neq:'≠',pm:'±',alpha:'α',beta:'β',Delta:'Δ'};
// a/b viết tắt thành \frac{a}{b}: một vế là (…) thì bỏ ngoặc ngoài, không thì lấy dãy chữ/số liền kề
function mbSlash(s){
  let i;
  while((i=s.indexOf('/'))>=0){
    let a=i,b=i+1;
    if(s[i-1]===')'){let d=0;for(a=i-1;a>=0;a--){if(s[a]===')')d++;else if(s[a]==='('&&!--d)break}a=Math.max(a,0)}
    else while(a>0&&/[A-Za-z0-9.,^]/.test(s[a-1]))a--;
    if(s[b]==='('){let d=0;for(;b<s.length;b++){if(s[b]==='(')d++;else if(s[b]===')'&&!--d)break}b++}
    else while(b<s.length&&/[A-Za-z0-9.,^]/.test(s[b]))b++;
    const strip=t=>/^\(.*\)$/.test(t)?t.slice(1,-1):t;
    s=s.slice(0,a)+'\\frac{'+strip(s.slice(a,i))+'}{'+strip(s.slice(i+1,b))+'}'+s.slice(b);
  }
  return s;
}
function mbParse(src){
  const out=[];let i=0;
  const group=()=>{let d=1,j=i+1;for(;j<src.length&&d;j++){if(src[j]==='{')d++;else if(src[j]==='}')d--}const g=src.slice(i+1,d?j:j-1);i=j;return g};
  const arg=()=>{while(src[i]===' ')i++;return src[i]==='{'?group():src[i]!==undefined?src[i++]:''};
  while(i<src.length){
    const c=src[i];
    if(c==='\\'){
      const name=(/^\\([a-zA-Z]+)/.exec(src.slice(i))||[,''])[1];i+=1+name.length;
      if(name==='frac'||name==='dfrac'||name==='tfrac'){const a=arg(),b=arg();out.push({k:'frac',a:mbParse(a),b:mbParse(b)})}
      else if(name==='sqrt'){
        // căn bậc n: \sqrt[3]{x} (chỉ số nhỏ phía trên bên trái dấu căn)
        let n='';while(src[i]===' ')i++;
        if(src[i]==='['){const j=src.indexOf(']',i);n=src.slice(i+1,j<0?src.length:j);i=j<0?src.length:j+1}
        out.push({k:'sqrt',a:mbParse(arg()),n:n.trim()?mbParse(n.trim()):null});
      }
      else if(MB_SYM[name])out.push({k:'ch',t:MB_SYM[name]});
      else if(!name&&src[i]!==undefined)out.push({k:'ch',t:src[i++]});
      continue;
    }
    if(c==='^'){i++;let e;if(src[i]==='{')e=group();else{e=/\d/.test(src[i]||'')?/^\d+/.exec(src.slice(i))[0]:src[i]||'';i+=e.length}out.push({k:'sup',a:mbParse(e)});continue}
    if(c==='{'){out.push({k:'grp',a:mbParse(group())});continue}
    if(c!==' ')out.push({k:'ch',t:c==='-'?'−':c==='*'?'·':c});
    i++;
  }
  return out;
}
const mbR=v=>Math.round(v*10)/10;
function mbBox(nodes,s){
  const parts=[];let w=0,up=s*.7,dn=s*.2;
  for(const n of nodes){
    let b;
    if(n.k==='ch'){
      const t=n.t,op=/[+−=<>≤≥≠×±]/.test(t)&&parts.length>0,cw=op?.8:t==='·'?.42:/[()[\]|]/.test(t)?.36:/[,.:]/.test(t)?.28:/[A-Za-z]/.test(t)?.5:.52;
      b={w:s*cw,up:s*.7,dn:s*.2,draw:(x,y,col)=>`<text x="${mbR(x+s*cw/2)}" y="${mbR(y)}" text-anchor="middle" font-size="${mbR(s)}" fill="${col}"${/[A-Za-z]/.test(t)?' font-style="italic"':''}>${catEsc(t)}</text>`};
    }else if(n.k==='sup'){
      const e=mbBox(n.a,Math.max(11,s*.62)),r=s*.42;
      b={w:e.w+1,up:r+e.up,dn:0,draw:(x,y,col)=>e.draw(x+1,y-r,col)};
    }else if(n.k==='grp')b=mbBox(n.a,s);
    else if(n.k==='frac'){
      const fs=Math.max(13,s*.76),a=mbBox(n.a,fs),c=mbBox(n.b,fs),W=Math.max(a.w,c.w)+8,ax=s*.3;
      b={w:W+4,up:ax+3+a.dn+a.up,dn:3+c.up+c.dn-ax,draw:(x,y,col)=>a.draw(x+2+(W-a.w)/2,y-ax-3-a.dn,col)+
        `<path d="M${mbR(x+2)} ${mbR(y-ax)}H${mbR(x+2+W)}" stroke="${col}" stroke-width="${mbR(Math.max(1.4,s*.06))}"/>`+c.draw(x+2+(W-c.w)/2,y-ax+3+c.up,col)};
    }else if(n.k==='sqrt'){
      const a=mbBox(n.a,s),sw=s*.6,top=a.up+4,bot=Math.max(a.dn,s*.2)+1;
      // chỉ số căn (bậc 3…): cỡ nhỏ, chân chữ cao hơn móc căn, mép phải chạm nét lên của dấu căn
      const ix=n.n?mbBox(n.n,Math.max(10,s*.5)):null,L=ix?Math.max(0,ix.w-sw*.5):0,iy=s*.42;
      b={w:L+sw+a.w+4,up:Math.max(top+1.5,ix?iy+ix.up:0),dn:bot,draw:(x0,y,col)=>{const x=x0+L;return(ix?ix.draw(x+sw*.55-ix.w,y-iy,col):'')+`<path d="M${mbR(x+1)} ${mbR(y-s*.28)}L${mbR(x+sw*.3)} ${mbR(y-s*.36)}L${mbR(x+sw*.62)} ${mbR(y+bot)}L${mbR(x+sw)} ${mbR(y-top)}H${mbR(x+sw+a.w+3)}" stroke="${col}" stroke-width="${mbR(Math.max(1.4,s*.06))}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`+a.draw(x+sw+1.5,y,col)}};
    }
    if(!b)continue;
    parts.push([w,b]);w+=b.w;up=Math.max(up,b.up);dn=Math.max(dn,b.dn);
  }
  return {w,up,dn,draw:(x,y,col)=>parts.map(([dx,b])=>b.draw(x+dx,y,col)).join('')};
}
export const mathBox=(src,s=28)=>mbBox(mbParse(mbSlash(String(src))),s);
// Dấu quan hệ giữa các vế (lib/latex.js đọc \le, <=, ≤… thành kí hiệu Unicode)
const EQ_REL_SAY={'=':' = ','<':' nhỏ hơn ','>':' lớn hơn ','≤':' nhỏ hơn hoặc bằng ','≥':' lớn hơn hoặc bằng ','≠':' khác ','⇔':' tương đương '};
function drawEquation(o={}){
  const rows=o.rows||[],cx=210,AG=o.noArrows?10:32,y0=14;
  const parse=t=>{const m=t.match(/^([+−])?(.+)$/);return{sg:m[1]||'',b:m[2]}};
  const isFr=b=>/^\d+\/\d+$/.test(b);
  const isMB=b=>!isFr(b)&&/\\d?frac|\\sqrt|\//.test(b);
  const boxes=new Map(),box=b=>{if(!boxes.has(b))boxes.set(b,mathBox(b,28));return boxes.get(b)};
  const bodyW=b=>isFr(b)?Math.max(...b.split('/').map(z=>z.length))*15+8:isMB(b)?box(b).w+4:termPieces(b).reduce((w,q)=>w+(q.sup?10:16),2);
  const tw=t=>{const p=parse(t);return(p.sg?30:0)+bodyW(p.b)+12};
  // phần trên/dưới tâm dòng của một số hạng (chân chữ ở tâm + 10)
  const ext=t=>{const b=parse(t).b;if(!isMB(b))return[26,22];const q=box(b);return[q.up-10,q.dn+10]};
  const relW=r=>r==='⇔'?40:30;
  const draw=(t,x,y,c,key)=>{const p=parse(t),w=tw(t),col=c||CHAT_FIG_INK;let g='',xx=x;
    if(p.sg){g+=`<text x="${xx+13}" y="${y}" dy=".35em" text-anchor="middle" font-size="28" fill="${col}" font-family="NewCM Toan,Times New Roman,serif">${p.sg}</text>`;xx+=30}
    const bw=bodyW(p.b);
    if(isFr(p.b)){const[n,d]=p.b.split('/');g+=`<text x="${xx+bw/2}" y="${y-12}" text-anchor="middle" font-size="20" fill="${col}" font-family="NewCM Toan,Times New Roman,serif">${n}</text><line x1="${xx}" x2="${xx+bw}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="2"/><text x="${xx+bw/2}" y="${y+18}" text-anchor="middle" font-size="20" fill="${col}" font-family="NewCM Toan,Times New Roman,serif">${d}</text>`}
    else if(isMB(p.b))g+=`<g font-family="NewCM Toan,Times New Roman,serif">${box(p.b).draw(xx+2,y+10,col)}</g>`;
    else g+=`<text x="${xx+bw/2}" y="${y+10}" text-anchor="middle" font-size="28" font-family="NewCM Toan,Times New Roman,serif" fill="${col}">${termSpans(p.b)}</text>`;
    if(o.tap&&key){const[u,d]=ext(t),hh=Math.max(56,u+d+6);g+=`<rect class="cat-hit" data-angle="${key}" tabindex="0" role="button" aria-label="${catEsc(termSpeak(t))}" x="${x-4}" y="${y-Math.max(28,u+3)}" width="${w}" height="${hh}" rx="10" fill="transparent"><title>${catEsc(termSpeak(t))}</title></rect>`}
    return g};
  const relText=(r,x,y)=>r==='='?`<text x="${x}" y="${y}" dy=".35em" text-anchor="middle" font-size="30" fill="${CHAT_FIG_INK}" font-family="NewCM Toan,Times New Roman,serif">=</text>`:
    `<text x="${x}" y="${y}" dy=".35em" text-anchor="middle" font-size="30" fill="${CHAT_FIG_INK}" font-family="NewCM Toan,Times New Roman,serif">${catEsc(r)}</text>`;
  // dàn từng dòng: tỉ lệ thu nhỏ k, chiều cao thẻ RH
  // Dòng hai vế: dấu "=" thẳng hàng giữa các dòng nhưng không bắt buộc ở giữa khung (sửa 02/12/2026: "P = 5x²y − xy + 3 − 5x²y + xy"
  // trước đây chỉ được nửa khung nên chữ nhỏ xíu). Mọi dòng hai vế dùng chung một tỉ lệ K và một vị trí dấu "=" (E, tính từ cx).
  const hai=rows.filter(r=>r.segs.length===2).map(r=>({g:relW(r.rels[0]),t:r.segs.map(s=>s.reduce((t,z)=>t+tw(z),0))}));
  const mL=hai.length?Math.max(...hai.map(h=>h.t[0])):0,mR=hai.length?Math.max(...hai.map(h=>h.t[1])):0,mG=hai.length?Math.max(...hai.map(h=>h.g)):0;
  const K=Math.min(1,372/(mL+2*mG+mR)),E=(mL-mR)/2;
  const lay=rows.map(r=>{
    const segs=r.segs,rels=r.rels,tot=segs.map(s=>s.reduce((t,z)=>t+tw(z),0));
    const k=segs.length===2?K:Math.min(1,372/(tot.reduce((a,b)=>a+b,0)+rels.reduce((a,q)=>a+2*relW(q),0)));
    const e=segs.flat().map(ext),up=Math.max(...e.map(q=>q[0])),dn=Math.max(...e.map(q=>q[1]));
    return{k,tot,up,dn,RH:Math.max(58,Math.ceil(2*Math.max(up,dn)*k+12))};
  });
  const H=y0+lay.reduce((t,q)=>t+q.RH,0)+(rows.length-1)*AG+14;
  let s='',y=y0;
  rows.forEach((r,i)=>{const{k,tot,RH}=lay[i],yc=y+RH/2,segs=r.segs,rels=r.rels;
    s+=`<rect x="12" y="${yc-RH/2}" width="396" height="${RH}" rx="14" fill="#fffaf2" stroke="#ece3d1" stroke-width="2"/>`;
    s+=`<g transform="translate(${cx} ${yc}) scale(${k.toFixed(3)}) translate(${-cx} ${-yc})">`;
    const letters=[['t','p'],['t','g','p'],['t','g','h','p']][segs.length-2];
    const terms=(L,x,li)=>{L.forEach((t,j)=>{const key=`${i+1}${li}${j+1}`;s+=draw(t,x,yc,CAT_COLORS[o.colors?.[key]],key);x+=tw(t)});return x};
    if(segs.length===2){
      const g=relW(rels[0]),ex=cx+E;terms(segs[0],ex-g-tot[0],'t');s+=relText(rels[0],ex,yc);terms(segs[1],ex+g,'p');
    }else{
      let x=cx-(tot.reduce((a,b)=>a+b,0)+rels.reduce((a,q)=>a+2*relW(q),0))/2;
      segs.forEach((L,j)=>{x=terms(L,x,letters[j]);if(j<rels.length){s+=relText(rels[j],x+relW(rels[j]),yc);x+=2*relW(rels[j])}});
    }
    s+='</g>';
    y+=RH;
    if(i<rows.length-1){const ya=y+3,yb=ya+AG-6;
      if(!o.noArrows){
        s+=`<path d="M${cx} ${ya}V${yb}" stroke="#149c8c" stroke-width="2.5" fill="none"/><path d="M${cx-6} ${yb-6}L${cx} ${yb}L${cx+6} ${yb-6}" stroke="#149c8c" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
        if((o.arrows||[])[i])s+=`<text x="${cx+14}" y="${ya+AG/2-1}" dy=".35em" font-size="13" font-weight="700" fill="#0f7a6e" style="font-family:var(--nd-phong,'LM Sans'),system-ui,sans-serif">${catEsc(o.arrows[i])}</text>`}
      y+=AG}
  });
  return `<svg viewBox="0 0 420 ${H}" role="${o.tap?'group':'img'}" aria-label="${catEsc(o.label||'Đẳng thức')}">${s}</svg>`;
}

export function can(params = {}, state = {}) {
  const values = { ...params, ...state };
  const side = items => (items || []).flatMap(({ kind, count, label }) => {
    if (kind === 'q') return count <= 12
      ? Array.from({ length: count }, () => ({ k: 'w' }))
      : [{ k: 'big', label: count + ' × 1' }];
    return [{ k: { k: 'big', t: 'bag', b: 'pom' }[kind], label }];
  });
  const L = side(values.trai), R = side(values.phai);
  const describe = items => items.map(item => item.label || '1').join(', ') || 'trống';
  return drawScale({
    L, R, tilt: { trai: 'L', phai: 'R' }[values.nghieng], note: values.ghichu,
    label: 'Cân đĩa. Trái: ' + describe(L) + '. Phải: ' + describe(R),
  });
}

export function dangThuc(params = {}, state = {}, { tap = false } = {}) {
  const values = { ...params, ...state, to: { ...params.to, ...state.to } };
  const rows = [];
  for (let i = 1; i <= (values.dong || 4); i++) {
    const row = values['dong' + i];
    if (!row) break;
    // dongN = [vế trái, vế phải] (hoặc ba vế, vd -1 < x ≤ 3); qhN = các dấu quan hệ khi khác "=" (lib/latex.js)
    const segs = row.map(side => side.map(term => term.replace(/-/g, '−')));
    const rels = values['qh' + i] || segs.slice(1).map(() => '=');
    rows.push({ segs, rels });
  }
  if (!rows.length) return '';
  return drawEquation({
    rows, colors: values.to, tap, arrows: [values.mui1, values.mui2, values.mui3], noArrows: values.muiten === 'khong',
    label: rows.map(({ segs, rels }) => segs.map(side => side.map(termSpeak).join(' ')).reduce((a, b, j) => a + EQ_REL_SAY[rels[j - 1]] + b)).join('. '),
  });
}

/* Hình đồ vật xếp hàng (02/12/2026, thay TikZ "hai thùng quà" k8-b1, "vở và bút" k8-b2; thầy: hình app tự vẽ thân thiện hơn).
   \hinhmau{do-vat}{hang=An: 3 hop x; hang=Bình: 5 hop x}   \hinhmau{do-vat}{hang=Lần 1: 3 vo x, 2 but y}
   params.hang = [{ten, nhom: [{n, loai: 'hop'|'vo'|'but', nhan}]}] (lib/latex.js doVatFields).
   hop: dãy hộp liền nhau (khối hộp, mỗi ô ghi nhãn); vo: quyển vở; but: cây bút, nhãn bên phải. */
const DV_MAU={hop:{mat:'#ffe9cc',tren:'#ffd49a',ben:'#f6b25c',vien:'#c4701f'},vo:{mat:'#e2edff',gay:'#9fc1f5',vien:'#3b7be0'},but:{than:'#ffcf8a',nap:'#e07b1a',ngoi:'#8a9aa0',vien:'#b85f10'}};
const DV_S=46,DV_DX=15,DV_DY=11;
const dvR=v=>+v.toFixed(1);
function dvRong(g){
  if(g.loai==='hop')return g.n*DV_S+DV_DX;
  if(g.loai==='vo')return g.n*48-8;
  return g.n*40-8;
}
function dvNhom(g,x,y){ // y: đáy hàng
  let s='';const c=DV_MAU[g.loai];
  if(g.loai==='hop'){
    const top=y-DV_S,x1=x+g.n*DV_S;
    s+=`<path d="M${x} ${top}L${x1} ${top}L${x1+DV_DX} ${top-DV_DY}L${x+DV_DX} ${top-DV_DY}Z" fill="${c.tren}"/>`;
    s+=`<path d="M${x1} ${top}L${x1+DV_DX} ${top-DV_DY}L${x1+DV_DX} ${y-DV_DY}L${x1} ${y}Z" fill="${c.ben}"/>`;
    s+=`<rect x="${x}" y="${top}" width="${g.n*DV_S}" height="${DV_S}" fill="${c.mat}"/>`;
    let d=`M${x} ${top}H${x1}V${y}H${x}Z M${x1} ${top}l${DV_DX} ${-DV_DY}V${y-DV_DY}L${x1} ${y} M${x} ${top}l${DV_DX} ${-DV_DY}H${x1+DV_DX}`;
    for(let i=1;i<g.n;i++)d+=` M${x+i*DV_S} ${y}V${top}l${DV_DX} ${-DV_DY}`;
    s+=`<path d="${d}" fill="none" stroke="${c.vien}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
    for(let i=0;i<g.n;i++)s+=ctSvg(g.nhan,x+i*DV_S+DV_S/2,top+DV_S/2,22);
  }else if(g.loai==='vo'){
    for(let i=0;i<g.n;i++){
      const vx=x+i*48;
      s+=`<rect x="${vx}" y="${y-50}" width="40" height="50" rx="5" fill="${c.mat}" stroke="${c.vien}" stroke-width="2"/>`;
      s+=`<path d="M${vx+9} ${y-50}V${y}" stroke="${c.vien}" stroke-width="2"/><rect x="${vx+1}" y="${y-49}" width="7" height="48" rx="3" fill="${c.gay}"/>`;
      s+=ctSvg(g.nhan,vx+24,y-25,21);
    }
  }else{
    for(let i=0;i<g.n;i++){
      const bx=x+i*40;
      s+=`<path d="M${bx} ${y-11}L${bx+6} ${y}L${bx+12} ${y-11}Z" fill="${c.ngoi}" stroke="${c.vien}" stroke-width="1.6" stroke-linejoin="round"/>`;
      s+=`<rect x="${bx}" y="${y-48}" width="12" height="37" rx="2" fill="${c.than}" stroke="${c.vien}" stroke-width="1.6"/>`;
      s+=`<rect x="${bx}" y="${y-48}" width="12" height="11" rx="2" fill="${c.nap}" stroke="${c.vien}" stroke-width="1.6"/>`;
      s+=ctSvg(g.nhan,bx+21,y-28,19);
    }
  }
  return s;
}
export function doVat(params={}){
  const hang=params.hang||[];
  if(!hang.length)return '';
  const tenW=Math.max(...hang.map(h=>[...h.ten].length))*10.5+14;
  const rows=hang.map(h=>{
    const w=h.nhom.reduce((a,g)=>a+dvRong(g),0)+(h.nhom.length-1)*14;
    const cao=h.nhom.some(g=>g.loai==='hop')?DV_S+DV_DY:52;
    return {h,w,cao};
  });
  const W=Math.max(340,tenW+Math.max(...rows.map(r=>r.w))+16);
  const noi=Math.max(...rows.map(r=>r.w));
  const x0=(W-(tenW+noi))/2;
  let y=10,s='';
  for(const {h,cao} of rows){
    const day=y+cao;
    s+=`<text class="hs-txt" x="${dvR(x0+tenW-12)}" y="${dvR((cao>52?day-DV_S/2:day-25)+6)}" font-size="18" text-anchor="end" style="fill:${CHAT_FIG_INK}">${catEsc(h.ten)}</text>`;
    let x=x0+tenW;
    for(const g of h.nhom){s+=dvNhom(g,x,day);x+=dvRong(g)+14;}
    y=day+18;
  }
  const loai={hop:'hộp',vo:'vở',but:'bút'};
  const label=hang.map(h=>h.ten+': '+h.nhom.map(g=>`${g.n} ${loai[g.loai]} ${ctNoi(g.nhan)}`).join(', ')).join('. ');
  return `<svg class="hs" viewBox="0 0 ${dvR(W)} ${dvR(y-8)}" role="img" aria-label="${catEsc(label)}">${s}</svg>`;
}

/* Hình hộp chữ nhật (02/12/2026, thay TikZ hình hộp 3x, x, y ở k8-b1 trạm 2): \hinhmau{hop-cn}{dai=3x; rong=x; cao=y}
   Nhãn: dài dưới cạnh đáy trước, rộng cạnh đáy bên phải, cao cạnh trái; cạnh khuất nét đứt. */
export function hopCn(params={}){
  const {dai='',rong='',cao=''}=params, c=DV_MAU.hop;
  const L=80,T=58,W=190,H=82,DX=62,DY=40,R=L+W,B=T+H;
  let s=`<path d="M${L} ${T}L${R} ${T}L${R+DX} ${T-DY}L${L+DX} ${T-DY}Z" fill="${c.tren}"/>`;
  s+=`<path d="M${R} ${T}L${R+DX} ${T-DY}L${R+DX} ${B-DY}L${R} ${B}Z" fill="${c.ben}"/>`;
  s+=`<rect x="${L}" y="${T}" width="${W}" height="${H}" fill="${c.mat}" fill-opacity=".92"/>`;
  s+=`<path d="M${L+DX} ${B-DY}L${L} ${B}M${L+DX} ${B-DY}H${R+DX}M${L+DX} ${B-DY}V${T-DY}" stroke="${c.vien}" stroke-width="1.6" stroke-dasharray="5 4" opacity=".7"/>`;
  s+=`<path d="M${L} ${T}H${R}V${B}H${L}Z M${R} ${T}l${DX} ${-DY}V${B-DY}L${R} ${B} M${L} ${T}l${DX} ${-DY}H${R+DX}" fill="none" stroke="${c.vien}" stroke-width="2.2" stroke-linejoin="round"/>`;
  s+=ctSvg(dai,L+W/2,B+20,22)+ctSvg(rong,R+DX/2+16,B-DY/2+12,22,{anchor:'start'})+ctSvg(cao,L-12,T+H/2,22,{anchor:'end'});
  const label=`Hình hộp chữ nhật: dài ${ctNoi(dai)}, rộng ${ctNoi(rong)}, cao ${ctNoi(cao)}`;
  return `<svg class="hs" viewBox="0 0 400 ${B+36}" role="img" aria-label="${catEsc(label)}">${s}</svg>`;
}
