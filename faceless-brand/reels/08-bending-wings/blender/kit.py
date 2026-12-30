"""Fælles byggesæt: materialer, former, fly med bøjelige vinger."""
import bpy,math,os,random
import numpy as np
from mathutils import Vector
from PIL import Image,ImageDraw,ImageFilter,ImageFont
from math import pi,sin,cos,radians as rd
HERE=os.path.dirname(os.path.abspath(__file__)); TMP=os.environ['W8']+'/tex'; os.makedirs(TMP,exist_ok=True)
RED=(.72,.045,.012); NAVY=(.012,.022,.063); YEL=(.88,.5,.03); WHITE=(.8,.8,.78)
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); return bpy.context.scene
def link(o,par=None):
    bpy.context.scene.collection.objects.link(o)
    if par: o.parent=par
    return o
def mat(name,col=(.8,.8,.8),rough=.4,metal=0,coat=0,emit=0,img=None,rimg=None,bump=0,trans=0,noise=None,sheen=0,sss=0):
    m=bpy.data.materials.new(name); n=m.node_tree; b=n.nodes.get('Principled BSDF'); I=b.inputs
    I['Base Color'].default_value=(*col,1); I['Roughness'].default_value=rough; I['Metallic'].default_value=metal; I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=.05; I['Transmission Weight'].default_value=trans; I['Sheen Weight'].default_value=sheen; I['Subsurface Weight'].default_value=sss
    if emit: I['Emission Color'].default_value=(*col,1); I['Emission Strength'].default_value=emit
    def tex(p,cs):
        t=n.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(p,check_existing=True); t.image.colorspace_settings.name=cs; return t
    if img: t=tex(img,'sRGB'); n.links.new(t.outputs[0],I['Base Color'])
    if rimg: t=tex(rimg,'Non-Color'); n.links.new(t.outputs[0],I['Roughness'])
    if noise:  # (skala, styrke, afstand, farveudsving)
        c=n.nodes.new('ShaderNodeTexCoord'); q=n.nodes.new('ShaderNodeTexNoise'); q.inputs['Scale'].default_value=noise[0]; q.inputs['Detail'].default_value=8; n.links.new(c.outputs['Object'],q.inputs['Vector']); u=n.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value=noise[1]; u.inputs['Distance'].default_value=noise[2]; n.links.new(q.outputs[0],u.inputs['Height']); n.links.new(u.outputs[0],I['Normal'])
        if len(noise)>3 and not img:
            r=n.nodes.new('ShaderNodeValToRGB'); d=noise[3]; r.color_ramp.elements[0].position=.35; r.color_ramp.elements[1].position=.65; r.color_ramp.elements[0].color=(*[x*(1-d) for x in col],1); r.color_ramp.elements[1].color=(*[min(1,x*(1+d)) for x in col],1); n.links.new(q.outputs[0],r.inputs[0]); n.links.new(r.outputs[0],I['Base Color'])
    return m
def grid(name,P,m,uv=None,closeU=False,closeV=False,smooth=True,par=None):
    """P: (nu,nv,3) punkter"""
    P=np.asarray(P,float); nu,nv,_=P.shape; F=[]; UV=[]
    for i in range(nu-(0 if closeU else 1)):
        for j in range(nv-(0 if closeV else 1)):
            q=[(i,j),((i+1),j),((i+1),(j+1)),(i,(j+1))]; F.append([(a%nu)*nv+(b%nv) for a,b in q]); UV+=[(a/(nu-(0 if closeU else 1)),b/(nv-(0 if closeV else 1))) if uv is None else uv[a%nu][b%nv] for a,b in q]
    me=bpy.data.meshes.new(name); me.from_pydata(P.reshape(-1,3).tolist(),[],F); l=me.uv_layers.new(); l.data.foreach_set('uv',np.array(UV,float).ravel()); me.polygons.foreach_set('use_smooth',[smooth]*len(F)); me.materials.append(m); me.update(); return link(bpy.data.objects.new(name,me),par)
