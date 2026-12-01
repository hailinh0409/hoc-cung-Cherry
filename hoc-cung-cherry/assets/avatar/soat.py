# soat.py : vẽ mọi món × 8 bạn theo đúng công thức dat() của avatar-ve.js
import json, re, os, sys
from PIL import Image, ImageDraw
os.chdir(os.path.dirname(os.path.abspath(__file__)))
js=open('D:/hoc-cung-cherry-moi/docs/trang-ca-nhan/avatar-do.js',encoding='utf8').read()
AV=json.loads(re.search(r'const AV=(\{.*?\});',js).group(1)); DO=json.loads(re.search(r'const DO=(\[.*?\]);',js,re.S).group(1))
R=AV['a2']; PUB='D:/hoc-cung-cherry-moi/hoc-cung-cherry/public/avatar/'
def dat(d,a):
    s=1
    if d['loai']=='dau': s=(a['hr']-a['hl'])/(R['hr']-R['hl']);X=(a['hl']+a['hr'])/2+(d['x']-(R['hl']+R['hr'])/2)*s;Y=a['top']+(d['y']-R['top'])*s
    elif d['loai']=='mat': s=(a['ex2']-a['ex1'])/(R['ex2']-R['ex1']);X=(a['ex1']+a['ex2'])/2+(d['x']-(R['ex1']+R['ex2'])/2)*s;Y=a['ey']+(d['y']-R['ey'])*s
    else: X=d['x']+(a['hl']+a['hr'])/2-(R['hl']+R['hr'])/2;Y=d['y']+a['ey']-R['ey']
    return X,Y,d['w']*s,d['h']*s
def ava(k,d,T):
    S=T*3; inner=round(S*.9); base=Image.open(f'{k}.png').convert('RGBA').resize((inner,inner),Image.LANCZOS)
    c=Image.new('RGBA',(S,S),(207,227,255,255))
    if d['loai']=='nen': c=Image.open(PUB+'nen/'+d['anh']+'.webp').convert('RGBA').resize((S,S))
    if d['loai'] in('dau','mat','than'):
        X,Y,W,H=dat(d,AV[k]); it=Image.open(f"do2/{d['anh']}.png" if os.path.exists(f"do2/{d['anh']}.png") else {'len':'mu-len.png','khan':'khan-quang.png','huyhieu':'huy-hieu.png'}[d['anh']]).convert('RGBA')
        bb=it.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox(); it=it.crop(bb).resize((max(1,round(W/100*inner)),max(1,round(H/100*inner))),Image.LANCZOS)
        lay=Image.new('RGBA',(inner,inner),(0,0,0,0)); lay.paste(it,(round(X/100*inner),round(Y/100*inner)),it); base.alpha_composite(lay)
    c.alpha_composite(base,(round(S*.05),round(S*.1)))
    m=Image.new('L',(S,S),0); ImageDraw.Draw(m).ellipse([0,0,S-1,S-1],fill=255)
    o=Image.new('RGBA',(S,S),(0,0,0,0)); o.paste(c,(0,0),m)
    if d['loai']=='khung':
        f=Image.open(f"do2/{d['anh']}.png").convert('RGBA').resize((round(S*1.08),round(S*1.08))); o2=Image.new('RGBA',(round(S*1.08),round(S*1.08)),(0,0,0,0)); o2.paste(o,(round(S*.04),round(S*.04))); o2.alpha_composite(f); o=o2.resize((S,S))
    return o.resize((T,T),Image.LANCZOS)
def bang(items,out,T=120):
    ks=list(AV); L=150
    sh=Image.new('RGB',(L+8*(T+6),len(items)*(T+6)+6),(15,59,68)); dr=ImageDraw.Draw(sh)
    for r,d in enumerate(items):
        dr.text((8,r*(T+6)+T//2),d['ten'],fill=(255,210,63))
        for c,k in enumerate(ks):
            im=ava(k,d,T); sh.paste(im,(L+c*(T+6),6+r*(T+6)),im)
    sh.save(out,quality=85)
if __name__=='__main__':
    sel=[d for d in DO if (not sys.argv[2:] or d['anh'] in sys.argv[2:])]
    n=8
    for i in range(0,len(sel),n): bang(sel[i:i+n],f"{sys.argv[1]}-{i//n+1}.jpg")
    print(len(sel))
