// Eight Point-bot races (see point.js) per circuit in Toy: median lap, laps over 1.4 times the median, time the player's
// car spent reversing (a Point car facing the wrong way reverses when you aim ahead of it), and computer cars with a lap
// over 25 s or not finishing. Usage: node many.js [test page]   (default out/test.html)
const {chromium}=require('playwright'),path=require('path');const file=process.argv[2]||path.join(__dirname,'out','test.html');
(async()=>{const b=await chromium.launch();
for(const tk of ['fig8','clip','x8']){let bad=0,rev=0,laps=[],aiBad=0;for(let r=0;r<8;r++){const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
 await p.addInitScript(tk=>{localStorage.clear();localStorage.setItem('skidracer34.circuit',tk);localStorage.setItem('skidracer34.handling','toy')},tk);
 await p.goto('file://'+file);await p.waitForFunction(()=>window.SR&&SR.ready);
 const o=await p.evaluate(r=>{SR.startRace();const P=SR.player,S=SR.S,N=SR.N;let rv=0;
  for(let i=0;i<60*120&&!SR.cars.every(c=>c.fin!=null);i++){const s=Math.hypot(P.vx,P.vy),t=(P.idx+5+Math.floor(s/45))%N;if(SR.state=='race'&&P.fin==null)SR.aim=Math.atan2(S[t][1]-P.y,S[t][0]-P.x);
   // vary the bot a little per race so the races differ
   if(i==0)P.lane=0;SR.update(1/60+r*1e-5);if(P.fin==null&&P.vx*Math.cos(P.a)+P.vy*Math.sin(P.a)<-20)rv+=1/60}
  return {l:P.lapT,rv,ai:SR.cars.slice(1).map(c=>c.fin==null?'DNF':c.lapT.join('/'))}},r);
 laps.push(...o.l.slice(1));rev+=o.rv;o.ai.forEach(x=>{if(x=='DNF'||x.split('/').some(t=>+t>25))aiBad++});await p.close()}
 laps.sort((a,b)=>a-b);const med=laps[laps.length>>1];bad=laps.filter(x=>x>med*1.4).length;
 console.log(tk,'median lap',med.toFixed(1),'| slow laps',bad,'of',laps.length,'| reversing',rev.toFixed(1),'s | computer cars with a lap over 25 s or DNF',aiBad)}
await b.close()})();
