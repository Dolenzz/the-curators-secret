"use strict";
const works=[['roof','Glass roof'],['desk','Reception'],['cases','Display cases'],['orrery','Orrery']];
const species=['Blue morpho','Monarch','Swallowtail','Moon moth'];
function wins(){return exhibits.filter((_,i)=>records[i]?.won).length}
function unlocked(i){
 return !!(i<4?records.hall?.[works[i][0]]:i<8?records.glass?.[i-4]:records.butterflies?.[i-8]);
}
function titleOf(i){return i<4?works[i][1]:i<8?projects[i-4]:species[i-8]}
function progressText(){
 return gardenStatus();
}
function award(){
 let changed=-1;
 hallPairs.forEach((ids,i)=>{
   if(!unlocked(i)&&ids.every(id=>records[id]?.won)){
     (records.hall??={})[works[i][0]]=true;changed=i;
   }
 });
 gardenSets.forEach((ids,k)=>{
   if(unlocked(4+k)||!ids.every(i=>records[i]?.won))return;
   if(k<4)(records.glass??=[])[k]=true;
   else (records.butterflies??=[])[k-4]=true;
   changed=4+k;
 });
 return changed;
}
function tiles(el,start){
 el.replaceChildren();

 for(let i=start;i<start+4;i++){
   const b=document.createElement('button');
   if(i<4){
     const replay=unlocked(i);
     b.innerHTML=titleOf(i)+'<span>'+(replay?'↻ Replay':hallCount(i)+' / 2　·　Visit')+'</span>';
     b.onclick=()=>replay?showRestoration(i,false):hallPair(i);
     el.append(b);continue;
   }
   const open=unlocked(i);
   b.disabled=!available(8);
   b.innerHTML=titleOf(i)+'<span>'+(b.disabled?'Opens at 4 solves':open?'↻ Replay':gardenCount(i)+' / 3　·　Visit')+'</span>';
   b.onclick=()=>open?showRestoration(i,false):drawer(shelf(gardenSets[i-4][0]));
   el.append(b);
 }
}
function enterHall(){roomView('hall')}
function hallScene(){
 screen('hall');hallMounts();
 works.forEach(([id],i)=>$(id).classList.toggle('visible',unlocked(i)));
 $('finished').classList.toggle('visible',works.every((_,i)=>unlocked(i)));
 $('pins').hidden=true;
}
let audioCtx, muted=false;
try{muted=localStorage.getItem('whitmore.muted')==='1'}catch{}
function readySound(){
 if(muted)return;
 try{audioCtx??=new AudioContext();if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{})}catch{}
}
function chime(i,category='film'){
 if(muted||!audioCtx)return;
 const c=audioCtx;
 const notes=i<4?[60,64,67,74,76]:i<8?[62,69,73,76,81]:[67,71,74,79,83];
 notes.forEach((note,j)=>{
   const time=c.currentTime+[0,.17,.35,.64,.91][j];
   for(const partial of [1,2,3]){
     const o=c.createOscillator(),g=c.createGain();
     o.frequency.value=440*2**((note-69)/12)*partial;
     g.gain.setValueAtTime(.00001,time);
     g.gain.exponentialRampToValueAtTime(.064/partial**2,time+.018);
     g.gain.exponentialRampToValueAtTime(.00001,time+2.7/partial);
     o.connect(g).connect(soundscape.group(category));o.start(time);o.stop(time+3);
   }
 });
}
let activeShow=null;
function showRestoration(i,automatic){
 if(activeShow)return;
 readySound();
 if(i<4)return hallFilm(i,()=>automatic?reveal():restorationList(null));
 gardenFilm(i,automatic);
}
function restored(id){return !!records.hall?.[id]}
