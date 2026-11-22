import t23_extract as T, numpy as np, json
from scipy import ndimage as ndi
name='f02_vuong__k02_tron'; m=T.META[name]; v=T.S[m['face']]
orig=np.asarray(T.Image.open(f"{T.SRC}/{m['face']}.png").convert('RGB')).astype(float); inp=np.asarray(T.Image.open(f"{T.INP}/{name}.png").convert('RGB')).astype(float)
skin=T.skin_mask(orig,v['head_top'],v['chin'],v['cx']); ad,al,reg,cn,cf=T.layers(orig,inp,m['mask_box'],skin)
cd=T.smooth(ad,.3,.62)>0.3
print(v, m['mask_box']); 
for y in range(190,300,6): print(y, cd[y].sum(), reg[y].sum(), np.where(cd[y])[0][[0,-1]] if cd[y].any() else None)
