/* Dán thẳng file .tex của thầy vào khu Chuyên Toán (02/01/2027). Đề của thầy viết theo gói ex_test:
   \begin{ex}[2,0 điểm] … \loigiai{…} \end{ex}, \textbf{a)}, \begin{enumerate}, \immini… Bộ đọc của app cần câu tự luận extl, chữ thường
   và \man. Hàm này chuyển sang đúng dạng đó; đề đã đúng dạng thì giữ nguyên. Câu có \choice, \shortans không đổi (app sẽ báo lỗi: khu này chỉ nhận tự luận). */
function danDeTex(src,title){
  let s=String(src||'').replace(/\r/g,'');
  const than=s.match(/\\begin\{document\}([\s\S]*?)(?:\\end\{document\}|$)/);if(than)s=than[1];
  // chú thích % bỏ hết trừ các dòng %%% (thông tin file) và %@ (tham số)
  s=s.replace(/^[ \t]*%(?!%%|@).*\n?/gm,'');
  s=s.replace(/\\begin\{(ex|bt)\}[ \t]*(?:\[([^\]]*)\])?([\s\S]*?)\\end\{\1\}/g,(m,env,diem,b)=>{
    if(/\\(choice|choiceTF|shortans)(?![a-zA-Z])/.test(b))return m;
    const d=(diem||'').match(/\d+(?:[.,]\d+)?/);
    return `\\begin{extl}\n${d&&/điểm|đ\b/i.test(diem+' ')?`(${d[0]} điểm).\\\\\n`:''}${danDeChu(b).trim()}\n\\end{extl}`});
  if(!/\\man\s*\{/.test(s)){const i=s.indexOf('\\begin{extl}');if(i>=0)s=s.slice(0,i).replace(/\s*$/,'\n\n').replace(/^\s+/,'')+'\\man{1}{Đề}\n\n'+s.slice(i)}
  if(!/\\chude\s*\{/.test(s))s=`\\chude{${String(title||'Đề').replace(/[{}\\]/g,'')}}\n\n`+s.replace(/^\s+/,'');
  return s}
// Chữ trong một câu: bỏ lệnh trình bày mà app không hiểu; hình TikZ và công thức giữ nguyên
function danDeChu(b){const giu=[],cat=x=>`\u0002${giu.push(x)-1}\u0002`;
  // \immini{chữ}{hình} (hình cạnh chữ) → chữ rồi hình
  for(let k;(k=b.search(/\\imminiL?\s*(?:\[[^\]]*\])?\s*\{/))>=0;){const i=b.indexOf('{',k),x=danDeNgoac(b,i),y=x&&danDeNgoac(b,x[1]);if(!y)break;b=b.slice(0,k)+x[0]+'\n'+y[0]+b.slice(y[1])}
  b=b.replace(/\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g,cat);
  b=danDeTat(b)
    .replace(/\\begin\{(align|gather|equation|eqnarray)(\*?)\}([\s\S]*?)\\end\{\1\2\}/g,(_,e,sao,x)=>cat(e==='equation'?`$$${x.trim()}$$`:`$$\\begin{${e==='gather'?'gathered':'aligned'}}${x.trim()}\\end{${e==='gather'?'gathered':'aligned'}}$$`))
    .replace(/\\\$|\$\$[\s\S]*?\$\$|\$(?:\\[\s\S]|[^$\\])*\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g,cat);
  b=b.replace(/\\begin\{(?:center|flushleft|flushright)\}|\\end\{(?:center|flushleft|flushright)\}|\\(?:centering|noindent|quad|qquad|hfill|smallskip|medskip|bigskip)(?![a-zA-Z])[ \t]*/g,'');
  // enumerate: a), b)…; itemize: gạch đầu dòng. Danh sách trong cùng chuyển trước
  const DS=/\\begin\{(enumerate|itemize|enumEX|itemchoice|listEX)\}[ \t]*(?:\[[^\]]*\])?(?:\{\d+\})?((?:(?!\\begin\{(?:enumerate|itemize|enumEX|itemchoice|listEX)\})[\s\S])*?)\\end\{\1\}/;
  for(let m;(m=DS.exec(b));){let n=0;const x=m[2].replace(/\\(?:itemch|item)(?![a-zA-Z])[ \t]*(?:\[([^\]]*)\])?\s*/g,(_,nh)=>`\n${nh!=null?nh+' ':m[1]==='itemize'?'– ':String.fromCharCode(97+n++)+') '}`);b=b.slice(0,m.index)+x+'\n'+b.slice(m.index+m[0].length)}
  b=b.replace(/^[ \t]*\\(?:textbf|textit|emph)\{\s*(?:Câu\s+)?([a-hA-H]|\d{1,2})\s*[.)]\s*\}[ \t]*/gm,(_,x)=>/\d/.test(x)?x+'. ':x+') ')
    .replace(/\\(?:emph|textit|underline|text)\{([^{}]*)\}/g,'$1').replace(/``/g,'“').replace(/''/g,'”').replace(/~/g,' ');
  return b.replace(/\u0002(\d+)\u0002/g,(_,i)=>giu[i]).replace(/\n[ \t]*(?:\n[ \t]*)+/g,'\n')}
function danDeNgoac(s,i){while(/\s/.test(s[i]||''))i++;if(s[i]!=='{')return null;let d=0;
  for(let j=i;j<s.length;j++){if(s[j]==='\\'){j++;continue}if(s[j]==='{')d++;else if(s[j]==='}'&&!--d)return [s.slice(i+1,j),j+1]}return null}
// Lệnh viết tắt trong file khai báo của CLB (\vg, \ss, \tg, \hoac{…}, \heva{…}, \g.ABC.…) → lệnh LaTeX chuẩn mà app vẽ được
const DAN_TAT={vg:'\\perp',ss:'\\parallel',chia:'\\ \\vdots\\ ',kchia:'\\not\\vdots\\ ',tg:'\\triangle',td:'\\Longleftrightarrow',sr:'\\Longrightarrow',dd:'\\equiv',dogoc:'^\\circ',goc:'\\angle',cung:'\\overset{\\frown}',phay:"'",vm:'\\forall',vc:'\\infty',giao:'\\cap',hop:'\\cup',nhan:'\\cdot',R:'\\mathbb{R}',vv:'\\overrightarrow'};
function danDeTat(b){
  for(const [ten,ngoac] of [['hoac','['],['heva','\\{']])for(let k;(k=b.search(new RegExp('\\\\'+ten+'\\s*\\{')))>=0;){const g=danDeNgoac(b,b.indexOf('{',k));if(!g)break;
    b=b.slice(0,k)+`\\left${ngoac}\\begin{aligned}${g[0]}\\end{aligned}\\right.`+b.slice(g[1])}
  return b.replace(/\\g\.([^.$]+)\./g,'\\widehat{$1}').replace(/\\modul\(([^()]*)\)/g,'\\quad(\\text{mod}\\ $1)')
    .replace(/\\([a-zA-Z]+)/g,(m,x)=>DAN_TAT.hasOwnProperty(x)?DAN_TAT[x]+(/[a-zA-Z]$/.test(DAN_TAT[x])?' ':''):m)}
