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
ground={'lens':TOM,'bubbles':BLU,'marker':lin('#eeeee8')}.get(kind,BLU)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,.93,.89,1); w.node_tree.nodes['Background'].inputs[1].default_value=.55
bpy.ops.mesh.primitive_plane_add(size=80); fl=put(bpy.context.object,mat('floor',ground,.8),smooth=False)
if kind not in ('lens','marker'): sc.render.film_transparent=True; fl.is_shadow_catcher=True; sc.render.image_settings.color_mode='RGBA'
import os
F=os.environ['LOOK_FONTS']; font=bpy.data.fonts.load(F+('/Arc650.ttf' if kind=='marker' else '/Gab700.ttf'))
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
    wide=len(sys.argv)>7 and sys.argv[7]=='wide'
    ink=mat('ink',OX,.6); line=mat('line',lin('#e3cfc6'),.7); acc=mat('acc',TOM,.5); paper=mat('disc',PAP,.6)
    page(-1.75,.1,.05,.08,'We are a\nfee-only firm.',ink,line,acc); page(2.35,-.35,.10,-.09,'Form ADV\nItem 5.E:\ncommissions',ink,line,acc)
    R=1.95; rz=-.86; L=Vector((-1.75,.75,1.0)); rim=mat('rim',OX,.22,coat=1); g=mat('glass',(1,1,1,1),0,1,ior=1.12)
    bpy.ops.mesh.primitive_circle_add(radius=R,vertices=160,fill_type='NGON'); put(bpy.context.object,paper,(L.x,L.y,.90),smooth=False)
    t=text('We are a\nfee-only firm.',.64,ink,(L.x,L.y+.16,.905),.08); t.data.align_x='CENTER'
    for i,wd in enumerate([2.6,2.0]): box(wd,.1,.004,line,(L.x+.05,L.y-1.05-i*.38,.905),(0,0,.08),0)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=160,ring_count=96); o=bpy.context.object; o.scale=(R,R,.09); bpy.ops.object.transform_apply(scale=True); put(o,g,L+Vector((0,0,.05)))
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=.17,major_segments=160,minor_segments=40); put(bpy.context.object,rim,L)
    d=Vector((math.cos(rz),math.sin(rz),0)); bpy.ops.mesh.primitive_cylinder_add(radius=.21,depth=2.3,vertices=64); put(bpy.context.object,rim,L+d*(R+1.25),(0,math.pi/2,rz),.12)
    light((-9.5,8.5,8),3.6,980); light((7,3,6),2.5,200,(1,.85,.78)); light((0,-8,7),5,90)
    x=-2.75 if wide else .25; cam((x,-5.6,10.9),(x,-.35,.1),32 if wide else 41,9,(-1.7,.6,.9))
if kind=='marker':
    ink=mat('ink',lin('#17160f'),.65); line=mat('line',lin('#d9d8cf'),.7); yel=mat('yel',lin('#ffe22e'),.55); blk=mat('blk',lin('#17160f'),.28,coat=.8); pap=mat('pp',lin('#ffffff'),.6)
    PAP=lin('#ffffff')
    def sheet(cx,cy,z,rz,rows):
        M=lambda x,y,dz:(cx+x*math.cos(rz)-y*math.sin(rz),cy+x*math.sin(rz)+y*math.cos(rz),z+dz)
        box(5.2,6.8,.03,pap,M(0,0,0),(0,0,rz),.01); y=2.65
        for s_,sz,hl in rows:
            if isinstance(s_,str):
                if hl: box(hl,sz*1.12,.004,yel,M(-2.1+hl/2-.08,y+sz*.32,.018),(0,0,rz+.006),0)
                text(s_,sz,ink,M(-2.1,y,.023),rz); y-=sz*1.75
            else:
                for wd in s_: box(wd,.075,.004,line,M(-2.1+wd/2,y,.018),(0,0,rz),0); y-=.24
                y-=.32
    sheet(-2.4,.2,.05,.10,[('Sample Adviser LLC',.26,0),([4.1,3.8,4.2,2.5],0,0),('We are a fee-only firm.',.40,4.35),([4.0,4.2,3.1],0,0),('Named a top adviser in 2023.',.33,4.42),([4.1,3.7,4.0,2.0],0,0)])
    sheet(3.0,-.5,.10,-.08,[('Form ADV, Part 1A',.26,0),([3.9,4.2,2.8],0,0),('Item 5.E',.40,0),('Commissions',.40,2.35),([4.1,3.6,4.2],0,0),([4.0,3.9,2.4],0,0)])
    a=-.95; c0=Vector((.55,-1.75,.42)); dv=Vector((math.cos(a),math.sin(a),0))
    def cyl(r1,r2,ln,m,off,bev=.03):
        bpy.ops.mesh.primitive_cone_add(vertices=96,radius1=r1,radius2=r2,depth=ln); put(bpy.context.object,m,c0+dv*off,(0,math.pi/2,a),bev)
    cyl(.34,.34,2.3,yel,1.5); cyl(.35,.35,1.0,blk,3.1,.08); cyl(.2,.33,.42,blk,.18); cyl(.1,.16,.34,yel,-.18,.02)
    light((-8,8,8),3.2,900); light((8,2,6),2.5,260); light((0,-9,7),5,140)
    cam((.55,-6.4,10.2),(.55,-.55,.1),36,7,(-.2,-.3,.2))
