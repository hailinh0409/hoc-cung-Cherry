# dựng lại trang Đại số/TK/XS: máy (engine) của base-hh + phần trợ giúp riêng của trang + khối mới
import sys,re
D='/home/user/hoc-cung-Cherry/docs/ban-do-tram/thu-hai-nhip/'
M='/* ---------- các màn ---------- */'
for fid in sys.argv[1:]:
    f=D+'hoc-7-%s.html'%fid;old=open(f).read();s=open('/tmp/p2/base-hh.html').read()
    if not hasattr(sys,'_mid'):pass
    mid=open('/tmp/blk/%s.mid.js'%fid).read()
    i=s.index(M);j=s.index('const SAO=');j=s.index('\n',j)+1
    s=s[:i]+mid+open('/tmp/blk/%s.js'%fid).read()+s[j:]
    s=re.sub(r'<title>[^<]*</title>',re.search(r'<title>[^<]*</title>',old).group(0).replace('\\','\\\\'),s,count=1)
    m=re.search(r'<meta name="claude:search" content="[^"]*">',old)
    if m: s=re.sub(r'<meta name="claude:search" content="[^"]*">',m.group(0).replace('\\','\\\\'),s,count=1)
    a=s.index('KỊCH BẢN');c=s.index('=====',a);a2=old.index('KỊCH BẢN');c2=old.index('=====',a2)
    s=s[:a]+old[a2:c2]+s[c:]
    open(f,'w').write(s);print('in',fid)
