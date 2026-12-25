"""Thử dựng CẢ NGƯỜI từ ảnh mẫu C: lưới Hunyuan3D -> 7.000 mặt, dán ảnh trước / sau, chụp ba góc. Chạy trong thư mục này:
python ../../anh/t311_hy3d.py tai/c/nam_ca_nguoi.glb <nam_c_truoc.png> <nam_c_sau.png> luoi=384   rồi   blender -b -P ca_nguoi.py"""
# lưới cả người -> giảm mặt, mỗi mặt một màu lấy từ ảnh trước / sau
import bpy,sys,os,math,numpy as np
from mathutils import Vector
S=os.path.abspath('tai/c').replace('\\','/'); G='../../anh/figure_lib/goc_3d/'
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath='tai/c/nam_ca_nguoi.glb'); o=[x for x in bpy.data.objects if x.type=='MESH'][0]
bpy.context.view_layer.objects.active=o; o.select_set(True); bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM'); bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
print('TT goc',len(o.data.polygons)); d=max(o.dimensions); o.data.remesh_voxel_size=d/420; bpy.ops.object.voxel_remesh()
m=o.modifiers.new('d','DECIMATE'); m.ratio=7000/len(o.data.polygons); bpy.ops.object.modifier_apply(modifier='d'); me=o.data; o.data.materials.clear()
def anh(p):
    im=bpy.data.images.load(os.path.abspath(p)); w,h=im.size; a=np.array(im.pixels[:],np.float32).reshape(h,w,-1)[::-1,:,:3]; bg=np.median(a[:30].reshape(-1,3),0); k=np.abs(a-bg).sum(2)>.2; k[:, :10]=0; ys=np.where(k.sum(1)>4)[0]; xs=np.where(k.sum(0)>4)[0]; return a,k,(xs[0],xs[-1],ys[0],ys[-1])
F=anh(G+'nam_c_truoc.png'); B=anh(G+'nam_c_sau.png'); co=np.array([v.co for v in me.vertices]); lo,hi=co.min(0),co.max(0); print('TT kt',(hi-lo).round(3))

def vl(ten,A):   # ảnh đã lan màu ra ngoài mép người để mặt nghiêng không dính nền
    a,k,_=A; a=a.copy(); k=k.copy()
    k2=k.copy()
    for _ in range(3): k2=k2&np.roll(k2,1,0)&np.roll(k2,-1,0)&np.roll(k2,1,1)&np.roll(k2,-1,1)
    k=k2; a[~k]=0
    for _ in range(40):
        w=sum(np.roll(k,d,x).astype(np.float32) for d in(1,-1) for x in(0,1)); t=sum(np.roll(a*k[...,None],d,x) for d in(1,-1) for x in(0,1)); n=(~k)&(w>0); a[n]=t[n]/w[n][:,None]; k=k|n
    h,w_=k.shape; im=bpy.data.images.new(ten,w_,h); o4=np.ones((h,w_,4),np.float32); o4[...,:3]=a[::-1]; im.pixels.foreach_set(o4.ravel()); im.pack()
    m=bpy.data.materials.new(ten); m.use_nodes=True; nt=m.node_tree; t=nt.nodes.new('ShaderNodeTexImage'); t.image=im; nt.links.new(t.outputs['Color'],nt.nodes['Principled BSDF'].inputs['Base Color']); nt.nodes.active=t; return m
me.materials.append(vl('truoc',F)); me.materials.append(vl('sau',B)); uv=me.uv_layers.new(name='UVMap'); H_,W_=F[1].shape
for p in me.polygons:
    p.use_smooth=False; tr=p.normal.y<=.15; p.material_index=0 if tr else 1; x0,x1,y0,y1=(F if tr else B)[2]
    for l in p.loop_indices:
        c=me.vertices[me.loops[l].vertex_index].co; u=(c.x-lo[0])/(hi[0]-lo[0]); u=u if tr else 1-u; uv.data[l].uv=((x0+u*(x1-x0))/W_,1-(y0+(hi[2]-c.z)/(hi[2]-lo[2])*(y1-y0))/H_)
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('tai/c/nam_ca_anh.blend'))
c=Vector((lo+hi)/2); H=hi[2]-lo[2]; sc=bpy.context.scene; k=bpy.data.cameras.new('c'); k.type='ORTHO'; k.ortho_scale=H*1.08; k.clip_end=100; cb=bpy.data.objects.new('c',k); sc.collection.objects.link(cb); sc.camera=cb; sc.world=bpy.data.worlds.new('w')
sc.render.engine='BLENDER_WORKBENCH'; sh=sc.display.shading; sh.light='STUDIO'; sh.color_type='TEXTURE'; sc.render.resolution_x=520; sc.render.resolution_y=620; sc.view_settings.view_transform='Standard'
for i,g in enumerate((0,35,180)):
    a=math.radians(g); d=Vector((math.sin(a),-math.cos(a),.05)); cb.location=c+d*H*4; cb.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler(); sc.render.filepath=f'{S}/cb_{i}.png'; bpy.ops.render.render(write_still=True)
