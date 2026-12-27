"""Original musik + lydeffekter (syntetiseret her) og færdigt mix. python sound.py <work-mappe>"""
import sys, json, numpy as np, soundfile as sf, pyloudnorm as pyln
from scipy.signal import butter, sosfilt, resample_poly, fftconvolve
MUSIC=0  # 1 = med musik
WK=sys.argv[1]; SR=48000; tm=json.load(open(WK+'/timing.json')); N=int(tm['dur']*SR); rng=np.random.default_rng(3)
def W(sc,w,n=0): return [x for x in tm['words'] if x['scene']==sc and x['w'].strip('.,').lower()==w][n]['s']
def SC(i): return next(x['s'] for x in tm['scenes'] if x['id']==i)
flt=lambda a,f,b='low',o=2: sosfilt(butter(o,f,b,fs=SR,output='sos'),a)
T=lambda d: np.arange(int(d*SR))/SR
hz=lambda m: 440*2**((m-69)/12)
music=np.zeros((N+SR*3,2)); fx=np.zeros((N+SR*3,2))
def put(bus,a,t,g=1,pan=0):
    i=int(t*SR)
    if i<0 or i>=N: return
    a=a[:len(bus)-i]; bus[i:i+len(a),0]+=a*g*np.cos((pan+1)*np.pi/4)*1.2; bus[i:i+len(a),1]+=a*g*np.sin((pan+1)*np.pi/4)*1.2
def marimba(m,v=1):
    t=T(.9); f=hz(m); return v*(np.sin(2*np.pi*f*t)*np.exp(-t*6.5)+.28*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*20)+.08*np.sin(2*np.pi*f*9.6*t)*np.exp(-t*55))*np.minimum(1,t/.002)
def pizz(m,v=1):
    n=int(SR/hz(m)); b=flt(rng.uniform(-1,1,n),3200); L=int(.7*SR); o=np.zeros(L); o[:n]=b
    for i in range(n,L,n):
        e=min(n,L-i); s=o[i-n:i]; o[i:i+e]=(.5*(s+np.roll(s,1))*.972)[:e]
    return v*o*np.minimum(1,T(.7)/.001)
