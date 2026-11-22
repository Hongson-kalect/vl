import os,sys
from PIL import Image
D='outfit_lib/cut4'; out=sys.argv[1]; suf=sys.argv[2]; pref=sys.argv[3].split(',')
fs=sorted(f for f in os.listdir(D) if f.endswith(f'__{suf}.png') and not f.endswith('_skin.png') and f.split('__')[0] in pref)
H=400; ims=[]
for f in fs:
    im=Image.open(f'{D}/{f}').convert('RGBA'); k=H/im.height; im=im.resize((int(im.width*k),H)); bg=Image.new('RGBA',im.size,(200,200,200,255)); bg.alpha_composite(im); ims.append(bg.convert('RGB'))
half=(len(ims)+1)//2; rows=[ims[:half],ims[half:]]
W=max(sum(i.width+4 for i in r) for r in rows); s=Image.new('RGB',(W,2*H+4),'white')
for ri,r in enumerate(rows):
    x=0
    for i in r: s.paste(i,(x,ri*(H+4))); x+=i.width+4
s.save(out,quality=85); print(len(fs),s.size); print(' '.join(f[:-4].replace('__'+suf,'') for f in fs))
