// Drives the player's car (computer-driven) round a circuit for three laps and logs every time it leaves the ground:
// track sample where it took off, speed, upward speed, time in the air, highest point and where it landed.
// Usage: node air.js [circuit] [handling]   (default x8, Crossroads: kicker near sample 284; handling toy (default) or refined)
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERROR',e.message));
const tk=process.argv[2]||'x8';await p.addInitScript(([tk,hd])=>{localStorage.clear();localStorage.setItem('skidracer34.circuit',tk);localStorage.setItem('skidracer34.handling',hd)},[tk,process.argv[3]||'toy']);
await p.goto('file://'+path.join(__dirname,'out','test.html'));await p.waitForFunction(()=>window.SR&&SR.ready);
console.log(await p.evaluate(()=>{SR.startRace();SR.player.ai=true;const c=SR.player;let ev=[],air=null,mz=0;
 for(let k=0;k<60*70;k++){SR.update(1/60);
  if(c.z>0){if(!air){air={k,idx:c.idx,v:Math.hypot(c.vx,c.vy)|0,vz:c.vz|0};mz=0}mz=Math.max(mz,c.z)}
  if(c.z==0&&air){ev.push(`sample ${air.idx}  speed ${air.v}  up ${air.vz}  air ${((k-air.k)/60).toFixed(2)} s  peak ${mz|0}  landed ${c.idx}`);air=null}}
 return ev.join('\n')}));await b.close()})();
