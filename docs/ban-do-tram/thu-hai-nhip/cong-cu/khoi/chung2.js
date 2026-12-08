// đại số: đa thức theo hệ số (bậc cao → thấp)
const MU=n=>n<=1?'':SUP(n);
const don=(a,n,v='x')=>{if(a===0)return'0';const s=a<0?'−':'',b=Math.abs(a);return s+(n===0?b:(b===1?'':b)+v+MU(n))};
const da=(c,v='x')=>{const n=c.length-1;let s='';c.forEach((a,i)=>{if(a===0)return;const d=n-i,t=don(Math.abs(a),d,v);s+=s===''?(a<0?'−'+t:t):(a<0?' − ':' + ')+t});return s||'0'};
const congDa=(p,q)=>{const n=Math.max(p.length,q.length),P=Array(n-p.length).fill(0).concat(p),Q=Array(n-q.length).fill(0).concat(q);return P.map((a,i)=>a+Q[i])};
const truDa=(p,q)=>congDa(p,q.map(a=>-a));
const nhanDa=(p,q)=>{const r=Array(p.length+q.length-1).fill(0);p.forEach((a,i)=>q.forEach((b,j)=>r[i+j]+=a*b));return r};
const gonDa=c=>{let i=0;while(i<c.length-1&&c[i]===0)i++;return c.slice(i)};
const giaTri=(c,x)=>c.reduce((s,a)=>s*x+a,0);
const hs=()=>pick([1,2,3,4,5,-1,-2,-3,-4,-5]);
const ngS=x=>x<0?`(${MINUS}${-x})`:String(x);
