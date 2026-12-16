import numpy as np, wave
sr=44100; D=37.0; N=int(sr*D)
L=np.zeros(N); R=np.zeros(N)
bpm=100; beat=60/bpm; bar=beat*4
def mtof(m): return 440*2**((m-69)/12)
rng=np.random.default_rng(7)
def add(sig,t0,pan=0.0,gain=1.0):
    i=int(t0*sr); n=min(len(sig),N-i)
    if n<=0: return
    L[i:i+n]+=sig[:n]*gain*(1-pan)/1.0; R[i:i+n]+=sig[:n]*gain*(1+pan)/1.0
def env(n,a,r,sus=1.0):
    e=np.ones(n)*sus; ai=int(a*sr); ri=int(r*sr)
    e[:ai]=np.linspace(0,1,ai)*sus if ai else e[:ai]
    if ri: e[-ri:]*=np.linspace(1,0,ri)
    return e
def pad(m,dur):
    n=int(dur*sr); t=np.arange(n)/sr; s=np.zeros(n)
    for d in (-0.08,0,0.07):
        f=mtof(m+d)
        for h,a in ((1,1),(2,.35),(3,.15),(4,.07)):
            s+=a*np.sin(2*np.pi*f*h*t+rng.random()*6)
    return s*env(n,0.6,0.8)*0.05
def pluck(m,dur=0.9):
    n=int(dur*sr); t=np.arange(n)/sr; f=mtof(m)
    s=(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*2*f*t)+.15*np.sin(2*np.pi*3*f*t))*np.exp(-t*5)
    s*=np.minimum(1,t/0.004); return s*0.11
def bass(m,dur):
    n=int(dur*sr); t=np.arange(n)/sr; f=mtof(m)
    s=np.sin(2*np.pi*f*t)+.25*np.sin(2*np.pi*2*f*t)
    return s*env(n,0.02,0.15)*0.16
def kick():
    n=int(.35*sr); t=np.arange(n)/sr; f=50+90*np.exp(-t*30)
    return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*9)*0.42
def hat():
    n=int(.06*sr); t=np.arange(n)/sr; s=rng.standard_normal(n); s=np.diff(np.concatenate([[0],s]))
    return s*np.exp(-t*70)*0.035
def clap():
    n=int(.2*sr); t=np.arange(n)/sr; s=rng.standard_normal(n)
    return s*np.exp(-t*22)*0.07
# C - G - Am - F  (MIDI chord tones)
prog=[[48,[60,64,67,72]],[43,[59,62,67,71]],[45,[60,64,69,72]],[41,[60,65,69,72]]]
nb=int(np.ceil(32.4/bar))
for b in range(nb):
    t0=b*bar; root,ch=prog[b%4]
    for m in ch[:3]: add(pad(m,bar+0.6),t0,pan=rng.uniform(-.3,.3))
    if b>=1: 
        for k in range(4): add(bass(root,beat*0.9),t0+k*beat)
    arp=[ch[0],ch[1],ch[2],ch[3],ch[2],ch[1],ch[3]+0,ch[2]]
    for k in range(8):
        add(pluck(arp[k]+12 if b>=6 else arp[k]),t0+k*beat/2,pan=(-.35 if k%2 else .35))
    if b>=2:
        for k in range(4):
            add(kick(),t0+k*beat)
            add(hat(),t0+k*beat+beat/2,pan=.2)
            if b>=6: add(hat(),t0+k*beat+beat/4,pan=-.2,gain=.6)
        if b>=4:
            add(clap(),t0+beat); add(clap(),t0+3*beat)
# final resolve on C, ringing out
tf=nb*bar
for m in (48,60,64,67,72,76): add(pad(m,D-tf),tf,gain=1.3)
add(pluck(84,2.5),tf); add(pluck(79,2.5),tf+0.15)
# simple stereo delay for space
dl=int(beat*0.75*sr)
L[dl:]+=R[:-dl]*0.22; R[dl:]+=L[:-dl]*0.22
mix=np.stack([L,R],1)
fade=np.ones(N); fi=int(1.0*sr); fo=int(3.0*sr)
fade[:fi]=np.linspace(0,1,fi); fade[-fo:]=np.linspace(1,0,fo)
mix*=fade[:,None]
mix/=np.max(np.abs(mix))/0.89
mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.89
with wave.open(__import__('sys').argv[1],'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((mix*32767).astype('<i2').tobytes())
print('bars',nb,'end',nb*bar)
