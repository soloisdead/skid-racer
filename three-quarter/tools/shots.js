// Puts the player's car at given track samples and screenshots each spot (out/shot_<sample>.png), to look at a
// piece of track without racing to it. Usage: node shots.js [circuit] [samples]   e.g. node shots.js x8 290,370,436
// The number of samples differs per circuit (Crossroads has 516); the start line is sample 0.
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:800}});p.on('pageerror',e=>console.log('ERROR',e.message));
const tk=process.argv[2]||'x8';await p.addInitScript(tk=>{localStorage.clear();localStorage.setItem('skidracer34.circuit',tk);localStorage.setItem('skidracer34.zoom','1')},tk);
await p.goto('file://'+path.join(__dirname,'out','test.html'));await p.waitForFunction(()=>window.SR&&SR.ready);await p.evaluate(()=>SR.startRace());
for(const k of (process.argv[3]||'0,100,200,300,400').split(',').map(Number)){
 await p.evaluate(k=>{const c=SR.player,S=SR.S;k=k%SR.N;for(let n=0;n<40;n++){c.x=S[k][0];c.y=S[k][1];c.vx=c.vy=0;c.idx=k;c.z=0;SR.update(1/60)}},k);
 await p.waitForTimeout(150);const f=path.join(__dirname,'out','shot_'+k+'.png');await p.screenshot({path:f,clip:{x:80,y:105,width:1120,height:595}});console.log('wrote',f)}
await b.close()})();
