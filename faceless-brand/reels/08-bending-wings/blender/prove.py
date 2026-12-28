import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from kit import *
s=reset(); s.render.engine='CYCLES'; world(os.environ['W8']+'/sky1.exr'); sun(); make_plane(); set_flex(5,1); C=Cam(35)
y=s.cycles; y.samples=16; y.use_denoising=True; y.max_bounces=5; s.render.resolution_x=540; s.render.resolution_y=960; s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; s.render.use_persistent_data=True
import time
for i,(a,b,l) in enumerate([((2.62,1.2,1.0),(26,9,2.6),24),((26,-62,8),(3,-2,2),40),((34,-20,-6),(4,4,1),26),((-20,-40,14),(0,0,1),30)]):
    t=time.time(); C.key(1,a,b,lens=l); s.render.filepath=os.environ['W8']+f'/p{i}.png'; bpy.ops.render.render(write_still=True); print('sek',time.time()-t)
