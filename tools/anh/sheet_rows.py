import os,sys
from PIL import Image
D='outfit_lib/cut4'; out,suf,pref,H,R=sys.argv[1],sys.argv[2],sys.argv[3].split(','),int(sys.argv[4]),int(sys.argv[5])
fs=sorted(f for f in os.listdir(D) if f.endswith(f'__{suf}.png') and not f.endswith('_skin.png') and f.split('__')[0] in pref)
ims=[]
for f in fs:
    im=Image.open(f'{D}/{f}').convert('RGBA'); k=H/im.height; im=im.resize((int(im.width*k),H)); bg=Image.new('RGBA',im.size,(200,200,200,255)); bg.alpha_composite(im); ims.append(bg.convert('RGB'))
per=(len(ims)+R-1)//R; rows=[ims[i*per:(i+1)*per] for i in range(R)]
W=max(sum(i.width+3 for i in r) for r in rows); s=Image.new('RGB',(W,R*(H+3)),'white')
for ri,r in enumerate(rows):
    x=0
    for i in r: s.paste(i,(x,ri*(H+3))); x+=i.width+3
s.save(out,quality=85); print(len(fs),s.size)
for ri in range(R): print('hàng',ri+1,[f[:-4].replace('__'+suf,'') for f in fs[ri*per:(ri+1)*per]])
