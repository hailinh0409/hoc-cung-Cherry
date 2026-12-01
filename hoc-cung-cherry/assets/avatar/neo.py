import json
from PIL import Image, ImageFilter
import numpy as np
R={}
for n in ['a%d'%i for i in range(1,9)]:
    im=Image.open(n+'.png').convert('RGBA'); A=np.array(im).astype(int)
    al=A[:,:,3]; lum=(A[:,:,0]*3+A[:,:,1]*6+A[:,:,2])/10
    dark=((lum<95)&(al>200)).astype(np.uint8)*255
    er=np.array(Image.fromarray(dark.astype(np.uint8)).filter(ImageFilter.MinFilter(17)))>0
    eyes=[]
    for x0,x1 in [(360,505),(520,665)]:
        sub=er[470:650,x0:x1]; ys,xs=np.where(sub)
        eyes.append((x0+xs.mean(),470+ys.mean(),len(xs)) if len(xs) else None)
    rows=np.where((al[:,300:724]>128).any(axis=1))[0]; top=int(rows.min())
    def span(y):
        c=np.where(al[y]>128)[0]; return int(c.min()),int(c.max())
    w1=span(top+120); w2=span(top+200)
    R[n]=dict(eyes=[(round(e[0]),round(e[1]),e[2]) if e else None for e in eyes],top=top,span120=w1,span200=w2)
    print(n,R[n])
json.dump(R,open('neo-tho.json','w'))
