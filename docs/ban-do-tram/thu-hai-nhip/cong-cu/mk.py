# python3 mk.py <file-id> "<tên trạm>" "<mô tả>" "<kịch bản>" [bài]  — dựng hoc-7-<id>.html từ k/chung.js + k/<id>.js, thêm MAN
import re,sys,os
fid,title,meta,kb=sys.argv[1:5];bai=sys.argv[5] if len(sys.argv)>5 else ''
D='/home/user/hoc-cung-Cherry/docs/ban-do-tram/thu-hai-nhip/'
s=open('/tmp/p2/base-hh.html').read()
pre=open('/tmp/p2/pre.js').read()+open('/tmp/p2/hh.js').read()
blk=open('/tmp/p2/k/chung.js').read()+(open('/tmp/p2/k/chung2.js').read() if os.path.exists('/tmp/p2/k/chung2.js') else '')+open('/tmp/p2/k/minh.js').read()+open('/tmp/p2/k/%s.js'%fid).read()
i=s.index('/* ---------- các màn ---------- */');j=s.index('const SAO=');j=s.index('\n',j)+1
s=s[:i]+pre+blk+s[j:]
s=re.sub(r'<title>[^<]*</title>','<title>Màn học · %s</title>'%title,s,count=1)
s=re.sub(r'<meta name="claude:search" content="[^"]*">','<meta name="claude:search" content="Bản thử màn học Toán 7, trạm %s: %s">'%(title,meta),s,count=1)
a=s.index('KỊCH BẢN');c=s.index('=====',a)
s=s[:a]+'KỊCH BẢN (khuôn K2, Toán 7, trạm "%s")\n   %s\n   '%(title,kb)+s[c:]
out=os.environ.get('OUT') or 'hoc-7-%s.html'%fid
open(D+out,'w').write(s)
L=open(D+'luoi-o.html').read();key=(bai+'|'+title) if bai else title
if "'%s':"%key not in L:
    L=L.replace('const MAN={',"const MAN={'%s':'%s',"%(key,out),1);open(D+'luoi-o.html','w').write(L)
print(out)