def bass(m,v=1): t=T(.55); f=hz(m); return v*(np.sin(2*np.pi*f*t)+.25*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t/.006)
def shaker(v=1): t=T(.07); return v*flt(rng.normal(0,1,len(t)),6500,'high')*np.exp(-t*60)
# 100 bpm, tørt og nysgerrigt: Am - F - Dm - E
B=.6; prog=[(45,[57,60,64,69]),(41,[57,60,65,69]),(38,[57,62,65,69]),(40,[56,59,64,68])]; pat=[0,None,2,1,None,3,2,None]
sign,nx=SC('sign'),SC('next'); b=0; t0=.08
while t0+b*B<tm['dur']-.9:
    t=t0+b*B; r,ch=prog[(b//4)%4]; hush=sign-.35<t<sign+1.3
    if not hush:
        if b%4==0: put(music,bass(r,.55),t)
        if b%4==2: put(music,bass(r+7,.38),t)
        for h in (0,1):
            q=pat[(b*2+h)%8]
            if q is not None: put(music,marimba(ch[q]+(12 if (b//8)%2 and h else 0),.26),t+h*B/2,1,-.35 if h else .35)
        if b>=8: put(music,pizz(ch[1],.22),t+B/2,1,.5); put(music,pizz(ch[2],.2),t+B/2,1,-.5)
        if b>=4:
            for h in (0,.5): put(music,shaker(.05 if h else .03),t+h*B,1,.25)
    b+=1
for m in (57,60,64,69): put(music,marimba(m,.3),sign+1.0-(.0 if m==57 else 0))
for i,m in enumerate((45,57,64,71)): put(music,marimba(m,.34) if m>45 else bass(45,.6),tm['dur']-.95+i*.03)
# --- effekter
def click(f=2400,d=.05,v=1): t=T(d); return v*(np.sin(2*np.pi*f*t)*np.exp(-t*110)+.7*np.sin(2*np.pi*f*1.71*t)*np.exp(-t*150)+.5*flt(rng.normal(0,1,len(t)),3000,'high')*np.exp(-t*260))
def clack(v=1): t=T(.16); return v*(click(1500,.16)+.8*np.sin(2*np.pi*310*t)*np.exp(-t*45))
def pop(f=520,v=1): t=T(.12); return v*np.sin(2*np.pi*np.cumsum(f*(1+.9*np.exp(-t*45)))/SR)*np.exp(-t*34)
def whoosh(d=.38,v=1):
    t=T(d); n=rng.normal(0,1,len(t)); e=np.sin(np.pi*t/d)**2; return v*(flt(flt(n,700,'high'),2600)*(1-t/d)+flt(flt(n,1800,'high'),6500)*(t/d))*e
def thud(v=1): t=T(.3); return v*(np.sin(2*np.pi*np.cumsum(70+80*np.exp(-t*40))/SR)*np.exp(-t*16)+.3*flt(rng.normal(0,1,len(t)),900)*np.exp(-t*60))
def ding(v=1): t=T(.8); return v*sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for a,f,k in((1,1318.5,7),(.5,1975.5,9),(.2,3951,16)))*np.minimum(1,t/.002)
def buzz(v=1): t=T(.3); return v*flt(np.sign(np.sin(2*np.pi*116*t))+np.sign(np.sin(2*np.pi*123*t)),1100)*np.minimum(1,t/.01)*np.exp(-t*7)
def slide(d=.3,v=1): t=T(d); return v*flt(flt(rng.normal(0,1,len(t)),2200,'high'),7000)*np.sin(np.pi*t/d)*(.7+.3*np.sin(2*np.pi*70*t))
s=SC('loose'); k=0
while s+k*np.pi/15<W('loose',"don't"): put(fx,click(2100+300*(k%2),.05,.20+.1*(k%2)),s+k*np.pi/15,1,-.4); k+=1
put(fx,pop(500,.3),W('loose','loose')); put(fx,whoosh(.35,.5),SC('glue')-.2)
g=W('glue','glue'); put(fx,pop(300,.5),g+.70); put(fx,pop(230,.35),g+.78); put(fx,pop(600,.28),g+.82)
put(fx,whoosh(.35,.45),W('glue','and')-.25); put(fx,ding(.16),W('glue','half')-.1); put(fx,buzz(.12),W('glue','wrong')-.03)
put(fx,whoosh(.45,.55),SC('short')-.2); put(fx,thud(.45),W('short','stranger')); put(fx,whoosh(.3,.3),W('short','the')-.15); put(fx,clack(.4),W('short','the')+.28); put(fx,pop(640,.4),W('short',"isn't")+.03)
for sc,a,f in(('pull','pull','inside'),('push','push','outside')):
    put(fx,whoosh(.35,.5),SC(sc)-.2)
    x=W(sc,'slides'); put(fx,slide(.3,.35),x-.05); put(fx,clack(.6),x+.27); put(fx,whoosh(.4,.2),W(sc,'so')+.1); put(fx,pop(620,.35),W(sc,f)+.03); put(fx,ding(.17),W(sc,f)+.27)
put(fx,thud(.6),W('push','wall')+.1)
put(fx,whoosh(.35,.45),SC('fill')-.2); put(fx,pop(560,.35),W('fill','thick')-.05); put(fx,whoosh(.35,.4),W('fill','and')-.3); put(fx,pop(640,.35),W('fill','missing')-.05)
x=W('fill','fills'); put(fx,whoosh(.45,.4),x-.75); put(fx,slide(.3,.3),x-.15); put(fx,clack(1.0),x+.16); put(fx,thud(.5),x+.16); put(fx,ding(.24),x+.4)
put(fx,thud(.55),sign); put(fx,thud(.75),W('sign',"it's")); put(fx,whoosh(.5,.5),nx-.25); put(fx,pop(480,.35),W('next','wavy')); put(fx,pop(560,.4),W('next','next'))
# let rumklang
L=int(.5*SR); ir=np.stack([rng.normal(0,1,L)*np.exp(-T(.5)*11) for _ in 'lr'],1); ir/=np.sqrt((ir**2).sum(0))
rev=lambda b,g: b+g*np.stack([fftconvolve(flt(b[:,i],5000),ir[:,i])[:len(b)] for i in(0,1)],1)
music=rev(music,.22)[:N]; fx=rev(fx,.12)[:N]
# --- stemme: rens, blød kompression, nærvær
v,r=sf.read(WK+'/voice.wav'); v=resample_poly(v,SR,r); v=np.pad(v,(0,max(0,N-len(v))))[:N]
v=flt(v,75,'high'); v=v+.22*flt(v,3200,'high',1)
env=np.sqrt(np.maximum(1e-9,sosfilt(butter(1,18,fs=SR,output='sos'),v**2))); th=.09; v*=np.where(env>th,(env/th)**(-.35),1)
M=pyln.Meter(SR); lv=lambda a,l: a*10**((l-M.integrated_loudness(a))/20)
v=lv(v,-16.5); music=lv(music,-27)*MUSIC; 
act=np.clip(sosfilt(butter(1,2.5,fs=SR,output='sos'),(env>.012).astype(float)),0,1)
music*=(1.75-.95*act)[:,None]                    # musikken løfter sig i pauserne
fx*=.42
mix=np.stack([v,v],1)+music+fx
fo=int(.35*SR); mix[-fo:]*=np.linspace(1,0,fo)[:,None]
mix=lv(mix,-14.5); pk=.84; over=np.abs(resample_poly(mix,4,1)).max(); 
# blød limiter
from scipy.ndimage import minimum_filter1d, uniform_filter1d
gn=np.minimum(1,pk/np.maximum(1e-9,np.abs(mix).max(1))); w=int(.004*SR); gn=uniform_filter1d(minimum_filter1d(gn,2*w),w); mix*=gn[:,None]
sf.write(WK+'/mix.wav',mix,SR,subtype='PCM_24')
print('LUFS',round(M.integrated_loudness(mix),1),'true peak dB',round(20*np.log10(np.abs(resample_poly(mix,4,1)).max()),2),'limiter min',gn.min().round(2))
