"""Stemme + optagne risers og impacts (Mixkit SFX Free License). Samme opskrift som 16; sæt SFX_DIR."""
import os, re
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"../16-late-again/sound.py")).read()
exec(compile(src[:src.index('hit("impact/impact-epic-trailer"')].replace("__file__",repr(os.path.abspath(__file__))),"16","exec"))
hit("impact/impact-epic-trailer",.12,.5); hit("impact/bass-hit-short",w("hook","ten"),.5,.9)
for k in("float","rock","fire","sea","room"): hit("impact/bass-hit-short",s[k]+.03,.55,.9)
hit("transition/air-woosh-quick",w("fuel","rockets"),.4,1); riser(w("fuel","shoot"),.5,1.2); hit("impact/impact-deep-whoosh",w("fuel","shoot")+.05,.8,1.8)
hit("transition/sweep-fast-small",w("tape","tape"),.35,.7); hit("transition/wind-swoosh-short",w("tape","fishbowl"),.35,1)
riser(w("smash","smash"),.55,1.4); hit("impact/stomp-apocalyptic",w("smash","smash")+.04,.85,1.6)
hit("transition/wind-woosh-throw",w("fire","bed"),.45,.9); hit("transition/air-whoosh-powerful",w("chute","blanket"),.45,1.4)
hit("impact/impact-zoom-quick",w("sea","land")+.12,.7,1.1); riser(w("ride","ride"),.4,1); hit("transition/sweep-fast",w("ride","ride"),.4,1.2)
hit("impact/bass-hit-futuristic",w("room","pajamas"),.45,1.1); riser(w("boss","up")+.1,.6,1.7); hit("impact/impact-cine-big",w("boss","up")+.12,.85,2.2)
finish(music,fx,mus=None,fxg=.42)
