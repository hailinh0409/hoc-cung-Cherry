# chay4.sh fid : dựng trạm ở chế độ LUYỆN = spec khung + phần thêm /tmp/spec/luyen/fid.py (EX, ITEMS, KH)
f=$1; cd /tmp/blk; cp $f.goc.js $f.js
python3 - $f <<'P' || exit 1
import sys
f=sys.argv[1];exec(open('/tmp/rb2.py').read())
_lam=lam;CH=open('/tmp/spec/luyen/chung.js').read();L={};exec(open('/tmp/spec/luyen/%s.py'%f).read(),L)
def lam2(fid,them,thu,khep,sao,thay=()):
    thu=list(thu);thu=thu[:-1]+L['ITEMS']+thu[-1:]
    _lam(fid,them+CH+L['EX'],thu,khep+L.get('KH',''),sao+L.get('SA',''),thay)
lam=lam2
exec(open('/tmp/spec/%s.py'%f).read())
P
python3 /tmp/in.py $f >/dev/null; cd /tmp/p2 && ./t.sh hoc-7-$f.html | tail -3
