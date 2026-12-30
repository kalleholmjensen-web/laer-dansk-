"""Speak og effekter til stenene under sporet, uden musik."""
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
lo,st,sh,ra,nx,sg=(SC(k) for k in('load','strange','sharp','rain','next','sign'))
def air(a,b,v=.12): d=b-a; put(fx,noise(d,200,900,v),a)
air(0,lo); air(st,ra); air(nx,D)
rocks(.34,1.15,70,1); put(fx,boom(.45),.5); dn=W('hook',"don't")-.08; [put(fx,noise(.2,1800,7000,.42),dn+.12+i*.24,1,(-.4,.4)[i%2]) for i in range(4)]; c=W('hook','clean')-.05; put(fx,buzz(.42),c+.2); put(fx,thud(.8),c+.2)
put(fx,horn(.6,.30,(311,370,415)),lo); rumble(lo,sh-4.4,.42); clacks(lo+.05,lo+1.1,.2,.5); put(fx,screech(.6,.10),lo+.65); put(fx,thud(1.2),lo+1.05); put(fx,boom(.55),lo+1.05); put(fx,pop(460,.45),W('load','thousands')-.1)
r=W('load','the')-.12; put(fx,whoosh(.4,.45),r-.05); p_=W('load','spread')-.1; rocks(p_-.1,.8,18,.55); put(fx,creak(.5,110,.35),p_); put(fx,ding(.4),W('load','sink')-.1)
put(fx,whoosh(.4,.45),st-.1); l=W('strange',"isn't")-.15; put(fx,creak(.55,150,.45),l); put(fx,whoosh(.6,.7),l); rocks(l,.6,16,.5); s_=W('strange','sits')-.02; put(fx,whoosh(.25,.5),s_-.22); put(fx,clang(.7),s_); put(fx,thud(1.2),s_); put(fx,boom(.5),s_); rocks(s_,.4,18,.6)
put(fx,whoosh(.35,.4),sh-.1); h=W('sharp','hold')-.1; [put(fx,creak(.22,170,.36),h+i*.70) or put(fx,thud(.5),h+.1+i*.70) for i in range(2)]; put(fx,ding(.3),W('sharp','sharp')-.1); rocks(W('sharp','sharp')-.1,.35,10,.5)
o=W('sharp','round')-.12; put(fx,whoosh(.3,.4),o-.08); q=W('sharp','roll')-.35; rumble(q,ra,.45); rocks(q,1.0,45,.75); put(fx,creak(.7,130,.45),q+.3); put(fx,buzz(.3),q+.6)
put(fx,noise(nx-ra,900,6500,.42),ra); put(fx,noise(nx-ra,200,700,.25),ra); [put(fx,drip(.5),ra+.2+i*.105,1,rng.uniform(-.7,.7)) for i in range(20)]; put(fx,ding(.32),W('rain','through')-.1)
put(fx,whoosh(.45,.5),nx-.1); rumble(nx,sg,.28); a=W('next','hair')-.35; put(fx,squeak(.4,520,.28),a); [put(fx,pop(500+60*i,.3),a+i*.05) for i in range(6)]
put(fx,thud(.6),sg); put(fx,thud(.8),W('sign',"it's")); put(fx,pop(520,.45),W('sign','on')-.02); put(fx,whoosh(.28,.6),D-.3)
finish(music,fx,mus=None,fxg=.45)
