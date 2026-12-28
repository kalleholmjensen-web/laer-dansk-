"""film.py <scene> <liste af billeder a,b,c | alle> <bredde> <samples> <udmappe>"""
import sys,os,json; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from kit import *
from bpy_extras.object_utils import world_to_camera_view as wtc
A=sys.argv; SH,FR,RW,SP,OUT=A[-5],A[-4],int(A[-3]),int(A[-2]),A[-1]; W8=os.environ['W8']; FPS=24
tm=json.load(open(W8+'/timing.json')); D=tm['dur']; N=round(D*FPS); sc={x['id']:x['s'] for x in tm['scenes']}
W=lambda s_,w:[x['s'] for x in tm['words'] if x['scene']==s_ and x['w'].strip('.,').lower()==w][0]
clamp=lambda x,a=0,b=1:max(a,min(b,x)); io=lambda k:k*k*(3-2*k); P_=lambda t,a,d,f=io:f(clamp((t-a)/d))
mixv=lambda a,b,k:[lerp(x,y,k) for x,y in zip(a,b)]
CUT=dict(vindue=(0,sc['stiff']),stiv=(sc['stiff'],W('stiff','straight')-.1),kaffe=(W('stiff','straight')-.1,sc['flex']),bloed=(sc['flex'],W('flex','like')-.08),bil=(W('flex','like')-.08,sc['strange']),hal=(sc['strange'],W('strange','in')-.05),op=(W('strange','in')-.05,sc['house']),hus=(sc['house'],sc['held']),holdt=(sc['held'],sc['next']),golf=(sc['next'],sc['sign']),slut=(sc['sign'],D))
a,b=CUT[SH]; F0,F1=round(a*FPS),round(b*FPS)
s=reset(); s.render.engine='CYCLES'; y=s.cycles; y.samples=SP; y.use_denoising=True; y.max_bounces=5; y.diffuse_bounces=3; y.glossy_bounces=3; y.transmission_bounces=4; y.caustics_reflective=y.caustics_refractive=False; y.sample_clamp_indirect=4; y.use_adaptive_sampling=True; y.adaptive_threshold=.04
s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; r=s.render; r.resolution_x=RW; r.resolution_y=RW*16//9; r.use_persistent_data=True; r.fps=FPS; r.use_motion_blur=True; r.motion_blur_shutter=.45; r.image_settings.file_format='JPEG'; r.image_settings.quality=96
SKY=W8+('/sky.exr' if os.path.exists(W8+'/sky.exr') else '/sky1.exr'); PTS={}
T=lambda f:f/FPS
def frames(): return range(F0-1,F1+2)
rn=random.Random(5); PH=[rn.uniform(0,6.28) for _ in range(12)]
jit=lambda t,i,h=1:(sin(t*h*31+PH[i])+.7*sin(t*h*47+PH[i+1])+.5*sin(t*h*73+PH[i+2]))/2.2
def mapkey(m,v,f): m.inputs['Rotation'].default_value[2]=v; m.inputs['Rotation'].keyframe_insert('default_value',frame=f)
def linear():
    for ac in bpy.data.actions:
        for L in ac.layers:
            for st in L.strips:
                for bag in st.channelbags:
                    for fc in bag.fcurves:
                        for k in fc.keyframe_points: k.interpolation='LINEAR'
