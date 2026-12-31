"use strict";
const setCount=(g,j)=>Array.from({length:6},(_,k)=>records[g.start+6*j+k]?.won).filter(Boolean).length;
const setFlags=g=>g.works.map((_,j)=>setCount(g,j)===6);
const setStatus=(g,j)=>g.works[j]+'　·　'+setCount(g,j)+' / 6'+(setCount(g,j)===6?'　✓':'');
const roomOf=i=>byIndex(i)?.id??(i<8?'hall':'garden');
function resumeMuseum(){
 roomView(Object.hasOwn(roomNames,records.room)?records.room:'hall');
}
const filters={room:'',size:'',difficulty:'',status:''};
const inventory=()=>[...exhibits.keys(),...bonusById.keys()];
const pictureAt=i=>bonusById.get(i)||exhibits[i];
const recordAt=i=>isBonus(i)?bonusRecord(bonusById.get(i)):records[i];
function nextResult(i){
 const ids=inventory(),cut=ids.indexOf(i)+1;
 return ids.slice(cut).concat(ids.slice(0,cut)).find(k=>!recordAt(k)?.won&&matchesFilter(k));
}
function matchesFilter(i){
 const r=recordAt(i);
 const status=r?.won?'Restored':r?.board?.match(/[.#]/)?'In progress':'Unstarted';
 return (filters.room==='All pictures'||(isBonus(i)?filters.room==='Storeroom':!filters.room||roomNames[roomOf(i)]===filters.room))
   &&(!filters.size||pictureAt(i).image.length===+filters.size)
   &&(!filters.status||filters.status===status||(filters.status==='Unfinished'&&!r?.won))
   &&(!filters.difficulty||filters.difficulty===grade(i));
}
function nextFree(i){
 const choices=exhibits.map((_,n)=>(i+1+n)%exhibits.length).filter(k=>!records[k]?.won);
 if(boardOrigin==='browse')return nextResult(i);
 if(i<8){
   const other=hallPairs[hallGroup(i)].find(k=>!records[k]?.won);
   if(other!=null)return other;
 }
 if(i>=8&&i<32)return nextInGarden(i)??choices[0];
 return choices.find(k=>shelf(k)===shelf(i))??choices.find(k=>roomOf(k)===roomOf(i))??choices[0];
}
let listOffset=0,browseOrigin;
function browsePuzzles(origin=currentRoom){
 browseOrigin=origin;
 const p=panel('folio',()=>catalogue(origin),'puzzle');
 p.innerHTML='<article class="results"><small>PUZZLE MODE　·　'+(wins()+bonusCount())+' / 204 RESTORED</small><h2>Find a puzzle</h2><div id="filters"></div><div id="matches"></div><footer><button id="goSets">‹ Catalogue</button><span id="summary"></span><button id="returnRoom">Return to room</button></footer></article>';
 $('goSets').onclick=()=>catalogue(origin);$('returnRoom').onclick=home;
 const list=$('matches');
 function refresh(){
   list.replaceChildren();
   inventory().forEach(i=>{
     if(!matchesFilter(i))return;
     const item=pictureAt(i),name=item.title||item.name,r=recordAt(i),n=item.image.length;
     const place=isBonus(i)?'Crate '+item.crate.number+' · '+item.crate.name:roomNames[roomOf(i)];
     const state=r?.won?'✓ '+name:r?.board?.match(/[.#]/)?'Resume':grade(i);
     button(list,'<small>'+place+'</small>No. '+(item.no||i+1)+'　·　'+n+' × '+n+'<span>'+state+'</span>',()=>{
       listOffset=list.scrollTop;launchBoard(i,'browse');
     },'result'+i,'entry');
   });
   $('summary').textContent=list.children.length?list.children.length+' matching':'No matches · Clear filters';
   list.scrollTop=listOffset;
 }
 for(const [k,values] of Object.entries({room:['All pictures','Storeroom',...Object.values(roomNames)],size:[5,8,10,12,15,20],difficulty:['Gentle','Steady','Challenging'],status:['Unfinished','Unstarted','In progress','Restored']})){
   const select=document.createElement('select');select.id='filter-'+k;select.setAttribute('aria-label',k);
   select.add(new Option({room:'Museum · 104',size:'All sizes',difficulty:'All difficulties',status:'All progress'}[k],''));
   values.forEach(v=>select.add(new Option(k==='size'?v+' × '+v:v==='All pictures'?v+' · 204':v==='Storeroom'?v+' · 100':v,v)));
   select.value=filters[k];
   select.onchange=()=>{filters[k]=select.value;listOffset=0;refresh()};
   $('filters').append(select);
 }
 button($('filters'),'Clear',()=>{for(const k in filters)filters[k]='';listOffset=0;browsePuzzles(origin)});
 refresh();
}
// Author each crop in the original 1672 by 941 painting coordinates.
const masks={
 marine:['M-20 335L283 307L315 674L592 698V970H-20Z','M1346 333L1700 190V970H1346Z','M590 510L700 348L733 322L777 327L790 376L834 332L865 333L914 370L962 362L1032 538V601H590Z','M378 77H1370V227L1085 207L967 283L916 336L750 300L713 387L636 344L595 264L418 213Z'],
 archive:['M-20 430L354 440L391 510L665 552V734L590 965H-20Z','M1165 408H1700V970H1320L1165 733Z','M-20 -20H648V407H-20Z M1107 -20H1700V400H1107Z','M658 -20H1102V685L1160 961H618L678 734Z']
};
function independentScene(g,animate=-1){
 feature('<div class="wingScene"><div class="pan"></div></div>');
 const room=$('feature').firstChild,pan=room.firstChild,flags=setFlags(g);
 // Replays in the linear story show the gallery as it was at this discovery.
 if(borrowed.active&&animate>=0)flags.fill(false,animate+1);
 function plate(suffix,mask,fade){
   const img=new Image();img.alt='';img.src='game/wings/'+g.id+suffix+'.png';
   if(mask){
     const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1672 941" preserveAspectRatio="none"><filter id="s"><feGaussianBlur stdDeviation="5"/></filter><path fill="white" filter="url(#s)" d="'+mask+'"/></svg>';
     img.style.maskImage='url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';img.style.maskSize='100% 100%';
   }
   if(fade){img.className=fade;img.style.opacity=0}
   pan.append(img);
 }
 if(!flags.every(Boolean)||animate>=0){
   plate('-old');
   flags.forEach((done,k)=>{if(done)plate('',masks[g.id][k],k===animate?'change':'')});
 }
 if(flags.every(Boolean))plate('',null,animate<0?'':'whole');
 return room;
}
function independentFilm(g,j,automatic,back){
 const room=independentScene(g,j),pan=room.firstChild;
 const [x,y,w,h]=g.spots[j],soft=reduced.matches;
 pan.style.transformOrigin=(x+w/2)+'% '+(y+h/2)+'%';
 const controls=document.createElement('div');controls.className='hallMovie';
 controls.innerHTML='<div class="cinemaText"><small>'+g.name.toUpperCase()+'　·　'+(borrowed.active?(j+1)*6:roomCount(g))+' / 24</small><span>'+g.works[j]+' restored</span></div><div class="cinemaButtons"><button id="holdFilm">Pause</button><button id="leaveFilm">Skip　›</button></div>';
 room.append(controls);
 const art=pan.querySelector('.change'),whole=pan.querySelector('.whole');
 // In Story Mode the discovery follows the film, so show the completed
 // picture up front, as in Natural History. Replays start with the room.
 let lead=null;
 if(automatic&&borrowed.active){
   lead=document.createElement('div');lead.className='nh-lead';
   lead.innerHTML='<small>PICTURE RESTORED</small><canvas></canvas>';
   paintExhibit(index,exhibits[index].image,lead.lastChild);
   room.insertBefore(lead,controls);
 }
 const speed=soft?2.7:1;
 const sound=recordedFilm(audioCtx,!muted&&audioCtx?soundscape.group('film'):null,
   borrowed.galleryId(g,j),8.2/speed,soft,soundscape.filmMusic());
 let frame,last,t=lead?-1950:0,paused=false;
 function visibility(){last=null;sound(t/(1000*speed),paused||document.hidden)}
 document.addEventListener('visibilitychange',visibility);
 function end(){
   if(activeShow?.end!==end)return;
   document.removeEventListener('visibilitychange',visibility);sound(0,'stop');
   cancelAnimationFrame(frame);activeShow=null;
   if(automatic&&borrowed.active)return borrowed.discover(borrowed.galleryId(g,j));
   if(automatic)reveal();else if(back)back();else restorationList(g);
 }
 function toggle(){paused=!paused;visibility();$('holdFilm').textContent=paused?'Resume':'Pause'}
 const fade=(a,b)=>{const k=Math.min(1,Math.max(0,(t-a)/(b-a)));return k*k*(3-2*k)};
 function draw(now){
   if(!paused&&!document.hidden&&last)t+=Math.min(100,now-last)*speed;
   last=now;
   if(lead){
     lead.style.opacity=1-fade(-600,0);
     if(t>=0){lead.remove();lead=null}
   }
   if(!soft)pan.style.transform='scale('+(1+.56*(fade(300,2100)-fade(5200,7200)))+')';
   art.style.opacity=fade(1900,4000);
   if(whole)whole.style.opacity=fade(4700,6650);
   controls.firstChild.style.opacity=fade(3200,4500);
   if(!paused&&!document.hidden)sound(t/(1000*speed));
   if(t>=8200)return end();
   frame=requestAnimationFrame(draw);
 }
 if(!automatic)$('leaveFilm').textContent='Return';
 activeShow={end,toggle};$('leaveFilm').onclick=end;$('holdFilm').onclick=toggle;
 controls.firstChild.style.opacity=0;
 Promise.allSettled([...pan.children].map(img=>img.decode())).then(()=>{if(activeShow?.end===end)frame=requestAnimationFrame(draw)});
}