def lathe(name,prof,m,n=64,axis='z',par=None,loc=(0,0,0)):
    a=np.linspace(0,2*pi,n,endpoint=False); P=[]
    for r,z in prof: P.append([[r*cos(t),r*sin(t),z] if axis=='z' else [r*cos(t),z,r*sin(t)] for t in a])
    o=grid(name,P,m,closeV=True,par=par); o.location=loc; return o
def box(name,size,loc,m,bev=.02,par=None,rot=(0,0,0),seg=3):
    bpy.ops.mesh.primitive_cube_add(size=1); o=bpy.context.object; o.name=name; o.scale=size; bpy.ops.object.transform_apply(scale=True); o.location=loc; o.rotation_euler=rot; o.data.materials.append(m)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=seg; b.limit_method='ANGLE'
    if par: o.parent=par
    return o
def cyl(name,a,b,r,m,par=None,n=24):
    a,b=Vector(a),Vector(b); d=b-a; bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d.length,location=(a+b)/2,vertices=n); o=bpy.context.object; o.name=name; o.rotation_mode='QUATERNION'; o.rotation_quaternion=d.to_track_quat('Z','Y'); o.data.materials.append(m); bpy.ops.object.shade_auto_smooth()
    if par: o.parent=par
    return o
# ---- vinge ----
X0,XT=2.4,30.0
def wing_le(x): return -7+(x-X0)*.60+max(0,x-26.5)**2*.16
def wing_ch(x): return float(np.interp(x,[X0,10,26.5,XT],[11.5,7.0,2.7,.75]))
def wing_z(x): return -1.55+.095*(x-X0)
def U(x): return np.clip((np.abs(x)-X0)/(XT-X0),0,1)
def dz(x): u=U(x); return u*u*(1.45-.45*u)          # ved 1 m bøj i spidsen
def dx(x): u=U(x); return -np.sign(x)*u**3*.66/(XT-X0) # gange bøj i anden
FLEX=[]
def flexy(o,xfix=None):
    """to formnøgler, så vingen bøjer i en bue uden at blive længere"""
    me=o.data; n=len(me.vertices); a=np.zeros(n*3); me.vertices.foreach_get('co',a); a=a.reshape(-1,3); X=a[:,0] if xfix is None else np.full(n,float(xfix))
    o.shape_key_add(name='b'); u=o.shape_key_add(name='op'); i=o.shape_key_add(name='ind'); u.slider_max=i.slider_max=10; b=a.copy(); b[:,2]+=dz(X)*10; u.data.foreach_set('co',b.ravel()); b=a.copy(); b[:,0]+=dx(X)*100; i.data.foreach_set('co',b.ravel()); FLEX.append(o); return o
def set_flex(f,frame):
    for o in FLEX:
        k=o.data.shape_keys.key_blocks; k['op'].value=f/10; k['ind'].value=f*f/100; k['op'].keyframe_insert('value',frame=frame); k['ind'].keyframe_insert('value',frame=frame)