def hangar(root):
    fz=-6.6; w=bpy.data.worlds.new('w'); s.world=w; b=w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground'); b.inputs[0].default_value=(.55,.65,.8,1); b.inputs[1].default_value=.35
    fl=mat('gulv',(.30,.31,.32),.22,0,.15,noise=(.35,.05,.02,.10)); box('gulv',(240,240,1),(0,0,fz-.5),fl,0)
    wm=mat('vaeg',(.42,.46,.51),.5,.2); n=130; P=[[[x,62+(.35 if i%2 else 0),z] for z in(fz,46)] for i,x in enumerate(np.linspace(-100,100,n*2))]; grid('bag',P,wm,smooth=False)
    for sx in(-1,1): P=[[[sx*72+(.35 if i%2 else 0),yy,z] for z in(fz,46)] for i,yy in enumerate(np.linspace(-90,62,200))]; grid('side',P,wm,smooth=False)
    box('band',(200,.3,2.2),(0,61.2,9),mat('band',RED,.4),0); st=mat('staal',(.09,.13,.22),.4,.4); ye=mat('gul',YEL,.38,0,.3); lamp=mat('lys',(1,.97,.9),emit=9)
    for yy in range(-70,62,18):
        for z in(37,41): box('b',(150,.5,.5),(0,yy,z),st,0)
        for x in range(-70,71,7): cyl('g',(x,yy,37),(x+3.5,yy,41),.12,st,n=8)
        for x in(-48,-24,0,24,48): box('l',(9,1.1,.3),(x,yy,36),lamp,0)
    for x in(-40,0,40): area((x,-20,35),(x,-10,0),(26,60),16000,(1,.96,.9))
    area((60,-60,16),(10,0,0),(20,20),9000,(.75,.86,1))
    box('d',(16,.4,26),(-46,61,fz+13),mat('port',(.7,.8,.95),emit=2.2),0)
    for yy in(-15,-1.5,14):   # vugger under kroppen
        for x in(-2,2): box('v',(.6,.9,4.6),(x*1.3,yy,fz+2.3),st,.05)
        box('v2',(6.4,1.1,.7),(0,yy,fz+3.55),ye,.08)
    for sx in(-1,1):  # testtårne
        for x in(8,15,22,29):
            yy=wing_le(x)+wing_ch(x)*.4
            for q in(6.4,): box('t',(.55,.55,39),(sx*x,yy+q,fz+19.5),ye,.04)
            box('t2',(.6,8.5,.8),(sx*x,yy+2.6,22),ye,.04)
        for z in(16,): box('t3',(22,.4,.4),(sx*18.5,wing_le(18)+wing_ch(18)*.4+6.6,z),ye,.03)
    for i in range(26): box('kasse',(rn.uniform(1,2.4),rn.uniform(1,2),h:=rn.uniform(.8,2.4)),(rn.choice([-1,1])*rn.uniform(12,60),rn.uniform(32,56),fz+h/2),rn.choice([st,ye,wm]),.05)
    CB=[]; ca=mat('wire',(.05,.05,.055),.4,.6); hk=mat('krog',RED,.35)
    for sx in(-1,1):
        for x in(6,9.5,13,16.5,20,23.5,26.5,29):
            for c_ in(.22,.6):
                e=bpy.data.objects.new('kab',None); link(e); yy=wing_le(x)+wing_ch(x)*c_; e.location=(sx*x,yy,wing_z(x)+.06*wing_ch(x)); cyl('w',(0,0,.5),(0,0,40),.05,ca,e,10); box('h',(.55,.55,.35),(0,0,.12),hk,.05,e); cyl('j',(0,0,.3),(0,0,1.9),.14,mat('cy',(.6,.62,.65),.25,.9) if 0 else ye,e,14); CB.append((e,sx*x,e.location.copy()))
    def f(v,fr):
        set_flex(v,fr)
        for e,x,l in CB: e.location=(l.x+dx(x)*v*v,l.y,l.z+dz(x)*v); e.keyframe_insert('location',frame=fr)
    return f,fz
