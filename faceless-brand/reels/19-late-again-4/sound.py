"""Stemme + optagne risers og impacts (Mixkit SFX Free License). Samme opskrift som 16; sæt SFX_DIR."""
import os
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"../16-late-again/sound.py")).read()
exec(compile(src[:src.index('hit("impact/impact-epic-trailer"')].replace("__file__",repr(os.path.abspath(__file__))),"16","exec"))
hit("impact/impact-epic-trailer",.12,.5); hit("impact/bass-hit-short",w("hook","one"),.45,.9); hit("impact/bass-hit-futuristic",w("hook","percent"),.4,1)
for k in("dark","grow","sleep"): hit("impact/bass-hit-short",s[k]+.03,.55,.9)
hit("transition/wind-woosh-throw",w("plug","plug"),.4,.9); hit("mech/gear-lock-metallic",w("plug","nearest"),.5,.8); hit("mech/machine-activate-short",w("dark","light")+.1,.35,1.2)
riser(w("bolt","lightning")-.08,.5,1.0); hit("impact/impact-zoom-quick",w("bolt","lightning")-.05,.8,1.1); hit("impact/impact-deep-whoosh",w("bolt","turn")+.15,.5,1.3)
riser(w("grow","ten"),.5,1.2); hit("impact/stomp-apocalyptic",w("grow","ten")+.03,.8,1.7); hit("impact/hit-blow",w("walk","walk"),.45,.6); hit("impact/hit-blow",w("walk","straight"),.45,.6)
riser(w("house","house"),.6,1.3); hit("impact/impact-movie-epic",w("house","house")+.02,.95,1.5)
hit("impact/hit-weak",w("build","bed")+.2,.5,.6); hit("transition/sweep-fast-small",w("build","shower"),.35,.7); hit("transition/sweep-fast-small",w("build","coffee"),.35,.7)
riser(w("fired","fired"),.5,1.6); hit("impact/impact-cine-big",w("fired","fired")+.05,.9,2.2)
finish(music,fx,mus=None,fxg=.42)
