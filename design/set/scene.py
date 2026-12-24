"""HQ5.LK.1: one photographic set for every picture of the look. The light, the camera angle and the paper are fixed here, once.
Usage: python scene.py <shot> <dark|warm> <pages dir> <out.png> <width> <samples> [threads]
Shots: hero, heroTall, glass (cut-out with its own shadow), review, edge, brief, ground, plain. Made in Blender (Cycles). No image model, no photograph, no place."""
import bpy, sys, math, os
from mathutils import Vector
shot, tone, pages, out, W, samples = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4], int(sys.argv[5]), int(sys.argv[6]); thr = int(sys.argv[7]) if len(sys.argv) > 7 else 12
TILT = math.radians(24); DIST = 30.0   # the one camera angle: 24 degrees off straight down, from far away, so lines stay parallel
FRAME = {'hero': (14.6, 1.92), 'heroTall': (6.0, .84), 'glass': (7.0, 1.0), 'review': (6.9, 1.0), 'edge': (13.6, 1.75), 'brief': (7.2, 1.0), 'ground': (12.0, 1.4), 'plain': (9.0, 1.9)}[shot]
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; c = sc.cycles; c.device = 'CPU'; c.samples = samples; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 8; c.transmission_bounces = 8
sc.render.threads_mode = 'FIXED'; sc.render.threads = thr; sc.render.resolution_x = W; sc.render.resolution_y = round(W / FRAME[1]); sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'
def lin(h):
    h = h.lstrip('#'); f = lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
    return tuple(f(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4)) + (1,)
def mat(name, rough=.5, **k):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = rough
    for a, v in k.items(): b.inputs[a.replace('_', ' ')].default_value = v
    return m, m.node_tree, b