def house(loc,fz):
    e=bpy.data.objects.new('hus',None); link(e); wl=mat('mur',(.62,.52,.40),.8,noise=(6,.3,.02,.08)); ro=mat('tag',(.20,.055,.035),.7,noise=(9,.6,.05,.25)); wh=mat('kar',(.8,.8,.78),.4); gl=mat('rude',(.03,.05,.08),.05,0,1); gr=mat('graes',(.07,.16,.03),.9,noise=(5,1,.1,.4)); do=mat('doer',NAVY,.35,0,.5); stn=mat('sten',(.3,.3,.3),.8)
    box('p',(12,11,.35),(0,0,.17),gr,.1,e); box('m',(8,7,5.2),(0,0,2.95),wl,.02,e); box('so',(8.15,7.15,.5),(0,0,.55),stn,.03,e)
    pr=[(-4.55,5.25),(0,7.6),(4.55,5.25)]; P=[[(x,yy,z) for x,z in pr] for yy in(-3.95,3.95)]; o=grid('t',P,ro,smooth=False,par=e); q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.22
    for yy in(-3.5,3.5): grid('g',[[(-4,yy,5.5),(4,yy,5.5)],[(0,yy,7.45),(0,yy,7.45)]],wl,smooth=False,par=e)
    for i in range(14):
        k=i/13
        for sx in(-1,1): box('tr',(.12,7.95,.07),(sx*lerp(4.5,.1,k),0,lerp(5.32,7.6,k)),ro,.02,e)
    def win(x,yy,z,w=1.2,h=1.35,side=0):
        for sz,m,off in(((w+.28,.16,h+.28),wh,0),((w,.2,h),gl,.0),((.07,.24,h),wh,0),((w,.24,.07),wh,0)):
            box('v',sz if not side else(sz[1],sz[0],sz[2]),(x,yy,z),m,.01,e)
    for x in(-2.5,0,2.5): win(x,-3.5,4.3)
    for x in(-2.5,2.5): win(x,-3.5,1.9)
    for yy in(-1.7,1.7):
        for sx in(-1,1):
            for z in(1.9,4.3): win(sx*4,yy,z,side=1)
    box('d',(1.15,.2,2.2),(0,-3.52,1.45),do,.02,e); box('dk',(1.45,.14,2.4),(0,-3.5,1.5),wh,.02,e); box('st',(2,1,.3),(0,-4,.42),stn,.03,e); box('sk',(.9,.9,1.7),(2,1.2,7.1),mat('tegl',(.32,.12,.08),.85,noise=(12,.5,.03,.3)),.02,e)
    e.location=(*loc,fz); return e
def supers(w,h,n,m=120):
    t=np.linspace(0,2*pi,m,endpoint=False); return np.stack([np.sign(np.cos(t))*np.abs(np.cos(t))**(2/n)*w,np.sign(np.sin(t))*np.abs(np.sin(t))**(2/n)*h],1)
post=lambda f:None; pts=lambda f:{}
if SH in('vindue','slut'):
    mp,bg=world(SKY,0,1.15); so=sun(-1.13,4.2); root=make_plane()
    for o in bpy.data.objects:
        if o.name.split('.')[0] in('krop','mave'): o.hide_render=True
    set_t=lambda t:4.9+2.5*sin(2*pi*.62*t-.9)+.7*sin(2*pi*1.43*t)
    ws=W('hook','stiff')-.35; C=Cam(24,5.6); pl=mat('plast',(.66,.63,.57),.42,noise=(60,.12,.002)); in_=mat('karm',(.72,.69,.63),.35); ru=mat('gummi',(.05,.05,.055),.6)
    fr=bpy.data.objects.new('ramme',None); link(fr)
    R=[(1.6,1.6,2.2,-.05),(.235,.315,3.2,-.05),(.205,.285,3.3,-.046),(.188,.266,3.4,-.03),(.176,.252,3.5,.0),(.168,.243,3.5,.035)]; grid('panel',[np.c_[supers(w_,h_,n_),np.full(120,-z)] for w_,h_,n_,z in R],pl,closeV=True,par=fr)
    grid('fals',[np.c_[supers(w_,h_,3.5),np.full(120,-z)] for w_,h_,z in((.168,.243,.035),(.163,.238,.04),(.160,.235,.07),(.156,.231,.075),(.156,.231,.11))],ru,closeV=True,par=fr)
    box('rul',(.31,.09,.008),(0,.222,-.048),in_,.004,fr); box('greb',(.09,.014,.012),(0,.188,-.04),in_,.004,fr)
    ar=area((-.5,-.4,1.7),(2,1,.9),(1.2,1.2),7,(1,.86,.7))
    for f in frames():
        t=T(f); u=t if SH=='vindue' else t-D; st=P_(t,ws,.22) if SH=='vindue' else 0; v=set_t(u)*(1-st); 
        if SH=='slut': v=lerp(set_t(u)*.8,set_t(u),P_(t,a,1.2))
        set_flex(v,f); mapkey(mp,.006*u,f); q=max(0,t-ws-.12) if SH=='vindue' else 0; am=(.02 if q>0 else 0)*1; k=u*.02
        lc=(1.55,1.0+k*.6,1.02); j=(am*jit(t,0),am*jit(t,3)); C.key(f,(lc[0],lc[1]+j[0]*.8,lc[2]+j[1]),(28,8.6+k*8+j[0]*14,2.0+j[1]*22),roll=j[0]*1.2+.004*sin(u*2),focus=14)
        fr.location=(1.55+.47,1.0+.47*7.4/26.5,1.02+.012); fr.rotation_mode='QUATERNION'; fr.rotation_quaternion=(Vector((26.5,7.4,.6))).to_track_quat('-Z','Y')
