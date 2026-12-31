// Lập kho màn Đong nước: 6 nhóm × 5 màn, mỗi màn nhiều bộ số cùng độ khó (chống chép đáp án). Chạy: node scripts/dong-nuoc-kho.mjs → client/dong-nuoc-man.js
// CHÚ Ý: chạy lại với luật chọn khác thì bộ số của mỗi màn đổi; tiến độ em đã qua (theo số màn) vẫn giữ.
import { writeFileSync } from 'node:fs';
import { dnGiai as giai, dnBuoc as buoc, dnDau as dau, dnDat as dat } from '../lib/dong-nuoc.js';
const P={},add=(l,m,r)=>{(P[l+r.it]=P[l+r.it]||[]).push(m)};
const vo=(b,v)=>({b,voi:-1,bo:1,dich:v});
for(let a=2;a<12;a++)for(let b=a+1;b<=12;b++){
  for(let v=1;v<b;v++){if(v===a)continue;const r0=giai(vo([a,b],[v]));if(!r0)continue;if(r0.cach===1)add('A',vo([a,b],[v]),r0);
    if(b<=11){let seen=0;for(let W=b;W<=30;W++){const m={b:[a,b],voi:W,bo:1,dich:[v]},r=giai(m);if(r&&r.it>r0.it&&r.it!==seen){seen=r.it;if(r.cach<=3)add('D',m,r)}}}}
  for(let c=b+1;c<=14;c++){
    if(c<=a+b+3)for(let v=1;v<c;v++){if(v===a||v===b)continue;const m={b:[a,b,c],d:[0,0,c],voi:0,bo:0,dich:[v]},r=giai(m);if(c<=12&&r&&r.cach===1)add('B',m,r)}
    if(c%2===0&&c/2<b){const m={b:[a,b,c],d:[0,0,c],voi:0,bo:0,dich:[c/2,c/2]},r=giai(m);if(r&&c/2!==a)add('H',m,r)}
    if(c>12)continue;
    for(let v=1;v<c;v++){if(v===a||v===b)continue;const m=vo([a,b,c],[v]),r=giai(m);if(r&&r.it>=4&&r.cach<=8){const cap=[[a,b],[b,c],[a,c]].map(x=>giai(vo(x,[v]))).map(x=>x?x.it:99);if(Math.min(...cap)>r.it)add('C',m,r)}
      if(v<b){const g=vo([a,b,c],[v,v]),q=giai(g);if(q&&q.it>=5&&q.cach<=3)add('E',g,q);
        if(c<=10&&q)for(let W=c;W<=26;W++){const m2={...g,voi:W},z=giai(m2);if(z&&z.it>q.it){if(z.cach<=3)add('G',m2,z);break}}}}}}
// xác suất một người bấm bừa (không quay lại ngay bước trước) qua được màn, tính đúng bằng quy hoạch động
function bua(m,k){let D=new Map([[dau(m).join()+'|',1]]),win=0;for(let i=0;i<k;i++){const N=new Map();for(const[key,p]of D){const[s0,tr]=key.split('|'),s=s0.split(',').map(Number);
  const o=buoc(m,s).filter(x=>x[2].join()!==tr);for(const x of o){if(dat(m,x[2])){win+=p/o.length;continue}const u=x[2].join()+'|'+s0;N.set(u,(N.get(u)||0)+p/o.length)}}D=N}return win}
const NHOM=[['Hai bình',['A4','A6','A6','A8','A10']],['Không có vòi',['B4','B5','B6','B7','B9']],['Ba bình',['C4','C4','C5','C5','C7']],
 ['Chia đôi',['H3','H5+H4','H7','H8+H9','H10+H11+H13']],['Nước có hạn',['D7','D9','D9','G8+G9','D13']],['Cặp bằng nhau',['E5','E7','E9','E10+E11','E12+E13']]];
let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;const dung=new Set(),out=[];
for(const[ten,o]of NHOM){const n=[];for(const k of o){let ds=k.split('+').flatMap(x=>P[x]||[]).filter(m=>!dung.has(JSON.stringify(m)));
   // bỏ bộ nào bấm bừa dễ trúng nhất: giữ nửa khó hơn khi kho đủ lớn
   ds=ds.map(m=>[bua(m,giai(m).it),m]).sort((x,y)=>x[0]-y[0]);if(ds.length>=24)ds=ds.slice(0,ds.length>>1);
   const g=ds.sort(()=>rnd()-.5).slice(0,12);g.forEach(x=>dung.add(JSON.stringify(x[1])));
   n.push(g.map(x=>x[1]));const its=g.map(x=>giai(x[1]).it);console.log(ten,k,g.length,'lần',Math.min(...its)+'-'+Math.max(...its),'bấm bừa qua',(100*g.reduce((c,x)=>c+x[0],0)/g.length).toFixed(3)+'%',g.slice(0,3).map(x=>x[1].b+(x[1].voi>0?'|W'+x[1].voi:'')+'>'+x[1].dich).join(' '))}out.push([ten,n])}
writeFileSync(new URL('../client/dong-nuoc-man.js', import.meta.url), '// File sinh bằng scripts/dong-nuoc-kho.mjs, không sửa tay\nconst DN_KHO=' + JSON.stringify(out) + ';\n');
