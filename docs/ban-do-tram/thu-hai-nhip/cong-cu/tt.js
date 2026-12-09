const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(300);const wrong=process.argv[3]==='sai';
for(let s=0;s<60;s++){const st=await pg.evaluate(()=>{const S=HOC.S;return{ket:!!S.ket,m:S.m&&{the:S.m.the,nhom:S.m.nhom,loai:S.m.loai,dap:S.m.dap,pha:S.m.pha,q:S.m.q,kt:S.m.kt,dung:S.m.dung}}});if(st.ket)break;
 if(await pg.$('#go:has-text("Lấy sao")')){await pg.evaluate(()=>{const g=document.querySelector('#go');g.disabled=false;g.click()});continue}
 const m=st.m;if(m.loai==='the'){await pg.click('#go');await pg.waitForTimeout(20);console.log(s,m.pha,'the');continue}const ans=async w=>{
  if(m.loai==='truc'){const n=m.kt.p*m.q/m.kt.q;await pg.evaluate(([n,w])=>{let r=document.querySelector(`[data-n="${n}"]`);if(w)r=[...document.querySelectorAll('[data-n]')].find(e=>+e.dataset.n!==n);r.dispatchEvent(new MouseEvent('click',{bubbles:true}))},[n,w])}
  else if(m.loai==='dien'){for(let k=0;k<m.dap.length;k++){await pg.click(`[data-b="${k}"]`);for(const c of String(m.dap[k]+(w?7:0)))await pg.click(`[data-k="${c==='-'?'−':c}"]`)}}
  else if(m.loai==='khay'){for(let i=0;i<m.the.length;i++){await pg.click(`[data-th="${i}"]`);const k=w&&i===0?(m.the[i][1]+1)%m.nhom.length:m.the[i][1];await pg.click(`[data-bin="${k}"] .bin-t`)}}
  else if(m.loai==='sx'){const n=m.the.length,o=[...Array(n).keys()];if(w)[o[0],o[1]]=[o[1],o[0]];const cur=await pg.evaluate(()=>HOC.S.st.xep.slice());for(const i of cur)await pg.click(`.slots [data-th="${i}"]`);for(const i of o)await pg.click(`.khay2 [data-th="${i}"]`)}
  else if(m.loai==='chu')await pg.click(`[data-c="${w?(m.dung+1)%2:m.dung}"]`);
  else{const o=await pg.evaluate(()=>HOC.S.st.ord);const i=o.indexOf(0);await pg.click(`[data-o="${w?(i+1)%o.length:i}"]`)}
  await pg.click('#bub');await pg.evaluate(()=>{const g=document.querySelector('#go');g.disabled=false;g.click()})};
 const w=wrong&&m.pha<6;await ans(w);const ok=await pg.evaluate(()=>HOC.S.ok);
 if(!ok&&m.pha<6){await pg.click('#go');await ans(false)}
 if(s<12)await pg.screenshot({path:`/tmp/k8/t${s}.png`});
 console.log(s,m.pha,m.loai,await pg.evaluate(()=>HOC.S.ok));await pg.click('#bub');await pg.evaluate(()=>{const g=document.querySelector('#go');g.disabled=false;g.click()});await pg.waitForTimeout(20)}
console.log('ket',await pg.evaluate(()=>[HOC.S.ket,HOC.S.sao]),errs);await b.close()})();
