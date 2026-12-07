# Tách sprite sheet bò (ảnh người dùng gửi) thành 6 sheet animation đồng nhất 160x160.
import numpy as np, json, os, sys
from PIL import Image
from scipy import ndimage as ndi
SRC='/mnt/user-data/uploads/b59c8ccb-75ec-46e5-bea6-61ace8e96d67.png'
OUT='/home/claude/farmers/assets/animations'
im=Image.open(SRC).convert('RGBA'); A=np.array(im)
rows=[('walk',0,165),('eat',165,305),('produce',305,462),('rest',462,595),('happy',595,755),('surprised',755,910)]
BADGE_Y={'walk':144,'eat':285,'produce':442,'rest':572,'happy':738,'surprised':892}
xc=[241,396,551,706,859,1012,1166]; HW=76
CELL=160; AX,AY=80,148
meta={}
for name,y0,y1 in rows:
    frames=[]
    for cx in xc:
        c=A[y0:y1-0, max(0,cx-HW):cx+HW].copy()
        c[-24:,:,3]=0                       # bỏ huy hiệu số thứ tự ở đáy ô
        # huy hiệu số: đĩa cam nằm đúng tâm cột (cx) ở đáy ô → chỉ xoá pixel cam trong bán kính 14px
        by=BADGE_Y[name]-y0; yy,xx=np.ogrid[:c.shape[0],:c.shape[1]]
        disc=((xx-(cx-max(0,cx-HW)))**2+(yy-by)**2)<=15**2
        r,g,bl=[c[...,t].astype(int) for t in range(3)]
        c[disc&(r>150)&(g>70)&(g<170)&(bl<110),3]=0
        c[disc&(r>235)&(g>235)&(bl>235),3]=0   # chữ số trắng
        a=c[...,3]
        lab,n=ndi.label(ndi.binary_dilation(a>60,iterations=2))
        if n==0: frames.append(None); continue
        sizes=ndi.sum(a>60,lab,range(1,n+1)); k=1+int(np.argmax(sizes))
        main=(lab==k); ys,xs=np.where(main&(a>60))
        # bỏ bóng đổ mờ dưới chân
        bottom=ys.max()
        low=(np.arange(c.shape[0])[:,None]>bottom-8)&(a<150)
        c[low,3]=0
        # bỏ nhiễu rất nhỏ ngoài vùng chính/hiệu ứng
        # xoá huy hiệu số (nằm dưới chân) và mảnh vụn chạm mép ô
        for q,sl in enumerate(ndi.find_objects(lab),1):
            if q==k: continue
            top,bot,lft,rgt=sl[0].start,sl[0].stop,sl[1].start,sl[1].stop
            if top>=bottom-2 or lft<=2 or rgt>=c.shape[1]-3:
                c[(lab==q)&True,3]=0
        c[bottom+1:,3]=0
        frames.append((c,(xs.min()+xs.max())/2,bottom))
    ok=[f for f in frames if f]
    mcx=float(np.median([f[1] for f in ok])); mb=float(np.median([f[2] for f in ok]))
    sheet=Image.new('RGBA',(CELL*7,CELL),(0,0,0,0))
    for n,f in enumerate(frames):
        if not f: continue
        c,cx,b=f; tile=Image.fromarray(c)
        dx=int(round(AX-mcx)); dy=int(round(AY-mb))
        sheet.alpha_composite(tile,(n*CELL+dx,max(0,dy))) if dy>=0 else sheet.alpha_composite(tile.crop((0,-dy,tile.width,tile.height)),(n*CELL+dx,0))
    d=f'{OUT}/cow_{name}'; os.makedirs(d,exist_ok=True); sheet.save(f'{d}/sheet.png')
    meta[name]=dict(file=f'animations/cow_{name}/sheet.png',cols=7,frames=7)
    print(name,'ok',len(ok),'frames; median cx,bottom',mcx,mb)
json.dump(meta,open('/home/claude/tools/cow_meta.json','w'))
