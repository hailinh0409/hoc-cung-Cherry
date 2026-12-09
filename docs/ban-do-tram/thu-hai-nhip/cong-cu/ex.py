import sys
D='/home/user/hoc-cung-Cherry/docs/ban-do-tram/thu-hai-nhip/'
M='/* ---------- các màn ---------- */'
for fid in sys.argv[1:]:
    s=open(D+'hoc-7-%s.html'%fid).read()
    i=s.index(M);j=s.index('const SAO=');j=s.index('\n',j)+1
    r=s[i:j]
    # tách phần riêng: từ dòng 'const QT=' hoặc 'const DAY=' đầu tiên trong khối riêng
    k=r.rfind('\nconst QT=');
    if k<0: k=r.find('\nconst DAY=')
    open('/tmp/blk/%s.pre'%fid,'w').write(r[:k+1]);open('/tmp/blk/%s.js'%fid,'w').write(r[k+1:])
    print(fid,len(r[:k]),len(r[k:]))
