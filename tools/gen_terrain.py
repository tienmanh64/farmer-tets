# Sinh bộ địa hình kiểu Hay Day: viền bờ biển (lớp phủ trong suốt, nước vẽ bên dưới), cỏ nhiều biến thể, ô đất cày.
import numpy as np, json, math
from PIL import Image, ImageFilter
R='/home/claude/farmers/assets/'
W,H=256,128; SS=2
g0=np.array(Image.open(R+'terrain/grass_flat.png').convert('RGBA'),float)
print('grass mean',g0[g0[...,3]>250][:,:3].mean(0))
def uv(w=W,h=H,ss=SS):
    ys,xs=np.mgrid[0:h*ss,0:w*ss]; x=(xs+.5)/ss; y=(ys+.5)/ss
    u=(y/64+(x-128)/128)/2; v=(y/64-(x-128)/128)/2
    return u,v
def smooth(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def down(arr):  # hạ mẫu SSx
    h,w=arr.shape[:2]; return arr.reshape(h//SS,SS,w//SS,SS,-1).mean((1,3))
u,v=uv()
inside=(u>=0)&(u<=1)&(v>=0)&(v<=1)
grass_big=np.array(Image.open(R+'terrain/grass_flat.png').convert('RGBA').resize((W*SS,H*SS),Image.BICUBIC),float)
SAND=np.array([232,208,142.]); WET=np.array([196,168,108.]); DARK=np.array([86,140,40.])
# --- Bờ biển: 15 mặt nạ ---
for mask in range(1,16):
    sides=[]  # (khoảng cách tới cạnh, wiggle)
    if mask&1: sides.append((v, 0.022*np.sin(2*np.pi*u*2)))        # nước ở j-1  (cạnh ĐB)
    if mask&2: sides.append((u, 0.022*np.sin(2*np.pi*v*2+1.3)))    # nước ở i-1  (cạnh TB)
    if mask&4: sides.append((1-v, 0.022*np.sin(2*np.pi*u*2+2.1)))  # nước ở j+1  (cạnh TN)
    if mask&8: sides.append((1-u, 0.022*np.sin(2*np.pi*v*2+0.4)))  # nước ở i+1  (cạnh ĐN)
    k=14.0; acc=0
    for d,wg in sides: acc=acc+np.exp(-k*(d-wg))
    dist=-np.log(acc)/k                       # khoảng cách mềm tới mép nước (góc bo tròn)
    shore=0.27
    land=smooth(shore-0.012,shore+0.012,dist)  # 1 = đất
    rgb=grass_big[...,:3].copy()
    # bóng tối nhẹ gần bờ + dải cát ướt + cát khô
    shade=1-0.16*smooth(shore+0.20,shore+0.02,dist)
    rgb*=shade[...,None]
    band_dry=smooth(shore+0.34,shore+0.28,dist)           # cát khô
    band_wet=smooth(shore+0.12,shore+0.03,dist)            # cát ướt sát nước
    rgb=rgb*(1-band_dry[...,None])+SAND*band_dry[...,None]
    rgb=rgb*(1-0.55*band_wet[...,None])+WET*0.55*band_wet[...,None]
    # bọt sóng: viền trắng mờ nằm phía nước
    foam=smooth(shore-0.075,shore-0.015,dist)*(1-land)
    a=land.copy()
    out=np.dstack([rgb,a*255])
    # bọt: pha trắng vào vùng nước (alpha ~ 0.5)
    fa=foam*0.55
    out[...,:3]=out[...,:3]*(a/(a+fa+1e-6))[...,None]+255*(fa/(a+fa+1e-6))[...,None]
    out[...,3]=np.clip((a+fa*(1-a))*255,0,255)
    out[...,3]*=inside
    im=Image.fromarray(np.clip(down(out),0,255).astype(np.uint8),'RGBA')
    im.save(R+f'terrain/shore_{mask}.png')
# --- Cỏ: 6 biến thể với mảng sáng/tối lệch xa mép để ghép không lộ đường ---
rng=np.random.default_rng(7)
for n in range(6):
    arr=g0.copy()
    base=arr[...,:3]
    ys,xs=np.mgrid[0:H,0:W]
    x=xs+.5; y=ys+.5; uu=(y/64+(x-128)/128)/2; vv=(y/64-(x-128)/128)/2
    edge=np.minimum.reduce([uu,vv,1-uu,1-vv]); fade=smooth(0.10,0.30,edge)
    mod=np.zeros((H,W))
    for _ in range(5 if n else 0):
        cx,cy=rng.uniform(70,186),rng.uniform(30,98); rx,ry=rng.uniform(16,38),rng.uniform(8,18); sg=rng.choice([-1,1])
        mod+=sg*np.exp(-(((xs-cx)/rx)**2+((ys-cy)/ry)**2))
    mod=np.clip(mod,-1,1)*fade
    tint=np.array([0.0,1.0,0.0])
    arr[...,:3]=np.clip(base*(1+0.055*mod[...,None])+mod[...,None]*np.array([-2,4,-3]),0,255)
    # vài cọng cỏ nhỏ
    for _ in range(rng.integers(6,12) if n else 0):
        cx,cy=int(rng.uniform(50,206)),int(rng.uniform(26,100))
        if fade[cy,cx]<.9: continue
        for t in range(5):
            xx=cx+int(t*0.4*rng.choice([-1,1])); yy=cy-t
            if 0<=yy<H and 0<=xx<W: arr[yy,xx,:3]=np.clip(arr[yy,xx,:3]*1.12+6,0,255)
    Image.fromarray(arr.astype(np.uint8),'RGBA').save(R+f'terrain/grass_v{n}.png')
# --- Ô đất cày (1 ô, thay cho nền đất thiếu của cây mầm) ---
u2,v2=uv(W,H,SS)
ins=0.045
sh=((u2>ins)&(u2<1-ins)&(v2>ins)&(v2<1-ins)).astype(float)
edge=np.minimum.reduce([u2,v2,1-u2,1-v2])
col=np.array([121,79,46.])
rows=0.5+0.5*np.sin(v2*2*np.pi*4)           # luống chạy theo hướng u
rgb=col[None,None,:]*(0.86+0.20*rows[...,None])
rim=smooth(ins,ins+0.07,edge); rgb=rgb*(0.82+0.18*rim[...,None])
hi=smooth(ins+0.012,ins,edge)*0.0
# hạt nhỏ
nz=np.random.default_rng(3).normal(0,5,rgb.shape[:2])[...,None]
rgb=np.clip(rgb+nz,0,255)
a=np.clip(smooth(ins-0.01,ins+0.012,edge),0,1)*sh+0
out=np.dstack([rgb,a*255*((u2>=0)&(u2<=1)&(v2>=0)&(v2<=1))])
Image.fromarray(np.clip(down(out),0,255).astype(np.uint8),'RGBA').save(R+'terrain/soil.png')
# --- manifest ---
m=json.load(open(R+'manifest.json'))
ent=lambda f:{'file':f,'size':[W,H],'anchor':[128,127],'type':'static','anchor_status':'generated tools/gen_terrain.py'}
for mask in range(1,16): m[f'terrain/shore_{mask}']=ent(f'terrain/shore_{mask}.png')
for n in range(6): m[f'terrain/grass_v{n}']=ent(f'terrain/grass_v{n}.png')
m['terrain/soil']=ent('terrain/soil.png')
json.dump(m,open(R+'manifest.json','w'),ensure_ascii=False,indent=1)
print('ok',len(m))