def ground():
    bpy.ops.mesh.primitive_plane_add(size=80); o = bpy.context.object; lo, hi, rough, bump = (('#1b2127', '#232a31', .82, .05) if tone == 'dark' else ('#cdbfab', '#d9ccb9', .9, .05))
    m, t, b = mat('ground', rough); N, L = t.nodes, t.links; b.inputs['Specular IOR Level'].default_value = .25
    tc = N.new('ShaderNodeTexCoord'); big = N.new('ShaderNodeTexNoise'); big.inputs['Scale'].default_value = .5; big.inputs['Detail'].default_value = 5; L.new(tc.outputs['Object'], big.inputs['Vector'])
    r = N.new('ShaderNodeValToRGB'); e = r.color_ramp.elements; e[0].position = .3; e[0].color = lin(lo); e[1].position = .7; e[1].color = lin(hi); L.new(big.outputs['Fac'], r.inputs['Fac']); L.new(r.outputs[0], b.inputs['Base Color'])
    fine = N.new('ShaderNodeTexNoise'); fine.inputs['Scale'].default_value = 26; fine.inputs['Detail'].default_value = 6; fine.inputs['Roughness'].default_value = .75; L.new(tc.outputs['Object'], fine.inputs['Vector'])
    bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .35; bp.inputs['Distance'].default_value = bump; L.new(fine.outputs['Fac'], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal']); o.data.materials.append(m); return o
def paper(tex, x, y, z, deg, w=3.6, lift=.12):
    """A sheet of letter paper that does not lie dead flat: one corner lifts, the page bows a little."""
    H = w * 1100 / 850; n = 48; V = []; F = []
    for j in range(n + 1):
        for i in range(n + 1): u, v = i / n, j / n; V.append(((u - .5) * w, (v - .5) * H, lift * (max(0, u - .6) / .4) ** 2 * (max(0, .5 - v) / .5) ** 1.5 * 2 + .035 * math.sin(math.pi * u) * math.sin(math.pi * v) + .02 * max(0, (v - .85) / .15) ** 2))
    for j in range(n):
        for i in range(n): a = j * (n + 1) + i; F.append((a, a + 1, a + n + 2, a + n + 1))
    me = bpy.data.meshes.new('p'); me.from_pydata(V, [], F); uv = me.uv_layers.new()
    for l in me.loops: k = l.vertex_index; uv.data[l.index].uv = ((k % (n + 1)) / n, (k // (n + 1)) / n)
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new('p', me); sc.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = (0, 0, math.radians(deg)); m, t, b = mat('paper', .85, Base_Color=lin('#fdfcf8')); b.inputs['Specular IOR Level'].default_value = .2; N, L = t.nodes, t.links
    if tex: im = N.new('ShaderNodeTexImage'); im.image = bpy.data.images.load(os.path.abspath(os.path.join(pages, tex + '.png'))); im.interpolation = 'Cubic'; im.extension = 'EXTEND'; L.new(im.outputs[0], b.inputs['Base Color'])
    g = N.new('ShaderNodeTexNoise'); g.inputs['Scale'].default_value = 60; g.inputs['Detail'].default_value = 5; tc = N.new('ShaderNodeTexCoord'); L.new(tc.outputs['Object'], g.inputs['Vector']); bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .12; bp.inputs['Distance'].default_value = .01; L.new(g.outputs['Fac'], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    o.data.materials.append(m); return o   # one thin sheet: given a thickness, its edge shades like a cushion
def cyl(r, ln, m, loc, rot, r2=None, bev=.02):
    bpy.ops.mesh.primitive_cone_add(vertices=96, radius1=r, radius2=r if r2 is None else r2, depth=ln); o = bpy.context.object; o.location = loc; o.rotation_euler = rot; o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth = True
    if bev: d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = 5
    return o
def glass(x, y, R=1.0, lens=True, deg=-48):
    """The magnifier: thin steel rim, black handle. With lens=False the ring is empty, because the page draws the enlarged part."""
    z = .7 if lens else .17; rim, _, _ = mat('rim', .22, Base_Color=lin('#23262b'), Metallic=.85); steel, _, _ = mat('steel', .25, Base_Color=lin('#a5a8ad'), Metallic=1.0); hd, _, _ = mat('handle', .38, Base_Color=lin('#131416')); hd.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value = .5
    P = Vector((x, y, z)); bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=.07, major_segments=160, minor_segments=24); o = bpy.context.object; o.location = P; o.scale = (1, 1, 1.5); o.data.materials.append(rim)
    for p in o.data.polygons: p.use_smooth = True
    if lens:
        g, _, _ = mat('glass', 0, Base_Color=(1, 1, 1, 1), Transmission_Weight=1.0, IOR=1.5); Rc = 2.5; N1, N2 = 60, 160; ch = lambda q: math.sqrt(Rc * Rc - q * q) - math.sqrt(Rc * Rc - R * R); V = []; F = []   # a true lens: two shallow spherical caps
        for sg in (1, -1):
            b0 = len(V)
            for a_ in range(N1 + 1):
                for c_ in range(N2): q = R * a_ / N1; th = 2 * math.pi * c_ / N2; V.append((q * math.cos(th), q * math.sin(th), sg * ch(q)))
            for a_ in range(N1):
                for c_ in range(N2): i0 = b0 + a_ * N2 + c_; i1 = b0 + a_ * N2 + (c_ + 1) % N2; f = (i0, i0 + N2, i1 + N2, i1); F.append(f if sg > 0 else f[::-1])
        me = bpy.data.meshes.new('lens'); me.from_pydata(V, [], F); o = bpy.data.objects.new('lens', me); sc.collection.objects.link(o); o.location = P; o.data.materials.append(g); wd_ = o.modifiers.new('w', 'WELD'); wd_.merge_threshold = 1e-5
        for p in me.polygons: p.use_smooth = True
        o.visible_shadow = False
    a = math.radians(deg); d = Vector((math.cos(a), math.sin(a), -.1)).normalized(); rot = d.to_track_quat('Z', 'Y').to_euler(); cyl(.075, .34, steel, P + d * (R + .2), rot, bev=.01); cyl(.12, 1.75, hd, P + d * (R + 1.2), rot, .15, .05)
def pencil(x, y, z, deg):
    co, _, _ = mat('co', .42, Base_Color=lin('#ff6a45')); wd, _, _ = mat('wd', .75, Base_Color=lin('#dcbd94')); bk, _, _ = mat('bk', .45, Base_Color=lin('#1d1c1a')); a = math.radians(deg); d = Vector((math.cos(a), math.sin(a), 0)); rot = (0, math.pi / 2, a); P = Vector((x, y, z))
    cyl(.085, 3.1, co, P, rot, bev=.012); cyl(.085, .3, wd, P + d * 1.7, rot, .022, 0); cyl(.022, .07, bk, P + d * 1.88, rot, .003, 0); cyl(.088, .2, bk, P - d * 1.6, rot, bev=.01)
def area(loc, sx, power, col, tgt=(0, 0, 0)):
    l = bpy.data.lights.new('a', 'AREA'); l.size = sx; l.energy = power; l.color = col; o = bpy.data.objects.new('a', l); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
# The one light: a warm window high on the left, a weak cool fill from the right. The set is centred under it in every shot.
k = 1.0 if tone == 'dark' else .97
area((-26, 18, 22), 7, 21500 * k, (1, .965, .92)); area((16, -12, 18), 14, 900 * k, (.88, .93, 1)); w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (.9, .93, 1, 1); bg.inputs[1].default_value = .2 * k
if shot == 'glass': sc.render.film_transparent = True; g = ground(); g.is_shadow_catcher = True; glass(0, 0, 1.0, False); sc.render.image_settings.color_mode = 'RGBA'
else: ground()
if shot == 'hero': paper('adv', -1.4, .02, .04, -1.8, 3.3, .1); paper('web', -4.72, -.1, .05, 1.4, 3.3, .03)
if shot == 'heroTall': paper('webp', -.35, .25, .04, 1.6, 4.9, 0); paper('advp', .42, -2.45, .16, -1.8, 4.7, .1)
if shot == 'review': paper(None, .42, .22, .03, -9, 4.5, 0); paper('review', -.1, .05, .12, 3, 4.5); glass(1.02, -.42, .95)
if shot == 'edge': paper('log', 4.92, -.2, .04, -3, 3.05, .08); paper('site', 1.6, -.02, .13, 1.8, 3.95, 0); pencil(4.3, -2.7, .1, 8)
if shot == 'brief': paper(None, -.3, .2, .03, 6, 4.4, 0); paper('brief', 0, 0, .12, -3, 4.4); pencil(2.75, -.5, .1, 72)
if shot == 'plain':
    cov, _, _ = mat('cov', .8, Base_Color=lin('#24507e')); pg, _, _ = mat('pg', .9, Base_Color=lin('#f3efe6'))
    for z, m, s in ((.16, pg, 3.05), (.33, cov, 3.15)):
        bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.object; o.scale = (s, s * 1.35, .3 if m is pg else .05); o.location = (-1.6, .1, z); o.rotation_euler = (0, 0, math.radians(14)); o.data.materials.append(m); d = o.modifiers.new('b', 'BEVEL'); d.width = .02; d.segments = 3
    pencil(1.9, .1, .1, 66)
cd = bpy.data.cameras.new('c'); cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); cam.location = (0, -math.sin(TILT) * DIST, math.cos(TILT) * DIST); cam.rotation_euler = (TILT, 0, 0); cd.sensor_width = 36; cd.sensor_fit = 'HORIZONTAL'; cd.lens = 36 * DIST / FRAME[0]; sc.camera = cam
sc.render.image_settings.file_format = 'PNG'; sc.render.filepath = os.path.abspath(out); bpy.ops.render.render(write_still=True)
