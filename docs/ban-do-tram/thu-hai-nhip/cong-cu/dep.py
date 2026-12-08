import sys,re
OLDMD="const md=s=>ss(ps(esc(s).replace(/\\*\\*(.+?)\\*\\*/g,'<b>$1</b>')));"
NEWMD=r"""const SUPM={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'−','ᵐ':'m','ⁿ':'n','·':' · '};
// công thức: căn có gạch ngang, ngoặc cao quanh phân số, số mũ bằng <sup>, "mũ [ô]" thành ô số mũ
const cthuc=h=>h.replace(/ mũ (\[\d+\])/g,'<sup class="mb">$1</sup>').replace(/ mũ \(([^()]*)\)/g,'<sup>$1</sup>')
 .replace(/√(\{[^{}]*\/[^{}]*\}|\([^()]*\)|[0-9]+(?:,[0-9]+)?)/g,(_,x)=>`<span class="can${x[0]==='{'?' cao':''}"><span class="cd">√</span><span class="cb">${x}</span></span>`)
 .replace(/\((\{[^{}]*\/[^{}]*\})\)/g,'<span class="ngl">(</span>$1<span class="ngl">)</span>')
 .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ᵐⁿ]+(?:·[⁰¹²³⁴⁵⁶⁷⁸⁹ᵐⁿ]+)?/g,m=>'<sup>'+[...m].map(c=>SUPM[c]).join('')+'</sup>')
 .replace(/<span class="ngl">\)<\/span><sup/g,'<span class="ngl">)</span><sup class="hi"');
const md=s=>ss(ps(cthuc(esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>'))));"""
OLDPS="aria-label=\"${t.replace(/\\[\\d+\\]/g,'ô trống')} phần ${m.replace(/\\[\\d+\\]/g,'ô trống')}\""
NEWPS="aria-label=\"${t.replace(/<[^>]+>/g,'').replace(/\\[\\d+\\]/g,'ô trống')} phần ${m.replace(/<[^>]+>/g,'').replace(/\\[\\d+\\]/g,'ô trống')}\""
CSS="""sup{font-size:.6em;vertical-align:.8em;line-height:0;margin-left:.04em}sup.hi{vertical-align:1.35em}
sup.mb{vertical-align:.95em}sup .blank,sup.mb .blank{height:28px;min-width:30px;font-size:15px;border-radius:8px;padding:0 3px}
.ngl{display:inline-block;transform:scaleY(1.9);font-weight:500;margin:0 .03em}
.can{white-space:nowrap}.can.cao{display:inline-flex;align-items:stretch;vertical-align:middle}.can.cao .cd{display:inline-flex;align-items:flex-end}.can:not(.cao) .cb{line-height:1;padding-top:.08em}.can.cao .cd{font-size:1.9em;line-height:1;font-weight:500;margin-right:-.06em}.can .cb{display:inline-block;border-top:.08em solid currentColor;padding:.06em .12em 0;margin-left:.02em;line-height:1.15}
.bt .dg{display:block!important;line-height:2.3}.bt .dg>.blank,.bt .dg .ps,.bt .dg .blank{vertical-align:middle}
</style>"""
for f in sys.argv[1:]:
  s=open(f).read()
  if OLDMD not in s or 'const cthuc=h=>' in s: print('skip',f);continue
  s=s.replace(OLDMD,NEWMD)
  s=s.replace(OLDPS,NEWPS).replace('aria-label="${t} phần ${m}"',"aria-label=\"${t.replace(/<[^>]+>/g,'')} phần ${m.replace(/<[^>]+>/g,'')}\"")
  s=s.replace('</style>',CSS,1)
  open(f,'w').write(s)
  print('ok',f)
