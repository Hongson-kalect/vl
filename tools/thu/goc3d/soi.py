"""blender -b --factory-startup -P soi.py -- vào(.fbx/.glb) ra_prefix : in số liệu lưới + chụp 4 góc."""
import bpy, sys, math
from mathutils import Vector
a = sys.argv[sys.argv.index('--') + 1:]; bpy.ops.wm.read_factory_settings(use_empty=True)
(bpy.ops.import_scene.fbx if a[0].endswith('fbx') else bpy.ops.import_scene.gltf)(filepath=a[0])
ms = [o for o in bpy.context.scene.objects if o.type == 'MESH']; P = []
for o in ms:
    P += [o.matrix_world @ v.co for v in o.data.vertices]; from collections import Counter
    print('LUOI', o.name, len(o.data.vertices), len(o.data.polygons), Counter(len(p.vertices) for p in o.data.polygons), 'uv', len(o.data.uv_layers), 'mat', len(o.data.materials))
lo = Vector([min(p[i] for p in P) for i in range(3)]); hi = Vector([max(p[i] for p in P) for i in range(3)]); print('KHUNG', lo[:], hi[:])
c = (lo + hi) / 2; h = max(hi - lo); sc = bpy.context.scene; sc.render.engine = 'BLENDER_WORKBENCH'; sc.render.resolution_x = 500; sc.render.resolution_y = 600; sc.display.shading.light = 'STUDIO'; sc.display.shading.show_cavity = True
sc.display.shading.color_type = 'TEXTURE' if a[0].endswith('glb') else 'SINGLE'
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = h * 1.08
for i, g in enumerate([0, 40, 90, 180]):
    t = math.radians(g); cam.location = c + Vector((math.sin(t), -math.cos(t), 0)) * h * 3; cam.rotation_euler = (math.pi / 2, 0, t); sc.render.filepath = f'{a[1]}_{i}.png'; bpy.ops.render.render(write_still=True)