def tip(f,sx=1): return Vector((sx*XT+dx(sx*XT)*f*f,wing_le(XT)+.4,wing_z(XT)+f))
FONT=os.path.join(HERE,'../../common/font.woff2')
def wing_tex():
    W,H=6144,1536; p=TMP+'/wing.png'; r=TMP+'/wingr.png'
    if os.path.exists(p): return p,r
    rng=np.random.default_rng(3); im=Image.new('RGB',(W,H),(150,155,162)); d=ImageDraw.Draw(im); ro=Image.new('L',(W,H),92); e=ImageDraw.Draw(ro)
    lin=(92,97,104)
    for half in(0,1):
        y0=half*H//2; h=H//2; Y=lambda c:y0+int(c*h)
        cols=[0]+sorted(rng.uniform(.03,.97,22))+[1]
        for i in range(len(cols)-1):  # plader i lidt forskellig nuance
            for a,b in((.14,.36),(.36,.60)):
                k=int(rng.integers(-7,8)); d.rectangle([int(cols[i]*W),Y(a),int(cols[i+1]*W),Y(b)],fill=(150+k,155+k,162+k)); e.rectangle([int(cols[i]*W),Y(a),int(cols[i+1]*W),Y(b)],fill=92+k*2)
        d.rectangle([0,Y(0),W,Y(.11)],fill=(205,208,212)); e.rectangle([0,Y(0),W,Y(.11)],fill=48) # blank forkant
        for c in(.11,.14,.36,.60,.72): d.line([0,Y(c),W,Y(c)],fill=lin,width=4)
        for c in cols: d.line([int(c*W),Y(.11),int(c*W),Y(.60)],fill=lin,width=3)
        for a,b in((.02,.24),(.26,.33),(.35,.66),(.70,.93)):   # flaps og krængeror
            d.rectangle([int(a*W),Y(.72),int(b*W),Y(1)],fill=(160,165,171),outline=(70,74,80),width=7)
        for k in range(12):
            if half==0: a=.08+k*.048; d.rectangle([int(a*W),Y(.60),int((a+.045)*W),Y(.72)],fill=(142,147,154),outline=(84,88,95),width=6) # spoilere
        for c in(.125,.15,.35,.37,.59,.61):
            for x in range(0,W,22): d.ellipse([x-2,Y(c)-2,x+2,Y(c)+2],fill=(118,123,130))
        for _ in range(260):  # snavs i strømretningen
            x=int(rng.uniform(0,W)); a=rng.uniform(.1,.8); L=rng.uniform(.05,.25); k=int(rng.uniform(4,14)); d.line([x,Y(a),x+int(rng.uniform(-6,6)),Y(min(1,a+L))],fill=(150-k,154-k,160-k),width=int(rng.integers(2,7)))
        d.rectangle([int(.955*W),Y(0),W,Y(1)],fill=(214,62,34)); e.rectangle([int(.955*W),Y(0),W,Y(1)],fill=70)
    im.filter(ImageFilter.GaussianBlur(.8)).save(p); ro.filter(ImageFilter.GaussianBlur(1)).save(r); return p,r
def foil(n=34):
    c=(1-np.cos(np.linspace(0,pi,n)))/2; t=5*(.2969*np.sqrt(c)-.126*c-.3516*c**2+.2843*c**3-.1036*c**4); m=.02*4*c*(1-c); return c,t,m
def make_wing(sx,par,m):
    xs=np.concatenate([[1.2],np.linspace(X0,26.5,52),np.linspace(26.8,XT,16)]); c,t,cam=foil(); P=[];UV=[]
    for x in xs:
        ch=wing_ch(max(x,X0)); y=wing_le(max(x,X0)); z=wing_z(x); th=float(np.interp(x,[X0,12,XT],[.135,.105,.085])); u=(max(x,X0)-X0)/(XT-X0); r=[];q=[]
        for i in range(len(c)): r.append([sx*x,y+c[i]*ch,z+(cam[i]+t[i]*th)*ch]); q.append((u,1-c[i]*.5))
        for i in range(len(c)-1,-1,-1): r.append([sx*x,y+c[i]*ch,z+(cam[i]-t[i]*th)*ch]); q.append((u,.5-c[i]*.5))
        P.append(r);UV.append(q)
    a=P[-1]; mid=np.mean(a,0); P.append([list(np.array(v)*.0+mid+np.array([sx*.06,0,0])) for v in a]); UV.append(UV[-1])
    o=grid('vinge',P,m,uv=UV,par=par); flexy(o)
