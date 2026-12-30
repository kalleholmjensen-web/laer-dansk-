"""Stemme + optagne risers og impacts (Mixkit SFX Free License). Samme opskrift som 16; sæt SFX_DIR."""
import os
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"../16-late-again/sound.py")).read()
exec(compile(src[:src.index('hit("impact/impact-epic-trailer"')].replace("__file__",repr(os.path.abspath(__file__))),"16","exec"))
hit("impact/impact-epic-trailer",.12,.45); hit("transition/sweep-fast",w("hook","up"),.35,1); hit("impact/bass-hit-short",w("hook","pink"),.5,.9)
for k in("none","fall","dance","heli","batt"): hit("impact/bass-hit-short",s[k]+.03,.55,.9)
hit("mech/gear-lock-metallic",w("press","button")+.14,.55,.8); hit("transition/air-whoosh-powerful",w("fall","opens"),.5,1.4); hit("impact/stomp-apocalyptic",w("fall","secret")-.06,.75,1.5)
hit("transition/sweep-fast-small",w("robot","climb"),.35,.7); riser(w("roof","straight")+.05,.6,1.6); hit("impact/impact-movie-epic",w("roof","straight")+.12,.9,1.8)
hit("transition/air-woosh-deep",w("heli","fifty"),.4,1.4); hit("impact/bass-hit-futuristic",w("batt","one"),.5,1.3)
riser(w("leg","one"),.5,1.2); hit("impact/impact-cine-big",w("leg","one")+.03,.8,2.2)
finish(music,fx,mus=None,fxg=.42)
