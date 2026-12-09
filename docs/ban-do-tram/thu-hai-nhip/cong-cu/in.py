import sys,re
D='/home/user/hoc-cung-Cherry/docs/ban-do-tram/thu-hai-nhip/'
M='/* ---------- các màn ---------- */'
P='/tmp/p2/';pre=''.join(open(P+x).read() for x in ['pre.js','hh.js','k/chung.js','k/chung2.js','k/minh.js'])
for fid in sys.argv[1:]:
    f=D+'hoc-7-%s.html'%fid;old=open(f).read();s=open(P+'base-hh.html').read()
    i=s.index(M);j=s.index('const SAO=');j=s.index('\n',j)+1
    s=s[:i]+pre+open('/tmp/blk/%s.js'%fid).read()+s[j:]
    s=re.sub(r'<title>[^<]*</title>',re.search(r'<title>[^<]*</title>',old).group(0).replace('\\','\\\\'),s,count=1)
    s=re.sub(r'<meta name="claude:search" content="[^"]*">',re.search(r'<meta name="claude:search" content="[^"]*">',old).group(0).replace('\\','\\\\'),s,count=1)
    a=s.index('KỊCH BẢN');c=s.index('=====',a);a2=old.index('KỊCH BẢN');c2=old.index('=====',a2)
    s=s[:a]+old[a2:c2]+s[c:]
    open(f,'w').write(s);print('in',fid)
