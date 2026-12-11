import math
from PIL import Image,ImageDraw
AL=math.radians(38)
def walk(spec,h0,start=(0.0,0.0)):
  P=[];u,v=start;h=h0
  for s in spec:
    if s[0]=='go':
      L=s[1]
      if L<=1e-6:continue
      n=max(1,round(L/140))
      for k in range(1,n+1):P.append((u+math.cos(h)*L*k/n,v+math.sin(h)*L*k/n))
      u+=math.cos(h)*L;v+=math.sin(h)*L
    else:
      deg,r=s[1],s[2];a=math.radians(deg);sg=1 if a>0 else -1
      cu=u-sg*r*math.sin(h);cv=v+sg*r*math.cos(h);n=math.ceil(abs(deg)/10)
      for k in range(1,n+1):
        t=h+a*k/n;P.append((cu+sg*r*math.sin(t),cv-sg*r*math.cos(t)))
      h+=a;u,v=P[-1]
  return P,(u,v),h
def zig(t,r,s):return [('turn',t,r),('go',s),('turn',-t,r),('turn',-t,r),('go',s),('turn',t,r)]
def straight(L,chics):
  out=[];pos=0
  for c in chics:
    p=c[0];sp=zig(*c[1:]) if len(c)==4 else c[1]
    out.append(('go',p-pos));_,e,_=walk(sp,0);assert abs(e[1])<1e-6;out+=sp;pos=p+e[0]
  assert L-pos>-1e-6,('straight too short',L,pos);out.append(('go',L-pos));return out
def loop(L,r,sg,legA=[],endC=[],legB=[]):
  E=2*(L*math.sin(AL)-r*math.cos(AL))
  return straight(L,legA)+[('turn',sg*128,r)]+straight(E,endC)+[('turn',sg*128,r)]+straight(L,legB),E
def resample(P):
  pts=P+[P[0]];S=[pts[0]];acc=0
  for i in range(1,len(pts)):
    a=pts[i-1];b=pts[i];d=math.dist(a,b)
    while acc+d>=14:
      t=(14-acc)/d;a=(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t);S.append(a);d=math.dist(a,b);acc=0
    acc+=d
  return S
def check_plot(P,out,label=True):
  S=resample(P);N=len(S)
  worst=(1e9,0,0)
  for i in range(0,N,2):
    for j in range(i+40,N,2):
      if N-(j-i)<40:continue
      if math.hypot(*S[i])<330 and math.hypot(*S[j])<330:continue
      d=math.dist(S[i],S[j])
      if d<worst[0]:worst=(d,i,j)
  xs=[p[0] for p in S];ys=[p[1] for p in S];M=300;x0,y0=min(xs)-M,min(ys)-M;sc=0.25
  W=int((max(xs)+M-x0)*sc);H=int((max(ys)+M-y0)*sc)
  im=Image.new('RGB',(W,H),(214,160,96));d=ImageDraw.Draw(im);q=[((x-x0)*sc,(y-y0)*sc) for x,y in S]
  for k in range(N):
    x,y=q[k];rr=110*sc;d.ellipse([x-rr,y-rr,x+rr,y+rr],fill=(160,80,55))
  d.line(q+[q[0]],fill=(255,255,255),width=1)
  if label:
    for k in range(0,N,40):d.text(q[k],str(k),fill=(0,0,0))
  im.save(out)
  print(f'length {N*14}  extent {round(max(xs)-min(xs))}x{round(max(ys)-min(ys))}  closest other road {round(worst[0])} at {worst[1]},{worst[2]} (want >=320)')
