"""Speak og effekter til fingrene, uden musik. python sound.py <work-mappe>"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../common"))
from synth import *
def boom(v=1): t=T(1.4); return v*(np.sin(2*np.pi*np.cumsum(36+75*np.exp(-t*9))/SR)*np.exp(-t*3.4)+.5*flt(rng.normal(0,1,len(t)),420)*np.exp(-t*6))
def noise(d,lo,hi,v=1): t=T(d); return v*flt(flt(rng.normal(0,1,len(t)),lo,"high"),hi)*np.minimum(1,t/min(.3,d/3))*np.minimum(1,(d-t)/min(.3,d/3))
def drip(v=1): t=T(.16); f=rng.uniform(700,1250); return v*np.sin(2*np.pi*np.cumsum(f*(1+.8*t/.16))/SR)*np.exp(-t*28)*np.minimum(1,t/.004)
def zap(v=1): t=T(.22); return v*flt(np.sign(np.sin(2*np.pi*(90+rng.uniform(0,40))*t))*rng.normal(0,1,len(t)),700,"high")*np.exp(-t*16)
def squeak(d=.4,f=620,v=1): t=T(d); return v*np.sin(2*np.pi*np.cumsum(f*(1+.35*np.sin(np.pi*t/d)))/SR+1.2*np.sin(2*np.pi*31*t))*np.sin(np.pi*t/d)**2
def crack(v=1): t=T(.25); return v*flt(rng.normal(0,1,len(t)),1200,"high")*(np.exp(-t*50)+.5*np.exp(-((t-.07)*90)**2)+.4*np.exp(-((t-.13)*90)**2))
sg,nx=SC('sign'),SC('next'); D=tm['dur']
put(fx,noise(.9,300,3500,.45),0); put(fx,thud(.6),.05)
for i in range(16): put(fx,drip(.22),.25+rng.uniform(0,2.6),1,rng.uniform(-.7,.7))
put(fx,whoosh(.6,.4),W('hook','body')-.1)
# nerven
a=SC('nerve'); put(fx,whoosh(.4,.4),a-.1); [put(fx,click(1400+i*160,.05,.18),a+.1+i*.07) for i in range(5)]
c=W('nerve','nerve')+.15; put(fx,zap(.9),c); put(fx,thud(1),c); put(fx,slide(.7,.3),c+.15); put(fx,pop(520,.4),W('nerve','wrinkle')-.3)
b=SC('strange'); put(fx,whoosh(.45,.5),b-.1); put(fx,pop(440,.4),W('strange','stranger')-.1); s=W('strange','shrinking')-.25; put(fx,squeak(.8,420,.16),s); put(fx,slide(.8,.35),s)
# indeni
i0=SC('inside'); put(fx,whoosh(.6,.5),i0+.15); hb=i0+.9
while hb<W('inside','shrinks')+.5: put(fx,thud(.42),hb); put(fx,thud(.28),hb+.17); hb+=.82
[put(fx,zap(.22),W('inside','nerves')+k*.17,1,.3-.2*k) for k in range(4)]
put(fx,squeak(.7,300,.16),W('inside','tighten')); put(fx,slide(.8,.4),W('inside','shrinks')-.3); put(fx,slide(1.1,.22),W('inside','skin')-.1); put(fx,ding(.12),W('inside','same')+.2)
f=W('inside','folds')-.3; [put(fx,pop(380+k*45,.34),f+k*.045,1,k/6-.6) for k in range(9)]; put(fx,thud(.7),f+.35)
# dæk og greb
q=W('grip','tire')-.45; put(fx,whoosh(.45,.5),q); put(fx,thud(.8),q+.4); put(fx,noise(W('grip','test')-q-.8,120,900,.35),q+.45)
e=W('grip','test')-.35; put(fx,whoosh(.4,.5),e); put(fx,squeak(.45,700,.2),W('grip','five')+.1); put(fx,pop(520,.35),W('grip','five')-.1); put(fx,pop(620,.4),W('grip','wrinkled')-.1)
l=W('grip','lighter'); put(fx,squeak(.35,820,.15),l-.1); put(fx,slide(.8,.35),l-.2); put(fx,clack(.6),l+.6); put(fx,ding(.3),W('grip','wet')+.05)
put(fx,boom(.35),sg); put(fx,thud(.6),sg); put(fx,thud(.8),W('sign',"it's")); [put(fx,drip(.18),sg+.4+k*.33,1,rng.uniform(-.6,.6)) for k in range(5)]
put(fx,noise(D-nx,90,700,.55),nx-.05); put(fx,whoosh(.45,.4),nx-.1); h=W('next','hole'); put(fx,whoosh(.9,.35),h-.7); put(fx,pop(640,.5),h); put(fx,clack(.7),W('next','next'))
finish(music,fx,mus=None,fxg=.5)
