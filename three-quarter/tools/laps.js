// Races every circuit in every scene with computer drivers and prints each car's lap times, plus any page errors.
// Usage: node laps.js [circuits] [scenes] [handling]   e.g. node laps.js fig8,clip,x8 canyon,frost toy,refined
// Circuits: fig8 (Figure 8), clip (Paperclip), x8 (Crossroads). Scenes: canyon, meadow, frost, tarmac. Handling: toy (default), refined.
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),errs=[];
for(const tk of (process.argv[2]||'fig8,clip,x8').split(','))for(const th of (process.argv[3]||'canyon').split(','))for(const hd of (process.argv[4]||'toy').split(',')){
 const p=await b.newPage({viewport:{width:1280,height:800}});p.on('pageerror',e=>errs.push(tk+' '+th+' '+hd+': '+e.message));
 await p.addInitScript(([tk,th,hd])=>{localStorage.clear();localStorage.setItem('skidracer34.circuit',tk);localStorage.setItem('skidracer34.theme',th);localStorage.setItem('skidracer34.handling',hd)},[tk,th,hd]);
 await p.goto('file://'+path.join(__dirname,'out','test.html'));await p.waitForFunction(()=>window.SR&&SR.ready,{timeout:30000});
 const r=await p.evaluate(()=>{SR.startRace();SR.player.ai=true;SR.player.skill=1;for(let i=0;i<60*180;i++){SR.update(1/60);if(SR.cars.every(c=>c.fin!=null))break}
  return SR.cars.map(c=>c.name+' '+c.lapT.map(x=>x.toFixed(1)).join('/')+(c.fin!=null?'':' DNF')).join(' | ')});
 console.log(tk,th,hd,'\n  ',r);await p.close()}
console.log(errs.length?'ERRORS:\n'+errs.join('\n'):'no page errors');await b.close()})();
