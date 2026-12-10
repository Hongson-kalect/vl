"""blender -b -P xem.py -- vào.glb ra_prefix : chụp 4 góc (trước, 3/4, bên, sau) bằng Workbench."""
import bpy, sys, math
from mathutils import Vector
a = sys.argv[sys.argv.index('--') + 1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=a[0])
ms = [o for o in bpy.context.scene.objects if o.type == 'MESH']
pts = [o.matrix_world @ Vector(c) for o in ms for c in o.bound_box]
lo = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts))); hi = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
print('BBOX', tuple(round(v, 3) for v in lo), tuple(round(v, 3) for v in hi))
c = (lo + hi) / 2; h = max(hi - lo)
sc = bpy.context.scene; sc.render.engine = 'BLENDER_WORKBENCH'; sc.render.resolution_x = 400; sc.render.resolution_y = 560
sc.display.shading.light = 'STUDIO'; sc.display.shading.color_type = 'MATERIAL' if any(o.data.materials for o in ms) else 'SINGLE'
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = h * 1.15
for i, g in enumerate([0, 45, 90, 180]):
    t = math.radians(g); d = h * 3
    cam.location = c + Vector((math.sin(t) * d, -math.cos(t) * d, 0)); cam.rotation_euler = (math.pi / 2, 0, t)
    sc.render.filepath = f'{a[1]}_{i}.png'; bpy.ops.render.render(write_still=True)
