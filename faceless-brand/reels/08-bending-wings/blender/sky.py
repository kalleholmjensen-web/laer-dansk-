"""Himmel med ægte rumlige skyer, renderet én gang som 360-graders lyskort."""
import bpy,sys,math,time
out=sys.argv[-1]; W=int(sys.argv[-2])
bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'
w=bpy.data.worlds.new('w'); s.world=w; nt=w.node_tree; bg=nt.nodes.get('Background')
sk=nt.nodes.new('ShaderNodeTexSky'); sk.sky_type='MULTIPLE_SCATTERING'; sk.sun_elevation=math.radians(24); sk.sun_rotation=math.radians(205); sk.sun_disc=False; sk.altitude=6000; nt.links.new(sk.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=.1
L=bpy.data.lights.new('sol','SUN'); L.energy=11; L.angle=.01; L.color=(1,.9,.76); lo=bpy.data.objects.new('sol',L); s.collection.objects.link(lo); lo.rotation_euler=(math.radians(66),0,math.radians(-25))
def cloud(name,z,h,size,thr,dens,scale):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,z)); o=bpy.context.object; o.scale=(size,size,h); bpy.ops.object.transform_apply(scale=True,location=False)
    m=bpy.data.materials.new(name); n=m.node_tree; n.nodes.clear(); N=n.nodes.new; out_=N('ShaderNodeOutputMaterial'); v=N('ShaderNodeVolumePrincipled'); v.inputs['Color'].default_value=(1,1,1,1); v.inputs['Anisotropy'].default_value=.35
    g=N('ShaderNodeNewGeometry'); a=N('ShaderNodeTexNoise'); a.inputs['Scale'].default_value=scale; a.inputs['Detail'].default_value=9; a.inputs['Roughness'].default_value=.56
    sp=N('ShaderNodeSeparateXYZ'); mr=N('ShaderNodeMapRange'); mr.inputs[1].default_value=z-h/2; mr.inputs[2].default_value=z+h/2; mr.inputs[3].default_value=0; mr.inputs[4].default_value=.30
    M=lambda op,x=None,y=None:(lambda q:(x is not None and q.inputs[0].__setattr__('default_value',x),y is not None and q.inputs[1].__setattr__('default_value',y),q)[2])(n.nodes.new('ShaderNodeMath')) 
    s1=N('ShaderNodeMath'); s1.operation='SUBTRACT'; s2=N('ShaderNodeMath'); s2.operation='SUBTRACT'; s2.inputs[1].default_value=thr; mu=N('ShaderNodeMath'); mu.operation='MULTIPLY'; mu.inputs[1].default_value=dens; mu.use_clamp=False; mx=N('ShaderNodeMath'); mx.operation='MAXIMUM'; mx.inputs[1].default_value=0
    k=n.links.new; k(g.outputs['Position'],a.inputs['Vector']); k(g.outputs['Position'],sp.inputs[0]); k(sp.outputs[2],mr.inputs[0]); k(a.outputs[0],s1.inputs[0]); k(mr.outputs[0],s1.inputs[1]); k(s1.outputs[0],s2.inputs[0]); k(s2.outputs[0],mx.inputs[0]); k(mx.outputs[0],mu.inputs[0]); k(mu.outputs[0],v.inputs['Density']); k(v.outputs[0],out_.inputs['Volume']); o.data.materials.append(m)
cloud('lav',-24,11,420,.40,11,.06); cloud('taarn',-17,20,420,.485,12,.032)
c=bpy.data.cameras.new('c'); c.type='PANO'; c.panorama_type='EQUIRECTANGULAR'; c.clip_end=5000; co=bpy.data.objects.new('c',c); s.collection.objects.link(co); co.rotation_euler=(math.pi/2,0,0); s.camera=co
y=s.cycles; y.samples=24; y.use_denoising=True; y.volume_bounces=4; y.max_bounces=6
for a_,v_ in(('volume_step_rate',2),('volume_max_steps',256)):
    if hasattr(y,a_): setattr(y,a_,v_)
s.view_settings.view_transform='AgX'; r=s.render; r.resolution_x=W; r.resolution_y=W//2; t=time.time()
r.image_settings.file_format='OPEN_EXR'; r.filepath=out+'.exr'; bpy.ops.render.render(write_still=True)
im=bpy.data.images['Render Result']; r.image_settings.file_format='JPEG'; im.save_render(out+'.jpg'); print('sek',time.time()-t)
