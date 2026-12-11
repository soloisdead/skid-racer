// Drives the player's car the way a person would, so handling changes can be checked for human-style driving:
// "point" aims at the centreline a little ahead with the Point control (gas automatic, no Drift, no braking on purpose);
// "keys" steers with the left and right arrow keys only. Prints lap times, how often the car lost a lot of speed at once
// (walls, cars), average speed, time spent sliding, and the computer cars' last laps.
// Usage: node point.js [handling] [point|keys] [circuits]   e.g. node point.js toy,refined point,keys fig8,clip,x8
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),errs=[];
for(const hd of (process.argv[2]||'toy').split(','))for(const md of (process.argv[3]||'point').split(','))for(const tk of (process.argv[4]||'fig8,clip,x8').split(',')){
 const p=await b.newPage();p.on('pageerror',e=>errs.push(hd+' '+md+' '+tk+': '+e.message));
 await p.addInitScript(([tk,hd])=>{localStorage.clear();localStorage.setItem('skidracer34.circuit',tk);localStorage.setItem('skidracer34.handling',hd)},[tk,hd]);
 await p.goto('file://'+path.join(__dirname,'out','test.html'));await p.waitForFunction(()=>window.SR&&SR.ready,{timeout:30000});
 const r=await p.evaluate(md=>{SR.startRace();const P=SR.player,K=SR.keys;let drops=0,ps=0,sum=0,n=0,slid=0;
  for(let i=0;i<60*120&&P.fin==null;i++){const s=Math.hypot(P.vx,P.vy),t=(P.idx+5+Math.floor(s/45))%SR.N,want=Math.atan2(SR.S[t][1]-P.y,SR.S[t][0]-P.x);
   if(SR.state=='race'){if(md=='keys'){const d=Math.atan2(Math.sin(want-P.a),Math.cos(want-P.a));K.delete('ArrowLeft');K.delete('ArrowRight');if(d>.08)K.add('ArrowRight');else if(d<-.08)K.add('ArrowLeft')}else SR.aim=want}
   SR.update(1/60);const s2=Math.hypot(P.vx,P.vy);if(ps-s2>25)drops++;ps=s2;if(SR.state=='race'){sum+=s2;n++;if(P.slip>80)slid+=1/60}}
  return 'laps '+P.lapT.map(x=>x.toFixed(1)).join('/')+(P.fin!=null?'':' DNF')+' | speed drops '+drops+' | avg speed '+(sum/n).toFixed(0)+' | sliding '+slid.toFixed(1)+' s | computer cars '+SR.cars.slice(1).map(c=>(c.lapT.slice(-1)[0]||0).toFixed(1)).join('/')},md);
 console.log(hd,md,tk,'\n  ',r);await p.close()}
console.log(errs.length?'ERRORS:\n'+errs.join('\n'):'no page errors');await b.close()})();
