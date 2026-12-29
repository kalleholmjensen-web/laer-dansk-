"""Speak og effekter til dækkets hår, uden musik."""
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
sy,my,mo,ai,an,se,sg=(SC(k) for k in('stay','myth','mold','air','answer','send','sign'))
def servo(d=.4,v=1): t=T(d); f=260+420*np.sin(np.pi*t/d); return v*flt(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),1800)*np.sin(np.pi*t/d)*.5
def hiss(d,v=1): t=T(d); return v*flt(rng.normal(0,1,len(t)),2600,'high')*np.minimum(1,t/.02)*np.exp(-t*3/d)
put(fx,noise(D,180,800,.10),0)
[put(fx,pop(380+45*i,.42),.18+i*.035,1,(-.5,.5)[i%2]) for i in range(9)]; put(fx,squeak(.4,480,.3),.2); put(fx,boom(.3),.2)
dn=W('hook',"don't")-.08; h=W('hook','shave')-.04; t_=T(sy-dn); put(fx,.20*flt(np.sign(np.sin(2*np.pi*122*t_)),1500)*np.minimum(1,t_/.05)*np.where(t_>h+.2-dn,.35,1),dn); put(fx,buzz(.42),h+.2); put(fx,thud(.8),h+.2)
put(fx,whoosh(.35,.5),sy-.1); k=W('stay','follow')+.12; put(fx,click(1500,.07,.9),k); put(fx,pop(640,.6),k+.02); put(fx,ding(.42),k+.06); put(fx,pop(480,.45),W('stay','stay')-.1)
put(fx,whoosh(.35,.45),my-.1); rumble(my,mo,.34); [put(fx,buzz(.34),W('myth',q)-d) or put(fx,thud(.7),W('myth',q)-d) for q,d in(('grip',.1),('quieter',.25))]
put(fx,whoosh(.35,.45),mo-.1); put(fx,squeak(.3,300,.25),mo+.4); p_=W('mold','pressed')-.02; put(fx,creak(.3,160,.4),p_); put(fx,clang(.9),p_+.28); put(fx,thud(1.3),p_+.28); put(fx,boom(.55),p_+.28); put(fx,hiss(1.2,.42),p_+.34)
put(fx,whoosh(.35,.4),ai-.1); [put(fx,drip(.55),ai+.15+i*.12,1,rng.uniform(-.6,.6)) for i in range(6)]; o=W('air','holes')-.15; put(fx,buzz(.32),o); v=W('air','tiny')-.15; [put(fx,click(1300+130*i,.05,.6),v+i*.07) for i in range(5)]; put(fx,servo(.4,.22),v)
e=W('answer','escapes')-.2; put(fx,hiss(.9,.6),e); [put(fx,pop(520+80*i,.35),e+.35+i*.06) for i in range(5)]; put(fx,squeak(.8,260,.26),W('answer','little')-.1); q=W('answer',"that's")-.12; put(fx,whoosh(.45,.8),q); put(fx,ding(.55),q+.36); put(fx,pop(500,.5),q+.36)
put(fx,whoosh(.4,.4),se-.1); put(fx,whoosh(1.3,.75),se+.2); put(fx,pop(560,.5),W('send','friend')-.1)
put(fx,thud(.6),sg); put(fx,thud(.8),W('sign',"it's")); put(fx,pop(520,.45),W('sign','on')-.02); put(fx,squeak(.22,500,.25),D-.26)
finish(music,fx,mus=None,fxg=.45)
