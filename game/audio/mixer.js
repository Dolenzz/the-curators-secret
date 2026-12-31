"use strict";
// Stream longer recordings from relative files. Short cues use local PCM so
// they also work when a browser restricts fetch() on a file: URL.
const soundscape=(()=>{
 const defaults={music:46,room:54,board:45,film:75,ui:50};
 const pref=k=>'whitmore.audio.'+k;
 const levels=Object.fromEntries(Object.entries(defaults).map(([k,v])=>[k,Math.max(0,Math.min(100,Number(get(pref(k),String(v)))))]));
 const options={music:true,board:true,lines:false,background:true};
 for(const k in options)options[k]=get(pref('on.'+k),options[k]?'1':'0')==='1';
 const tracks={},clips={},groups={},voices=new Set();
 // Stable identifiers are also used by older saved queues.
 const musicLibrary={
   dust:["Dust in the Afternoon Light","piano"],
   glass:["Under Glass","pluck"],
   quay:["Along the Quay","pluck"],
   vellum:["The Reading Room","wind"],
   margin:["In the Margins","piano"],
   cove:["The Sheltered Cove","pluck"],
   linden:["Linden Walk","wind"],
   thread:["The Blue Thread","strings"],
   pages:["Uncut Pages","piano"],
   watercolor:["Watercolor Garden","pluck"],
   postmark:["An Unused Stamp","wind"],
   pendulum:["The Quiet Hour","strings"],
   linen:["Sun on Linen","wind"],
   brassleaf:["A Leaf of Brass","pluck"],
   nightdesk:["After Visiting Hours","piano"],
   paperkite:["Paper Kites","strings"]
 };
 const lengths={"margin":132,"cove":149,"linden":151,"thread":150,"pages":144,"watercolor":155,"postmark":142,"pendulum":140,"linen":150,"brassleaf":149,"nightdesk":147,"paperkite":146,"dust":121,"glass":119,"quay":98,"vellum":112};
 const allTracks=Object.keys(lengths);
 const modes={shuffle:'Shuffle',order:'In order',repeat:'Repeat one'};
 let playlist=allTracks.slice(),mode='shuffle',breaks=true;
 let puzzleVolume=Number(get(pref('puzzleVolume'),'46'));
 if(!(puzzleVolume>=0&&puzzleVolume<=100))puzzleVolume=46;
 let controls,preview=null,previewId='';
 try{
   const saved=JSON.parse(get(pref('playlist'),'null'));
   if(Array.isArray(saved?.songs)){
     const songs=allTracks.filter(k=>saved.songs.includes(k));
     if(songs.length){
       playlist=songs;breaks=saved.breaks!==false;
       if(Object.hasOwn(modes,saved.mode))mode=saved.mode;
     }
   }
 }catch{}
 const family=k=>musicLibrary[k]?.[1];
 const previousTracks=['dust','glass','quay','vellum'];
 let zone='',room='',selected='',waiting=0,lastTap=-Infinity,tap=0,mark=0;
 let sleeping=false,showing=false,paused=false,lab=false;
 // Each piece plays once. Leave enough different instruments in the
 // remaining bag to separate even the most numerous family at the end.
 let past=[],future=[];
 let remaining=[],recent=[],position=0,desk='',lastSave=0;
 function drawTrack(){
   if(!remaining.length)remaining=playlist.slice();
   const counts={};
   for(const k of remaining)counts[family(k)]=(counts[family(k)]||0)+1;
   const urgent=Object.keys(counts).find(f=>counts[f]>remaining.length/2);
   const legal=remaining.filter(k=>family(k)!==family(recent[0])&&(!urgent||family(k)===urgent));
   const alternatives=remaining.filter(k=>k!==recent[0]);
   const pool=legal.length?legal:alternatives.length?alternatives:remaining;
   const fresh=pool.filter(k=>!recent.includes(k));
   const choices=fresh.length?fresh:pool;
   const k=choices[Math.floor(Math.random()*choices.length)];
   remaining.splice(remaining.indexOf(k),1);
   return k;
 }
 try{
   const q=JSON.parse(get(pref('queue'),'null'));
   if(q&&[q.remaining,q.recent].every(a=>Array.isArray(a)&&a.every(k=>playlist.includes(k)))&&
      q.recent.length&&q.recent.length<=4&&new Set(q.remaining).size===q.remaining.length&&
      // After Previous, the newest draw is at the far end of the forward history.
      !q.remaining.includes(Array.isArray(q.future)&&q.future.length?q.future[0]:q.recent[0])){
     remaining=q.remaining;recent=q.recent;desk=recent[0];
     for(const [stack,list] of [[past,q.past],[future,q.future]]){
       if(Array.isArray(list))stack.push(...list.filter(k=>playlist.includes(k)).slice(-32));
     }
     // Expand the four-track queue once, preserving its playhead and unused pieces.
     if(!q.version&&[...remaining,...recent].every(k=>previousTracks.includes(k)))
       remaining.push(...playlist.filter(k=>!previousTracks.includes(k)));
     position=Number.isFinite(q.position)&&q.position>0?q.position:0;
   }
 }catch{}
 if(!desk){desk=mode==='shuffle'?drawTrack():playlist[0];recent=[desk]}
 function saveQueue(seconds){
   put(pref('queue'),JSON.stringify({version:3,remaining,recent,position:seconds,past,future}));
 }
 function bookmark(){
   if(lab||!tracks[desk])return;
   lastSave=Date.now();
   saveQueue(position||tracks[desk].el.currentTime);
 }
 function changeTrack(k,gap){
   desk=k;position=0;
   recent=[k,...recent].slice(0,4);
   if(tracks[k]){
     // A short playlist can cycle back while its previous fade is still running.
     tracks[k].el.pause();tracks[k].el.currentTime=0;
   }
   waiting=gap?Date.now()+9000+Math.random()*8000:0;
   if(waiting)setTimeout(sync,waiting-Date.now()+50);
   saveQueue(0);sync();
 }
 const adjacent=delta=>playlist[(playlist.indexOf(desk)+delta+playlist.length)%playlist.length];
 function nextTrack(skip=false){
   if(skip&&waiting>Date.now()){waiting=0;sync();return}
   const k=mode==='repeat'&&!skip?desk:future.pop()||(mode==='shuffle'?drawTrack():adjacent(1));
   if(k!==desk){past.push(desk);if(past.length>32)past.shift()}
   changeTrack(k,!skip&&breaks);
 }
 function previousTrack(){
   const k=past.pop()||(mode==='shuffle'?desk:adjacent(-1));
   if(k!==desk){future.push(desk);if(future.length>32)future.shift()}
   changeTrack(k,false);
 }
 function stopPreview(){
   if(!preview)return;
   preview.onended=preview.onerror=null;preview.pause();
   preview=null;previewId='';
 }
 function sample(k){
   const stop=previewId===k;stopPreview();
   if(!stop){
     const a=new Audio('game/audio/'+k+'.mp3');
     preview=a;previewId=k;
     a.onended=a.onerror=()=>{if(preview===a){stopPreview();sync()}};
     sync();a.play().catch(()=>a.onerror?.());
   }else sync();
 }
 function applyPlaylist(songs,order,gaps,repeat){
   stopPreview();
   const reset=order!==mode||songs.join()!==playlist.join();
   playlist=songs;mode=order;breaks=gaps;
   put(pref('playlist'),JSON.stringify({songs,mode,breaks}));
   if(!breaks)waiting=0;
   if(reset||mode==='repeat'&&repeat!==desk){
     past=[];future=[];remaining=[];recent=[];
     let k=playlist[0];
     if(mode==='repeat')k=repeat;
     if(mode==='shuffle'){
       if(playlist.includes(desk)){k=desk;remaining=playlist.filter(id=>id!==desk)}
       else k=drawTrack();
     }
     if(k!==desk)return changeTrack(k,false);
     recent=[desk];waiting=0;
   }
   saveQueue(position||tracks[desk]?.el.currentTime||0);sync();
 }
 function group(k){
   if(!groups[k]){
     const g=audioCtx.createGain();g.connect(masterBus());groups[k]=g;
     g.gain.value=amount(k);
   }
   return groups[k];
 }
 const amount=k=>(k==='board'&&!options.board?0:levels[k]/100);
 function updateVolume(){
   if(bus)bus.gain.value=muted||sleeping?0:level/100;
   for(const [k,g] of Object.entries(groups))g.gain.setTargetAtTime(amount(k),audioCtx.currentTime,.015);
   sync();
 }
 function clip(k){
   if(!clips[k]){
     const bytes=Uint8Array.from(atob(deskSamples[k]),v=>v.charCodeAt(0));
     const input=new Int16Array(bytes.buffer),buffer=audioCtx.createBuffer(1,input.length,24000);
     const data=buffer.getChannelData(0);
     for(let i=0;i<input.length;i++)data[i]=input[i]/32768;
     clips[k]=buffer;
   }
   return clips[k];
 }
 function playCue(name,category,gain=1,speed=1,buffer=null){
   if(muted||sleeping||!amount(category)||!gain)return;
   readySound();if(!audioCtx)return;
   const source=audioCtx.createBufferSource(),g=audioCtx.createGain();
   source.buffer=buffer||clip(name);source.playbackRate.value=speed;g.gain.value=gain;
   source.connect(g).connect(group(category));
   const voice={category,source,speed,g,gain};
   voices.add(voice);source.onended=()=>{voices.delete(voice);g.disconnect()};
   source.start();return voice;
 }
 function strokeCue(value,dragging=false){
   if(!options.board)return;
   const t=performance.now();
   if(dragging&&t-lastTap<115)return;
   lastTap=t;
   const k=value==='#'?'tap'+(tap++%4):value==='.'?'mark'+(mark++%3):'rub';
   playCue(k,'board',(dragging?.38:.68)*(value==='.'?.72:1),(.97+.06*Math.random())*(dragging?1.12:1));
 }
 function action(name){
   if(name==='undo'||name==='redo')playCue(name==='undo'?'tap4':'tap5','board',.58,.83);
   if(name==='restart')playCue('drawer','board',.9,1.18);
   if(name==='line')playCue('tap1','board',.3,1.37);
 }
 function lineDone(l,state){
   return l.clue[0]===0?l.ids.every(i=>state[i]==='.'):String(runs(l.ids.map(i=>state[i]).join('')))===String(l.clue);
 }
 function committed(before){
   if(complete()){
     if(!isBonus(index)&&index>=8&&!activeShow&&!pendingGallery&&options.board){readySound();chime(2,'board')}
   }else if(options.lines&&options.board&&lines.some(l=>lineDone(l,board)&&!lineDone(l,before)))action('line');
 }
 const recordings={},loading={};
 const hallParts=[['pane','roof'],['drawerB','deskB'],['catchB','cases'],['gears','stars']];
 function prepareHall(j){
   if(!audioCtx||muted)return;
   for(const name of hallParts[j]){
     if(loading[name])continue;
     const bytes=Uint8Array.from(atob(hallCues[name]),v=>v.charCodeAt(0));
     loading[name]=audioCtx.decodeAudioData(bytes.buffer).then(buffer=>recordings[name]=buffer)
       .catch(()=>{delete loading[name]});
   }
 }
 let storePhrase=null,storeRequest=0;
 function prepareStore(){
   readySound();if(!audioCtx||muted)return;
   for(const name of ['crate','stamp','packed','allpacked']){
     if(loading[name])continue;
     const bytes=Uint8Array.from(atob(wingCues[name]),v=>v.charCodeAt(0));
     loading[name]=audioCtx.decodeAudioData(bytes.buffer).then(buffer=>recordings[name]=buffer)
       .catch(()=>{delete loading[name]});
   }
 }
 function stopPhrase(){
   if(!storePhrase)return;
   const {source,g}=storePhrase;
   storePhrase=null;
   g.gain.setTargetAtTime(0,audioCtx.currentTime,.03);
   source.stop(audioCtx.currentTime+.17);
 }
 function storeCue(name){
   prepareStore();
   const request=++storeRequest;
   if(name==='crate'||name==='stamp'){
     const category=name==='crate'?'ui':'board';
     loading[name]?.then(buffer=>{
       if(buffer&&request===storeRequest&&zone==='puzzle')playCue(name,category,name==='crate'?.56:.68,1,buffer);
     });
     return;
   }
   loading.stamp?.then(buffer=>{
     if(buffer&&request===storeRequest&&zone==='puzzle')playCue('stamp','board',.62,1,buffer);
   });
   if(!options.music||!levels.music||!level||muted||sleeping||!amount('board'))return;
   // Leave the puzzle piece at its current position under a collection finish.
   loading[name]?.then(buffer=>{
     if(!buffer||request!==storeRequest||zone!=='puzzle'||!options.music)return;
     const v=playCue(name,'board',.92*filmMusic(),1,buffer);
     if(!v)return;
     storePhrase=v;sync();
     v.source.addEventListener('ended',()=>{if(storePhrase===v){storePhrase=null;sync()}});
   });
 }
 function filmCue(part){
   if(part==='pause'||part==='resume'||part==='stop'){
     paused=part==='pause';
     for(const {category,source,g,speed} of voices)if(category==='film'){
       if(part==='stop'){
         g.gain.setTargetAtTime(0,audioCtx.currentTime,.018);
         source.stop(audioCtx.currentTime+.1);
       }else source.playbackRate.value=paused?0:speed;
     }
     return;
   }
   if(part==='key')playCue('key','film',.76);
   if(part==='lock')playCue('lock','film',.67);
 }
 function filmTail(weight){
   for(const v of voices)if(v.category==='film')v.g.gain.value=v.gain*weight;
 }
 const filmMusic=()=>Math.min(1,levels.music/defaults.music);
 function hallSound(j,musical,partial=false){
   const name=hallParts[j][musical?1:0];
   if(recordings[name])playCue(name,'film',musical?.65*filmMusic():partial?.36:.54,1,recordings[name]);
 }
 function blocked(){
   const title=$('titleAudio');
   title.textContent=muted||!level||!levels.music?'Sound settings':tracks.theme?.el.paused===false?'Ⅱ  Pause music':'♫  Play music';
 }
 const roomScores={hall:'reprise',garden:'canopy',natural:'strata',marine:'tide',archive:'ink',store:'boxes'};
 const roomSounds={hall:'hall',garden:'garden',natural:'woodhall',marine:'harbor',archive:'rain',store:'rafters'};
 const isLoop=k=>Object.values(roomSounds).includes(k);
 const environmentLevel={harbor:.62,rain:.7};
 function fade(k,target,instant){
   let r=tracks[k];
   if(!r&&!target)return;
   if(!r){
     // Only the title and six museum scores have alternate recordings.
     const alternate=k==='theme'||Object.values(roomScores).includes(k);
     const original='game/audio/'+k+'.mp3';
     const el=new Audio(alternate?'game/audio/whitmore/'+k+'.mp3':original);
     el.volume=0;el.loop=isLoop(k);
     r=tracks[k]={el,job:null,goal:0,rest:0};
     if(alternate)el.addEventListener('error',()=>{
       el.src=original;
       if(r.goal>0)el.play().catch(blocked);
     },{once:true});
     if(allTracks.includes(k))el.ontimeupdate=()=>{
       if(k===desk&&!el.paused&&zone==='puzzle'&&Date.now()-lastSave>7000)bookmark();
     };
     el.addEventListener('play',blocked);el.addEventListener('pause',blocked);
     el.onended=()=>{
       if(lab){
         if(selected===k||selected==='mix'&&k===desk){selected='';sync();labStatus()}
         return;
       }
       if(allTracks.includes(k)){
         if(k===desk)nextTrack();
         return;
       }else if(Object.values(roomScores).includes(k)||k==='theme'){
         r.rest=Date.now()+(k==='theme'?14000:68000);
         setTimeout(sync,r.rest-Date.now()+50);
       }
       sync();
     };
   }
   const el=r.el;
   if(!lab&&r.rest>Date.now())target=0;
   if(target===r.goal&&!instant&&(!target||!el.paused))return;
   clearInterval(r.job);r.goal=target;
   if(target&&el.paused){
     if(el.ended)el.currentTime=0;
     if(k===desk&&position&&!lab){
       const seek=()=>{if(k===desk&&position){el.currentTime=position<el.duration-.1?position:0;position=0}};
       if(el.readyState)seek();else el.addEventListener('loadedmetadata',seek,{once:true});
     }
     el.play().catch(()=>{if(el.paused)blocked()});
   }
   const initial=el.volume,start=performance.now();
   const quick=zone==='film'||!!storePhrase||(allTracks.includes(k)&&(!options.music||zone==='puzzle'&&k!==desk));
   const ms=instant?0:lab?160:quick?390:target?1900:1400;
   const tick=()=>{
     const progress=ms?Math.min(1,(performance.now()-start)/ms):1;
     el.volume=Math.max(0,Math.min(1,initial+(target-initial)*progress));
     if(progress===1){
       clearInterval(r.job);
       if(!target)el.pause();
     }
   };
   if(ms)r.job=setInterval(tick,35);
   tick();
 }
 let titlePaused=false;
 function sync(){
   const silent=!!preview||muted||sleeping||showing||window.frameElement?.hidden;
   const base=silent?0:level/100;
   const puzzleGain=Math.min(1,amount('music')*puzzleVolume/defaults.music);
   if(preview)preview.volume=muted||sleeping?0:level/100*puzzleGain;
   const reading=!!document.querySelector('#wall[open],#storeNotice[open]');
   const score=base*amount('music')*(reading?.20:1);
   const ambient=base*amount('room')*(reading?.48:1);
   const wanted={};
   if(lab){
     if(selected==='mix'){if(options.music)wanted[desk]=score;wanted.garden=ambient}
     else if(selected&&(!allTracks.includes(selected)||options.music))wanted[selected]=isLoop(selected)?ambient:score;
   }else{
     if(zone==='welcome'&&!titlePaused&&!reading)wanted.theme=score;
     if(zone==='museum'&&!reading&&roomScores[room])wanted[roomScores[room]]=score*.64;
     if((zone==='museum'||reading)&&ambience&&roomSounds[room])wanted[roomSounds[room]]=ambient*(environmentLevel[roomSounds[room]]??1);
     if(zone==='puzzle'&&!storePhrase&&!reading&&options.music&&Date.now()>=waiting)wanted[desk]=base*puzzleGain;
   }
   for(const k of new Set([...Object.keys(tracks),...Object.keys(wanted)]))fade(k,wanted[k]||0,!!silent||level===0);
   blocked();updateButtons();
 }
 function screen(id,context){
   const next=context||(id==='panel'?zone:id==='home'?'welcome':id==='play'||id==='reveal'?'puzzle':'film');
   if(id!=='reveal'){storeRequest++;stopPhrase()}
   if(zone==='puzzle'&&next!==zone)bookmark();
   zone=next;
   if(zone==='museum'&&!room)room=currentRoom;
   if(lab&&id!=='panel'){lab=false;selected=''}
   sync();
 }
 function enter(id){room=id;screen('panel','museum')}
 function startShow(on){showing=on;sync()}
 function updateButtons(){
   const skip=$('skipTrack');
   skip.disabled=!options.music||muted||!level||!levels.music||!puzzleVolume;
   controls?.refresh();
   skip.title=skip.disabled?'Turn on puzzle music to skip tracks':Date.now()<waiting?'Play the next track now':'Next track · Now playing '+musicLibrary[desk][0];
   skip.setAttribute('aria-label',skip.title);
   const name=musicLibrary[desk][0];
   $('trackStatus').textContent=!options.music?'Music off':skip.disabled?'Muted':Date.now()<waiting?'Up next':'Now playing';
   $('trackName').textContent=name;
   $('trackName').title=name;
   for(const [k,id] of [['music','boardMusic'],['board','boardSounds']]){
     const btn=$(id);
     btn.querySelector('span').textContent=options[k]?'On':'Off';
     btn.setAttribute('aria-pressed',options[k]);
     btn.title=(k==='music'?'Puzzle music':'Puzzle sounds')+(muted||level===0?' · Master sound is off':'');
   }
 }
 function toggle(k){
   options[k]=!options[k];put(pref('on.'+k),options[k]?'1':'0');
   if(k==='music'&&options.music)waiting=0;
   updateButtons();visibility();if(lab)labStatus();
 }
 function visibility(){
   sleeping=options.background&&document.hidden;
   if(document.hidden)stopPreview();
   updateVolume();
 }
 function init(){
   controls=puzzleMusicControls({
     lengths,library:musicLibrary,modes,
     state:()=>({desk,playlist,mode,breaks,puzzleVolume,previewId,
       quiet:Date.now()<waiting,on:options.music,muted:muted||!level||!levels.music,
       canBack:!!past.length||mode!=='shuffle'||playlist.length===1}),
     previous:previousTrack,next:()=>nextTrack(true),
     play:()=>{if(options.music&&waiting>Date.now()){waiting=0;sync()}else toggle('music')},
     volume:value=>{puzzleVolume=value;put(pref('puzzleVolume'),String(value));sync()},
     sample,apply:applyPlaylist,cancel:()=>{stopPreview();sync()}
   });
   $('openPlayer').onclick=()=>controls.open(true);
   $('skipTrack').onclick=()=>{nextTrack(true);canvas.focus({preventScroll:true})};
   for(const [id,k] of [['boardMusic','music'],['boardSounds','board']]){
     $(id).onclick=()=>{
       toggle(k);
       if(k==='board'&&options.board)strokeCue('#');
       canvas.focus({preventScroll:true});
     };
   }
   $('titleAudio').onclick=()=>{
     if(muted||!levels.music||!level)return preferences(true);
     titlePaused=tracks.theme?.el.paused===false;
     if(tracks.theme)tracks.theme.rest=0;
     sync();
   };
   document.addEventListener('visibilitychange',visibility);
   window.addEventListener('pagehide',()=>{if(zone==='puzzle')bookmark();sleeping=true;updateVolume()});
   window.addEventListener('pageshow',visibility);
   const observe=new MutationObserver(sync);
   observe.observe(document.body,{childList:true});
   updateButtons();visibility();
 }
 function settings(host){
   host.classList.add('mixControls');
   for(const [k,label] of [['music','Music'],['room','Room ambience'],['board','Puzzle sounds'],['film','Restorations'],['ui','Paper & drawers']]){
     const row=document.createElement('label');
     row.innerHTML='<span>'+label+'</span><input type="range" min="0" max="100" id="mix-'+k+'" value="'+levels[k]+'"><output>'+levels[k]+'%</output>';
     const range=row.querySelector('input');
     range.oninput=()=>{levels[k]=+range.value;put(pref(k),range.value);row.lastChild.textContent=range.value+'%';updateVolume()};
     range.onchange=()=>{if(k==='board')strokeCue('#');if(k==='film')filmCue('key');if(k==='ui')paperSound()};
     host.append(row);
   }
   const switches=document.createElement('div');switches.className='mixSwitches';host.append(switches);
   for(const [k,label] of [['music','Puzzle music'],['board','Puzzle sounds'],['lines','Line complete'],['background','Mute in background']]){
     const b=button(switches,'',()=>{toggle(k);paint()},'switch-'+k);
     function paint(){b.innerHTML=label+'<b>'+(options[k]?'On':'Off')+'</b>';b.setAttribute('aria-pressed',options[k])}
     paint();
   }
 }
 function mixer(back){
   const host=panel('folio audioPanel',back,zone);
   host.innerHTML='<article><small>WHITMORE MUSEUM</small><h2>Audio settings</h2><div id="mix"></div><p>Music controls the title, rooms and puzzles. The final exhibition uses the master volume.</p></article>';
   settings($('mix'));
   const actions=document.createElement('div');actions.className='audioActions';
   host.firstChild.append(actions);
   button(actions,'Puzzle playlist',()=>controls.open(false),'playlistSettings');
   button(actions,'Back to settings',back,'closeMix');
 }
 const items={
   reprise:'Grand Hall · The Lamp in the Window',canopy:'Beneath the Glass',strata:'A World Before Us',
   tide:'The Turning Tide',ink:'Letters Kept',boxes:'Forgotten Treasures',
   hall:'Grand Hall · Room tone',garden:'Conservatory · Fountain',woodhall:'Natural History · Room tone',
   harbor:'Maritime · Harbor',rain:'Archives · Rain',rafters:'Storeroom · Rafters',
   dust:'Dust in the Afternoon Light',glass:'Under Glass',quay:'Along the Quay',
   vellum:'The Reading Room',theme:'Whitmore at Dusk',mix:'Puzzle music with fountain'
 };
 function labStatus(){
   if(!$('playing'))return;
   const puzzle=[...allTracks,'mix'].includes(selected);
   $('playing').textContent=puzzle&&!options.music?'Puzzle music is off':selected==='mix'?musicLibrary[desk][0]+' · Fountain':selected?items[selected]:'Choose a recording';
   for(const b of document.querySelectorAll('[data-listen]'))b.setAttribute('aria-pressed',b.dataset.listen===selected);
 }
 function audition(k){
   if(k==='mix'&&selected==='mix')desk=playlist[(playlist.indexOf(desk)+1)%playlist.length];
   if(allTracks.includes(k))desk=k;
   selected=k;
   if(tracks[k])tracks[k].el.currentTime=0;
   sync();labStatus();
 }
 function listeningRoom(){
   const host=panel('folio audioPanel studio',()=>parent.reviewReturn());
   lab=true;
   host.innerHTML='<article><small>WHITMORE MUSEUM　 /　 AUDIO PREVIEW</small><h2>The listening room</h2><div class="bench"><div><h3>Music & surroundings</h3><div id="takes"></div><h3>Try the desk sounds</h3><div id="samples"></div></div><div><h3>Balance</h3><div id="mix"></div><p>Try a desk sound during a recording. Select the fountain mix again to switch puzzle tracks.</p></div></div><footer><span id="playing" aria-live="polite"></span><button id="silence">Stop playback</button></footer></article>';
   settings($('mix'));
   for(const [k,name] of Object.entries(items)){
     const b=button($('takes'),'<span>▷</span>'+name,()=>audition(k),'listen-'+k);
     b.dataset.listen=k;
   }
   for(const [label,fn] of [['Fill',()=>strokeCue('#')],['Mark',()=>strokeCue('.')],['Erase',()=>strokeCue('?')],['Undo',()=>action('undo')],['Brass key',()=>filmCue('key')],['Lock',()=>filmCue('lock')]]){
     button($('samples'),label,fn);
   }
   $('silence').onclick=()=>{selected='';for(const v of voices)v.source.stop();sync();labStatus()};
   labStatus();
 }
 return {musicLibrary,init,screen,enter,group,updateVolume,strokeCue,action,committed,filmCue,filmMusic,filmTail,prepareStore,storeCue,prepareHall,hallSound,startShow,mixer,listeningRoom,sync};
})();
