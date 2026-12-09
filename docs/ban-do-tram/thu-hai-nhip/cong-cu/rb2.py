# dùng: exec với biến fid, them (mã thêm), thu_tu (list: int = dòng DAY cũ, str = dòng mới), khep, sao
def lam(fid,them,thu_tu,khep,sao,thay=()):
    s=open('/tmp/blk/%s.js'%fid).read()
    i=s.index('const DAY=');head=s[:i];L=s[i:].split('\n')
    day=[l.rstrip() for l in L if l.startswith(' {pha')]
    day=[l[:-2]+',' if l.endswith('}];') else l for l in day]
    day=[l if l.endswith(',') else l+',' for l in day]
    out=[day[x] if isinstance(x,int) else ' '+x+',' for x in thu_tu]
    out[-1]=out[-1].rstrip(',')
    for a,b in thay: 
        assert a in head,a; head=head.replace(a,b)
    t=head+them+'\nconst DAY=[\n'+'\n'.join(out)+'];\nconst KHEP=['+khep+'];\nconst SAO=['+sao+'];\n'
    open('/tmp/blk/%s.js'%fid,'w').write(t)
