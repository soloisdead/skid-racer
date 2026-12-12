// Drives the player's car into the side wall of the straightest flat stretch (away from bridges and jumps) at several angles, at speed 450, aiming down the road
// afterwards like a Point player. Prints the lowest speed after the hit, the speed 1 s after it and how long it took to
// get back to 90% of the speed before, and how high the car popped up (Toy, build 61). Usage: node walls.js [handling] [circuit] [sample]   e.g. node walls.js toy,refined
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),errs=[];
for(const hd of (process.argv[2]||'toy').split(',')){const tk=process.argv[3]||'fig8',k0=+(process.argv[4]||0);
 const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(([tk,hd])=>{localStorage.clear();localStorage.setItem('skidracer34.circuit',tk);localStorage.setItem('skidracer34.handling',hd)},[tk,hd]);
 await p.goto('file://'+path.join(__dirname,'out','test.html'));await p.waitForFunction(()=>window.SR&&SR.ready,{timeout:30000});
 const r=await p.evaluate(k0=>{SR.startRace();for(let i=0;i<200;i++)SR.update(1/60);const P=SR.player,S=SR.S,N=SR.N,out=[];SR.cars.slice(1).forEach(c=>{c.x+=5000});
  // find the straightest stretch of road
  const dir=k=>Math.atan2(S[(k+1)%N][1]-S[k][1],S[(k+1)%N][0]-S[k][0]);let k=k0;
  if(!k0){let bs=1e9;for(let i=0;i<N;i++){let t=0;for(let j=0;j<30;j++){let d=dir((i+j+1)%N)-dir((i+j)%N);t+=Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))+Math.abs(SR.E[(i+j)%N])+(Math.abs(((i+j-SR.J)%N+N)%N)<12||Math.abs(((SR.J-i-j)%N+N)%N)<12?9:0)}if(t<bs){bs=t;k=i}}}
  for(const deg of [10,20,35,50,70]){const a=dir(k)+deg*Math.PI/180;P.x=S[k][0];P.y=S[k][1];P.a=a;P.vx=Math.cos(a)*450;P.vy=Math.sin(a)*450;P.idx=P.ri=k;P.loose=0;P.steer=0;
   let hit=-1,mn=1e9,s1=0,back=-1,hz=0;
   for(let i=0;i<60*2.5;i++){const t=(P.idx+5+Math.floor(Math.hypot(P.vx,P.vy)/45))%N;SR.aim=hit<0?a:Math.atan2(S[t][1]-P.y,S[t][0]-P.x);
    const before=Math.hypot(P.vx,P.vy);SR.update(1/60);const s=Math.hypot(P.vx,P.vy);if(hit>=0)hz=Math.max(hz,P.z);
    if(hit<0&&i<48&&before-s>15)hit=i;if(hit>=0){mn=Math.min(mn,s);if(i==hit+60)s1=s;if(back<0&&i>hit&&s>405)back=(i-hit)/60}}
   out.push(`${deg}°: ${hit<0?'no hit':'lowest '+mn.toFixed(0)+', after 1 s '+s1.toFixed(0)+', back to 90% in '+(back<0?'>1.5':back.toFixed(2))+' s, hop '+hz.toFixed(0)}`)}
  return 'sample '+k+'\n    '+out.join('\n    ')},k0);
 console.log(hd,tk,r);await p.close()}
console.log(errs.length?'ERRORS:\n'+errs.join('\n'):'no page errors');await b.close()})();
