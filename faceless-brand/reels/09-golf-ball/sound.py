"""Speak og effekter til golfbolden, uden musik."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../common"))
from synth import *
def boom(v=1): t=T(1.4); return v*(np.sin(2*np.pi*np.cumsum(36+75*np.exp(-t*9))/SR)*np.exp(-t*3.4)+.5*flt(rng.normal(0,1,len(t)),420)*np.exp(-t*6))
def noise(d,lo,hi,v=1): t=T(d); return v*flt(flt(rng.normal(0,1,len(t)),lo,"high"),hi)*np.minimum(1,t/min(.3,d/3))*np.minimum(1,(d-t)/min(.3,d/3))
def drip(v=1): t=T(.16); f=rng.uniform(700,1250); return v*np.sin(2*np.pi*np.cumsum(f*(1+.8*t/.16))/SR)*np.exp(-t*28)*np.minimum(1,t/.004)
def zap(v=1): t=T(.22); return v*flt(np.sign(np.sin(2*np.pi*(90+rng.uniform(0,40))*t))*rng.normal(0,1,len(t)),700,"high")*np.exp(-t*16)
def squeak(d=.4,f=620,v=1): t=T(d); return v*np.sin(2*np.pi*np.cumsum(f*(1+.35*np.sin(np.pi*t/d)))/SR+1.2*np.sin(2*np.pi*31*t))*np.sin(np.pi*t/d)**2
def crack(v=1): t=T(.25); return v*flt(rng.normal(0,1,len(t)),1200,"high")*(np.exp(-t*50)+.5*np.exp(-((t-.07)*90)**2)+.4*np.exp(-((t-.13)*90)**2))
D=tm['dur']; sm,ha,st,ho,ol,nx,sg=(SC(k) for k in('smooth','half','strange','how','old','next','sign'))
def rumble(a,b,v=.3):
    d=b-a; t=T(d); n=rng.normal(0,1,len(t)); put(fx,v*(flt(n,180)*2.2+flt(flt(n,400,'high'),1100)*.35)*np.minimum(1,t/.08)*np.minimum(1,(d-t)/.12),a)
def clacks(a,b,step=.42,v=.42):
    x=a+.1
    while x<b-.15: put(fx,clack(v),x); put(fx,thud(v*.7),x); put(fx,clack(v*.8),x+.09); x+=step
def grind(d,v=1): t=T(d); return v*flt(rng.normal(0,1,len(t)),2200,'high')*(.6+.4*np.sign(np.sin(2*np.pi*53*t)))*np.minimum(1,t/.01)*np.exp(-t*2)
def screech(d,v=1): t=T(d); f=2350+130*np.sin(2*np.pi*9*t); return v*np.sin(2*np.pi*np.cumsum(f)/SR)*(.7+.3*np.sin(2*np.pi*31*t))*np.minimum(1,t/.04)*np.exp(-t*2.6)
def clang(v=1): t=T(.8); return v*sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for a,f,k in((1,287,8),(.7,533,11),(.5,912,14),(.3,1507,20)))
def whack(v=1): return v*(np.pad(click(1900,.12,1),(0,int(.3*SR)))[:int(.3*SR)]+.9*thud(1)+.5*np.pad(clack(1),(0,int(.3*SR)))[:int(.3*SR)])
def wind(a,b,v=.3,lo=300,hi=1700): put(fx,noise(b-a,lo,hi,v),a)
def flutter(a,b,v=.3): d=b-a; t=T(d); put(fx,v*flt(rng.normal(0,1,len(t)),260)*2.4*(.55+.45*np.sin(2*np.pi*11*t))*np.minimum(1,t/.15)*np.minimum(1,(d-t)/.15),a)
r=W('hook','smooth'); hi=W('hook','out')+.03
[put(fx,pop(300+60*i,.5),.27+i*.035,(-.5,.5)[i%2]) for i in range(6)]; put(fx,thud(1),.3)
put(fx,squeak(.3,420,.3),r-.05); put(fx,whoosh(.3,.7),hi-.26); put(fx,whack(1.1),hi); put(fx,whoosh(.5,.6),hi+.04,.4)
wind(sm,ha,.3); dr=W('smooth','drags')-.1; flutter(dr,ha,.55); put(fx,whoosh(.5,.5),dr-.1); m=W('smooth','messy'); put(fx,thud(.7),m); put(fx,squeak(.5,130,.25),m)
T0=ha-.12; h=W('half','half'); put(fx,whack(.8),T0); wind(T0,st-.1,.2,700,3000); put(fx,thud(.9),h,-.4); put(fx,buzz(.2),h+.05,-.4); g2=min(T0+(h-T0)*1.5,st-.1); put(fx,thud(.6),g2,.4); put(fx,ding(.3),g2,.4)
put(fx,whoosh(.45,.5),st-.1); wind(st,ho,.28); a=W('strange','rougher')-.8; put(fx,noise(1.5,1800,6000,.22),a); [put(fx,pop(620+rng.uniform(0,300),.13),a+.1+i*.11,rng.uniform(-.5,.5)) for i in range(11)]
wind(ho,ol,.28); sh=W('how','shrinks')-.45; flutter(ho,sh+.3,.45); put(fx,slide(.5,.3),W('how','hugs')-.1); put(fx,whoosh(.45,.6),sh); put(fx,pop(700,.5),sh+.35); put(fx,ding(.25),sh+.4)
for i,x in enumerate((W('old','golfers')+.25,W('old','this')+.15,W('old','accident')+.12)): put(fx,whoosh(.22,.5),x-.2); put(fx,whack(.8+.1*i),x)
put(fx,whoosh(.4,.4),W('old','their')-.25); c=W('old','balls')-.3; put(fx,whack(.8),c); wind(c,nx,.2,700,3000); put(fx,thud(.8),c+.75,-.4); put(fx,thud(.6),c+1.3,.4); put(fx,ding(.3),c+1.3,.4)
put(fx,whoosh(.4,.5),nx-.1); flutter(nx,sg,.5); wind(nx,sg,.3,250,1200)
def horn(d=.9,v=1): t=T(d); return v*flt(sum(np.sign(np.sin(2*np.pi*f*t)) for f in(92,116)),500)*np.minimum(1,t/.08)*np.minimum(1,(d-t)/.2)
put(fx,horn(.9,.28),W('next','ships')-.1); put(fx,pop(330,.5),W('next','giant')-.1)
put(fx,thud(.6),sg); put(fx,thud(.8),W('sign',"it's")); put(fx,pop(520,.45),W('sign','on')-.02)
finish(music,fx,mus=None,fxg=.45)
