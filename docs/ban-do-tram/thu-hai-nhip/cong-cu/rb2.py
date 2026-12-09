# dùng: exec với biến fid, them (mã thêm), thu_tu (list: int = dòng DAY cũ, str = dòng mới), khep, sao
def lam(fid,them,thu_tu,khep,sao,thay=()):
    s=open('/tmp/blk/%s.js'%fid).read()
    i=s.index('const DAY=');head=s[:i];L=s[i:].split('\n')
    day=[];k0=[n for n,l in enumerate(L) if l.startswith('const KHEP')][0];duoi=[];het=False
    for l in L[1:k0]:
        if het: duoi.append(l); continue
        if l.startswith(' {pha'): day.append(l.rstrip())
        elif day: day[-1]+='\n'+l.rstrip()
        if day and day[-1].endswith('}];'): het=True
    day=[l[:-2]+',' if l.endswith('}];') else l for l in day]
    day=[l if l.endswith(',') else l+',' for l in day]
    out=[day[x] if isinstance(x,int) else ' '+x+',' for x in thu_tu]
    out[-1]=out[-1].rstrip(',')
    t=head+them+'\nconst DAY=[\n'+'\n'.join(out)+'];\n'+''.join(x+'\n' for x in duoi)+'const KHEP=['+khep+'];\nconst SAO=['+sao+'];\n'
    for a,b in thay:
        assert a in t,a; t=t.replace(a,b)
    open('/tmp/blk/%s.js'%fid,'w').write(t)
