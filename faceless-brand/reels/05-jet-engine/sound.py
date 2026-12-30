"""Speak og effekter til jetmotoren, uden musik."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../common"))
from synth import *
def boom(v=1): t=T(1.4); return v*(np.sin(2*np.pi*np.cumsum(36+75*np.exp(-t*9))/SR)*np.exp(-t*3.4)+.5*flt(rng.normal(0,1,len(t)),420)*np.exp(-t*6))
def noise(d,lo,hi,v=1): t=T(d); return v*flt(flt(rng.normal(0,1,len(t)),lo,"high"),hi)*np.minimum(1,t/min(.3,d/3))*np.minimum(1,(d-t)/min(.3,d/3))
def drip(v=1): t=T(.16); f=rng.uniform(700,1250); return v*np.sin(2*np.pi*np.cumsum(f*(1+.8*t/.16))/SR)*np.exp(-t*28)*np.minimum(1,t/.004)
def zap(v=1): t=T(.22); return v*flt(np.sign(np.sin(2*np.pi*(90+rng.uniform(0,40))*t))*rng.normal(0,1,len(t)),700,"high")*np.exp(-t*16)
def squeak(d=.4,f=620,v=1): t=T(d); return v*np.sin(2*np.pi*np.cumsum(f*(1+.35*np.sin(np.pi*t/d)))/SR+1.2*np.sin(2*np.pi*31*t))*np.sin(np.pi*t/d)**2
def crack(v=1): t=T(.25); return v*flt(rng.normal(0,1,len(t)),1200,"high")*(np.exp(-t*50)+.5*np.exp(-((t-.07)*90)**2)+.4*np.exp(-((t-.13)*90)**2))
D=tm['dur']; nx,sg=SC('next'),SC('sign')
def jet(d,v=1): t=T(d); return v*(.35*np.sin(2*np.pi*np.cumsum(610+25*np.sin(t*2))/SR)+.2*np.sin(2*np.pi*1220*t)+flt(flt(rng.normal(0,1,len(t)),300,'high'),2000))*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.2)
def grind(d,v=1): t=T(d); return v*flt(rng.normal(0,1,len(t)),1800,'high')*(.6+.4*np.sign(np.sin(2*np.pi*47*t)))*np.minimum(1,t/.01)*np.exp(-t*1.8)
def clang(v=1): t=T(.7); return v*sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for a,f,k in((1,312,9),(.7,517,12),(.5,861,15),(.3,1433,20)))
put(fx,jet(nx+.1,.13),0); f=W('hook','flattened')-.42; put(fx,clang(.7),f+.02); put(fx,thud(1),f+.02); r=W('hook','round')-.02; put(fx,whoosh(.3,.5),r-.12); put(fx,boom(.8),r+.15); put(fx,grind(1.1,.6),r+.15); put(fx,clang(.6),r+.15)
a=SC('low'); put(fx,whoosh(.45,.5),a-.1); put(fx,thud(.7),W('low','low')-.15); put(fx,thud(.5),W('low','low')+.05); b=W('low','bigger'); put(fx,whoosh(.4,.4),b-.2); put(fx,thud(.9),b+.2); put(fx,clang(.35),b+.2); put(fx,buzz(.12),W('low','almost'))
a=SC('strange'); put(fx,whoosh(.5,.5),a-.1); put(fx,noise(.7,1500,7000,.35),W('strange','inside')-.35); [put(fx,marimba(m,.3),W('strange','round')-.3+i*.1) for i,m in enumerate((69,72,76,81))]
s=W('fix','smaller'); put(fx,slide(.5,.35),s-.05); put(fx,clack(.6),s+.4); m=W('fix','moved'); [put(fx,clack(.6),m-.15+i*.08) for i in range(3)]; q=W('fix','sides')-.45; put(fx,slide(.6,.4),q); [put(fx,clack(.75),q+.5+i*.07,1,(-.6,.6,0)[i]) for i in range(3)]
f=W('fix','flattened'); put(fx,whoosh(.3,.4),f-.25); put(fx,clang(.8),f); put(fx,thud(1),f); put(fx,slide(.5,.35),SC('inch')+.1); put(fx,ding(.3),W('inch','inches')-.15)
put(fx,noise(sg-nx,200,2400,.4),nx); put(fx,whoosh(.5,.5),nx-.1); [put(fx,squeak(.7,95,.4),nx+.5+i*1.5) for i in range(2)]
put(fx,jet(D-sg,.13),sg); put(fx,boom(.35),sg); put(fx,thud(.6),sg); put(fx,thud(.8),W('sign',"it's"))
finish(music,fx,mus=None,fxg=.5)