if kind in ('peers','change'):
    ink=mat('ink',OX,.6); line=mat('line',lin('#e3cfc6'),.7); sun=mat('sun',lin('#ffc94d'),.4,coat=.4)
    def stand(x,y,m,rows,rz=0,hd=None,hl=None):
        box(1.75 if kind=='peers' else 3.1,.09,2.35 if kind=='peers' else 3.7,m,(x,y,1.22 if kind=='peers' else 1.9),(math.radians(-7),0,rz),.04)
        W=1.75 if kind=='peers' else 3.1; H=2.35 if kind=='peers' else 3.7; c=Vector((x,y,1.22 if kind=='peers' else 1.9)); up=Vector((0,math.sin(math.radians(7)),math.cos(math.radians(7)))); n=Vector((0,-math.cos(math.radians(7)),math.sin(math.radians(7))))
        def at(u,v,d=.055): return c+Vector((u,0,0))+up*v+n*d
        v=H/2-.35
        if hd:
            t=text(hd[0],.27,ink,at(-W/2+.28,v-.1),0); t.rotation_euler=(math.pi/2-math.radians(7),0,0); v-=.75
            if hl: box(W-.56,.012,.52,sun,at(0,v-.02,.05),(math.radians(-7),0,0),0)
            for ln in hd[1:]:
                t=text(ln,.36,ink,at(-W/2+.32,v-.13,.062),0); t.rotation_euler=(math.pi/2-math.radians(7),0,0); v-=.5
            v-=.25
        for wd in rows:
            box(wd*W,.012,.075 if kind=='peers' else .1,line if m is not sun else ink,at(-W/2+.22+wd*W/2,v,.05),(math.radians(-7),0,0),0); v-=.25 if kind=='peers' else .3
    p_=mat('p',PAP,.5)
    if kind=='peers':
        for i,x in enumerate([-4.3,-2.15,0,2.15,4.3]): stand(x,-.75 if i==2 else .35,sun if i==2 else p_,[.4,.72,.6,.72,.5,.68,.3])
        light((-6,-7,8),4,520,tgt=(0,0,1)); light((6,-3,5),2.5,220,(1,.9,.85),(0,0,1)); light((0,6,5),4,240,tgt=(0,0,1)); cam((1.6,-15.2,5.2),(0,-.1,1.12),50)
    else:
        stand(-1.95,.55,p_,[.7,.62,.72,.4],0,['November 4','Fee-only firm']); stand(1.75,-.45,p_,[.7,.62,.72,.4],0,['December 2','Fee-based firm'],True)
        light((-6,-7,8),4,520,tgt=(0,0,1.8)); light((6,-3,5),2.5,220,(1,.9,.85),(0,0,1.8)); light((0,6,5),4,240,tgt=(0,0,1.8)); cam((2.2,-14.5,4.6),(0,0,1.8),50)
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
    cam((2.6,-13.6,3.9),(-.05,0,2.0),52)
sc.render.filepath=out; sc.render.image_settings.file_format='PNG'; bpy.ops.render.render(write_still=True)
