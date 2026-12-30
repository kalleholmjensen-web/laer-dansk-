"""Stemme + rigtige optagelser (Mixkit SFX Free License) som risers og impacts. Ingen musik, ingen syntetiske lyde.
Lydfilerne ligger ikke i repoet; sæt SFX_DIR til mappen med dem. Riser = en optaget impact spillet baglæns op til slaget."""
import sys, os, subprocess, json; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../common"))
from synth import *
D=os.environ["SFX_DIR"]; fx=np.zeros((N,2))
T=json.load(open(sys.argv[1]+"/timing.json")); s={x["id"]:x["s"] for x in T["scenes"]}
def w(sc,word): return next(x["s"] for x in T["words"] if x["scene"]==sc and x["w"].strip(".,!").lower()==word)
def load(f):
    a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f"{D}/{f}.mp3","-f","f32le","-ac","2","-ar",str(SR),"-"],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float)
    return a/np.abs(a).max()
def put(a,i,g):
    if i<0: a=a[-i:]; i=0
    a=a[:N-i]; fx[i:i+len(a)]+=a*g
def hit(f,t,g=.6,dur=1.6):                                # slaget (det højeste punkt) rammer præcis t
    a=load(f); k=int(np.abs(a).max(1).argmax()); a=a[max(0,k-int(.25*SR)):k+int(dur*SR)].copy(); k=min(k,int(.25*SR))
    n=int(.4*SR); a[-n:]*=np.linspace(1,0,min(n,len(a)))[:,None] if len(a)>=n else 1; put(a,int(t*SR)-k,g)
def riser(t,g=.4,dur=1.1,f="impact/impact-cine-big"):
    a=load(f); k=int(np.abs(a).max(1).argmax()); a=a[k:k+int(dur*SR)][::-1].copy(); a=a/np.abs(a).max()*(np.linspace(0,1,len(a))**1.6)[:,None]; put(a,int(t*SR)-len(a),g)
hit("impact/impact-epic-trailer",.12,.5); hit("transition/sweep-fast",w("wheels","wheels")-.05,.35)
for k in("jam","cops","birds"): hit("impact/bass-hit-short",s[k]+.03,.6,.9)
riser(w("tires","giant"),.45); hit("impact/stomp-apocalyptic",w("tires","giant")+.08,.75)
hit("impact/hit-blow",w("tires","right"),.5,.5); hit("impact/hit-blow",w("tires","over")+.1,.5,.5)
hit("transition/air-woosh-quick",w("wings","wings"),.4,1)
riser(w("wings","take"),.5,1.3); hit("impact/impact-deep-whoosh",w("wings","take")+.05,.75,1.5)
hit("transition/wind-swoosh-short",w("birds","steals"),.4,1); hit("transition/sweep-fast-small",w("dome","glass"),.35,.7)
riser(w("land","land"),.5,1.1); hit("impact/impact-movie-epic",w("land","land")+.03,.8,1.7)
hit("mech/gear-lock-metallic",w("land","locked"),.5,.8); hit("impact/bass-hit-short",w("sun","sunday"),.5,.9)
riser(w("ring","boss"),.55,1.5); hit("impact/impact-cine-big",w("ring","boss")+.02,.85,2.4)
finish(music,fx,mus=None,fxg=.42)
