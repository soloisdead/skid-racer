// Makes out/test.html: a copy of ../index.html that exposes the game's internals as window.SR, so the
// other scripts can drive races without a person. Run it again after every change to index.html.
const fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8').split('\n');
let last=-1;src.forEach((l,i)=>{if(l==='}')last=i});
if(last<0)throw new Error('could not find the end of the game script (a line that is just "}")');
src.splice(last,0,"window.SR={get ready(){return ready},get state(){return state},get cars(){return cars},update,startRace,get player(){return player},S,N,E,HW,KERB,BK,J,W,H,deco,RW,IK,setTheme,PT,PL,IP,WX,WS,OS,surfAt,get HDL(){return HDL},set HDL(v){HDL=v},TOY,set aim(v){aim=v},keys};");
fs.mkdirSync(path.join(__dirname,'out'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'out','test.html'),src.join('\n'));
console.log('wrote out/test.html');
