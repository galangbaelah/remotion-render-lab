import math, os, struct, wave
rate=48000; duration=8.0; n=int(rate*duration); samples=[0.0]*n
def tone(start,dur,freq,amp,kind='sine'):
    for i in range(int(start*rate),min(n,int((start+dur)*rate))):
        t=(i-int(start*rate))/rate; env=min(1,t*30)*math.exp(-3*t/dur)
        v=math.sin(2*math.pi*freq*t)
        if kind=='bell': v=(v+0.45*math.sin(2*math.pi*freq*2.76*t)+0.2*math.sin(2*math.pi*freq*5.4*t))/1.65
        samples[i]+=amp*env*v
def noise(start,dur,amp):
    seed=12345
    for i in range(int(start*rate),min(n,int((start+dur)*rate))):
        seed=(1103515245*seed+12345)&0x7fffffff; t=(i-int(start*rate))/rate
        samples[i]+=amp*math.sin(math.pi*t/dur)*((seed/0x40000000)-1)
noise(0,0.8,0.08)
for beat in range(16):
    notes=[261.63,329.63,392.0,523.25]
    tone(beat*0.5,0.42,notes[beat%4],0.055)
    tone(beat*0.5,0.18,65.41 if beat%2==0 else 98.0,0.09)
tone(4.60,0.75,1567.98,0.32,'bell'); tone(4.82,0.65,2093.0,0.22,'bell')
for j,f in enumerate([523.25,659.25,783.99,1046.5]): tone(6.65+j*0.16,0.55,f,0.11,'bell')
peak=max(abs(x) for x in samples) or 1; scale=min(0.85,0.85/peak)
os.makedirs('public', exist_ok=True)
with wave.open('public/audio.wav','wb') as out:
    out.setnchannels(1); out.setsampwidth(2); out.setframerate(rate)
    out.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,x*scale))*32767)) for x in samples))
print('generated public/audio.wav')
