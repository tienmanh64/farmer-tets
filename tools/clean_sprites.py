# Xoá mảnh vụn ở mép sprite (vệt xám lẹm từ ảnh gốc): giữ thành phần lớn nhất + mảnh lớn không chạm mép.
import numpy as np, glob
from PIL import Image
from scipy import ndimage as ndi
for f in sorted(glob.glob('/home/claude/farmers/assets/decor/*.png')):
    im=Image.open(f).convert('RGBA'); a=np.array(im); al=a[...,3]
    lab,n=ndi.label(al>30); objs=ndi.find_objects(lab)
    sizes=ndi.sum(al>30,lab,range(1,n+1)); big=sizes.max(); kill=0
    for q,(s,sl) in enumerate(zip(sizes,objs),1):
        if s==big: continue
        touch=sl[1].start<=1 or sl[1].stop>=im.width-1 or sl[0].start<=1 or sl[0].stop>=im.height-1
        if s<0.02*big or (touch and s<0.25*big): a[lab==q,3]=0; kill+=1
    # pixel mờ rời rạc còn sót (alpha thấp, không thuộc thành phần giữ lại)
    keep=ndi.binary_dilation(np.isin(lab,[q for q,s in enumerate(sizes,1) if a[lab==q,3].max()>0]),iterations=2)
    a[~keep,3]=0
    Image.fromarray(a).save(f); print(f.split('/')[-1],'xoá',kill,'mảnh')
