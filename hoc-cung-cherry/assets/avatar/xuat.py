import json, os
from PIL import Image
import numpy as np
from scipy import ndimage
APP='D:/hoc-cung-cherry-moi/hoc-cung-cherry'
PUB=APP+'/public/avatar'; GOC=APP+'/assets/avatar'
os.makedirs(PUB+'/do',exist_ok=True); os.makedirs(GOC+'/do',exist_ok=True)
out={'av':{},'do':{}}
R=json.load(open('neo-tho.json'))
R['a1']['eyes']=[[437,556,0],[583,556,0]]
for n,r in R.items():
    im=Image.open(n+'.png').convert('RGBA')
    im.save(GOC+f'/{n}.webp','WEBP',quality=92,method=6)
    im.resize((300,300),Image.LANCZOS).save(PUB+f'/{n}.webp','WEBP',quality=80,method=6)
    (x1,y1,_),(x2,y2,_)=r['eyes']; p=lambda v:round(v/10.24,2)
    out['av'][n]=dict(ex1=p(x1),ex2=p(x2),ey=p((y1+y2)/2),top=p(r['top']),hl=p(r['span120'][0]),hr=p(r['span120'][1]),wl=p(r['span200'][0]),wr=p(r['span200'][1]))
LAP={'huy-hieu','mu-luoi-trai'}  # lấp lỗ trong suốt bên trong (ngôi sao) bằng trắng
for n in ['kinh-tron','kinh-vuong','mu-len','mu-luoi-trai','tai-nghe','khan-quang','huy-hieu']:
    im=Image.open(n+'.png').convert('RGBA'); A=np.array(im)
    al=A[:,:,3]; solid=al>40
    lab,k=ndimage.label(~solid); border=set(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))
    holes=[(i,(lab==i).sum()) for i in range(1,k+1) if i not in border]
    holes=[h for h in holes if h[1]>500]
    if n in LAP:
        for i,_ in holes:
            m=lab==i; A[m]=[255,255,255,255]
        im=Image.fromarray(A)
    ys,xs=np.where(solid); x0,y0,x1,y1=xs.min()-4,ys.min()-4,xs.max()+5,ys.max()+5
    im=im.crop((x0,y0,x1,y1)); W,H=im.size
    meta=dict(w=W,h=H)
    if n.startswith('kinh'):
        hs=sorted(holes,key=lambda h:-h[1])[:2]
        cs=sorted([ndimage.center_of_mass(lab==i) for i,_ in hs],key=lambda c:c[1])
        meta.update(lx=round((cs[0][1]-x0)/W,4),rx=round((cs[1][1]-x0)/W,4),cy=round(((cs[0][0]+cs[1][0])/2-y0)/H,4))
    im.save(GOC+f'/do/{n}.webp','WEBP',quality=92,method=6)
    s=220/max(W,H); im.resize((round(W*s),round(H*s)),Image.LANCZOS).save(PUB+f'/do/{n}.webp','WEBP',quality=82,method=6)
    out['do'][n]=meta
json.dump(out,open('neo.json','w'),indent=1)
print(json.dumps(out))
