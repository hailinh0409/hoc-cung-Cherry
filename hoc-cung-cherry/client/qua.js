/* Quả Cherry vàng bay về kho (thầy chốt 15/12/2026, thay pháo hoa khi trả lời đúng).
   Dải trên màn làm bài có ô quả (#kho, client/body.html): biểu tượng + số quả đang có.
   Mỗi câu đúng lần đầu +QUA_CAU quả: quả vàng hiện giữa màn rồi bay vào ô, số tăng dần. Combo đúng liên tiếp 5/10/15 thêm QUA_CB,
   có dải "Combo" và chùm quả bay. Kho quả mỗi màn cố định: câu đã nhận quả (P.qq, theo mã câu) làm lại không có quả, không tính combo.
   Áp dụng Trạm/màn nhỏ (G.mode 'man'), Đề ôn tập ('de'), Làm lại câu sai ('so'). Thi đấu giữ thưởng cuối trận.
   Chuỗi combo nối sang màn sau khi em bấm "Màn tiếp" (quaNoi, client/duong-man.js), vào màn khác thì đếm lại.
   Giáo viên: không nhận quả thật, ô quả đếm thử trong phiên để thầy xem hiệu ứng. Gói trong public/moi.js. */
const QUA_MODE={man:1,de:1,so:1};
let quaCb=0,quaNoi=0,quaBan=0,khoGV=0;
function quaVao(){if(!quaNoi)quaCb=0;quaNoi=0;if(G){G.qua=0;G.quaCb=0}khoVe()}
function quaSai(){quaCb=0}
function quaTiep(){quaNoi=1} // bấm Màn tiếp / Trạm tiếp: chuỗi combo nối sang màn sau
const khoSo=()=>!P?0:ACC&&ACC.teacher?khoGV:bal();
function khoVe(){const i=$('#khoI'),b=$('#khoN');if(!b)return;if(!i.firstChild)i.innerHTML=cvIco(26);if(!quaBan)b.textContent=khoSo()}
function quaDung(q,im){if(!G||!QUA_MODE[G.mode]||!q||!q.key||!P)return;const gv=ACC&&ACC.teacher;P.qq=P.qq||{};
  if(P.qq[q.key]&&!gv)return;if(!gv)P.qq[q.key]=1;
  quaCb++;const cb=QUA_CB[quaCb]||0,n=QUA_CAU+cb;G.qua=(G.qua||0)+QUA_CAU;G.quaCb=(G.quaCb||0)+cb;
  if(gv)khoGV+=n;else addCV(n,0,false);if(im)return;save();quaBay(n,cb)} // im: đề ôn tập cộng một lượt lúc nộp (client/de-cuon.js), không bay từng quả
