import re,sys
out,title,meta,kb,blk=sys.argv[1:6]
s=open('/tmp/p2/base-hh.html').read()
pre=open('/tmp/p2/pre.js').read()+open('/tmp/p2/hh.js').read()
i=s.index('/* ---------- các màn ---------- */');j=s.index('const SAO=');j=s.index('\n',j)+1
s=s[:i]+pre+open(blk).read()+s[j:]
s=re.sub(r'<title>[^<]*</title>','<title>Màn học · %s</title>'%title,s,count=1)
s=re.sub(r'<meta name="claude:search" content="[^"]*">','<meta name="claude:search" content="Bản thử màn học Toán 7 Hình học, trạm %s: %s">'%(title,meta),s,count=1)
a=s.index('KỊCH BẢN');c=s.index('=====',a)
s=s[:a]+'KỊCH BẢN (khuôn K2 có hình vẽ, Toán 7 Hình học, trạm "%s")\n   %s\n   '%(title,kb)+s[c:]
open('/home/user/hoc-cung-Cherry/docs/ban-do-tram/thu-hai-nhip/'+out,'w').write(s)
