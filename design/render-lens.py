import bpy,sys,math
from mathutils import Vector
kind,W,H,S,out,thr=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5],int(sys.argv[6])
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; sc.render.engine='CYCLES'; c=sc.cycles; c.device='CPU'; c.samples=S; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'
c.max_bounces=14; c.transmission_bounces=12; c.caustics_refractive=True; c.blur_glossy=.6; sc.render.threads_mode='FIXED'; sc.render.threads=thr
sc.render.resolution_x=W; sc.render.resolution_y=H; sc.view_settings.view_transform='Standard'
def lin(h):
    h=h.lstrip('#'); f=lambda v:(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4); return tuple(f(int(h[i:i+2],16)/255) for i in (0,2,4))+(1,)
TOM,BLU,OX,PAP,COR=map(lin,('#ff4a26','#ffd8cb','#3a0a14','#fff8f3','#ff8a6b'))
def mat(name,col,rough=.35,trans=0,coat=0,ior=1.47,dens=None):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; b=n['Principled BSDF']; b.inputs['Base Color'].default_value=col; b.inputs['Roughness'].default_value=rough
    b.inputs['Transmission Weight'].default_value=trans; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.05; b.inputs['IOR'].default_value=ior
    if dens:
        v=n.new('ShaderNodeVolumeAbsorption'); v.inputs['Color'].default_value=dens[0]; v.inputs['Density'].default_value=dens[1]; m.node_tree.links.new(v.outputs[0],n['Material Output'].inputs['Volume'])
    return m
def put(o,m,loc=(0,0,0),rot=(0,0,0),bev=0,smooth=True):
    o.location=loc; o.rotation_euler=rot; o.data.materials.append(m)
    if bev:
        d=o.modifiers.new('b','BEVEL'); d.width=bev; d.segments=8
    if smooth: 
        for p in o.data.polygons: p.use_smooth=True
    return o
def box(sx,sy,sz,m,loc,rot=(0,0,0),bev=.1):
    bpy.ops.mesh.primitive_cube_add(size=1); o=bpy.context.object; o.scale=(sx,sy,sz); bpy.ops.object.transform_apply(scale=True); return put(o,m,loc,rot,bev)
def light(loc,size,power,col=(1,1,1),tgt=(0,0,0)):
    l=bpy.data.lights.new('a','AREA'); l.size=size; l.energy=power; l.color=col; o=bpy.data.objects.new('a',l); sc.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
def cam(loc,tgt,mm,f=None,focus=None):
    d=bpy.data.cameras.new('c'); d.lens=mm; o=bpy.data.objects.new('c',d); sc.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); sc.camera=o
    if f: d.dof.use_dof=True; d.dof.aperture_fstop=f; d.dof.focus_distance=(Vector(focus or tgt)-Vector(loc)).length
ground={'lens':TOM,'bubbles':BLU,'stack':TOM}[kind]
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,.93,.89,1); w.node_tree.nodes['Background'].inputs[1].default_value=.55
bpy.ops.mesh.primitive_plane_add(size=80); fl=put(bpy.context.object,mat('floor',ground,.8),smooth=False)
if kind!='lens': sc.render.film_transparent=True; fl.is_shadow_catcher=True; sc.render.image_settings.color_mode='RGBA'
font=bpy.data.fonts.load('C:/Windows/Fonts/arialbd.ttf')
def text(s,size,m,loc,rz):
    t=bpy.data.curves.new('t','FONT'); t.body=s; t.size=size; t.font=font; t.space_line=.95; o=bpy.data.objects.new('t',t); sc.collection.objects.link(o); o.data.materials.append(m); o.location=loc; o.rotation_euler=(0,0,rz); return o
def page(cx,cy,z,rz,head,tm,lm,accent):
    M=lambda x,y,dz:(cx+x*math.cos(rz)-y*math.sin(rz),cy+x*math.sin(rz)+y*math.cos(rz),z+dz)
    box(4.2,5.6,.035,mat('p',PAP,.6),M(0,0,0),(0,0,rz),.012)
    box(.75,.11,.004,accent,M(-1.3,2.3,.02),(0,0,rz),0)
    text(head,.56,tm,M(-1.68,1.45,.0195),rz)
    n=head.count('\n')+1; y=1.45-n*.53-.12
    for i,wd in enumerate([3.2,3.0,3.3,2.1,0,3.1,3.3,2.6]):
        if wd and y-i*.27>-2.6: box(wd,.075,.004,lm,M(-1.68+wd/2,y-i*.27,.02),(0,0,rz),0)