elif SH in('stiv','bloed'):
    mp,bg=world(SKY,0.5 if SH=='stiv' else 0,1.1); sun(0.5 if SH=='stiv' else 0,3.6); root=make_plane(); C=Cam(30)
    for f in frames():
        t=T(f); u=t-a; k=u/(b-a); mapkey(mp,(.5 if SH=='stiv' else 0)+.012*u,f)
        if SH=='stiv':
            set_flex(.15,f); root.location=(jit(t,0,.55)*.25,0,jit(t,3,.5)*1.5); root.rotation_euler=(jit(t,5,.45)*.022,jit(t,7,.5)*.05,0); C.key(f,mixv((-29,-58,9),(-22,-54,6),k),(1.5,-6,2),roll=jit(t,2,.7)*.004)
        else:
            set_flex(3.4+3.4*sin(2*pi*1.05*u-.6),f); root.location=(0,0,.16*sin(2*pi*1.05*u+2.4)); root.rotation_euler=(0,0,0); C.key(f,mixv((22,-64,5),(31,-58,8),k),(2,-3,2.4))
        root.keyframe_insert('location',frame=f); root.keyframe_insert('rotation_euler',frame=f)
elif SH=='kaffe':
    w=bpy.data.worlds.new('w'); s.world=w; q=w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground'); q.inputs[0].default_value=(.35,.4,.5,1); q.inputs[1].default_value=.25
    g_=bpy.data.objects.new('bord',None); link(g_); pl=mat('bakke',(.50,.50,.49),.38,noise=(90,.08,.001)); po=mat('porc',(.82,.81,.78),.12,0,1); cf=mat('kaffe',(.030,.010,.003),.04,0,1); se=mat('saede',(.018,.035,.09),.85,sheen=.4,noise=(130,.6,.002,.25)); pk=mat('panel',(.62,.60,.55),.45); al=mat('alu',(.6,.6,.62),.3,1)
    box('b',(.46,.30,.018),(0,0,-.009),pl,.008,g_,seg=5); box('b2',(.42,.26,.004),(0,.0,.0005),mat('b2',(.44,.44,.43),.45),.002,g_)
    k=bpy.data.objects.new('kop',None); link(k,g_)
    lathe('kop',[(0,.004),(.022,.004),(.024,0),(.027,.001),(.031,.012),(.038,.045),(.0425,.082),(.0435,.0845),(.0425,.0855),(.0405,.083),(.036,.045),(.029,.014),(0,.011)],po,80,par=k); lathe('unt',[(0,.003),(.03,.003),(.045,.004),(.068,.011),(.070,.0125),(.068,.013),(.044,.0075),(.03,.006),(0,.006)],po,80,par=k).location=(0,0,-.003); 
    th=np.linspace(-2.05,1.6,30); P=[]
    for v in th: 
        c0=np.array([.040+.027*cos(v),0,.045+.026*sin(v)]); n_=np.array([cos(v),0,sin(v)]); P.append([c0+.0042*(n_*cos(e_)+np.array([0,1.5,0])*sin(e_)) for e_ in np.linspace(0,2*pi,16,endpoint=False)])
    grid('hank',P,po,closeV=True,par=k)
    rs=np.linspace(0,1,14); an=np.linspace(0,2*pi,56,endpoint=False); X=np.array([[r_*.0405*cos(z) for z in an] for r_ in rs]); Y=np.array([[r_*.0405*sin(z) for z in an] for r_ in rs]); co=grid('kaf',np.stack([X,Y,X*0+.074],-1),cf,closeV=True,par=k); co.shape_key_add(name='b')
    for nm,fn in(('x',X/.04),('y',Y/.04),('w',np.cos(np.hypot(X,Y)/.04*7.5))):
        e=co.shape_key_add(name=nm); e.slider_min=-1; Z=np.stack([X,Y,.074+.02*fn],-1); e.data.foreach_set('co',Z.ravel())
    box('sr',(.62,.09,.75),(0,.30,.16),se,.05); box('lo',(.40,.03,.2),(0,.245,.0),se,.02); box('sk',(.30,.012,.19),(0,.25,.33),mat('sk',(.01,.01,.012),.1,0,1),.01); box('va',(.05,1.6,1.4),(-.52,0,.2),pk,0)
    fr=grid('vin',[np.c_[np.full(120,-.49+z),supers(w_,h_,3.4)] for w_,h_,z in((.125,.18,.0),(.115,.17,.012),(.10,.155,.0),(.095,.15,-.02))],pk,closeV=True); fr.location=(0,.06,.30); o=grid('sk2',[np.c_[np.full(120,-.488),supers(w_,w_*1.55,3.4)] for w_ in(.001,.097)],mat('himmel',(.62,.8,1),emit=7),closeV=True); o.location=(0,.06,.30)
    area((-.45,.0,.42),(0,0,.03),(.28,.42),6.5,(.86,.93,1)); area((.5,-.5,.9),(0,0,0),(.5,.5),5,(1,.82,.62)); C=Cam(50,5.6)
    DR=[]
    for i in range(34):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=rn.uniform(.0014,.0046),segments=20,ring_count=12); o=bpy.context.object; o.data.materials.append(cf); bpy.ops.object.shade_smooth(); q=rn.uniform(0,2*pi); DR.append((o,a+rn.choice([.16,.46,.74,.95])+rn.uniform(-.04,.07),q,rn.uniform(.10,.36),rn.uniform(.7,1.35)))
    for f in frames():
        t=T(f); u=t-a; hit=sum(math.exp(-(u-h)*7)*(u>h) for h in(.12,.42,.70,.92)); hit=min(1,hit)
        g_.location=(jit(t,0)*.006*hit,jit(t,2)*.004*hit,jit(t,4)*.011*hit); g_.rotation_euler=(jit(t,1)*.03*hit,jit(t,3)*.04*hit,0); k.location=(jit(t,6)*.012*hit+.006*u,0,abs(jit(t,7))*.016*hit); k.rotation_euler=(jit(t,8)*.16*hit,jit(t,2)*.2*hit,.5+.12*u)
        for o in(g_,k): o.keyframe_insert('location',frame=f); o.keyframe_insert('rotation_euler',frame=f)
        K=co.data.shape_keys.key_blocks
        for nm,v in(('x',.62*sin(t*21)*(.3+hit)),('y',.5*sin(t*25+1)*(.3+hit)),('w',.22*sin(t*38)*(.3+hit))): K[nm].value=max(-1,min(1,v)); K[nm].keyframe_insert('value',frame=f)
        for o,t0,q,v,vz in DR:
            z=t-t0
            if z<0: o.location=(0,0,.05)
            else:
                zz=.085+vz*z-4.9*z*z; land=(vz+math.sqrt(vz*vz+4*4.9*.083))/9.8; zq=min(z,land); o.location=(cos(q)*(.03+v*zq),sin(q)*(.03+v*zq),max(.0025,.085+vz*zq-4.9*zq*zq)); o.scale=(1,1,1) if z<land else(1.7,1.7,.35)
            o.keyframe_insert('location',frame=f); o.keyframe_insert('scale',frame=f)
        C.key(f,(.12-.03*u+jit(t,5)*.002*hit,-.44+.04*u,.21+jit(t,9)*.003*hit),(0,0,.047),focus=.46)
