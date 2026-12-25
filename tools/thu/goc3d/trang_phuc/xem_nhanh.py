"""blender -b x.blend -P xem_nhanh.py -- ra.jpg [ten,ten]: 4 góc, Cycles ít mẫu, xem dáng khi đang may"""
import bpy, sys, math, os, numpy as np
RA, *k = sys.argv[sys.argv.index('--') + 1:]; S = bpy.context.scene; loc = k[0].split(',') if k else None
MAU = dict(giay=(.03, .025, .02), quan=(.10, .10, .11), ao=(.09, .13, .22), ta=(.09, .13, .22), dai=(.03, .025, .025), nep=(.05, .06, .09), lot=(.7, .66, .58), bao=(.09, .05, .03), duoi=(.03, .025, .025), nut=(.03, .025, .025), vsau=(.09, .13, .22), vtruoc=(.09, .13, .22))
for o in bpy.data.objects:
    if o.type != 'MESH': continue
    n = o.name; o.modifiers.clear() if not n.startswith('than') else 0
    if n.startswith('than'): continue
    b = n.replace('_min', '').split('.')[0].rstrip('01'); o.hide_render = not n.endswith('_min') or bool(loc and b not in loc); o.data.materials.clear(); m = bpy.data.materials.new(n); m.use_nodes = True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*MAU.get(b, (.3, .3, .3)), 1); m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = .85; o.data.materials.append(m); [setattr(p, 'use_smooth', True) for p in o.data.polygons]
S.render.engine = 'CYCLES'; S.cycles.samples = 20; S.cycles.use_denoising = True; S.render.resolution_x, S.render.resolution_y = 480, 860; S.view_settings.view_transform = 'Standard'
try:
    p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'OPTIX'; p.get_devices(); [setattr(d, 'use', True) for d in p.devices]; S.cycles.device = 'GPU'
except Exception as e: print(e)
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.75, .74, .7, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .7
l = bpy.data.lights.new('l', 'AREA'); l.energy = 130; l.size = 1.2; lo = bpy.data.objects.new('l', l); S.collection.objects.link(lo)
c = bpy.data.cameras.new('c'); c.lens = 85; co = bpy.data.objects.new('c', c); S.collection.objects.link(co); S.camera = co; from mathutils import Vector
A = []
for i, g in enumerate((0, 40, 90, 180)):
    r = math.radians(g); d = Vector((math.sin(r), -math.cos(r), 0)); co.location = d * 4.9 + Vector((0, 0, 1.0)); co.rotation_euler = (Vector((0, 0, .88)) - co.location).to_track_quat('-Z', 'Y').to_euler(); lr = r + .7; lo.location = Vector((math.sin(lr) * 2.6, -math.cos(lr) * 2.6, 2.9)); lo.rotation_euler = (Vector((0, 0, .9)) - lo.location).to_track_quat('-Z', 'Y').to_euler()
    f = os.path.abspath(RA) + f'.{i}.png'; S.render.filepath = f; bpy.ops.render.render(write_still=True); im = bpy.data.images.load(f); A.append(np.array(im.pixels[:], np.float32).reshape(860, 480, 4)); os.remove(f)
B = np.concatenate(A, 1); im = bpy.data.images.new('b', B.shape[1], B.shape[0]); im.pixels.foreach_set(B.ravel()); im.filepath_raw = os.path.abspath(RA); im.file_format = 'JPEG'; im.save()
