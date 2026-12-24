"""GTM8.D.5: a printed Tiqsi page on fitted stone. Usage: python render-print.py <review|brief> <page.png> <out.png> <size> <samples> <threads> <stone photo>
The page is a picture of real sample text (review: the Simple Review sample; brief: Lesson 1's brief). No image model."""
import bpy, sys, math
from mathutils import Vector
kind, tex, out, size, samples, thr = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5]), int(sys.argv[6])
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
sc.render.engine = 'CYCLES'; c = sc.cycles; c.device = 'CPU'; c.samples = samples; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 10; c.transmission_bounces = 8
sc.render.threads_mode = 'FIXED'; sc.render.threads = thr; sc.render.resolution_x = sc.render.resolution_y = size; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = .6
def lin(h):
    h = h.lstrip('#'); f = lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
    return tuple(f(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4)) + (1,)
def principled(name, rough=.5, **k):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = rough
    for a, v in k.items(): b.inputs[a.replace('_', ' ')].default_value = v
    return m, m.node_tree, b
def ground(photo, turn):
    """The real wall, laid flat: colour and relief from the site's own photograph of Sacsayhuaman, plus fine procedural grain."""
    bpy.ops.mesh.primitive_plane_add(size=1); o = bpy.context.object; o.scale = (12.6, 14, 1); o.rotation_euler = (0, 0, turn); o.location = (.3, .9, 0)
    m, t, b = principled('wall', .93); N = t.nodes; L = t.links; im = N.new('ShaderNodeTexImage'); im.image = bpy.data.images.load(photo); im.interpolation = 'Cubic'
    tc = N.new('ShaderNodeTexCoord'); gr = N.new('ShaderNodeTexNoise'); gr.inputs['Scale'].default_value = 150; gr.inputs['Detail'].default_value = 8; gr.inputs['Roughness'].default_value = .7; L.new(tc.outputs['UV'], gr.inputs['Vector'])
    k = N.new('ShaderNodeValToRGB'); q = k.color_ramp.elements; q[0].position = .33; q[0].color = (.62, .61, .59, 1); q[1].position = .66; q[1].color = (1.2, 1.18, 1.14, 1); L.new(gr.outputs['Fac'], k.inputs['Fac'])
    mx = N.new('ShaderNodeMixRGB'); mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = .75; L.new(im.outputs[0], mx.inputs[1]); L.new(k.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], b.inputs['Base Color'])
    b1 = N.new('ShaderNodeBump'); b1.inputs['Strength'].default_value = .45; b1.inputs['Distance'].default_value = .2; L.new(im.outputs[0], b1.inputs['Height'])
    b2 = N.new('ShaderNodeBump'); b2.inputs['Strength'].default_value = .75; b2.inputs['Distance'].default_value = .045; L.new(gr.outputs['Fac'], b2.inputs['Height']); L.new(b1.outputs[0], b2.inputs['Normal']); L.new(b2.outputs[0], b.inputs['Normal']); o.data.materials.append(m)
