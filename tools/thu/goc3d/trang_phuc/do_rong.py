import bpy, numpy as np, sys
def L(n):
    o=bpy.data.objects.get(n); return None if o is None else np.array([v.co[:] for v in o.data.vertices])
print([ (o.name,len(o.data.vertices)) for o in bpy.data.objects if o.type=='MESH'])
AR=next(o for o in bpy.data.objects if o.type=='ARMATURE'); X={b.name[9:]:np.array(b.head_local) for b in AR.data.bones}
for k in ('Hips','Spine','Spine1','Spine2','Neck','LeftShoulder','LeftArm','LeftForeArm','LeftHand','LeftUpLeg'): print(k,X[k].round(3))
ten=['than','quan_min','ao_min','dai_min','vtruoc_min','vsau_min']; ds=[(n,next((L(o.name) for o in bpy.data.objects if o.type=='MESH' and (o.name==n or (n=='than' and (o.name.startswith('than') or len(bpy.data.objects)==2)))),None)) for n in ten]
print('z   '+' '.join(f'{n:>16}' for n,_ in ds)+'   (nửa rộng x mm, sâu trước, sâu sau)')
for z in np.arange(.75,1.45,.05):
    r=f'{z:.2f}'
    for n,c in ds:
        if c is None: r+=' -'; continue
        m=(np.abs(c[:,2]-z)<.012)&(np.abs(c[:,0])<.25); r+=f'  {c[m,0].max()*1000:4.0f}/{c[m,1].min()*1000:4.0f}/{c[m,1].max()*1000:4.0f}' if m.any() else '         -     '
    print(r)