elif SH=='bil':
    mp,bg=world(SKY,1.2,1.0); sun(2.5,3.8,el=48); ru=mat('gum',(.018,.018,.02),.75,noise=(40,.3,.004)); ri=mat('faelg',(.62,.63,.66),.22,1); ro_=mat('fjeder',RED,.25,0,.8); dk=mat('moerk',(.05,.055,.065),.45,.6); di=mat('skive',(.42,.42,.43),.3,1); ye=mat('kal',YEL,.3,0,.8)
    w_=bpy.data.objects.new('hjul',None); link(w_); sp=bpy.data.objects.new('rul',None); link(sp,w_)
    pr=[(.235,-.10),(.25,-.112),(.30,-.118),(.335,-.108),(.352,-.09)]+[(.352 if i%2 else .344,z) for i,z in enumerate(np.repeat([-.055,-.045,-.012,.012,.045,.055],1))]+[(.352,.09),(.335,.108),(.30,.118),(.25,.112),(.235,.10)]
    lathe('d',pr,ru,140,'y',sp)
    for i in range(70):
        for sd in(-1,1): z=i/70*2*pi; box('m',(.006,.03,.016),(cos(z)*.35,sd*.078,sin(z)*.35),mat('mo',(.008,.008,.009),.9) if i==0 and sd<0 else bpy.data.materials['mo'],0,sp,(0,-z,0))
    lathe('f',[(.236,-.105),(.242,-.112),(.232,-.112),(.222,-.09),(.215,0),(.222,.10),(.236,.105)],ri,96,'y',sp); lathe('n',[(0,-.085),(.03,-.084),(.045,-.07),(.055,-.03),(0,-.03)],ri,48,'y',sp)
    for i in range(5):
        for q in(-.13,.13): z=i/5*2*pi+q; o=box('eg',(.19,.022,.026),(cos(z)*.13,-.072,sin(z)*.13),ri,.006,sp,(0,-z,0))
    lathe('sk',[(.05,.0),(.165,.0),(.165,.022),(.05,.022)],di,80,'y',sp); box('ca',(.07,.07,.13),(-.15,.012,.03),ye,.012,w_)
    cyl('ak',(0,.02,0),(0,.34,0),.03,dk,w_); cyl('arm',(0,.22,-.05),(0,.75,-.02),.028,dk,w_)
    TOPZ=.97; yy=.235; cyl('da',(0,yy,-.02),(0,yy,.30),.034,dk,w_); cyl('st',(0,yy,.1),(0,yy,.52),.014,ri,w_); lathe('tk',[(0,0),(.095,0),(.10,.008),(.095,.018),(0,.018)],dk,48,par=w_).location=(0,yy,.13)
    lathe('to',[(0,0),(.11,0),(.12,.02),(.11,.05),(0,.06)],dk,48).location=(0,yy,TOPZ-.02); box('ch',(1.9,.10,.12),(0,yy+.06,TOPZ+.10),mat('lak',NAVY,.2,.2,1),.03)
    th=np.linspace(0,2*pi*6.5,300); P=[]
    for v in th:
        c0=np.array([.078*cos(v),.078*sin(v),v/th[-1]]); P.append([c0+np.array([.0125*cos(e_)*cos(v),.0125*cos(e_)*sin(v),.0125*sin(e_)/.45]) for e_ in np.linspace(0,2*pi,12,endpoint=False)])
    fj=grid('fj',P,ro_,closeV=True); vz=5.2; xx=np.linspace(-14,14,900)
    def hgt(x): return .055*max(0,math.cos((x%2.1-1.05)*pi/.62))**1.5*(abs(x%2.1-1.05)<.31)
    gr=grid('vej',[[(x,z,hgt(x)) for z in np.linspace(-3,6,3)] for x in xx],mat('asf',(.075,.077,.082),.85,noise=(45,.7,.012,.35)),smooth=True)
    st=box('stribe',(28,.12,.004),(0,-.55,.062),mat('hv',(.7,.7,.66),.6),0); st.hide_render=True; C=Cam(45,4)
    for f in frames():
        t=T(f); x=(t-a)*vz+.35; h=max(hgt(x+d)+math.sqrt(max(0,.352**2-d*d))-.352 for d in np.linspace(-.2,.2,21)); w_.location=(0,0,.352+h*1.55); w_.keyframe_insert('location',frame=f); sp.rotation_euler=(0,x/.352,0); sp.keyframe_insert('rotation_euler',frame=f); gr.location=(-x+ (0),0,0); gr.keyframe_insert('location',frame=f)
        z0=.352+h*1.55+.148; fj.location=(0,yy,z0); fj.scale=(1,1,TOPZ-.02-z0); fj.keyframe_insert('location',frame=f); fj.keyframe_insert('scale',frame=f); k=(t-a)/(b-a); C.key(f,mixv((-1.15,1.75,.80),(-.80,1.9,.72),k),(0,.12,.60),focus=1.9)
