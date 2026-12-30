"""Speak og effekter til bagagemærket, uden musik."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../common"))
from synth import *
def boom(v=1): t=T(1.4); return v*(np.sin(2*np.pi*np.cumsum(36+75*np.exp(-t*9))/SR)*np.exp(-t*3.4)+.5*flt(rng.normal(0,1,len(t)),420)*np.exp(-t*6))
def noise(d,lo,hi,v=1): t=T(d); return v*flt(flt(rng.normal(0,1,len(t)),lo,"high"),hi)*np.minimum(1,t/min(.3,d/3))*np.minimum(1,(d-t)/min(.3,d/3))
def drip(v=1): t=T(.16); f=rng.uniform(700,1250); return v*np.sin(2*np.pi*np.cumsum(f*(1+.8*t/.16))/SR)*np.exp(-t*28)*np.minimum(1,t/.004)
def zap(v=1): t=T(.22); return v*flt(np.sign(np.sin(2*np.pi*(90+rng.uniform(0,40))*t))*rng.normal(0,1,len(t)),700,"high")*np.exp(-t*16)
def squeak(d=.4,f=620,v=1): t=T(d); return v*np.sin(2*np.pi*np.cumsum(f*(1+.35*np.sin(np.pi*t/d)))/SR+1.2*np.sin(2*np.pi*31*t))*np.sin(np.pi*t/d)**2
def crack(v=1): t=T(.25); return v*flt(rng.normal(0,1,len(t)),1200,"high")*(np.exp(-t*50)+.5*np.exp(-((t-.07)*90)**2)+.4*np.exp(-((t-.13)*90)**2))
D=tm['dur']; an,st,nu,pe,nx,sg=(SC(k) for k in('angle','strange','num','peel','next','sign'))
def rumble(a,b,v=.3):
    d=b-a; t=T(d); n=rng.normal(0,1,len(t)); put(fx,v*(flt(n,180)*2.2+flt(flt(n,400,'high'),1100)*.35)*np.minimum(1,t/.08)*np.minimum(1,(d-t)/.12),a)
def clacks(a,b,step=.42,v=.42):
    x=a+.1
    while x<b-.15: put(fx,clack(v),x); put(fx,thud(v*.7),x); put(fx,clack(v*.8),x+.09); x+=step
def grind(d,v=1): t=T(d); return v*flt(rng.normal(0,1,len(t)),2200,'high')*(.6+.4*np.sign(np.sin(2*np.pi*53*t)))*np.minimum(1,t/.01)*np.exp(-t*2)
def screech(d,v=1): t=T(d); f=2350+130*np.sin(2*np.pi*9*t); return v*np.sin(2*np.pi*np.cumsum(f)/SR)*(.7+.3*np.sin(2*np.pi*31*t))*np.minimum(1,t/.04)*np.exp(-t*2.6)
def clang(v=1): t=T(.8); return v*sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for a,f,k in((1,287,8),(.7,533,11),(.5,912,14),(.3,1507,20)))
def belt(a,b,v=.22):
    d=b-a; t=T(d); n=rng.normal(0,1,len(t)); put(fx,v*(flt(n,240)*2+flt(flt(n,500,'high'),1500)*.3+.10*np.sin(2*np.pi*58*t)+.05*np.sin(2*np.pi*116*t))*(.85+.15*np.sin(2*np.pi*7*t))*np.minimum(1,t/.12)*np.minimum(1,(d-t)/.12),a)
    x=a+.15
    while x<b-.1: put(fx,click(700,.05,v*.5),x); x+=.21
def beep(f=1850,d=.11,v=1): t=T(d); return v*(np.sin(2*np.pi*f*t)+.2*np.sin(4*np.pi*f*t))*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.02)
def servo(d=.4,v=1): t=T(d); f=260+420*np.sin(np.pi*t/d); return v*flt(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),1800)*np.sin(np.pi*t/d)*.5
def drop(v=1): return v*(np.pad(thud(1),(0,int(.2*SR)))+.5*np.pad(clack(1),(0,int(.5*SR)-len(clack(1)))))
belt(0,nx,.24); belt(sg,D,.24)
fxx=W('hook','fix')-.05; put(fx,servo(.3,.35),.26); put(fx,clang(.6),.42); put(fx,thud(1),.42); put(fx,servo(.25,.35),fxx); put(fx,buzz(.4),fxx+.22); put(fx,buzz(.35),fxx+.5); put(fx,thud(.8),fxx+.22)
put(fx,whoosh(.45,.55),an-.1); [put(fx,drop(.75),an+x,p) for x,p in((.1,-.3),(.62,.3),(1.15,-.2),(1.7,.35))]
tw=W('angle','twice'); put(fx,whoosh(.4,.4),W('angle','so')-.2); put(fx,pop(520,.5),tw-.15); put(fx,pop(700,.5),tw+.12); o=W('angle','one'); put(fx,servo(.9,.18),o-.1); li=W('angle','lines'); put(fx,beep(1850,.13,.42),li-.08); put(fx,ding(.35),li+.02)
put(fx,whoosh(.5,.5),st-.1); put(fx,servo(1.0,.2),st+.4); w=W('strange','where'); [put(fx,pop(360+70*i,.35),w-.05+i*.05,(-.5,.5)[i%2]) for i in range(5)]; put(fx,buzz(.18),w+.3)
put(fx,whoosh(.4,.45),nu-.1); [put(fx,click(900+60*i,.06,.55),nu+.05+i*.075) for i in range(10)]
l=W('num','license')-.12; put(fx,clang(.45),l+.08); put(fx,thud(.9),l+.05)
a=W('num','airport')-.1; e=W('num','looks')+.16; put(fx,whoosh(.3,.35),a-.05); x=a+.1
while x<e: put(fx,click(1700,.03,.35),x); x+=.055
put(fx,beep(2100,.12,.42),e); r_=W('num','arm')-.22; put(fx,whoosh(.4,.5),r_-.1); h=W('num','shoves')-.02; put(fx,servo(.35,.6),h-.05); put(fx,thud(1.1),h+.24); put(fx,clang(.5),h+.24); put(fx,noise(1.2,300,1500,.35),h+.3,.3); put(fx,ding(.35),W('num','right')-.02)
put(fx,whoosh(.4,.45),pe-.1); y=W('peel','old')-.05; put(fx,noise(.42,1500,7000,.55),y); put(fx,whoosh(.35,.5),y+.2,-.2); q=W('peel','numbers')-.4; put(fx,pop(420,.5),q,-.3); put(fx,pop(640,.5),q+.1,.3); c=W('peel','confuse')-.05; [put(fx,buzz(.32),c+i*.33) for i in range(3)]
put(fx,whoosh(.5,.55),nx-.1); put(fx,noise(sg-nx,150,900,.5),nx); hn=T(.9); put(fx,.28*flt(sum(np.sign(np.sin(2*np.pi*f*hn)) for f in(92,116)),500)*np.minimum(1,hn/.08)*np.minimum(1,(.9-hn)/.2),W('next','ships')-.1); put(fx,pop(330,.5),W('next','giant')-.1)
put(fx,thud(.6),sg); put(fx,thud(.8),W('sign',"it's")); put(fx,pop(520,.45),W('sign','on')-.02); put(fx,servo(.25,.25),D-.27)
finish(music,fx,mus=None,fxg=.45)
