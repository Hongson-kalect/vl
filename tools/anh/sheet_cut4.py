import os,sys
from PIL import Image
D='outfit_lib/cut4'; ids=sys.argv[2:]; out=sys.argv[1]
fs=sorted(f for f in os.listdir(D) if f.endswith('__nu.png') and not f.endswith('_skin.png') and f.split('__')[0] in ids)
H=520; ims=[]
for f in fs:
    im=Image.open(f'{D}/{f}').convert('RGBA'); r=H/im.height; im=im.resize((int(im.width*r),H)); bg=Image.new('RGBA',im.size,(200,200,200,255)); bg.alpha_composite(im); ims.append(bg)
W=sum(i.width+6 for i in ims); s=Image.new('RGB',(W,H),'white'); x=0
for i in ims: s.paste(i.convert('RGB'),(x,0)); x+=i.width+6
s.save(out,quality=85); print(len(fs),s.size)
