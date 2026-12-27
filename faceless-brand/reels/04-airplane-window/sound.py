"""Speak og effekter til flyvinduet, uden musik. python sound.py <work-mappe>"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../common"))
from synth import *
def boom(v=1): t=T(1.4); return v*(np.sin(2*np.pi*np.cumsum(36+75*np.exp(-t*9))/SR)*np.exp(-t*3.4)+.5*flt(rng.normal(0,1,len(t)),420)*np.exp(-t*6))
def noise(d,lo,hi,v=1): t=T(d); return v*flt(flt(rng.normal(0,1,len(t)),lo,"high"),hi)*np.minimum(1,t/min(.3,d/3))*np.minimum(1,(d-t)/min(.3,d/3))
def drip(v=1): t=T(.16); f=rng.uniform(700,1250); return v*np.sin(2*np.pi*np.cumsum(f*(1+.8*t/.16))/SR)*np.exp(-t*28)*np.minimum(1,t/.004)
def zap(v=1): t=T(.22); return v*flt(np.sign(np.sin(2*np.pi*(90+rng.uniform(0,40))*t))*rng.normal(0,1,len(t)),700,"high")*np.exp(-t*16)
def squeak(d=.4,f=620,v=1): t=T(d); return v*np.sin(2*np.pi*np.cumsum(f*(1+.35*np.sin(np.pi*t/d)))/SR+1.2*np.sin(2*np.pi*31*t))*np.sin(np.pi*t/d)**2
def crack(v=1): t=T(.25); return v*flt(rng.normal(0,1,len(t)),1200,"high")*(np.exp(-t*50)+.5*np.exp(-((t-.07)*90)**2)+.4*np.exp(-((t-.13)*90)**2))
sg,nx=SC('sign'),SC('next'); D=tm['dur']
put(fx,noise(SC('comet'),90,700,.5),0); put(fx,thud(.7),.03); [put(fx,pop(500+k*70,.28),W('hook','corners')-.3+k*.05) for k in range(4)]
d=W('hook',"don't"); put(fx,thud(1),d+.05); put(fx,clack(.8),d+.05); put(fx,crack(.55),W('hook','any')-.08); put(fx,crack(.35),W('hook','any')+.12)
c=SC('comet'); b=W('comet','broke'); put(fx,noise(b-c+.3,200,2600,.5),c-.1); put(fx,whoosh(.9,.6),c-.1,1,-.4); put(fx,whoosh(.8,.6),W('comet','two')-.3,1,.4)
for x,v in((b,1.0),(b+.35,.75)): put(fx,crack(.8*v),x-.1); put(fx,boom(1.1*v),x); put(fx,noise(1.2,150,1800,.45*v),x)
s=SC('strange'); put(fx,whoosh(.45,.5),s-.1); put(fx,pop(440,.4),W('strange','stranger')-.1); put(fx,whoosh(1.2,.4),W('strange','look')-.1); put(fx,pop(640,.5),W('strange','hole')-.5)
# vandtank: tryk op og ned, hurtigere og hurtigere (samme kurve som billedet)
g0=W('tank','giant')-.5; pu=W('tank','pumped'); sp=W('tank','split'); put(fx,noise(1.4,250,2200,.5),g0); [put(fx,drip(.2),g0+rng.uniform(.2,2.6),1,rng.uniform(-.6,.6)) for k in range(12)]
x=np.arange(0,sp-pu,.001); io=lambda k: np.clip(k,0,1)**2; ph=x*(5+12*io(x/3.4)); n=1
while n*2*np.pi<ph[-1]:
    u=pu+x[np.argmax(ph>=n*2*np.pi-np.pi)]; put(fx,thud(.45),u); put(fx,squeak(.2,190,.12),u); n+=1
for k in range(34): put(fx,click(1500+k*22,.04,.10),pu+(sp-.3-pu)*(k/34)**.6)
put(fx,crack(1),sp-.08); put(fx,boom(1.2),sp); put(fx,noise(1.0,200,2500,.5),sp)
r=W('tank','crack'); put(fx,whoosh(.6,.4),r-.15); [put(fx,crack(.4),r+.1+k*.28) for k in range(4)]; put(fx,pop(420,.4),W('tank','window')-.1)
z=SC('stress'); put(fx,slide(.9,.4),z+.1); [put(fx,click(1200+k*60,.04,.16),z+.2+k*.07) for k in range(11)]; put(fx,squeak(.6,260,.13),W('stress','squeeze'))
v=W('stress','curves')-.25; put(fx,whoosh(.55,.55),v); [put(fx,marimba(m,.32),v+.15+k*.09) for k,m in enumerate((69,72,76,81))]; put(fx,ding(.28),W('stress','spread'))
o=SC('hole'); put(fx,whoosh(.45,.5),o-.1); l=W('hole','lets'); put(fx,noise(1.4,1200,6000,.32),l); [put(fx,pop(500+k*25,.16),l+.35+k*.1) for k in range(9)]
put(fx,thud(.9),W('hole','takes')); put(fx,squeak(.5,170,.16),W('hole','takes')); put(fx,pop(560,.4),W('hole','behind')); put(fx,ding(.32),W('hole','spare')-.05)
put(fx,boom(.35),sg); put(fx,thud(.6),sg); put(fx,thud(.8),W('sign',"it's"))
t=T(D-nx); put(fx,.12*(np.sin(2*np.pi*np.cumsum(520+60*np.minimum(1,t))/SR)*.5+flt(flt(rng.normal(0,1,len(t)),500,'high'),2400))*np.minimum(1,t/.5),nx-.05)
put(fx,whoosh(.5,.5),nx-.25); f=W('next','flattened'); put(fx,thud(1),f+.05); put(fx,clack(.8),f+.05); put(fx,pop(560,.4),W('next','next'))
finish(music,fx,mus=None,fxg=.5)
