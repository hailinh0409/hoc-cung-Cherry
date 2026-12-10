let ac=null,muted=store.get('ltt:mute',false);
function tone(fs,d=.12,type='triangle',v=.18){if(muted)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();
  fs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;const t=ac.currentTime+i*d;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d*1.6);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d*1.7)})}catch(e){}}
const sfx={}; // tone() ở trên chỉ còn để dự phòng; mọi âm của app dùng bộ âm mới bên dưới
/* BỘ ÂM MỚI cho TOÀN APP (thầy nghe thử 08/12/2026 ở docs/choi-ma-hoc/thu; 10/12/2026 thầy chốt đồng bộ mọi màn, thay quyết định 08/12 chỉ màn bản đồ).
   Sinh bằng mã (0 KB file): 2 sóng lệch nhau, bật/tắt mềm, lọc bớt tiếng chói, vang ngắn. Đúng liên tiếp thì nốt cao dần (chuỗi, tối đa 8 nửa cung), sai thì về 0.
   Tên cũ (dung, sai, chon, hien, tiep, ket0, ket, ket3) giữ nguyên để chat.js, bac-thang.js không phải đổi chỗ gọi. */
let amBus=null,amNb=null,amChuoi=0;
function amC(){if(muted)return null;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}catch(e){return null}}
function amOut(c){if(amBus)return amBus;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=5200;
  const dl=c.createDelay();dl.delayTime.value=.085;const fb=c.createGain();fb.gain.value=.22;const wet=c.createGain();wet.gain.value=.18;
  lp.connect(c.destination);lp.connect(dl);dl.connect(fb).connect(dl);dl.connect(wet).connect(c.destination);return amBus=lp}
function amNote(f,t0,d=.12,v=.16,type='triangle',glide=0){const c=amC();if(!c)return;try{const t=c.currentTime+t0,g=c.createGain();
  [0,7].forEach((det,k)=>{const o=c.createOscillator();o.type=k?'sine':type;o.frequency.setValueAtTime(f,t);if(glide)o.frequency.exponentialRampToValueAtTime(f*glide,t+d);o.detune.value=det;o.connect(g);o.start(t);o.stop(t+d+.25)});
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+d+.2);g.connect(amOut(c))}catch(e){}}
function amNoise(t0,d,f1,f2,v=.12,q=1.5){const c=amC();if(!c)return;try{const t=c.currentTime+t0;
  if(!amNb){amNb=c.createBuffer(1,c.sampleRate*.5,c.sampleRate);const a=amNb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
  const s=c.createBufferSource();s.buffer=amNb;const bp=c.createBiquadFilter();bp.type='bandpass';bp.Q.value=q;bp.frequency.setValueAtTime(f1,t);bp.frequency.exponentialRampToValueAtTime(f2,t+d);
  const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(bp).connect(g).connect(amOut(c));s.start(t);s.stop(t+d+.05)}catch(e){}}
const amSt=n=>Math.pow(2,n/12);
Object.assign(sfx,{
  cham:()=>{},  // chạm nút, chạm thẻ, chọn phương án: KHÔNG kêu (thầy chốt 10/12/2026: kêu mỗi lần chạm quá nhiều, khó chịu). Chỉ kết quả mới có âm.
  nhac:()=>amNote(420,0,.08,.08,'sine',1.9),           // nhấc thẻ khi kéo
  khop:()=>{amNoise(0,.04,3000,2000,.2,4);amNote(1320,.005,.05,.12,'triangle')}, // thả thẻ khớp vào ô
  truot:()=>amNote(330,0,.14,.1,'sine',.55),           // thả trượt ra ngoài
  lat:()=>amNoise(0,.22,600,3500,.09,.8),              // mở thẻ Mẹo, lật thẻ
  sao:(i=0)=>amNote(1568*amSt(i*3),0,.1,.12,'triangle'),// nhận một sao (ngôi sau cao hơn)
  vang:()=>{sfx.khop();[2093,2637,3136,4186].forEach((f,i)=>amNote(f,.08+i*.045,.05,.05,'sine'))}, // quả cherry vàng
  luot:()=>{[523,659,784].forEach((f,i)=>amNote(f,i*.09,.1,.13));amNote(1047,.3,.35,.13)},          // xong một lượt
  tram:()=>{[523,659,784,1047].forEach((f,i)=>amNote(f,i*.1,.1,.13));[784,1047,1319].forEach(f=>amNote(f,.45,.6,.08));[0,1,2].forEach(i=>setTimeout(()=>sfx.sao(i),1100+i*220))}, // xong trạm 3 sao
  dung:()=>{const k=amSt(Math.min(amChuoi++,8));amNote(659*k,0,.07,.15);amNote(988*k,.075,.12,.15)}, // đúng: cao dần theo chuỗi
  sai:()=>{amChuoi=0;amNote(392,0,.09,.07,'sine');amNote(330,.1,.14,.07,'sine')},                  // sai: trầm, mềm, chuỗi về 0
  chon:()=>{},tiep:()=>{},
  hien:()=>{amNote(880,0,.07,.06,'sine');amNote(1175,.08,.09,.06,'sine')}, // Cherry xuất hiện: hai nốt nhẹ (thầy bỏ tiếng líu lo 10/12/2026)
  ket0:()=>{amChuoi=0;[523,659].forEach((f,i)=>amNote(f,i*.12,.12,.09,'sine'))},
  ket:(n=2)=>{amChuoi=0;sfx.luot();[0,1].slice(0,Math.max(1,Math.min(2,+n||2))).forEach(i=>setTimeout(()=>sfx.sao(i),700+i*220))},
  ket3:()=>{amChuoi=0;sfx.tram()},
  // Tên chung cả app (Ôn tập, Thi đấu, Tự luận, Đấu 1–1, giáo viên…): cùng bộ âm mới
  ok:()=>sfx.dung(),no:()=>sfx.sai(),tap:()=>{},
  win:()=>{amChuoi=0;[523,659,784,1047].forEach((f,i)=>amNote(f,i*.1,.1,.13));[784,1047,1319].forEach(f=>amNote(f,.45,.6,.08))},
  thuong:()=>{sfx.win();setTimeout(()=>sfx.vang(),700)}});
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

