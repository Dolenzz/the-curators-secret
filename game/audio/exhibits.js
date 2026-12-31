"use strict";
// Both the standalone Natural History viewer and the game use the same
// animation clock. All offsets are seconds after the picture card clears.
const recordedFilm=(()=>{
 const cues={
   // Music, start, physical sound, start, relative effect level.
   4:['glazing',3.05,'chain',1.05,.49],
   5:['light',3.45,'lamp',2.62,.42],
   6:['pond',3.02,'water',1.94,.66],
   7:['orchid',2.95,'petals',1.65,.57],
   8:['morpho',2.52],9:['monarch',2.46],10:['swallow',2.28],11:['luna',2.16],
   12:['gem',3.42,'cabinet',2.78,.45],
   13:['fern',3.28,'petals',4.32,.55],
   14:['fox',3.35,'birch',4.48,.44],
   15:['giant',1.66,'bone',3.05,.48],
   16:['course',2.43,'paperChart',.84,.57],
   17:['coral',2.2,'reef',1.82,.34],
   18:['rigging',2.04,'sails',.94,.55],
   19:['whale',1.48,'swell',.72,.55],
   20:['writing',2.4,'pageStack',.82,.49],
   21:['atlas',2.17,'globe',.66,.43],
   22:['lamplight',2.15,'lamp',1.66,.42],
   23:['starscope',1.41,'focus',.55,.5]
 };
 const cache=new Map();
 function decode(ctx,name){
   if(!cache.has(name)){
     const data=Uint8Array.from(atob(galleryCues[name]??wingCues[name]),c=>c.charCodeAt(0));
     const ready=ctx.decodeAudioData(data.buffer).catch(()=>{
       cache.delete(name);console.warn('Cannot decode exhibit recording',name);
     });
     cache.set(name,ready);
   }
   return cache.get(name);
 }
 return function(ctx,out,id,length,soft,music=1){
   if(!ctx||!out)return ()=>{};
   const [piece,start,effect,when,level]=cues[id];
   const events=[],playing=new Set();
   const mix=ctx.createGain();mix.connect(out);
   let stopped=false,paused=false;
   function add(name,at,gain){
     if(!name||!gain)return;
     const event={at,gain};
     events.push(event);
     decode(ctx,name).then(buffer=>event.buffer=buffer);
   }
   const short=length<2;
   add(piece,soft?(short?.31:id>=16?.46:.78):start,music*(id>=8&&id<12?.56:.65));
   add(effect,soft?(short?.05:id>=16?.08:1.36):when,level);
   return function follow(time,state=false){
     if(stopped)return;
     const now=ctx.currentTime;
     if(state==='stop'){
       stopped=true;
       mix.gain.setTargetAtTime(0,now,.014);
       for(const v of playing)v.stop(now+.09);
       setTimeout(()=>mix.disconnect(),160);
       return;
     }
     if(paused!==state){
       paused=state;
       for(const v of playing)v.playbackRate.value=paused?0:1;
     }
     if(paused||time<0)return;
     const tail=soft?(short?.65:1.45):.42;
     if(length-time<tail)mix.gain.setTargetAtTime(Math.max(0,(length-time)/tail)**2,now,.022);
     for(const e of events){
       if(e.started||time<e.at||!e.buffer)continue;
       e.started=true;
       const offset=time-e.at;
       if(offset>=e.buffer.duration)continue;
       const v=ctx.createBufferSource(),g=ctx.createGain();
       v.buffer=e.buffer;g.gain.value=e.gain;
       v.connect(g).connect(mix);
       playing.add(v);v.onended=()=>{playing.delete(v);g.disconnect()};
       v.start(now,offset>.12?offset:0);
     }
   };
 };
})();