elif SH in('hal','op','hus','holdt'):
    root=make_plane(); fx,fz=hangar(root); up=W('strange','bent')-.05; HE=house((37,-13),fz) if SH=='hus' else None; C=Cam(dict(hal=26,op=33,hus=32,holdt=26)[SH])
    for f in frames():
        t=T(f); k=(t-a)/(b-a); v=7.6*P_(t,up,1.75) if SH=='op' else 0 if SH=='hal' else 7.6
        if SH=='hus': v+=.05*sin(t*9)
        if SH=='holdt': v+=.10*sin(t*24)*math.exp(-(t-a)*2)
        fx(v,f)
        if SH=='hal': C.key(f,mixv((-30,-52,1.5),(-22,-46,-1.5),io(k)),(-1,-2,2.5))
        if SH=='op': C.key(f,mixv((46,-34,-1.5),(52,-27,1.0),io(k)),mixv((17,3,2.5),(17,3,5.0),k))
        if SH=='hus':
            C.key(f,mixv((58,-44,-2.4),(53,-46,-1.6),io(k)),(29,2,3.2)); q=clamp((t-a+.02)/.34); z=0 if q>=1 else 26*(1-q*q); w_=t-a-.32; sq=0 if w_<0 else .16*math.exp(-w_*9)*cos(w_*26); HE.location=(37,-13,fz+z); HE.scale=(1+sq*.5,1+sq*.5,1-sq); HE.keyframe_insert('location',frame=f); HE.keyframe_insert('scale',frame=f)
        if SH=='holdt': C.key(f,mixv((9,-25,-4.8),(12,-22,-4.6),k),(19,3,4.2))
    def pts(f):
        g=lambda v:[round(c_,4) for c_ in wtc(s,C.o,v)[:2]]; o={'t0':g(tip(0)),'t1':g(tip(7.6))}
        if SH=='hus': o['h0']=g(Vector((42.3,-17.5,fz))); o['h1']=g(Vector((42.3,-17.5,fz+7.6)))
        return o
