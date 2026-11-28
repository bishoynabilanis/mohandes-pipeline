# Tiny Blender test scene: a spinning cube, 72 frames (3 seconds at 24 fps).
# Run: blender -b -P blender/test_scene.py
import os
import bpy

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 8
scene.render.resolution_x = 480
scene.render.resolution_y = 270
scene.render.fps = 24
scene.frame_start = 1
scene.frame_end = 72
scene.render.image_settings.file_format = "PNG"
OUT = os.path.join(os.getcwd(), "blender", "out")
os.makedirs(OUT, exist_ok=True)
scene.render.filepath = os.path.join(OUT, "frame_")

bpy.ops.mesh.primitive_cube_add(size=2, location=(0, 0, 0))
cube = bpy.context.active_object
cube.rotation_euler = (0.0, 0.0, 0.0)
cube.keyframe_insert(data_path="rotation_euler", frame=1)
cube.rotation_euler = (0.0, 0.0, 6.2831853)
cube.keyframe_insert(data_path="rotation_euler", frame=72)
for fc in cube.animation_data.action.fcurves:
    for kp in fc.keyframe_points:
        kp.interpolation = "LINEAR"

bpy.ops.object.light_add(type="SUN", location=(4, -4, 6))
bpy.context.active_object.data.energy = 4.0

bpy.ops.object.camera_add(location=(5, -5, 4), rotation=(1.0, 0.0, 0.8))
scene.camera = bpy.context.active_object

bpy.ops.render.render(animation=True)
print("RENDER_DONE frames", scene.frame_end - scene.frame_start + 1)