def make_engine(sx,par):
    x=9.6; e=bpy.data.objects.new('mot',None); y=wing_le(x)-3.1; z=wing_z(x)-2.0
    nac=mat('nac',RED,.22,0,1); lip=mat('lip',(.86,.87,.88),.16,1); dark=mat('dyb',(.03,.03,.035),.5); fan=mat('blad',(.10,.105,.12),.28,.85); hot=mat('hot',(.35,.31,.27),.35,1); spin=mat('spin',(.05,.05,.055),.3,.3,.5)
    A=[]; R=1.72
    A.append(lathe('l',[(1.42,.75),(1.40,.45),(1.42,.2),(1.50,.04),(1.60,0),(1.68,.05),(1.735,.2)],lip,96,'y')); A.append(lathe('n',[(1.735,.2),(1.80,.6),(1.84,1.3),(1.82,2.3),(1.70,3.4),(1.50,4.3),(1.46,4.32),(1.44,4.0)],nac,96,'y')); A.append(lathe('i',[(1.42,.75),(1.44,1.2),(1.44,4.0)],dark,64,'y')); A.append(lathe('d',[(0,1.6),(1.44,1.6)],dark,64,'y')); A.append(lathe('k',[(1.0,3.4),(.98,4.3),(.72,5.3),(.68,5.3),(.42,5.0),(.3,5.6),(0,6.1)],hot,64,'y')); A.append(lathe('s',[(0,.62),(.1,.65),(.28,.85),(.42,1.2)],spin,48,'y'))
    P=[];n=18
    for b in range(n):
        for r_ in np.linspace(.36,1.41,9):
            k=(r_-.36)/1.05; a0=b/n*2*pi+.25*k*k; w=.17+.09*sin(k*2.6); tw=lerp(.35,1.05,k); row=[]
            for s_ in np.linspace(-1,1,5): an=a0+s_*w/r_*sin(tw)*1.0; row.append([r_*cos(an),1.12+s_*w*cos(tw)+.03*(1-s_*s_),r_*sin(an)])
            P.append(row)
    V=np.array(P); me=bpy.data.meshes.new('fan'); F=[[(b*9+i)*5+j,(b*9+i+1)*5+j,(b*9+i+1)*5+j+1,(b*9+i)*5+j+1] for b in range(n) for i in range(8) for j in range(4)]; me.from_pydata(V.reshape(-1,3).tolist(),[],F); me.polygons.foreach_set('use_smooth',[True]*len(F)); me.materials.append(fan); A.append(link(bpy.data.objects.new('fan',me)))
    py=grid('pyl',[[[.18*q*(1-abs(s_)**3),yy+0,zz] for s_ in(0,)for q in(-1,1)] for yy,zz in((1.2,1.78),(3.0,1.95),(4.6,1.95),(6.4,1.7),(6.6,1.35),(4.2,1.2),(1.2,1.7))],mat('pyl',(.5,.52,.54),.35,.1,.3))
    s=py.modifiers.new('s','SOLIDIFY'); s.thickness=.3; A.append(py)
    for o in A:
        me=o.data; a=np.zeros(len(me.vertices)*3); me.vertices.foreach_get('co',a); a=a.reshape(-1,3)+np.array([sx*x,y,z]); me.vertices.foreach_set('co',a.ravel()); me.update(); o.parent=par; flexy(o,sx*x)
    return A
