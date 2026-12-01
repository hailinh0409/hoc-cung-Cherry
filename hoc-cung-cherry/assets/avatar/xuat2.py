# xuất toàn bộ đồ mới: cắt nền, đo hộp (theo khung ma-nơ-canh a2), webp nhỏ + gốc to
import json, os, sys
from PIL import Image
import numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)))
APP='D:/hoc-cung-cherry-moi/hoc-cung-cherry'; PUB=APP+'/public/avatar'; GOC=APP+'/assets/avatar'
for d in ['do','khung','nen']: os.makedirs(f'{PUB}/{d}',exist_ok=True); os.makedirs(f'{GOC}/{d}',exist_ok=True)
SC=360/1024
jobs=[l.split('|') for l in open('viec.txt',encoding='utf8').read().splitlines() if l.strip() and not l.startswith('#')]
cat={}
bad=[]
for ten,guide,mau,mota in jobs:
    f=f'do2/{ten}.png'
    if not os.path.exists(f): bad.append(ten+' (chua co)'); continue
    im=Image.open(f).convert('RGBA')
    if im.size!=(1024,1024): im=im.resize((1024,1024),Image.LANCZOS)
    al=np.array(im)[:,:,3]
    if guide=='nen':
        im.convert('RGB').save(f'{GOC}/nen/{ten}.webp','WEBP',quality=90)
        im.convert('RGB').resize((300,300),Image.LANCZOS).save(f'{PUB}/nen/{ten}.webp','WEBP',quality=75,method=6)
        cat[ten]={'loai':'nen'}; continue
    if al.min()>200: bad.append(ten+' (khong trong suot)')
    if guide=='vien':
        im.save(f'{GOC}/khung/{ten}.webp','WEBP',quality=90)
        im.resize((300,300),Image.LANCZOS).save(f'{PUB}/khung/{ten}.webp','WEBP',quality=(80 if os.path.getsize(f'{GOC}/khung/{ten}.webp')<60000 else 55),alpha_quality=60,method=6)
        cat[ten]={'loai':'khung','mau':mau}; continue
    ys,xs=np.where(al>40)
    x0,y0,x1,y1=max(0,xs.min()-3),max(0,ys.min()-3),min(1024,xs.max()+4),min(1024,ys.max()+4)
    c=im.crop((x0,y0,x1,y1)); c.save(f'{GOC}/do/{ten}.webp','WEBP',quality=90)
    c.resize((max(1,round(c.width*SC)),max(1,round(c.height*SC))),Image.LANCZOS).save(f'{PUB}/do/{ten}.webp','WEBP',quality=82,method=6)
    p=lambda v:round(v/10.24,2)
    cat[ten]={'loai':{'mu':'dau','mat':'mat','than':'than'}[guide],'mau':mau,'x':p(x0),'y':p(y0),'w':p(x1-x0),'h':p(y1-y0)}
# 3 món cũ (đặt bằng tham số) -> đổi sang hộp theo a2
A2=dict(ex1=41.41,ex2=58.3,ey=53.47,top=19.82,hl=27.44,hr=71.68,wl=25.59,wr=73.93)
OLD={'len':('mu-len',dict(w=826,h=850,k=1.16,b=.56,ay=.9),'dau'),'khan':('khan-quang',dict(w=826,h=716,k=.74,ay=.42,y=80),'than'),'huyhieu':('huy-hieu',dict(w=829,h=830,s=9,dx=13,y=88),'than')}
for ten,(src,d,loai) in OLD.items():
    a=A2; cx=(a['hl']+a['hr'])/2
    if loai=='dau': W=(a['hr']-a['hl'])*d['k'];H=W*d['h']/d['w'];x=cx-W/2;y=a['top']+d['b']*(a['ey']-a['top'])-H*d['ay']
    elif ten=='khan': W=(a['wr']-a['wl'])*d['k'];H=W*d['h']/d['w'];x=cx-W/2;y=d['y']-H*d['ay']
    else: W=d['s'];H=W*d['h']/d['w'];x=cx+d['dx']-W/2;y=d['y']-H/2
    im=Image.open(src+'.png').convert('RGBA'); al=np.array(im)[:,:,3]; ys,xs=np.where(al>40)
    c=im.crop((xs.min()-3,ys.min()-3,xs.max()+4,ys.max()+4)); c.save(f'{GOC}/do/{ten}.webp','WEBP',quality=90)
    px=W*10.24*SC; c.resize((round(px),round(px*c.height/c.width)),Image.LANCZOS).save(f'{PUB}/do/{ten}.webp','WEBP',quality=82,method=6)
    cat[ten]={'loai':loai,'mau':'R','x':round(x,2),'y':round(y,2),'w':round(W,2),'h':round(H,2)}
json.dump(cat,open('catalog.json','w'),indent=0)
print('loi:',bad); print(len(cat),'mon')
