"""Speak og effekter til kuglen i skyskraberen, uden musik."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../common"))
from synth import *
def boom(v=1): t=T(1.4); return v*(np.sin(2*np.pi*np.cumsum(36+75*np.exp(-t*9))/SR)*np.exp(-t*3.4)+.5*flt(rng.normal(0,1,len(t)),420)*np.exp(-t*6))
def noise(d,lo,hi,v=1): t=T(d); return v*flt(flt(rng.normal(0,1,len(t)),lo,"high"),hi)*np.minimum(1,t/min(.3,d/3))*np.minimum(1,(d-t)/min(.3,d/3))
def drip(v=1): t=T(.16); f=rng.uniform(700,1250); return v*np.sin(2*np.pi*np.cumsum(f*(1+.8*t/.16))/SR)*np.exp(-t*28)*np.minimum(1,t/.004)
def zap(v=1): t=T(.22); return v*flt(np.sign(np.sin(2*np.pi*(90+rng.uniform(0,40))*t))*rng.normal(0,1,len(t)),700,"high")*np.exp(-t*16)
def squeak(d=.4,f=620,v=1): t=T(d); return v*np.sin(2*np.pi*np.cumsum(f*(1+.35*np.sin(np.pi*t/d)))/SR+1.2*np.sin(2*np.pi*31*t))*np.sin(np.pi*t/d)**2
def crack(v=1): t=T(.25); return v*flt(rng.normal(0,1,len(t)),1200,"high")*(np.exp(-t*50)+.5*np.exp(-((t-.07)*90)**2)+.4*np.exp(-((t-.13)*90)**2))
D=tm['dur']; nx,sg=SC('next'),SC('sign')
def creak(v=1): return squeak(.75,88,.55*v)
def storm(a,b,v=.42):
    d=b-a; t=T(d); n=rng.normal(0,1,len(t)); w=.5+.5*np.sin(2*np.pi*.6*t+1); put(fx,v*(flt(flt(n,250,'high'),800)*(1-w)+flt(flt(n,700,'high'),2200)*w)*np.minimum(1,t/.15)*np.minimum(1,(d-t)/.2),a)
c0,wi,st,ho,cu=(SC(k) for k in('cars','wind','strange','how','cut'))
storm(0,c0); storm(wi,nx); storm(sg,D)
[put(fx,creak(.8),.15+i*1.2) for i in range(2)]; i0=W('hook','inside'); put(fx,whoosh(.8,.5),i0-.2); p0=W('hook','stop'); put(fx,clack(1),p0-.1); put(fx,thud(1),p0-.1); [put(fx,boom(.5),p0+.1+i*.42) for i in range(2)]
put(fx,whoosh(.4,.4),c0-.1); x=W('cars','six'); put(fx,boom(.9),x); put(fx,thud(1),x); th=W('cars',"that's"); [put(fx,click(900+i*28,.05,.17),th+.05+1.35*(i/34)**.8) for i in range(34)]; put(fx,ding(.22),W('cars','cars')+.05)
put(fx,boom(1.1),W('wind','storm')); [put(fx,creak(1),wi+.7+i*.75) for i in range(3)]
put(fx,whoosh(.45,.5),st-.1); b=W('strange','ball'); [put(fx,whoosh(.6,.45),b+i*1.12-.2,1,(-.5,.5)[i%2]) for i in range(2)]; put(fx,thud(.6),W('strange','move'))
l=W('how','leans'); put(fx,creak(1.1),l); put(fx,whoosh(.7,.5),l-.1); g=W('how','lags'); put(fx,whoosh(.5,.5),g-.25,1,-.5); q=W('how','pulls'); put(fx,whoosh(.6,.6),q-.05,1,.4); put(fx,thud(.9),q+.45); put(fx,ding(.2),q+.55)
put(fx,whoosh(.45,.5),cu-.15); put(fx,pop(420,.4),cu+.25); put(fx,pop(620,.4),cu+.4); [put(fx,marimba(m,.32),W('cut','forty')-.3+i*.09) for i,m in enumerate((69,72,76,81))]
put(fx,whoosh(.4,.5),nx-.1); t=T(sg-nx); put(fx,.35*flt(rng.normal(0,1,len(t)),260)*np.minimum(1,t/.2),nx); [put(fx,clack(.45),nx+.35+i*.62+j*.12) for i in range(4) for j in range(2)]
put(fx,boom(.35),sg); put(fx,thud(.6),sg); put(fx,thud(.8),W('sign',"it's")); put(fx,creak(.7),sg+.7)
finish(music,fx,mus=None,fxg=.4)