lerp=lambda a,b,k:a+(b-a)*k
def fus_tex():
    W,H=8192,2048; p=TMP+'/fus.png'; r=TMP+'/fusr.png'
    if os.path.exists(p): return p,r
    im=Image.new('RGB',(W,H),(236,236,232)); d=ImageDraw.Draw(im); ro=Image.new('L',(W,H),60); e=ImageDraw.Draw(ro)
    X=lambda y:int((y+26)/57*W)   # nose=0
    # v: 0 bund, .25 højre side, .5 top, .75 venstre (billedet står på hovedet i v)
    V=lambda v:int((1-v)*H)
    d.rectangle([0,V(.12),W,H],fill=(168,173,180)); d.rectangle([0,0,W,V(.88)],fill=(168,173,180))
    for v in(.12,.88): d.rectangle([0,V(v)-12,W,V(v)+12],fill=(206,56,28))
    for y in np.arange(-24,29,2.6): d.line([X(y),0,X(y),H],fill=(204,205,203),width=3)
    for v in(.18,.35,.42,.58,.65,.82): d.line([0,V(v),W,V(v)],fill=(208,209,207),width=3)
    for side in(.27,.73):
        for y in np.arange(-19.5,21,.62):
            if any(abs(y-q)<.75 for q in(-18.3,-9.6,5.4,19.6)): continue
            a=[X(y)-16,V(side)-32,X(y)+16,V(side)+32]; d.rounded_rectangle([a[0]-7,a[1]-7,a[2]+7,a[3]+7],20,fill=(198,199,198)); d.rounded_rectangle(a,15,fill=(20,24,32)); e.rounded_rectangle(a,15,fill=12)
        for y in(-18.3,-9.6,5.4,19.6): d.rounded_rectangle([X(y)-68,V(side)-110,X(y)+68,V(side)+130],26,outline=(140,144,150),width=6)
    for sgn in(-1,1):   # cockpitruder
        c=.5+sgn*.0
        yf=lambda v:-24.35+34*v*v; yb=lambda v:yf(v)+1.05-1.6*v
        for a,b in((.005,.060),(.066,.114),(.120,.160)):
            q=[(X(yf(v)),V(.5+sgn*v)) for v in np.linspace(a,b,6)]+[(X(yb(v)),V(.5+sgn*v)) for v in np.linspace(b,a,6)]; d.polygon(q,fill=(14,17,24),outline=(120,124,130)); e.polygon(q,fill=8)
    d.rectangle([X(24),0,W,H],fill=(206,56,28))
    im.filter(ImageFilter.GaussianBlur(.7)).save(p); ro.save(r); return p,r
def make_plane():
    root=bpy.data.objects.new('fly',None); link(root); a,b=fus_tex(); fm=mat('krop',rough=.25,img=a,rimg=b,coat=.6)
    ys=np.concatenate([-26+7*np.linspace(0,1,34)**2,np.linspace(-18.6,12,24),np.linspace(13,31,28)]); P=[];UV=[]
    for y in ys:
        if y<-19: k=(y+26)/7; r=2.9*max(0,1-(1-k)**2.1)**.56; cz=-.75*(1-k)**1.7
        elif y<12: r=2.9; cz=0
        else: k=(y-12)/19; r=2.9*(1-k**1.75)+.18*k; cz=2.0*k**1.6
        P.append([[-r*sin(t)*(-1)*-1,y,cz-r*1.03*cos(t)] for t in np.linspace(0,2*pi,73)]); UV.append([((y+26)/57,j/72) for j in range(73)])
    grid('krop',P,fm,uv=UV,par=root)
    wa,wb=wing_tex(); wm=mat('vinge',img=wa,rimg=wb,metal=.25,coat=.25)
    fair=mat('fair',(.42,.44,.47),.35,.1,.3)
    for sx in(-1,1):
        make_wing(sx,root,wm); make_engine(sx,root)
        for x in(6.2,13.5,18.3,22.6): # skinner til flaps
            L=wing_ch(x)*.42; o=lathe('f',[(0,0),(.12,.06),(.2,.25),(.21,.5),(.14,.8),(0,1)],fair,20,'y'); me=o.data; v=np.zeros(len(me.vertices)*3); me.vertices.foreach_get('co',v); v=v.reshape(-1,3)*np.array([1,L,1.5])+np.array([sx*x,wing_le(x)+wing_ch(x)*.68,wing_z(x)-.05*wing_ch(x)]); me.vertices.foreach_set('co',v.ravel()); me.update(); o.parent=root; flexy(o,sx*x)
    grid('mave',[[[ (2.75*q**.5 if 0 else 2.75*sin(k*pi)**.4)*cos(t),lerp(-10,8,k),-1.9+1.55*sin(k*pi)**.4*sin(t)] for t in np.linspace(0,2*pi,40)] for k in np.linspace(.001,.999,30) for q in(1,)],mat('mavem',(.40,.42,.45),.3,0,.4),par=root)
    c,t,cam=foil(20)
    def fin(fn,m):
        P=[]
        for u in np.linspace(0,1,14): o,ch,th,ax=fn(u); P.append([[o[0]+ax[0]*t[i]*th*ch,o[1]+c[i]*ch,o[2]+ax[1]*t[i]*th*ch] for i in range(20)]+[[o[0]-ax[0]*t[i]*th*ch,o[1]+c[i]*ch,o[2]-ax[1]*t[i]*th*ch] for i in range(19,-1,-1)])
        o,ch=P[-1],0; P.append([list(np.mean(P[-1],0)) for _ in P[-1]]); grid('hale',P,m,par=root)
    rm=mat('hale',(.62,.03,.008),.32,0,.3); hm=mat('hvid',(.62,.64,.66),.3,.1,.4)
    fin(lambda u:((0,20+u*8.4,2.6+u*8.6),lerp(8.2,3.2,u),.10,(1,0)),rm)
    for sx in(-1,1): fin(lambda u:((sx*(1+u*9),22.5+u*6.6,1.6+u*1.2),lerp(6,2.1,u),.10,(0,1)),hm)
    return root
