"""Speak og effekter til den bølgede mur. Musikken er slået fra: sæt mus=-25.5 nederst for at få den igen. python sound.py <work-mappe>"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../common'))
from synth import *
def kick(v=1): t=T(.32); return v*(np.sin(2*np.pi*np.cumsum(48+120*np.exp(-t*38))/SR)*np.exp(-t*11)+.15*click(1800,.32))
def snare(v=1): t=T(.2); return v*(.8*flt(rng.normal(0,1,len(t)),1500,'high')*np.exp(-t*26)+.5*np.sin(2*np.pi*190*t)*np.exp(-t*30))
def saw(m,d,v=1): t=T(d); f=hz(m); a=sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,9)); return v*flt(a,900)*np.minimum(1,t/.005)*np.exp(-t*4.5)
def rumble(d,v=1): t=T(d); return v*flt(flt(rng.normal(0,1,len(t)),160),35,'high')*4*np.sin(np.pi*t/d)**.7
def windy(d,v=1):
    t=T(d); n=rng.normal(0,1,len(t)); lo=flt(flt(n,350,'high'),900); hi=flt(flt(n,900,'high'),2200); w=.5+.5*np.sin(2*np.pi*.55*t+1)
    return v*(lo*(1-w)+hi*w)*np.minimum(1,t/.7)*np.minimum(1,(d-t)/.35)
def riser(d,v=1): t=T(d); return v*(np.sin(2*np.pi*np.cumsum(180*2**(t/d*2.2))/SR)*.25+flt(rng.normal(0,1,len(t)),2500,'high')*.5)*(t/d)**2.4
def brick(v=1): f=rng.uniform(420,1100); t=T(.14); return v*(np.sin(2*np.pi*f*t)*np.exp(-t*60)+.8*flt(rng.normal(0,1,len(t)),rng.uniform(900,2600))*np.exp(-t*45))
def boom(v=1): t=T(1.6); return v*(np.sin(2*np.pi*np.cumsum(34+75*np.exp(-t*9))/SR)*np.exp(-t*3.2)+.7*flt(rng.normal(0,1,len(t)),420)*np.exp(-t*5))
fl=W('storm','flatten'); tc=fl-.42; imp=tc+.62+.28; stg=SC('strange'); wi=W('brace','wind'); cnt=SC('count'); sg,nx=SC('sign'),SC('next')
bad=W('storm','bad'); mv=stg+.8
# 116 bpm i Am; trommer fra start, tavshed ved kollapset, fuldt beat til afsløringen
B=60/116; prog=[(45,[57,60,64,69]),(41,[57,60,65,69]),(48,[55,60,64,67]),(43,[55,59,62,67])]; pat=[0,2,None,3,None,2,1,3]
def section(a,e,lev):
    b=0
    while a+b*B<e-.05:
        t=a+b*B; r,ch=prog[(b//4)%4]
        for h in (0,1):
            u=t+h*B/2
            if u>=e: break
            put(music,saw(r-12+(12 if h else 0),.26,.30 if lev>1 else .2),u)
            q=pat[(b*2+h)%8]
            if q is not None: put(music,marimba(ch[q]+(12 if (b//4)%2 else 0),.22),u,1,-.35 if h else .35)
            if lev>1: put(music,shaker(.10 if h else .05),u,1,.3)
            if lev>2: put(music,pizz(ch[(b+h)%4]+12,.16),u+B/4,1,-.5)
        if b%2==0: put(music,kick(.75),t)
        if lev>2 and b%4==3: put(music,kick(.5),t+B/2)
        if b%2==1 and lev>1: put(music,snare(.24),t)
        b+=1
section(.08,bad,2); section(mv,wi-.3,2); section(wi-.3,cnt-.1,1); section(cnt,sg-.3,3); section(nx,tm['dur']-1.0,2)
for m in (45,57,64,69): put(music,marimba(m,.32),sg+1.05)
for i,m in enumerate((45,57,64,71,76)): put(music,marimba(m,.34),tm['dur']-.98+i*.035)
# start
put(fx,thud(.8),.02); d=W('wavy',"don't"); put(fx,thud(.5),d+.03); [put(fx,brick(.22),d+.03+i*.035,1,rng.uniform(-.6,.6)) for i in range(8)]
put(fx,slide(.5,.35),SC('storm')+.1); put(fx,clack(.7),W('storm','straight')+.25)
# storm og kollaps
a=W('storm','thin')+.2; put(fx,windy(imp+.9-a,.55),a); put(fx,riser(tc-bad+.1,.5),bad); put(fx,rumble(1.1,.35),bad+.1)
for x,v in ((tc-.1,.5),(tc+.07,.4)): put(fx,snare(v),x); put(fx,boom(.35),x)
for i in range(16): put(fx,brick(.3),tc+.15+i*.035,1,rng.uniform(-.7,.7))
put(fx,boom(1.5),imp-.08); put(fx,thud(1),imp-.08)
for i in range(60): x=rng.exponential(.38); put(fx,brick(.55*np.exp(-x*1.3)),imp-.12+x,1,rng.uniform(-.9,.9))
# tilbagespoling
rw=riser(.75,.5)[::-1]; put(fx,rw,stg); [put(fx,brick(.22),stg+.72*(i/22)**.7,1,rng.uniform(-.8,.8)) for i in range(22)]; put(fx,clack(.9),stg+.78); put(fx,thud(.5),stg+.8)
w1=W('strange','wavy'); put(fx,whoosh(.6,.5),w1-.4); put(fx,slide(.6,.25),W('strange','longer')-.3); put(fx,pop(640,.4),W('strange','longer')+.25); put(fx,pop(480,.35),W('strange','fewer')-.05); put(fx,pop(560,.35),W('strange','fewer')+.1)
# papir
def flap(v=1): t=T(.22); return v*flt(flt(rng.normal(0,1,len(t)),1100,'high'),6500)*np.exp(-t*16)*(.6+.4*np.sin(2*np.pi*34*t))
q=SC('paper'); put(fx,whoosh(.4,.5),q-.15); put(fx,flap(.4),q+.1); put(fx,flap(.35),W('paper','stand')+.4)
f=W('paper','flops'); put(fx,flap(.6),f-.05); put(fx,thud(.35),f+.33); put(fx,buzz(.10),f+.38)
b=W('paper','bend'); put(fx,whoosh(.35,.4),b-.1); put(fx,flap(.5),b+.2); put(fx,flap(.3),b+.55); put(fx,thud(.6),W('paper','suddenly')+.33); put(fx,ding(.25),W('paper','stands'))
# vind mod bølgemur
put(fx,whoosh(.4,.45),SC('brace')-.2); put(fx,windy(cnt-wi+.2,.42),wi-.3); put(fx,thud(.6),W('brace','pushes'))
e=W('brace','every'); st=(W('brace','next')-e+.35)/4.6
for i,m in enumerate((69,72,76,81)): put(fx,marimba(m,.5),e+.1+i*st)
# optælling
put(fx,whoosh(.4,.45),cnt-.2); [put(fx,brick(.16),cnt-.05+i*.03,1,i/8-.8) for i in range(13)]; put(fx,slide(.45,.3),W('count','second')-.1); put(fx,clack(.9),W('count','second')+.38)
v=W('count','wave')-.35; put(fx,whoosh(.6,.45),v-.2); [put(fx,brick(.16),v+i*.03,1,i/9-.8) for i in range(17)]
n=W('count','neither')-.1; [put(fx,click(1500+i*45,.04,.12),n+.95*(1-(1-i/20)**(1/3))) for i in range(20)]
put(fx,thud(.6),W('count','longer')-.05); put(fx,thud(.8),W('count','fewer')-.05); put(fx,ding(.28),W('count','fewer')+.15)
put(fx,boom(.35),sg); put(fx,thud(.6),sg); put(fx,thud(.8),W('sign',"it's"))
# jetmotor
t=T(tm['dur']-nx); put(fx,.12*(np.sin(2*np.pi*np.cumsum(520+60*np.minimum(1,t))/SR)*.5+flt(flt(rng.normal(0,1,len(t)),500,'high'),2400))*np.minimum(1,t/.5),nx-.05)
put(fx,whoosh(.5,.5),nx-.25); f=W('next','flattened'); put(fx,thud(1),f+.05); put(fx,clack(.8),f+.05); put(fx,pop(560,.4),W('next','next'))
finish(music,fx,mus=None,fxg=.5)
