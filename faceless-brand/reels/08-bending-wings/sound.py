"""Speak og effekter til de bøjelige vinger, uden musik."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../common"))
from synth import *
def boom(v=1): t=T(1.4); return v*(np.sin(2*np.pi*np.cumsum(36+75*np.exp(-t*9))/SR)*np.exp(-t*3.4)+.5*flt(rng.normal(0,1,len(t)),420)*np.exp(-t*6))
def noise(d,lo,hi,v=1): t=T(d); return v*flt(flt(rng.normal(0,1,len(t)),lo,"high"),hi)*np.minimum(1,t/min(.3,d/3))*np.minimum(1,(d-t)/min(.3,d/3))
def drip(v=1): t=T(.16); f=rng.uniform(700,1250); return v*np.sin(2*np.pi*np.cumsum(f*(1+.8*t/.16))/SR)*np.exp(-t*28)*np.minimum(1,t/.004)
def zap(v=1): t=T(.22); return v*flt(np.sign(np.sin(2*np.pi*(90+rng.uniform(0,40))*t))*rng.normal(0,1,len(t)),700,"high")*np.exp(-t*16)
def squeak(d=.4,f=620,v=1): t=T(d); return v*np.sin(2*np.pi*np.cumsum(f*(1+.35*np.sin(np.pi*t/d)))/SR+1.2*np.sin(2*np.pi*31*t))*np.sin(np.pi*t/d)**2
def crack(v=1): t=T(.25); return v*flt(rng.normal(0,1,len(t)),1200,"high")*(np.exp(-t*50)+.5*np.exp(-((t-.07)*90)**2)+.4*np.exp(-((t-.13)*90)**2))
D=tm['dur']; sf_,fl,st,ho,he,nx,sg=(SC(k) for k in('stiff','flex','strange','house','held','next','sign'))
def cabin(a,b,v=.3): put(fx,noise(b-a,60,700,v)+noise(b-a,1500,4200,v*.10),a)
def rattle(d,v=1):
    t=T(d); o=np.zeros(len(t)); x=0
    while x<d-.18: q=click(rng.uniform(1700,3600),.06,rng.uniform(.3,1)); i=int(x*SR); o[i:i+len(q)]+=q[:len(o)-i]; x+=rng.uniform(.03,.09)
    return v*o*np.exp(-t*1.2)
def groan(d,f=70,v=1): t=T(d); w=2*np.pi*np.cumsum(f*(1+.25*t/d+.04*np.sin(2*np.pi*3.1*t)))/SR; return v*(np.sin(w+1.6*np.sin(2.01*w))+.5*np.sin(3.02*w))*np.sin(np.pi*t/d)**.7*(.75+.25*np.sin(2*np.pi*11*t))
def cup(v=1): t=T(.35); return v*sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for a,f,k in((1,2310,16),(.6,3870,22),(.35,5920,30)))
def wind(d,v=1): t=T(d); return noise(d,250,1500,v)*(.7+.3*np.sin(2*np.pi*.9*t))
def hall(a,b,v=.12): put(fx,noise(b-a,50,300,v),a); 
sk=W('stiff','straight')-.1; ca=W('flex','like')-.08; cabin(0,sf_,.30); put(fx,wind(sk-sf_,.42),sf_); cabin(sk,fl,.34); put(fx,wind(ca-fl,.36),fl); put(fx,noise(st-ca,60,900,.40),ca); hall(st,nx); put(fx,noise(sg-nx,900,3800,.05),nx); cabin(sg,D,.30)
put(fx,whoosh(.9,.35),.02); put(fx,groan(1.2,78,.10),.1); w=W('hook','stiff')-.35; put(fx,clack(.8),w+.1); put(fx,boom(.8),w+.12); put(fx,rattle(.8,.45),w+.12)
for q in(.02,.55,1.05): put(fx,thud(.8),sf_+q); put(fx,boom(.35),sf_+q)
for i,q in enumerate((.12,.42,.70,.92)): put(fx,cup(.22),sk+q); put(fx,cup(.12),sk+q+.07); put(fx,thud(.6),sk+q); [put(fx,drip(.22),sk+q+.1+rng.uniform(0,.3)) for _ in range(3)]
put(fx,rattle(.9,.3),sk+.1)
for i in range(2): put(fx,whoosh(.85,.45),fl+i*.95)
x=ca+.1
while x<st-.1: put(fx,thud(.75),x); put(fx,squeak(.22,150,.18),x+.03); x+=2.1/5.2
put(fx,boom(.6),st); put(fx,clack(.5),st+.05); b=W('strange','bent')-.05; put(fx,groan(1.9,58,.26),b); put(fx,squeak(1.6,95,.22),b+.1); [put(fx,click(900,.05,.25),b+i*.16) for i in range(11)]; put(fx,ding(.35),W('strange','twenty-five')); put(fx,clang(.4) if 'clang' in globals() else clack(.7),b+1.75)
put(fx,whoosh(.35,.6),ho+.0); put(fx,boom(1.1),ho+.32); put(fx,thud(1),ho+.32); put(fx,rattle(.5,.3),ho+.34); put(fx,slide(.4,.3),W('house','two-story')-.1); put(fx,pop(420,.45),W('house','two-story')+.1)
put(fx,groan(1.1,64,.14),he); [put(fx,marimba(m,.34),W('held','held')-.05+i*.09) for i,m in enumerate((72,76,79))]
put(fx,whoosh(.4,.45),nx-.1); put(fx,pop(500,.45),nx); put(fx,whoosh(1.2,.2),nx+.7)
put(fx,thud(.6),sg); put(fx,thud(.8),W('sign',"it's"))
finish(music,fx,mus=None,fxg=.45)
