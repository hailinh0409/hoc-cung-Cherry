# dùng: chay.sh fid  (khôi phục bản gốc, áp spec, dựng, kiểm)
f=$1; cd /tmp/blk; [ -f $f.goc.js ] || cp $f.js $f.goc.js; cp $f.goc.js $f.js
python3 -c "exec(open('/tmp/rb2.py').read());exec(open('/tmp/spec/$f.py').read())" || exit 1
python3 /tmp/in.py $f >/dev/null; cd /tmp/p2 && ./t.sh hoc-7-$f.html | tail -3; node /tmp/kt/cau.js /home/user/hoc-cung-Cherry/docs/ban-do-tram/thu-hai-nhip/hoc-7-$f.html