// Âm: tiếng "ting" khi quả vào kho (cao dần theo quả trong chùm), kèn ngắn khi đạt combo. Bộ âm sinh bằng mã (client/fx.js).
const quaTing=i=>{const k=amSt(Math.min(i,10)*2);amNote(1319*k,0,.05,.12,'triangle');amNote(1976*k,.045,.1,.09,'sine');amNoise(.02,.08,6000,9000,.05,3)};
const quaKen=cb=>{const k=amSt(cb>=30?4:cb>=20?2:0);[784,988,1175,1568].forEach((f,j)=>amNote(f*k,j*.075,.09,.14));amNote(2093*k,.32,.45,.1,'sine');amNoise(.3,.5,2500,8000,.06,.7)};
function quaSo(den,ms){const b=$('#khoN');if(!b)return;const tu=+b.textContent||0,t0=performance.now();
  const f=t=>{const r=Math.min(1,(t-t0)/ms);b.textContent=Math.round(tu+(den-tu)*r);if(r<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function quaBay(n,cb){const a=$('#app'),kho=$('#kho');if(!a)return;const A=a.getBoundingClientRect();
  const kI=kho&&kho.offsetParent?$('#khoI').getBoundingClientRect():null,tx=kI?kI.left-A.left+kI.width/2:A.width-30,ty=kI?kI.top-A.top+kI.height/2:30;
  const x0=A.width/2,y0=Math.min(A.height*.4,320),dem=cb?(cb>=30?9:cb>=20?7:5):1,goc=+(kho&&$('#khoN').textContent)||0,den=khoSo();
  if(calm){khoVe();kho&&kho.animate([{transform:'scale(1.25)'},{transform:'none'}],{duration:300});return}
  quaBan++;
  const nhan=(cls,html,x,y)=>{const e=document.createElement('div');e.className=cls;e.innerHTML=html;e.style.left=x+'px';e.style.top=y+'px';a.appendChild(e);return e};
  // số "+5" nổi lên dưới quả; combo: dải chữ to giữa màn
  const so=nhan('qso',`+${n}`,x0+58,y0-18);so.animate([{transform:'translate(0,0) scale(.6)',opacity:0},{transform:'translate(0,-14px) scale(1.15)',opacity:1,offset:.25},{transform:'translate(0,-44px)',opacity:0}],{duration:1100,easing:'ease-out'}).onfinish=()=>so.remove();
  if(cb){quaKen(cb);const c=nhan('qcombo',`<b>Combo ${quaCb}!</b><span>+${cb} quả thưởng</span>`,x0,y0-70);
    c.animate([{transform:'translate(-50%,-50%) scale(.3) rotate(-8deg)',opacity:0},{transform:'translate(-50%,-50%) scale(1.15) rotate(3deg)',opacity:1,offset:.18},{transform:'translate(-50%,-50%) scale(1)',offset:.3},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.8},{transform:'translate(-50%,-70%) scale(.9)',opacity:0}],{duration:1500}).onfinish=()=>c.remove()}
  let ve=0;
  for(let i=0;i<dem;i++){const goc2=i?(i/(dem-1))*Math.PI*2:0,r=i?70+Math.random()*50:0,sx=x0+Math.cos(goc2)*r,sy=y0+Math.sin(goc2)*r*.8,dx=tx-sx,dy=ty-sy,co=i?34:62;
    const e=nhan('qbay',cvIco(co),sx,sy),T='translate(-50%,-50%)';
    // hiện ra (nảy), lượn vòng lên rồi bay vào ô quả (đường cong: đi ngang chậm hơn đi lên)
    const k=e.animate([{transform:`${T} scale(.2)`,opacity:0},{transform:`${T} scale(1.3) rotate(-12deg)`,opacity:1,offset:.2},{transform:`${T} scale(1) rotate(0)`,offset:.34},
      {transform:`translate(calc(-50% + ${dx*.35}px),calc(-50% + ${dy*.72-30}px)) scale(.85) rotate(25deg)`,offset:.68},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(${26/co}) rotate(40deg)`,opacity:1}],
      {duration:900+i*40,delay:i*70,easing:'cubic-bezier(.4,0,.6,1)',fill:'both'});
    k.onfinish=()=>{e.remove();quaTing(ve);ve++;if(kho){kho.classList.remove('nay');void kho.offsetWidth;kho.classList.add('nay')}
      quaSo(ve>=dem?den:Math.round(goc+(den-goc)*ve/dem),ve>=dem?260:120);if(ve>=dem)setTimeout(()=>{quaBan--;khoVe()},300)}}}
// Tổng kết cuối màn/đề/lượt làm lại: số quả nhận được (câu đúng + combo)
function quaKet(nOk){if(!G||!QUA_MODE[G.mode])return'';const a=G.qua||0,c=G.quaCb||0;
  if(!a)return nOk>0?`<p class="tnote">${cvIco(16)} Quả của các câu này em đã nhận rồi. Câu trước sai, giờ làm đúng mới có quả.</p>`:'';
  return `<div class="qket"><div class="qket-so">+${a+c}${cvIco(34)}</div><small>Câu đúng +${a}${c?` · Combo +${c}`:''}</small></div>`}
