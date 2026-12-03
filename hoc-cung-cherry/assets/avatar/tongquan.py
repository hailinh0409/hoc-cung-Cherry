# tổng quan: mỗi món mặc lên 1 bạn (lần lượt 8 bạn), có tên, có màu theo bộ lọc gần đúng
import sys
from PIL import Image, ImageDraw, ImageFont
from soat import AV, DO, ava
F=ImageFont.truetype('C:/Windows/Fonts/arial.ttf',14); FB=ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',18)
ks=list(AV); T=150; C=8
nhom=[('Mũ',lambda d:d['slot']=='hat'),('Kính',lambda d:d['slot']=='glass'),('Phụ kiện',lambda d:d['slot']=='acc'),('Khung',lambda d:d['slot']=='frame'),('Nền',lambda d:d['slot']=='bg')]
rows=[]
for n,f in nhom:
    it=[d for d in DO if f(d)]
    if it: rows.append(('H',n)); rows+= [('I',it[i:i+C]) for i in range(0,len(it),C)]
H=sum(30 if r[0]=='H' else T+26 for r in rows)+10
sh=Image.new('RGB',(C*(T+8)+10,H),(15,59,68)); dr=ImageDraw.Draw(sh); y=6; j=0
for r in rows:
    if r[0]=='H': dr.text((10,y+4),r[1],font=FB,fill=(255,210,63)); y+=30; continue
    for c,d in enumerate(r[1]):
        k=ks[j%8]; j+=1; im=ava(k,d,T); x=10+c*(T+8); sh.paste(im,(x,y),im)
        t=d['ten']+(' 🔒' if d.get('dk') else ''); dr.text((x+T/2,y+T+4),d['ten'],font=F,fill=(255,250,242),anchor='mt')
    y+=T+26
sh.save(sys.argv[1],quality=86); print(sh.size)
