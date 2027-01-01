"use strict";
// The Listening Room has its own transport. It never advances the puzzle queue.
function setupListeningRoom(){
 const glyphs={
  note:'M9 17V5l12-3v13M9 9l12-3M9 17a3.5 2.6 0 1 1-7 0 3.5 2.6 0 1 1 7 0M21 15a3.5 2.6 0 1 1-7 0 3.5 2.6 0 1 1 7 0',
  gallery:'M3 4h18v16H3zM3 17l6-6 4 4 3-3 5 5M17 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  close:'M5 5l14 14M5 19L19 5',back:'M20 12H4m7-7-7 7 7 7',
  shuffle:'M3 6h3c6 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3c2 0 3-2 4-3m4-6c1-2 2-3 4-3h3m-3-3 3 3-3 3',
  play:'M6 3v18l14-9z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',next:'M4 4v16l12-8zM19 4h1v16h-1z',
  repeat:'M3 11V9q0-4 4-4h13l-3-3m0 6 3-3M21 13v2q0 4-4 4H4l3 3m0-6-3 3',
  list:'M3 5h18M3 11h11M3 17h8M19 19v-8l3-1m-3 9a2.5 2 0 1 1-5 0 2.5 2 0 1 1 5 0',
  sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',
  mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6'
 };
 function svg(id){
   const k=id==='prev'?'next':id;
   return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(['play','pause','next'].includes(k)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[k]+'"/></svg>';
 }
 const entry=$('listenEntry');entry.innerHTML=svg('note')+'Listening Room';
 const dlg=document.createElement('dialog');
 dlg.id='listening';dlg.setAttribute('aria-label','The Listening Room');document.body.append(dlg);
 const button=(k,name,show=false)=>'<button id="lr-'+k+'" aria-label="'+name+'" title="'+name+'">'+svg(k)+(show?'<span>'+name+'</span>':'')+'</button>';
 dlg.innerHTML=`
  <div class="lr-art" aria-hidden="true"></div>
  <header><div class="lr-brand"><small>WHITMORE MUSEUM</small>The Listening Room</div>
   ${button('gallery','Slideshow',true)}${button('full','Full screen')}${button('back','Exit',true)}
  </header>
  <div id="lr-toast"></div>
  <section class="lr-player">
   <div class="lr-transport">${button('shuffle','Shuffle')}${button('prev','Previous track')}${button('play','Play')}${button('next','Next track')}${button('repeat','Repeat track')}</div>
   <div class="lr-info"><small id="lr-kind"></small><h2 id="lr-title" aria-live="polite"></h2>
    <div class="lr-range"><time id="lr-elapsed">0:00</time><input type="range" aria-label="Track position" id="lr-seek" value="0" step="0.1"><time id="lr-duration"></time></div>
   </div>
   <div class="lr-tools">${button('sound','Mute')}<input type="range" id="lr-volume" min="0" max="100" aria-label="Listening volume">${button('list','Playlist',true)}</div>
  </section>
  <aside hidden>
    <div class="lr-head"><h2></h2>${button('close','Close panel')}</div>
    <div id="lr-library">
     <select aria-label="Music collection" id="lr-group" aria-describedby="lr-note">
      <option value="all">Complete Soundtrack</option><option value="museum">Museum Themes</option>
      <option value="puzzles">Puzzle Soundtrack</option><option value="mine">Gameplay Playlist</option><option value="custom">My Playlist</option>
     </select>
     <p id="lr-note" hidden></p>
     <div class="lr-summary">
      <div id="lr-count" role="status"></div>
      <button id="lr-edit" hidden>Edit Playlist</button>
      <div id="lr-bulk" hidden><button id="lr-all">Select All</button><button id="lr-clear">Clear All</button></div>
     </div>
     <div id="lr-songs"></div>
     <footer hidden><button id="lr-cancel">Cancel</button><button id="lr-apply">Save &amp; Play</button></footer>
    </div>
    <div id="lr-images">
     <div class="lr-images-nav"><button id="lr-hold"></button><button id="lr-advance">Next image ›</button></div>
     <label>Change image every<select id="lr-speed"><option value="25">25 seconds</option><option value="32">32 seconds</option><option value="40">40 seconds</option></select></label>
     <label>Gentle camera movement<input type="checkbox" id="lr-motion"></label>
     <label>Show titles on track change<input type="checkbox" id="lr-titles"></label>
     <label>Avoid spoilers<input type="checkbox" id="lr-safe"></label>
     <p>Hide journal images that reveal story clues. The twelve paintings are shown without story captions.</p>
    </div>
  </aside>
  <dialog id="lr-warning" aria-labelledby="lr-question"><h2 id="lr-question">Include all artwork?</h2>
   <p>Some journal images reveal important clues about Edmund’s disappearance.</p>
   <form method="dialog"><button value="safe" autofocus>Keep spoilers hidden</button><button value="all">Show all artwork</button></form></dialog>`;
 const el=id=>$('lr-'+id),panel=dlg.querySelector('aside'),art=dlg.querySelector('.lr-art');
 const opt={volume:32,shuffle:false,repeat:false,group:'all',custom:[],speed:32,motion:!reduced.matches,titles:true,safe:true};
 const pref='whitmore.listening.1';
 try{const o=JSON.parse(get(pref,'{}'));for(const k of Object.keys(opt))if(typeof o[k]===typeof opt[k])opt[k]=o[k]}catch{}
 if(![25,32,40].includes(opt.speed))opt.speed=32;
 if(!(opt.volume>=0&&opt.volume<=100))opt.volume=32;
 const save=()=>put(pref,JSON.stringify(opt));
 const {lengths,trim}=soundscape.library(),puzzles=Object.keys(lengths);
 const themes={theme:['Whitmore at Dusk',165,'Main title'],reprise:['The Lamp in the Window',107,'Grand Hall'],canopy:['Beneath the Glass',110,'Butterfly Conservatory'],strata:['A World Before Us',120,'Natural History'],tide:['The Turning Tide',122,'Maritime Hall'],ink:['Letters Kept',137,'The Archives'],boxes:['Forgotten Treasures',105,'The Storeroom'],windows:['The Windows of Wrenwater',68,'Exhibition']};
 const museum=Object.keys(themes),all=['theme',...puzzles,...museum.slice(1)];
 const meta=k=>themes[k]||[soundscape.musicLibrary[k][0],lengths[k],'Puzzle soundtrack'];
 const src=k=>'game/audio/'+(themes[k]?'whitmore/':'puzzles/')+k+'.mp3';
 const time=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
 const pick=list=>list[Math.floor(Math.random()*list.length)];
 const pressed=(id,on)=>el(id).setAttribute('aria-pressed',on);
 const label=(id,name)=>{el(id).title=name;el(id).setAttribute('aria-label',name)};
 if(!Array.isArray(opt.custom))opt.custom=[];
 opt.custom=all.filter(k=>opt.custom.includes(k));
 el('group').value=opt.group;
 if(!el('group').value||opt.group==='custom'&&!opt.custom.length)opt.group='all';
 const group=id=>({all,puzzles,museum,mine:soundscape.library().playlist,custom:opt.custom})[id];
 let queue=[],bag=[],past=[],forward=[],draft=null,current='',playing=false,active,tail,transition,priorVolume=32;
 let fadeSeconds,hideTimer,toastTimer,ownsFull=false;
 function dispose(a){if(!a)return;a.onended=a.ontimeupdate=a.onloadedmetadata=a.onerror=null;a.pause();a.removeAttribute('src');a.load()}
 function finishFade(){clearInterval(transition);dispose(tail);tail=null}
 function levels(){
   let fraction=1;
   if(tail){
     fraction=Math.min(1,Math.max(0,1-(tail.duration-tail.currentTime)/fadeSeconds));
     tail.volume=opt.volume/100*trim(tail.dataset.track)*Math.cos(fraction*Math.PI/2);
     if(fraction>=1||tail.ended){finishFade();fraction=1}
   }
   if(active)active.volume=opt.volume/100*trim(current)*Math.sin(fraction*Math.PI/2);
   el('volume').value=opt.volume;el('sound').innerHTML=svg(opt.volume?'sound':'mute');label('sound',opt.volume?'Mute':'Unmute');
 }
 function status(){
   el('play').innerHTML=svg(playing?'pause':'play');label('play',playing?'Pause':'Play');
   pressed('repeat',opt.repeat);pressed('shuffle',opt.shuffle);
   for(const b of el('songs').querySelectorAll('[data-song]'))b.setAttribute('aria-current',b.dataset.song===current);
 }
 function run(a){
   a.play().catch(e=>{
     if(active!==a||e.name==='AbortError'||!dlg.open)return;
     playing=false;finishFade();el('kind').textContent='Playback stopped · Retry or skip';status();wake();
   });
 }
 function toggle(){
   if(!active)return;
   playing=!playing;
   if(playing){
     if(active.error)return start(current);
     el('kind').textContent=meta(current)[2];run(active);if(tail)tail.play().catch(finishFade);
   }else{active.pause();tail?.pause()}
   status();wake();
 }
 function start(k,blend=false){
   finishFade();
   if(blend){
     tail=active;
     // Match the remaining music even when the browser fires timeupdate late.
     fadeSeconds=Math.max(.01,tail.duration-tail.currentTime);
   }else dispose(active);
   current=k;
   const a=active=new Audio(src(k));a.dataset.track=k;
   const [title,length,kind]=meta(k);
   el('title').textContent=title;el('kind').textContent=kind;
   el('seek').max=length;el('seek').value=0;el('elapsed').textContent='0:00';el('duration').textContent=time(length);
   a.onloadedmetadata=()=>{if(isFinite(a.duration))el('seek').max=a.duration};
   a.ontimeupdate=()=>{
     if(a!==active)return;
     el('elapsed').textContent=time(a.currentTime);el('seek').value=a.currentTime;
     if(playing&&!a.seeking&&!opt.repeat&&queue.length>1&&!tail&&a.duration-a.currentTime<=soundscape.overlapSeconds&&a.duration-a.currentTime>.4)move(1,true);
   };
   a.onended=()=>{if(active===a&&playing){if(opt.repeat||queue.length===1){a.currentTime=0;run(a)}else move(1)}};
   a.onerror=()=>{if(a!==active)return;playing=false;finishFade();status();el('kind').textContent='Unavailable · Retry or skip';wake()};
   playing=true;levels();status();run(a);
   if(tail)transition=setInterval(levels,50);
   if(opt.titles&&dlg.classList.contains('idle')){
     el('toast').textContent=title;el('toast').classList.add('up');
     clearTimeout(toastTimer);toastTimer=setTimeout(()=>el('toast').classList.remove('up'),4500);
   }
 }
 function move(dir,blend=false){
   let next;
   if(dir<0&&past.length){forward.push(current);next=past.pop()}
   else{
     if(dir>0){past.push(current);if(past.length>80)past.shift();next=forward.pop()}
     if(!next&&opt.shuffle&&queue.length>1){
       if(!bag.length)bag=queue.slice();
       next=pick(bag.length>1?bag.filter(k=>k!==current):bag);bag.splice(bag.indexOf(next),1);
     }
     next??=queue[(queue.indexOf(current)+dir+queue.length)%queue.length];
   }
   start(next,blend);
 }
 function changeGroup(id,k){
   opt.group=id;queue=group(id);save();past=[];forward=[];
   k??=opt.shuffle?pick(queue):queue[0];
   bag=queue.filter(x=>x!==k);start(k);
 }
 function count(){
   const arr=draft??group(el('group').value);
   el('count').textContent=arr.length+(arr.length===1?' track':' tracks')+'  ·  '+time(arr.reduce((s,k)=>s+meta(k)[1],0));
   el('apply').disabled=!arr.length;
 }
 function list(editing=false){
   const id=el('group').value,custom=id==='custom';
   draft=editing?opt.custom.slice():null;
   el('edit').hidden=!custom||editing;
   el('bulk').hidden=panel.querySelector('footer').hidden=!editing;
   const note=el('note');
   note.textContent=id==='mine'?'Change your puzzle music in Settings → Audio settings → Puzzle playlist.':
     editing?'Choose tracks for the Listening Room. Your gameplay music stays the same.':
     custom?(opt.custom.length?'This playlist plays only in the Listening Room.':'Use Edit Playlist to choose from all 26 tracks. Your current music will keep playing until you save.'):'';
   note.hidden=!note.textContent;
   count();el('songs').replaceChildren();
   for(const k of editing?all:group(id)){
     const [title,duration,kind]=meta(k),row=document.createElement(editing?'label':'button');
     row.dataset.song=k;
     row.innerHTML='<span>'+title+'<em>'+kind+'</em></span><time>'+time(duration)+'</time>';
     if(editing){
       const box=document.createElement('input');box.type='checkbox';box.checked=draft.includes(k);row.prepend(box);
       box.onchange=()=>{draft=all.filter(key=>key===k?box.checked:draft.includes(key));count()};
     }else row.onclick=()=>{changeGroup(id,k);closePanel()};
     el('songs').append(row);
   }
   status();el('songs').scrollTop=0;
 }
 el('group').onchange=()=>{
   const id=el('group').value;
   if(id!==opt.group&&group(id).length)changeGroup(id);
   list();
 };
 el('edit').onclick=()=>{list(true);el('all').focus()};
 el('cancel').onclick=()=>{list();el('edit').focus()};
 function selectAll(checked){
   draft=checked?all.slice():[];
   for(const c of el('songs').querySelectorAll('input'))c.checked=checked;
   count();
 }
 el('all').onclick=()=>selectAll(true);
 el('clear').onclick=()=>selectAll(false);
 el('apply').onclick=()=>{opt.custom=draft;changeGroup('custom');closePanel()};
 el('play').onclick=toggle;el('next').onclick=()=>move(1);el('prev').onclick=()=>move(-1);
 el('shuffle').onclick=()=>{opt.shuffle=!opt.shuffle;bag=queue.filter(k=>k!==current);forward=[];status();save()};
 el('repeat').onclick=()=>{opt.repeat=!opt.repeat;status();save()};
 el('seek').oninput=()=>{if(active.readyState){finishFade();active.currentTime=+el('seek').value;levels()}};
 el('volume').oninput=()=>{opt.volume=+el('volume').value;levels();save()};
 el('sound').onclick=()=>{if(opt.volume){priorVolume=opt.volume;opt.volume=0}else opt.volume=priorVolume;levels();save()};
 // Only standalone paintings and scenery enter the default rotation.
 const exterior='Concepts/01/art/exterior.png';
 const pictures=(dir,names)=>names.split(' ').map(n=>'game/'+dir+'/'+n+'.png');
 const safe=[exterior,'Concepts/01/art/restored.png','game/glass/full.png',...pictures('wings','natural marine archive storeroom'),
   ...pictures('borrowed','owl orrery foxglass shipbell schoolroad bluedoor kitchen'),
   ...pictures('exhibition','green store mill wash bridge fishing orchard street lights')];
 const extra=pictures('borrowed','station delivery handback chair gate window bell chart');
 let imageBag=[],visible,slideTimer,held=false,request=0;
 function schedule(){
   clearTimeout(slideTimer);
   if(!held&&dlg.open)slideTimer=setTimeout(()=>slide(),opt.speed*1000);
 }
 async function slide(force){
   const ticket=++request;
   if(!imageBag.length)imageBag=[...safe,...(opt.safe?[]:extra)];
   const id=force??pick(imageBag.filter(k=>k!==visible));
   imageBag=imageBag.filter(k=>k!==id);
   const frame=document.createElement('div');
   const img=new Image();img.alt='';img.src=id;
   try{await img.decode()}catch{if(ticket===request&&dlg.open)schedule();return}
   if(ticket!==request||!dlg.open)return;
   frame.style.backgroundImage='url("'+id+'")';frame.append(img);
   const old=art.lastElementChild;
   // Keep the outgoing frame attached so its camera animation runs through the dissolve.
   visible=id;art.append(frame);
   frame.style.setProperty('--travel',(opt.speed+7)+'s');
   frame.style.setProperty('--origin',pick(['34% 45%','65% 55%','50% 40%']));
   if(old){
     const dissolve=frame.animate([{opacity:0},{opacity:1}],{duration:opt.motion?5000:550,easing:'ease-in-out'});
     dissolve.onfinish=()=>{
       // Rapid advances can leave more than one layer behind this now-opaque frame.
       while(frame.previousElementSibling)frame.previousElementSibling.remove();
     };
   }
   schedule();
 }
 function hold(on){
   held=on;art.classList.toggle('held',on);
   el('hold').textContent=on?'Resume slideshow':'Hold image';pressed('hold',on);schedule();
 }
 function display(){
   for(const k of ['safe','motion','titles'])el(k).checked=opt[k];
   el('speed').value=opt.speed;
   art.classList.toggle('still',!opt.motion);
 }
 el('hold').onclick=()=>hold(!held);
 el('advance').onclick=()=>slide();
 for(const k of ['motion','titles'])el(k).onchange=()=>{opt[k]=el(k).checked;display();save()};
 el('speed').onchange=()=>{opt.speed=+el('speed').value;schedule();save()};
 el('safe').onchange=()=>{
   if(!el('safe').checked){el('safe').checked=true;el('warning').returnValue='safe';el('warning').showModal();return}
   opt.safe=true;save();imageBag=[];request++;art.replaceChildren();slide(exterior);
 };
 el('warning').onclose=()=>{
   if(el('warning').returnValue==='all'){
     opt.safe=false;save();display();imageBag=[];
     if(!held)slide(pick(extra));
   }
   el('safe').focus();
 };
 function wake(){
   dlg.classList.remove('idle');el('toast').classList.remove('up');clearTimeout(hideTimer);
   if(!dlg.open||!playing||!panel.hidden)return;
   hideTimer=setTimeout(()=>{if(panel.hidden&&playing){dlg.classList.add('idle');dlg.focus({preventScroll:true})}},5200);
 }
 let trigger;
 function closePanel(){
   draft=null;panel.hidden=true;trigger?.focus({preventScroll:true});wake();
 }
 function openPanel(music){
   trigger=el(music?'list':'gallery');
   panel.hidden=false;el('images').hidden=music;el('library').hidden=!music;
   panel.querySelector('h2').textContent=music?'Playlist':'Slideshow';
   if(music){
     el('group').value=opt.group;list();
     el('songs').querySelector('[aria-current=true]')?.scrollIntoView({block:'nearest'});
   }
   wake();el('close').focus({preventScroll:true});
 }
 el('close').onclick=closePanel;
 el('list').onclick=()=>openPanel(true);el('gallery').onclick=()=>openPanel(false);
 function exit(){
   if(!dlg.open)return;
   playing=false;request++;finishFade();dispose(active);active=null;
   clearTimeout(slideTimer);clearTimeout(hideTimer);clearTimeout(toastTimer);
   draft=null;panel.hidden=true;art.replaceChildren();el('songs').replaceChildren();
   if(ownsFull&&document.fullscreenElement===document.documentElement)document.exitFullscreen().catch(()=>{});
   ownsFull=false;dlg.close();soundscape.startShow(false);entry.focus({preventScroll:true});
 }
 el('back').onclick=exit;
 el('full').hidden=!document.fullscreenEnabled;
 el('full').onclick=async()=>{
   try{
     if(document.fullscreenElement)await document.exitFullscreen();
     else{await document.documentElement.requestFullscreen();ownsFull=true}
   }catch{label('full','Use F11 for full screen')}
 };
 document.addEventListener('fullscreenchange',()=>{label('full',document.fullscreenElement?'Exit full screen':'Full screen');if(!document.fullscreenElement)ownsFull=false});
 dlg.oncancel=e=>{e.preventDefault();if(!panel.hidden)closePanel();else exit()};
 dlg.onpointermove=dlg.onpointerdown=wake;
 // After a pointer action, Space is a transport shortcut. Keep normal activation for tab users.
 dlg.addEventListener('click',e=>{
   if(dlg.open&&panel.hidden&&e.detail&&e.target.closest('button'))dlg.focus({preventScroll:true});
 });
 dlg.onclick=e=>{if(!panel.hidden&&!panel.contains(e.target)&&!el('warning').open&&!e.target.closest('button,label,input,select,form,#lr-warning'))closePanel()};
 dlg.onkeydown=e=>{
   if(el('warning').open||e.ctrlKey||e.metaKey||e.altKey)return;
   wake();
   if(!panel.hidden){
     if(e.key==='Tab'){
       const focus=[...panel.querySelectorAll('button:enabled,select,input')].filter(x=>x.offsetWidth);
       if(e.shiftKey&&e.target===focus[0]){e.preventDefault();focus.at(-1).focus()}
       else if(!e.shiftKey&&e.target===focus.at(-1)){e.preventDefault();focus[0].focus()}
     }
     return;
   }
   if(e.target.tagName==='INPUT')return;
   if(e.code==='Space'&&(e.target.tagName!=='BUTTON'||!e.target.matches(':focus-visible'))){
     e.preventDefault();if(!e.repeat)toggle();
   }else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
     e.preventDefault();if(!e.repeat)move(e.key==='ArrowLeft'?-1:1);
   }
 };
 entry.onclick=()=>{
   if(dlg.open)return;
   soundscape.startShow(true);dlg.showModal();dlg.focus();
   imageBag=[];visible=null;display();hold(false);slide(exterior);
   changeGroup(opt.group);wake();
 };
}