elif SH=='golf':
    mp,bg=world(SKY,0,1.15); sun(-.1,5,el=48); m=mat('bold',(.80,.80,.77),.22,0,.8,sss=.05); n=336; i_=np.arange(n)+.5; ph=np.arccos(1-2*i_/n); th=pi*(1+5**.5)*i_; H=np.c_[np.cos(th)*np.sin(ph),np.sin(th)*np.sin(ph),np.cos(ph)]
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=8,radius=1); o=bpy.context.object; me=o.data; v=np.zeros(len(me.vertices)*3); me.vertices.foreach_get('co',v); v=v.reshape(-1,3); from scipy.spatial import cKDTree
    d,_=cKDTree(H).query(v); R=.0975; q=np.clip(d/R,0,1); v*=(1-.034*(1-q**2)**1.0*(q<1))[:,None]; me.vertices.foreach_set('co',(v*.02135).ravel()); me.update(); me.materials.append(m); bpy.ops.object.shade_smooth(); o.location=(0,0,.052)
    te=lathe('tee',[(0,.0315),(.0045,.0325),(.0066,.0345),(.0062,.033),(.003,.026),(.0021,.015),(.002,-.01)],mat('tee',(.72,.42,.16),.4),40); te.location=(0,0,-.0012)
    gm=mat('gr',(.09,.27,.03),.45,sss=.0); gm2=mat('gr2',(.17,.36,.05),.45); jo=mat('jord',(.03,.055,.012),.95); box('j',(8,8,.01),(0,2.5,-.006),jo,0)
    for m_ in(gm,gm2):
        V=[];F=[]; r2=np.random.default_rng(7 if m_ is gm else 8)
        for i in range(42000):
            yy=-.22+1.9*r2.random()**1.7; xx=(r2.random()-.5)*(.34+yy*.9+.15)
            if xx*xx+yy*yy<.00004: continue
            h=r2.uniform(.012,.030); an=r2.uniform(0,2*pi); w_=r2.uniform(.0006,.0012); l=r2.uniform(.002,.011); cx,sx=cos(an),sin(an); b0=len(V); V+=[(xx-w_*cx,yy-w_*sx,0),(xx+w_*cx,yy+w_*sx,0),(xx+w_*.7*cx-l*.35*sx,yy+w_*.7*sx+l*.35*cx,h*.6),(xx-w_*.7*cx-l*.35*sx,yy-w_*.7*sx+l*.35*cx,h*.6),(xx-l*sx,yy+l*cx,h)]; F+=[(b0,b0+1,b0+2,b0+3),(b0+3,b0+2,b0+4)]
        me=bpy.data.meshes.new('g'); me.from_pydata(V,[],F); me.materials.append(m_); link(bpy.data.objects.new('g',me))
    C=Cam(60,14)
    for f in frames():
        t=T(f); k=(t-a)/(b-a); o.rotation_euler=(.4,0,(t-a)*1.5); o.keyframe_insert('rotation_euler',frame=f); z=lerp(.215,.165,io(k)); C.key(f,(.03-.02*k,-z,.066),(0,0,.0535),focus=z-.018)
linear()
os.makedirs(OUT,exist_ok=True); import time
L=range(F0,F1) if FR=='alle' else [int(F0+(F1-F0-1)*float(x)) for x in FR.split(',')]
pj=W8+f'/pts_{SH}.json'; J={}
for f in range(F0,F1):
    if SH in('op','hus','hal','holdt'): s.frame_set(f); J[f]=pts(f)
json.dump(J,open(pj,'w'))
for f in L:
    fn=f'{OUT}/f{f:04d}.jpg'
    if FR=='alle' and os.path.exists(fn): continue
    t_=time.time(); s.frame_set(f); r.filepath=fn+'.tmp.jpg'; bpy.ops.render.render(write_still=True); os.replace(fn+'.tmp.jpg',fn); print(SH,f,'sek',round(time.time()-t_,1),flush=True)