ground(sys.argv[7], 0 if kind == 'review' else math.pi)
def sheet(x, y, z, rz, image=None, curl=.16):
    W, H, n = 4.2, 5.88, 40; me = bpy.data.meshes.new('pg'); V = []; F = []
    for j in range(n + 1):
        for i in range(n + 1):
            u, v = i / n, j / n; V.append(((u - .5) * W, (v - .5) * H, curl * max(0, (u - .72) / .28) ** 2 * max(0, 1 - v * 1.4) * 2.2 + .02 * math.sin(v * 5 + u * 2)))
    for j in range(n):
        for i in range(n): a = j * (n + 1) + i; F.append((a, a + 1, a + n + 2, a + n + 1))
    me.from_pydata(V, [], F); uv = me.uv_layers.new()
    for l in me.loops: k = l.vertex_index; uv.data[l.index].uv = ((k % (n + 1)) / n, (k // (n + 1)) / n)
    o = bpy.data.objects.new('pg', me); sc.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = (0, 0, rz)
    for p in me.polygons: p.use_smooth = True
    m, t, b = principled('paper', .75, Base_Color=lin('#fbf9f3'))
    if image: im = t.nodes.new('ShaderNodeTexImage'); im.image = bpy.data.images.load(image); im.interpolation = 'Cubic'; t.links.new(im.outputs[0], b.inputs['Base Color'])
    o.data.materials.append(m); d = o.modifiers.new('t', 'SOLIDIFY'); d.thickness = .012; return o
def cyl(r, ln, m, loc, rot, r2=None, bev=.03):
    bpy.ops.mesh.primitive_cone_add(vertices=96, radius1=r, radius2=r if r2 is None else r2, depth=ln); o = bpy.context.object; o.location = loc; o.rotation_euler = rot; o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth = True
    if bev: d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = 6
    return o
def light(loc, size_, power, col, tgt=(0, 0, 0)):
    l = bpy.data.lights.new('a', 'AREA'); l.size = size_; l.energy = power; l.color = col; o = bpy.data.objects.new('a', l); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = lin('#7ba6d6'); bg.inputs[1].default_value = .55
light((-9, 6.5, 6.5), 1.6, 2300, (1, .9, .76)); light((6, -5, 9), 6, 160, (.82, .9, 1))
if kind == 'review':
    sheet(.35, .25, .06, -.20); sheet(0, 0, .13, -.07, tex)
    rim, _, _ = principled('rim', .25, Base_Color=lin('#1c1e22'), Coat_Weight=1.0); br, _, _ = principled('br', .28, Base_Color=lin('#8d9096'), Metallic=1.0)
    g, _, _ = principled('glass', 0, Base_Color=(1, 1, 1, 1), Transmission_Weight=1.0, IOR=1.3); R = 1.12; L = Vector((1.35, -.95, .62)); a = -.95
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1, segments=128, ring_count=64); o = bpy.context.object; o.scale = (R, R, .13); o.location = L; o.data.materials.append(g)
    for p in o.data.polygons: p.use_smooth = True
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=.1, major_segments=128, minor_segments=32); bpy.context.object.location = L; bpy.context.object.data.materials.append(rim)
    d = Vector((math.cos(a), math.sin(a), -.17)).normalized(); rot = d.to_track_quat('Z', 'Y').to_euler(); cyl(.1, .3, br, L + d * (R + .2), rot, bev=.01); cyl(.17, 2.1, rim, L + d * (R + 1.35), rot, .14, .06)
    loc, tgt, mm, foc = (-1.2, -6.6, 7.6), (.3, .1, 0), 52, (0, .7, .15)
else:
    sheet(0, 0, .09, .10, tex)
    co, _, _ = principled('co', .35, Base_Color=lin('#ff6a45'), Coat_Weight=.6); wd, _, _ = principled('wd', .7, Base_Color=lin('#e2c39a')); bk, _, _ = principled('bk', .4, Base_Color=lin('#1d1c1a')); a = 1.15; c0 = Vector((2.55, -.7, .24)); d = Vector((math.cos(a), math.sin(a), 0)); rot = (0, math.pi / 2, a)
    cyl(.13, 3.6, co, c0, rot, bev=.015); cyl(.13, .42, wd, c0 + d * 2.01, rot, .035, 0); cyl(.035, .1, bk, c0 + d * 2.26, rot, .004, 0); cyl(.135, .3, bk, c0 - d * 1.9, rot)
    loc, tgt, mm, foc = (1.4, -6.5, 7.8), (.25, .15, 0), 52, (0, .6, .12)
k = bpy.data.cameras.new('c'); k.lens = mm; o = bpy.data.objects.new('c', k); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); sc.camera = o; k.dof.use_dof = True; k.dof.aperture_fstop = 4.5; k.dof.focus_distance = (Vector(foc) - Vector(loc)).length
sc.render.image_settings.file_format = 'PNG'; sc.render.filepath = out; bpy.ops.render.render(write_still=True)
