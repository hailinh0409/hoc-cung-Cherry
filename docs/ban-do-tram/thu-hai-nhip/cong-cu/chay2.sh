# như chay.sh nhưng cho trang Đại số/TK/XS (giữ trợ giúp riêng của trang)
f=$1; D=/home/user/hoc-cung-Cherry/docs/ban-do-tram/thu-hai-nhip; cd /tmp/blk
if [ ! -f $f.goc.js ]; then python3 - $f <<'P'
import sys
f=sys.argv[1];D='/home/user/hoc-cung-Cherry/docs/ban-do-tram/thu-hai-nhip/'
M='/* ---------- các màn ---------- */'
s=open(D+'hoc-7-%s.html'%f).read();i=s.index(M);j=s.index('const SAO=');j=s.index('\n',j)+1;r=s[i:j];k=r.rfind('\nconst QT=')
open('/tmp/blk/%s.mid.js'%f,'w').write(r[:k+1]);open('/tmp/blk/%s.goc.js'%f,'w').write(r[k+1:])
P
fi
cp $f.goc.js $f.js
python3 -c "exec(open('/tmp/rb2.py').read());exec(open('/tmp/spec/$f.py').read())" || exit 1
python3 /tmp/in2.py $f >/dev/null; cd /tmp/p2 && ./t.sh hoc-7-$f.html | tail -3; node /tmp/kt/cau.js $D/hoc-7-$f.html
