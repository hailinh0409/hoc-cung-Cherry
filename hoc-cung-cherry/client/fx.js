let ac=null,muted=store.get('ltt:mute',false);
function tone(fs,d=.12,type='triangle',v=.18){if(muted)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();
  fs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;const t=ac.currentTime+i*d;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d*1.6);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d*1.7)})}catch(e){}}
const sfx={ok:()=>tone([660,880,1175]),no:()=>tone([220,165],.18,'sawtooth'),tap:()=>tone([520],.05),win:()=>tone([523,659,784,1047,1319],.13),
  /* Màn theo bước (thầy góp 01/12/2026: "chỉ câu lấy sao mới có âm"): âm nhẹ cho bước không tính điểm, sinh bằng mã, không file.
     sai: hai nốt trầm nhẹ (sine, nhỏ), không gắt như no; hien: Cherry xuất hiện; tiep: bấm Tiếp tục; ket*: xong trạm theo số sao. */
  dung:()=>tone([784,1047],.08,'triangle',.12),sai:()=>tone([330,294],.11,'sine',.09),chon:()=>tone([620],.04,'sine',.07),
  hien:()=>tone([880,1175],.07,'sine',.06),tiep:()=>tone([560],.035,'sine',.05),
  ket0:()=>tone([392,523,659],.13,'sine',.11),ket:()=>tone([523,659,784,1047],.12),
  ket3:()=>{tone([523,659,784,1047,1319,1568],.11);setTimeout(()=>tone([1047,1319,1568],.09,'triangle',.12),700)}};
/* Âm màn bản đồ (thầy chốt 08/12/2026): client/am-ban-do.js → public/am-ban-do.js, tải khi bản đồ hiện (journey).
   Đang ở lý thuyết trạm hay câu lấy sao thì kêu âm mới (đúng cao dần theo chuỗi, Cherry líu lo); Ôn tập, Tự luận, Thi đấu giữ âm cũ. */
let AM_P=null;function loadAM(){return window.AMBD?Promise.resolve():AM_P||(AM_P=fetch('/am-ban-do.js?v=@@AMV@@').then(r=>{if(!r.ok)throw 0;return r.text()}).then(s=>{eval(s+'\n//# sourceURL=am-ban-do.js');AMBD.tat=()=>muted}).catch(()=>{AM_P=null}))}
for(const k in sfx){const f=sfx[k];sfx[k]=(...a)=>{const B=window.AMBD;if(B&&B.on()){if(!muted)try{B.p(k,f,a)}catch(e){}}else f(...a)}}
const cv=$('#fx'),cx=cv.getContext('2d');let parts=[];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function confetti(n=70,y=.4){if(calm)return;if(window.__nhe)n=Math.ceil(n/3);// máy yếu: ít hạt hơn (chế độ nhẹ, client/head.html)
const r=cv.getBoundingClientRect();cv.width=r.width*2;cv.height=r.height*2;
  const cols=['#ffd23f','#ff7a59','#2fd18b','#fffaf2','#5ad1e6'];const go=!parts.length;
  for(let i=0;i<n;i++)parts.push({x:cv.width/2,y:cv.height*y,vx:(Math.random()-.5)*26,vy:-Math.random()*26-8,s:Math.random()*10+6,c:cols[i%5],r:Math.random()*6,life:90});
  if(go)requestAnimationFrame(tick)}
function tick(){cx.clearRect(0,0,cv.width,cv.height);parts=parts.filter(p=>p.life-->0);
  parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=1;p.vx*=.98;p.r+=.2;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);cx.restore()});
  if(parts.length)requestAnimationFrame(tick);else cx.clearRect(0,0,cv.width,cv.height)}
function floatText(txt,el){if(!el)return;const r=el.getBoundingClientRect(),a=$('#app').getBoundingClientRect();const f=document.createElement('div');
  f.className='float';f.textContent=txt;f.style.left=(r.left-a.left+r.width/2-40)+'px';f.style.top=(r.top-a.top)+'px';$('#app').appendChild(f);setTimeout(()=>f.remove(),1000)}

