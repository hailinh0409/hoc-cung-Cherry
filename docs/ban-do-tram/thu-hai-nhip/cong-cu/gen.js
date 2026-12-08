const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(200);
const r=await pg.evaluate(()=>{const bad=[];for(const L of [HOC.DAY,HOC.SAO,HOC.KHEP]){L.forEach((x,i)=>{for(let z=0;z<300;z++){try{const m=x.f(0);
 if(m.loai==='dien'){if(m.kiem(m.dap)!=='')bad.push(['dap sai',i,m.hoi]);if(/undefined|NaN/.test(JSON.stringify(m)))bad.push(['undef',i])}
 else if(m.opts){if(new Set(m.opts).size!==m.opts.length)bad.push(['trung opts',i,m.opts]);if(/undefined|NaN/.test(JSON.stringify(m)))bad.push(['undef',i])}}catch(e){bad.push([String(e),i])}}})}return bad.slice(0,10)});
console.log(r,errs);await b.close()})();