if kind=='lens':
    ink=mat('ink',OX,.6); line=mat('line',lin('#e3cfc6'),.7); acc=mat('acc',TOM,.5)
    page(-1.7,.1,.05,.10,'We are a\nfee-only firm.',ink,line,acc); page(2.15,-.45,.12,-.13,'Form ADV\nItem 5.E\nCommissions',ink,line,acc)
    g=mat('glass',(1,1,1,1),0,1,ior=1.52); rim=mat('rim',OX,.22,coat=1)
    R=1.95; L=Vector((float(sys.argv[9]),float(sys.argv[10]),1.0)); rx,rz=.0,-.72
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=160,ring_count=96); o=bpy.context.object; o.scale=(R,R,.2); bpy.ops.object.transform_apply(scale=True); put(o,g,L)
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=.17,major_segments=160,minor_segments=40); put(bpy.context.object,rim,L)
    d=Vector((math.cos(rz),math.sin(rz),0)); bpy.ops.mesh.primitive_cylinder_add(radius=.2,depth=2.5,vertices=64); put(bpy.context.object,rim,L+d*(R+1.35),(0,math.pi/2,rz),.12)
    light((-9.5,8.5,8),3.6,980); light((7,3,6),2.5,200,(1,.85,.78)); light((0,-8,7),5,90)
    off=float(sys.argv[7]) if len(sys.argv)>7 else -2.6
    cam((off,-5.6,10.6),(off,-.35,.1),float(sys.argv[8]) if len(sys.argv)>8 else 36,8,(-1.6,.6,.3))
if kind=='bubbles':
    def bub(x,y,z,wd,h,m,left,words,tm):
        box(wd,.6,h,m,(x,y,z),(0,0,0),.29); s=-1 if left else 1
        bpy.ops.mesh.primitive_cone_add(vertices=48,radius1=.3,radius2=.03,depth=.62); put(bpy.context.object,m,(x+s*(wd/2-.62),y,z-h/2-.12),(0,math.pi+s*-.45,0),0)
        t=text(words,.47,tm,(x-wd/2+.42,y-.315,z-.16),0); t.rotation_euler=(math.pi/2,0,0); t.data.extrude=.012
    wt=mat('wt',PAP,.5); ot=mat('ot',OX,.5)
    bub(-.75,.5,3.75,4.6,1.15,mat('a',OX,.2,coat=1),True,sys.argv[7] if len(sys.argv)>7 else 'An adviser near me?',wt)
    bub(.75,-.1,2.25,4.7,1.15,mat('g',lin('#ffb49e'),.04,1,ior=1.4,dens=(lin('#ff7a55'),.9)),False,sys.argv[8] if len(sys.argv)>8 else 'Here are three firms.',ot)
    bub(-1.25,-.7,.85,3.2,1.15,mat('w',TOM,.22,coat=1),True,sys.argv[9] if len(sys.argv)>9 else 'And yours?',wt)
    light((-6,-7,8),4,560,tgt=(0,0,2)); light((6,-3,5),2,220,(1,.9,.85),(0,0,2)); light((2,6,5),3,300,tgt=(0,0,2))
    cam((2.6,-11.5,3.6),(-.05,0,2.12),55)
if kind=='stack':
    cs=[mat('1',OX,.22,coat=1),mat('2',COR,.3,coat=.6),mat('3',PAP,.35,coat=.4),mat('4',(1,1,1,1),.02,1,ior=1.45,dens=(lin('#ffd36b'),.45)),mat('5',PAP,.35,coat=.4),mat('6',OX,.22,coat=1)]
    for i,m in enumerate(cs): box(3.9,3.0,.52,m,(0,0,.27+i*.545),(0,0,.12+i*.10),.13)
    light((-6,-5,9),4,620,tgt=(0,0,1.5)); light((6,-2,3),2,240,(1,.92,.86),(0,0,1.5)); light((0,7,4),3,420,tgt=(0,0,1.6))
    cam((6.2,-8.6,5.6),(0,0,1.55),52)
sc.render.filepath=out; sc.render.image_settings.file_format='PNG'; bpy.ops.render.render(write_still=True)
