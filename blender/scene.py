# Blender 5.x headless: worn drive coupling scene. Run: blender -b -P scene.py -- out_dir
import bpy, math, sys
out = sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else '/tmp/out'
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 24
sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = 1280, 720
sc.render.fps = 24; sc.frame_start, sc.frame_end = 1, 288
def mat(name, rgb, rough=0.4, metal=0.0, alpha=1.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*rgb, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    b.inputs['Alpha'].default_value = alpha
    return m
def add(op, mname, rgb, **kw):
    op(**kw); o = bpy.context.object
    o.data.materials.append(mat(mname, rgb)); return o
floor = add(bpy.ops.mesh.primitive_plane_add, 'floor', (0.9, 0.55, 0.2), size=12)
base = add(bpy.ops.mesh.primitive_cylinder_add, 'base', (0.05, 0.2, 0.8), radius=1.0, depth=1.2, location=(0, 0, 0.6))
stub = add(bpy.ops.mesh.primitive_cylinder_add, 'stub', (0.7, 0.7, 0.75), radius=0.28, depth=0.2, vertices=8, location=(0, 0, 1.3))
oldc = add(bpy.ops.mesh.primitive_cylinder_add, 'worn', (0.55, 0.5, 0.45), radius=0.28, depth=0.2, vertices=24, location=(0, 0, 1.5))
newc = add(bpy.ops.mesh.primitive_cylinder_add, 'new', (1.0, 0.45, 0.05), radius=0.28, depth=0.2, vertices=8, location=(0, 0, 1.5))
newc.hide_render = True
jar = add(bpy.ops.mesh.primitive_cone_add, 'jar', (0.8, 0.9, 1.0), radius1=0.9, radius2=1.1, depth=2.2, location=(0, 0, 2.8))
jar.data.materials[0] = mat('glass', (0.8, 0.9, 1.0), 0.05, 0, 0.3); jar.data.materials[0].blend_method = 'BLEND' if hasattr(jar.data.materials[0], 'blend_method') else None
# lights + camera
bpy.ops.object.light_add(type='AREA', location=(3, -3, 5)); L = bpy.context.object; L.data.energy = 600; L.data.size = 4
bpy.ops.object.light_add(type='SUN', location=(0, 0, 8)); bpy.context.object.data.energy = 2
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs[0].default_value = (0.1, 0.3, 0.9, 1)
bpy.ops.object.camera_add(location=(0, -5.5, 2.4), rotation=(math.radians(78), 0, 0)); cam = bpy.context.object; sc.camera = cam
# animation by keyframes (no fcurve API access needed): jar lifts, coupling swapped
jar.location.z = 2.8; jar.keyframe_insert('location', frame=72)
jar.location.z = 4.6; jar.keyframe_insert('location', frame=120)
jar.location.z = 4.6; jar.keyframe_insert('location', frame=200)
jar.location.z = 2.8; jar.keyframe_insert('location', frame=240)
oldc.location.z = 1.5; oldc.keyframe_insert('location', frame=130)
oldc.location.z = 3.0; oldc.keyframe_insert('location', frame=170)
cam.location = (0, -5.5, 2.4); cam.keyframe_insert('location', frame=1)
cam.location = (0, -3.2, 2.2); cam.keyframe_insert('location', frame=100)
cam.location = (0, -5.5, 2.4); cam.keyframe_insert('location', frame=270)
sc.frame_set(1)
sc.render.image_settings.media_type = 'VIDEO' if hasattr(sc.render.image_settings, 'media_type') else sc.render.image_settings.media_type
sc.render.image_settings.file_format = 'FFMPEG'
sc.render.ffmpeg.format = 'MPEG4'; sc.render.ffmpeg.codec = 'H264'
sc.render.filepath = out + '/clip.mp4'
bpy.ops.render.render(animation=True)
