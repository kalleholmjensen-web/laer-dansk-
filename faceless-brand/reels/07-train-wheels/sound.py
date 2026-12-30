"""Speak og effekter til toghjulene, uden musik."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../common"))
from synth import *
def boom(v=1): t=T(1.4); return v*(np.sin(2*np.pi*np.cumsum(36+75*np.exp(-t*9))/SR)*np.exp(-t*3.4)+.5*flt(rng.normal(0,1,len(t)),420)*np.exp(-t*6))
def noise(d,lo,hi,v=1): t=T(d); return v*flt(flt(rng.normal(0,1,len(t)),lo,"high"),hi)*np.minimum(1,t/min(.3,d/3))*np.minimum(1,(d-t)/min(.3,d/3))
def drip(v=1): t=T(.16); f=rng.uniform(700,1250); return v*np.sin(2*np.pi*np.cumsum(f*(1+.8*t/.16))/SR)*np.exp(-t*28)*np.minimum(1,t/.004)
def zap(v=1): t=T(.22); return v*flt(np.sign(np.sin(2*np.pi*(90+rng.uniform(0,40))*t))*rng.normal(0,1,len(t)),700,"high")*np.exp(-t*16)
def squeak(d=.4,f=620,v=1): t=T(d); return v*np.sin(2*np.pi*np.cumsum(f*(1+.35*np.sin(np.pi*t/d)))/SR+1.2*np.sin(2*np.pi*31*t))*np.sin(np.pi*t/d)**2
def crack(v=1): t=T(.25); return v*flt(rng.normal(0,1,len(t)),1200,"high")*(np.exp(-t*50)+.5*np.exp(-((t-.07)*90)**2)+.4*np.exp(-((t-.13)*90)**2))
D=tm['dur']; lo,cu,st,ho,se,nx,sg=(SC(k) for k in('lock','curve','strange','how','steer','next','sign'))
def rumble(a,b,v=.3):
    d=b-a; t=T(d); n=rng.normal(0,1,len(t)); put(fx,v*(flt(n,180)*2.2+flt(flt(n,400,'high'),1100)*.35)*np.minimum(1,t/.08)*np.minimum(1,(d-t)/.12),a)
def clacks(a,b,step=.42,v=.42):
    x=a+.1
    while x<b-.15: put(fx,clack(v),x); put(fx,thud(v*.7),x); put(fx,clack(v*.8),x+.09); x+=step
def grind(d,v=1): t=T(d); return v*flt(rng.normal(0,1,len(t)),2200,'high')*(.6+.4*np.sign(np.sin(2*np.pi*53*t)))*np.minimum(1,t/.01)*np.exp(-t*2)
def screech(d,v=1): t=T(d); f=2350+130*np.sin(2*np.pi*9*t); return v*np.sin(2*np.pi*np.cumsum(f)/SR)*(.7+.3*np.sin(2*np.pi*31*t))*np.minimum(1,t/.04)*np.exp(-t*2.6)
def clang(v=1): t=T(.8); return v*sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for a,f,k in((1,287,8),(.7,533,11),(.5,912,14),(.3,1507,20)))
rumble(0,nx); rumble(sg,D); clacks(0,lo,.5,.3); clacks(lo,cu,.36,.3); clacks(cu,nx,.42,.34); clacks(sg,D,.5,.3)
put(fx,clang(.8),.34); put(fx,thud(1),.34); r=W('hook','straighten'); put(fx,whoosh(.3,.45),r-.05); put(fx,clang(.7),r+.38); put(fx,boom(.7),r+.38); put(fx,grind(.9,.55),r+.38); put(fx,screech(.8,.16),r+.4)
put(fx,whoosh(.4,.5),lo-.1); k=W('lock','locked'); put(fx,clack(1),k); put(fx,clang(.45),k); put(fx,whoosh(.4,.4),W('lock','axle')-.1); [put(fx,click(1100,.05,.3),W('lock','same')-.1+i*.13) for i in range(5)]
put(fx,whoosh(.5,.5),cu-.1); put(fx,slide(.5,.3),W('curve','outer')-.5); put(fx,slide(.9,.35),W('curve','outer')-.1); put(fx,pop(520,.4),W('curve','farther')-.15)
put(fx,whoosh(.45,.5),st-.1); d=W('strange','driver'); put(fx,pop(380,.45),d-.1); put(fx,buzz(.2),W('strange',"can't")-.02); put(fx,buzz(.2),W('strange',"can't")+.18)
put(fx,whoosh(.4,.4),ho-.1); s=W('how','slides'); put(fx,squeak(.5,110,.5),s-.05); put(fx,clang(.35),s+.4); put(fx,whoosh(.35,.35),W('how','outer')-.15); put(fx,pop(330,.5),W('how','fat')-.05); put(fx,whoosh(.35,.35),W('how','inner')-.25); put(fx,pop(660,.45),W('how','thin')-.05)
put(fx,whoosh(.5,.5),se-.1); [put(fx,marimba(m,.32),W('steer','steers')-.1+i*.09) for i,m in enumerate((69,72,76,81))]
put(fx,whoosh(.4,.5),nx-.1); put(fx,noise(sg-nx,250,1800,.35),nx); [put(fx,whoosh(.6,.3),nx+.2+i*.72) for i in range(2)]
put(fx,thud(.6),sg); put(fx,thud(.8),W('sign',"it's"))
finish(music,fx,mus=None,fxg=.45)
