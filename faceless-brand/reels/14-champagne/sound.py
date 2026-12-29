"""Speak og effekter til champagneflasken, uden musik."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../common"))
from synth import *
def boom(v=1): t=T(1.4); return v*(np.sin(2*np.pi*np.cumsum(36+75*np.exp(-t*9))/SR)*np.exp(-t*3.4)+.5*flt(rng.normal(0,1,len(t)),420)*np.exp(-t*6))
def noise(d,lo,hi,v=1): t=T(d); return v*flt(flt(rng.normal(0,1,len(t)),lo,"high"),hi)*np.minimum(1,t/min(.3,d/3))*np.minimum(1,(d-t)/min(.3,d/3))
def drip(v=1): t=T(.16); f=rng.uniform(700,1250); return v*np.sin(2*np.pi*np.cumsum(f*(1+.8*t/.16))/SR)*np.exp(-t*28)*np.minimum(1,t/.004)
def zap(v=1): t=T(.22); return v*flt(np.sign(np.sin(2*np.pi*(90+rng.uniform(0,40))*t))*rng.normal(0,1,len(t)),700,"high")*np.exp(-t*16)
def squeak(d=.4,f=620,v=1): t=T(d); return v*np.sin(2*np.pi*np.cumsum(f*(1+.35*np.sin(np.pi*t/d)))/SR+1.2*np.sin(2*np.pi*31*t))*np.sin(np.pi*t/d)**2
def crack(v=1): t=T(.25); return v*flt(rng.normal(0,1,len(t)),1200,"high")*(np.exp(-t*50)+.5*np.exp(-((t-.07)*90)**2)+.4*np.exp(-((t-.13)*90)**2))
D=tm['dur']
def rumble(a,b,v=.3):
    d=b-a; t=T(d); n=rng.normal(0,1,len(t)); put(fx,v*(flt(n,180)*2.2+flt(flt(n,400,'high'),1100)*.35)*np.minimum(1,t/.08)*np.minimum(1,(d-t)/.12),a)
def clacks(a,b,step=.42,v=.42):
    x=a+.1
    while x<b-.15: put(fx,clack(v),x); put(fx,thud(v*.7),x); put(fx,clack(v*.8),x+.09); x+=step
def grind(d,v=1): t=T(d); return v*flt(rng.normal(0,1,len(t)),2200,'high')*(.6+.4*np.sign(np.sin(2*np.pi*53*t)))*np.minimum(1,t/.01)*np.exp(-t*2)
def screech(d,v=1): t=T(d); f=2350+130*np.sin(2*np.pi*9*t); return v*np.sin(2*np.pi*np.cumsum(f)/SR)*(.7+.3*np.sin(2*np.pi*31*t))*np.minimum(1,t/.04)*np.exp(-t*2.6)
def clang(v=1): t=T(.8); return v*sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for a,f,k in((1,287,8),(.7,533,11),(.5,912,14),(.3,1507,20)))
def creak(d=.35,f=180,v=1): t=T(d); return v*flt(np.sign(np.sin(2*np.pi*np.cumsum(f*(1+.4*t/d))/SR)),900)*np.sin(np.pi*t/d)*(.6+.4*np.sin(2*np.pi*23*t))*.5
def splash(v=1): t=T(.9); n=rng.normal(0,1,len(t)); return v*(flt(flt(n,500,'high'),4200)*np.exp(-t*5)*np.minimum(1,t/.02)+.5*flt(n,260)*3*np.exp(-t*7))
def horn(d=1.0,v=1,fs=(92,116)): t=T(d); return v*flt(sum(np.sign(np.sin(2*np.pi*f*t)) for f in fs),500)*np.minimum(1,t/.08)*np.minimum(1,(d-t)/.25)
def water(a,b,v=.3):
    d=b-a; t=T(d); n=rng.normal(0,1,len(t)); put(fx,v*(flt(n,320)*1.7+flt(flt(n,700,'high'),2600)*.35)*(.75+.25*np.sin(2*np.pi*.55*t))*np.minimum(1,t/.15)*np.minimum(1,(d-t)/.15),a)
def rocks(t0,d,n,v=1):
    for i in range(n):
        x=t0+d*rng.beta(1.6,2); put(fx,click(rng.uniform(380,1500),.06,v*rng.uniform(.25,.7)),x,1,rng.uniform(-.8,.8))
        if i%4==0: put(fx,thud(v*rng.uniform(.25,.5)),x)
    put(fx,noise(d,500,2600,v*.55),t0)
def servo(d=.4,v=1): t=T(d); f=260+420*np.sin(np.pi*t/d); return v*flt(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),1800)*np.sin(np.pi*t/d)*.5
def hiss(d,v=1): t=T(d); return v*flt(rng.normal(0,1,len(t)),2600,'high')*np.minimum(1,t/.02)*np.exp(-t*3/d)
pr,hi,fl,do,se,sg=(SC(k) for k in('press','hist','flat','dome','send','sign'))
def fw(t0,v=1,pan=0):
    put(fx,boom(.32*v),t0,1,pan); put(fx,hiss(.5,.16*v),t0+.03,1,pan)
    for i in range(12): put(fx,click(rng.uniform(1800,4200),.04,.22*v),t0+.12+rng.uniform(0,.45),1,pan)
def fizz(a,b,v): put(fx,noise(b-a,4200,9500,v),a); [put(fx,drip(.13),x,1,rng.uniform(-.7,.7)) for x in np.arange(a+.1,b-.2,.13)]
put(fx,noise(D,180,900,.07),0); [fw(x,.8,q) for x,q in((.0,-.4),(.75,.5),(1.35,-.6))]
d=W('hook','dented')-.05; put(fx,clang(.35),d); put(fx,pop(520,.5),d); n=W('hook',"don't")-.08; put(fx,whoosh(.35,.7),n); k=W('hook','flatten')-.05; put(fx,buzz(.4),k); put(fx,thud(.9),k)
put(fx,whoosh(.8,.7),pr-.3); put(fx,slide(.5,.4),pr+.3); fizz(pr+.4,hi,.13); put(fx,servo(1.1,.16),pr+.7); [(put(fx,thud(.75),W('press','three')-.08+i*.17),put(fx,pop(360+90*i,.5),W('press','three')-.08+i*.17)) for i in range(3)]
put(fx,whoosh(.8,.6),hi-.25); [put(fx,click(2300+200*(i%4),.05,.35),hi+.15+i*.06,1,(-.5,.5)[i%2]) for i in range(9)]
for q,p_ in((W('hist','blew'),.5),(W('hist','up')+.12,-.5)): put(fx,boom(.55),q,1,p_); put(fx,crack(.7),q,1,p_); put(fx,splash(.5),q+.05,1,p_); [put(fx,click(rng.uniform(2500,5200),.09,.4),q+.12+rng.uniform(0,.5),1,rng.uniform(-.8,.8)) for i in range(14)]
put(fx,whoosh(.4,.55),W('hist','workers')-.1); m=W('hist','iron')-.15; put(fx,whoosh(.25,.6),m); put(fx,clang(.75),m+.2); [put(fx,clang(.35),m+.45+(.5+i*.35)/2.2) for i in range(3)]
put(fx,whoosh(.8,.7),fl-.3); fizz(fl+.3,W('flat','crack'),.10); put(fx,squeak(.35,300,.25),W('flat','flat')-.1); put(fx,creak(.7,130,.55),W('flat','bulge')-.05); c=W('flat','crack')-.12; put(fx,crack(.8),c); put(fx,thud(.8),c); put(fx,hiss(.8,.4),c+.05)
q=W('dome','dome')-.12; put(fx,whoosh(.3,.5),q-.1); put(fx,pop(300,.9),q+.05); put(fx,thud(.8),q+.08); fizz(q+.2,se,.10); put(fx,thud(.6),W('dome','push')-.1); put(fx,creak(.5,210,.35),W('dome','squeeze')-.12); put(fx,pop(480,.45),W('dome','great')-.8); put(fx,ding(.55),W('dome','squeezed')-.1)
put(fx,whoosh(.8,.6),se-.3); o=W('send','opens'); put(fx,squeak(.35,420,.3),o-.4); put(fx,pop(240,1.0),o); put(fx,thud(.8),o); put(fx,splash(.7),o+.05); put(fx,hiss(1.8,.4),o+.05); [fw(o+x,.9,q_) for x,q_ in((.35,-.5),(.8,.5),(1.3,-.2))]
put(fx,whoosh(.9,.55),sg-.3); put(fx,thud(.6),sg); put(fx,thud(.8),W('sign',"it's")); put(fx,pop(520,.45),W('sign','on')-.02); put(fx,whoosh(.4,.4),D-.4)
finish(music,fx,mus=None,fxg=.45)
