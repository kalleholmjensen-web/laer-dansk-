import numpy as np, wave, sys
SR=44100; DUR=float(sys.argv[1]); N=int(SR*DUR)
L=np.zeros(N); R=np.zeros(N)
def hz(m): return 440*2**((m-69)/12)
beat=60/76; bar=beat*4
prog=[[50,57,62,66],[45,57,61,64],[47,54,62,66],[43,55,59,62]]  # D A Bm G
def piano(m,t0,vel,pan):
    n=int(SR*3.5); t=np.arange(n)/SR; f=hz(m)
    env=np.exp(-t*1.6)*(1-np.exp(-t*300))
    sig=(np.sin(2*np.pi*f*t)+0.35*np.sin(4*np.pi*f*t)*np.exp(-t*2)+0.12*np.sin(6*np.pi*f*t)*np.exp(-t*3))*env*vel
    i=int(t0*SR); j=min(N,i+n); 
    if i>=N: return
    L[i:j]+=sig[:j-i]*(1-pan); R[i:j]+=sig[:j-i]*pan
def pad(notes,t0,length):
    n=int(SR*(length+1.5)); t=np.arange(n)/SR
    env=np.minimum(1,t/1.2)*np.clip((length+1.5-t)/1.5,0,1)
    sig=np.zeros(n)
    for m in notes:
        for d in(-0.08,0.08):
            sig+=np.sin(2*np.pi*hz(m+12)*(1+d/100)*t+np.sin(2*np.pi*0.2*t))
    sig*=env*0.035
    i=int(t0*SR); j=min(N,i+n)
    if i>=N: return
    L[i:j]+=sig[:j-i]; R[i:j]+=sig[:j-i]
arp=[0,1,2,3,2,1,3,2]
t=0;k=0
while t<DUR:
    ch=prog[k%4]
    pad(ch,t,bar)
    piano(ch[0]-12,t,0.30,0.45)
    if t>bar*1.5:
        for s in range(8):
            piano(ch[arp[s]]+12,t+s*beat/2,0.13 if s%2 else 0.18,0.35+0.3*(s%2))
    t+=bar;k+=1
# simple stereo reverb (feedback delays)
for d,g in [(0.137,0.35),(0.229,0.28),(0.311,0.22),(0.419,0.16)]:
    s=int(d*SR); L[s:]+=g*R[:-s]; R[s:]+=g*L[:-s]
st=np.stack([L,R],1); st/=np.abs(st).max()*1.15
fi=int(SR*2); fo=int(SR*3)
st[:fi]*=np.linspace(0,1,fi)[:,None]; st[-fo:]*=np.linspace(1,0,fo)[:,None]
w=wave.open('music.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((st*32767).astype(np.int16).tobytes()); w.close()
