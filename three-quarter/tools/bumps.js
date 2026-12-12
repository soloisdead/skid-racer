// Car-to-car bumps on the straightest flat stretch of a circuit, both cars driving straight on with the gas on and no steering, so only the bump turns them: a rear-end hit (470 into 300),
// a side-by-side shove (both 420, the player's car turned 12° into the other) and a T-bone (420 at 90° into one doing 300).
// Prints, for each car, its speed before, 0.15 s after and 0.5 s after the hit, how far it turned in that 0.5 s and how high it popped up (Toy hop, build 60)
// (in the T-bone the hitting car runs on into the road edge after about 0.4 s), so spin and lost speed can be compared.
// Usage: node bumps.js [handling] [circuit]   e.g. node bumps.js toy,refined
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),errs=[];
for(const hd of (process.argv[2]||'toy').split(',')){const tk=process.argv[3]||'fig8';
 const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(([tk,hd])=>{localStorage.clear();localStorage.setItem('skidracer34.circuit',tk);localStorage.setItem('skidracer34.handling',hd)},[tk,hd]);
 await p.goto('file://'+path.join(__dirname,'out','test.html'));await p.waitForFunction(()=>window.SR&&SR.ready,{timeout:30000});
 const r=await p.evaluate(()=>{SR.startRace();for(let i=0;i<200;i++)SR.update(1/60);const C=SR.cars,P=C[0],B=C[1],S=SR.S,N=SR.N,out=[];
  const dir=k=>Math.atan2(S[(k+1)%N][1]-S[k][1],S[(k+1)%N][0]-S[k][0]);let k=0,bs=1e9;
  for(let i=0;i<N;i++){let t=0;for(let j=0;j<30;j++){let d=dir((i+j+1)%N)-dir((i+j)%N);t+=Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))+Math.abs(SR.E[(i+j)%N])+(Math.abs(((i+j-SR.J)%N+N)%N)<12||Math.abs(((SR.J-i-j)%N+N)%N)<12?9:0)}if(t<bs){bs=t;k=i}}
  const a0=dir(k),nx=-Math.sin(a0),ny=Math.cos(a0),fx=Math.cos(a0),fy=Math.sin(a0);
  const put=(c,x,y,a,v,idx)=>{c.x=x;c.y=y;c.a=a;c.vx=Math.cos(a)*v;c.vy=Math.sin(a)*v;c.idx=c.ri=idx;c.loose=0;c.steer=0;c.z=0;c.ai=false;c.fin=null};
  const x0=S[k][0],y0=S[k][1],sp=c=>Math.hypot(c.vx,c.vy);
  const cases={
   'rear-end':()=>{put(P,x0,y0,a0,470,k);put(B,x0+fx*45,y0+fy*45,a0,300,k+3)},
   'side shove':()=>{put(P,x0-nx*20,y0-ny*20,a0+.21,420,k);put(B,x0+nx*20,y0+ny*20,a0,420,k)},
   'rear corner':()=>{put(P,x0,y0,a0,470,k);put(B,x0+fx*45+nx*20,y0+fy*45+ny*20,a0,300,k+3)},
   'T-bone at the nose':()=>{put(B,x0+fx*45,y0+fy*45,a0,300,k+3);put(P,x0+fx*60-nx*60,y0+fy*60-ny*60,a0+Math.PI/2,420,k+4)},
   'T-bone':()=>{put(B,x0+fx*30,y0+fy*30,a0,300,k+2);put(P,x0+fx*60-nx*60,y0+fy*60-ny*60,a0+Math.PI/2,420,k+4)}};
  for(const [name,set] of Object.entries(cases)){C.slice(2).forEach(c=>{c.x+=9000;c.y+=9000});set();
   const pa=[P.a,B.a],hz=[0,0];let hit=-1,v0=[sp(P),sp(B)],res='no hit';
   for(let i=0;i<90;i++){const before=[sp(P),sp(B)],ba=[P.a,B.a];SR.update(1/60);if(hit>=0){hz[0]=Math.max(hz[0],P.z);hz[1]=Math.max(hz[1],B.z)}
    if(hit<0&&Math.hypot(P.x-B.x,P.y-B.y)<36){hit=i;v0=before;pa[0]=ba[0];pa[1]=ba[1]}
    if(hit>=0&&i==hit+9)var q=[sp(P),sp(B)];if(hit>=0&&i==hit+30){const turn=c=>Math.abs(Math.atan2(Math.sin(c.a-pa[C.indexOf(c)]),Math.cos(c.a-pa[C.indexOf(c)])))*180/Math.PI;
     res=`player ${v0[0].toFixed(0)}→${q[0].toFixed(0)}→${sp(P).toFixed(0)} turned ${turn(P).toFixed(0)}° hop ${hz[0].toFixed(0)} | other ${v0[1].toFixed(0)}→${q[1].toFixed(0)}→${sp(B).toFixed(0)} turned ${turn(B).toFixed(0)}° hop ${hz[1].toFixed(0)}`}}
   out.push(name+': '+res)}
  return 'sample '+k+'\n    '+out.join('\n    ')});
 console.log(hd+'\n    '+r);await p.close()}
console.log(errs.length?'ERRORS:\n'+errs.join('\n'):'no page errors');await b.close()})();
