"""Speak og effekter til skibsnæsen, uden musik."""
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
wa,st,ca,sl,nx,sg=(SC(k) for k in('wave','strange','cancel','slow','next','sign'))
water(0,nx,.27); water(sg,D,.27)
put(fx,whoosh(.35,.8),.08); put(fx,splash(.5),.36); put(fx,clang(.75),.42); put(fx,thud(1.2),.42); put(fx,pop(420,.45),W('hook','giant')-.1)
dn=W('hook',"don't")-.08; c=W('hook','cut')-.05; put(fx,grind(.75,.32),dn); put(fx,buzz(.42),c+.18); put(fx,thud(.8),c+.18)
put(fx,whoosh(.4,.5),wa-.1); pu=W('wave','pushes')-.1; hu=W('wave','huge')-.08; put(fx,noise(1.3,120,900,.9),pu); put(fx,splash(.95),hu); put(fx,boom(.5),hu); m=W('wave','and')-.08; put(fx,whoosh(.3,.4),m-.08); put(fx,pop(480,.45),m)
for i in range(7): put(fx,click(1100-90*i,.05,.45),m+.3+i*.15)
bu=W('wave','burns')-.1; put(fx,buzz(.3),bu+.2); put(fx,buzz(.3),bu+.55)
put(fx,whoosh(.4,.5),st-.1); no=W('strange','nose')-.12; put(fx,whoosh(.7,.7),no-.35,1,.4); put(fx,splash(.8),W('strange','makes')-.1); put(fx,pop(520,.45),W('strange','makes')-.1)
put(fx,whoosh(.45,.5),ca-.1); put(fx,squeak(.3,420,.22),W('cancel','dips')-.1); put(fx,squeak(.3,620,.22),W('cancel','rises')-.1); put(fx,pop(500,.45),W('cancel','other')-.1); so=W('cancel','so')-.05; put(fx,whoosh(.8,.55),so); put(fx,ding(.42),W('cancel','out')-.1)
put(fx,whoosh(.35,.45),sl-.1); put(fx,ding(.34),W('slow','right')-.1); g0=W('slow','go')-.05; put(fx,creak(.7,190,.4),g0+.05); dr=W('slow','drags')-.35; put(fx,noise(1.1,90,420,1.1),dr); put(fx,creak(.5,120,.45),dr+.1); put(fx,buzz(.28),dr+.3)
put(fx,whoosh(.45,.5),nx-.1); clacks(nx+.1,sg,.5,.26); rocks(W('next','sharp')-.15,.6,16,.6); put(fx,pop(520,.45),W('next','sharp')-.1)
put(fx,thud(.6),sg); put(fx,horn(1.0,.26),sg+.05); put(fx,thud(.8),W('sign',"it's")); put(fx,pop(520,.45),W('sign','on')-.02); put(fx,whoosh(.28,.5),D-.3)
finish(music,fx,mus=None,fxg=.45)