def world(img,rot=0,strength=1):
    s=bpy.context.scene; w=bpy.data.worlds.new('w'); s.world=w; n=w.node_tree; bg=n.nodes.get('Background') or n.nodes.new('ShaderNodeBackground'); c=n.nodes.new('ShaderNodeTexCoord'); m=n.nodes.new('ShaderNodeMapping'); t=n.nodes.new('ShaderNodeTexEnvironment'); t.image=bpy.data.images.load(img); n.links.new(c.outputs['Generated'],m.inputs[0]); n.links.new(m.outputs[0],t.inputs[0]); n.links.new(t.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=strength; m.inputs['Rotation'].default_value=(0,0,-pi/2+rot); return m,bg
def sun(rot=0,e=3.6,col=(1,.9,.76),el=66,ang=.012):
    L=bpy.data.lights.new('sol','SUN'); L.energy=e; L.angle=ang; L.color=col; o=link(bpy.data.objects.new('sol',L)); o.rotation_euler=(rd(el),0,rd(-25)-rot); return o
def area(loc,to,size,e,col=(1,1,1)):
    L=bpy.data.lights.new('a','AREA'); L.energy=e; L.size=size[0]; L.shape='RECTANGLE'; L.size_y=size[1]; L.color=col; o=link(bpy.data.objects.new('a',L)); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
class Cam:
    def __init__(s,lens=35,f=None):
        c=bpy.data.cameras.new('c'); s.o=link(bpy.data.objects.new('c',c)); c.sensor_fit='VERTICAL'; c.sensor_height=36; c.lens=lens; c.clip_start=.02; c.clip_end=6000; c.shift_y=.0; bpy.context.scene.camera=s.o; s.c=c
        if f: c.dof.use_dof=True; c.dof.aperture_fstop=f
        s.o.rotation_mode='QUATERNION'; s.q=None
    def key(s,fr,loc,to,roll=0,focus=None,lens=None):
        from mathutils import Quaternion
        s.o.location=loc; q=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y')@Quaternion((0,0,1),roll)
        if s.q and s.q.dot(q)<0: q.negate()
        s.q=q; s.o.rotation_quaternion=q; s.o.keyframe_insert('location',frame=fr); s.o.keyframe_insert('rotation_quaternion',frame=fr)
        if focus: s.c.dof.focus_distance=focus; s.c.dof.keyframe_insert('focus_distance',frame=fr)
        if lens: s.c.lens=lens; s.c.keyframe_insert('lens',frame=fr)
