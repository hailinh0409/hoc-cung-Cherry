/* ---------- các màn ---------- */
const PHA=['Nhớ lại','Khám phá','Gọi tên','Xem mẫu','Tự làm','Khép vòng','Lấy sao'];
const dien=(dong,dap,o)=>({loai:'dien',dong,dap,n:dap.length,...o});
const SUP=n=>String(n).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
const sach=x=>+(+x).toFixed(8);
const tps=x=>{x=sach(x);return (x<0?MINUS:'')+String(Math.abs(x)).replace('.',',')};   // 0.75 → 0,75
const gan1=(a,b)=>Math.abs(a-b)<1e-7;
// kiểm một ô số (có thể thập phân): đúng r; sai: [[giá trị, lời nhắc]]
const kSo=(r,sai=[],khac)=>v=>{const x=v[0];if(gan1(x,r))return '';for(const [y,l] of sai)if(y!=null&&gan1(x,y))return l;return khac||((x<0)!==(r<0)&&x!==0?'Xem lại **dấu** nhé.':'Chưa đúng, thử lại nhé.')};
const kHai=(r,s)=>v=>{const [t,m]=v;if(!m)return 'Mẫu phải **khác 0**.';return bang(F(t,m),r)?'':s||'Chưa đúng, thử lại nhé.'};
// chia dài p/q (p ≥ 0): phần nguyên, phần trước chu kì, chu kì ('' nếu hữu hạn)
function khai(p,q){const ng=Math.floor(p/q);let r=p%q;const seen={},d=[];while(r&&!(r in seen)){seen[r]=d.length;r*=10;d.push(Math.floor(r/q));r%=q}
 if(!r)return{ng,truoc:d.join(''),ck:''};const k=seen[r];return{ng,truoc:d.slice(0,k).join(''),ck:d.slice(k).join('')}}
const dauS=f=>f.p<0?MINUS:'';
// viết dạng gọn: 0,8(3); dạng kéo dài: 0,8333…
const gon=f=>{const k=khai(Math.abs(f.p),f.q);return dauS(f)+k.ng+(k.truoc||k.ck?','+k.truoc+(k.ck?`(${k.ck})`:''):'')};
const dai=(f,n=6)=>{const k=khai(Math.abs(f.p),f.q);if(!k.ck)return gon(f);let s=k.truoc;while(s.length<n)s+=k.ck;return dauS(f)+k.ng+','+s+'…'};
const huuHan=f=>{let q=f.q;while(q%2===0)q/=2;while(q%5===0)q/=5;return q===1};
const lamTron=(x,k)=>{const s=x<0?-1:1,m=Math.pow(10,k);return sach(s*Math.round(Math.abs(x)*m+1e-9)/m)};
const catBo=(x,k)=>{const s=x<0?-1:1,m=Math.pow(10,k);return sach(s*Math.floor(Math.abs(x)*m+1e-9)/m)};
const HANG=['hàng đơn vị','hàng phần mười','hàng phần trăm','hàng phần nghìn'];
const ngoacS=x=>x<0?`(${tps(x)})`:tps(x);
