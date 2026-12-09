const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await b.newPage();
for(const f of process.argv.slice(2)){await pg.goto('file://'+f);await pg.waitForTimeout(100);
const r=await pg.evaluate(()=>{const L=HOC.DAY.map(x=>{try{return x.f(0).loai}catch(e){return 'ERR'}});let mx=0,c=0;for(const l of L){c=l==='chon'?c+1:0;mx=Math.max(mx,c)}
const K=(HOC.KHEP||[]).map(x=>x.f(0).loai);return {seq:L.join(' '),mx,keo:L.filter(l=>l==='khay'||l==='sx').length,the:L.includes('the'),khep:K.join(' ')}});
console.log(f.split('/').pop().padEnd(20),'maxChon',r.mx,'keo',r.keo,'the',r.the?1:0,'| '+r.seq+' | khep: '+r.khep)}
await b.close()})();
