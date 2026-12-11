// Crossroads: takes the kicker aimed off-line by several angles (so it lands beside the crossing), then drives on along the
// route. Prints how many frames WRONG WAY showed (should be 0) and the car's road/route samples every 1/3 s.
// Usage: node wrongway.js [handling]   e.g. node wrongway.js toy,refined
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();
for(const hd of (process.argv[2]||'toy').split(','))for(const off of [-.5,-.35,-.2,0,.2,.35,.5]){const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
 await p.addInitScript(hd=>{localStorage.clear();localStorage.setItem('skidracer34.circuit','x8');localStorage.setItem('skidracer34.handling',hd)},hd);
 await p.goto('file://'+path.join(__dirname,'out','test.html'));await p.waitForFunction(()=>window.SR&&SR.ready);
 const r=await p.evaluate(off=>{SR.startRace();for(let i=0;i<200;i++)SR.update(1/60);const P=SR.player,S=SR.S,N=SR.N,J=SR.J;
  const k=(J-30+N)%N;P.x=S[k][0];P.y=S[k][1];const a=Math.atan2(S[k+1][1]-S[k][1],S[k+1][0]-S[k][0]);P.a=a;P.vx=Math.cos(a)*440;P.vy=Math.sin(a)*440;P.idx=P.ri=k;P.dist=k;
  SR.cars.slice(1).forEach(c=>{c.x+=5000});let log=[],ww=0,air=false;
  for(let i=0;i<60*6;i++){const s=Math.hypot(P.vx,P.vy),t=(P.ri+5+Math.floor(s/45))%N;let want=Math.atan2(S[t][1]-P.y,S[t][0]-P.x);
   if(P.idx<J-2&&P.idx>J-40)want+=off; SR.aim=want;SR.update(1/60);if(P.z>0)air=true;
   if(P.wwN>40)ww++; if(i%20==0)log.push(`${i}:idx${P.idx} ri${P.ri}${P.off?' OFF':''}${P.z>0?' air':''}`)}
  return 'WW frames '+ww+'\n    '+log.join(' ')},off);
 console.log(hd,'offset',off,r);await p.close()}
await b.close()})();
