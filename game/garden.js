"use strict";
// Indices remain those printed on the original pictures, even in older saves.
// The first four trios restore the room. Each of the others attracts a species.
const gardenSets=[
 [13,28,29], [26,27,25], [8,9,11], [12,19,30],
 [10,14,16], [15,17,18], [20,21,22], [23,24,31]
];
const gardenDrawers=[[6,8],[7,9],[4,11],[5,10]];
const gardenGroup=i=>{
 const k=gardenSets.findIndex(ids=>ids.includes(i));
 return k<0?-1:k+4;
};
const gardenShelf=i=>2+gardenDrawers.findIndex(pair=>pair.includes(gardenGroup(i)));
const gardenCount=j=>gardenSets[j-4].filter(i=>records[i]?.won).length;
function gardenProgress(i){
 const j=gardenGroup(i);
 return titleOf(j)+'　·　'+gardenCount(j)+' / 3'+(unlocked(j)?'　✓':'');
}
function gardenStatus(){
 const n=gardenSets.flat().filter(i=>records[i]?.won).length;
 return n+' / 24 pictures　·　'+projects.filter((_,i)=>unlocked(4+i)).length+' / 4 restored';
}
function nextInGarden(i){
 const pair=gardenDrawers[shelf(i)-2],group=gardenGroup(i);
 return [group,...pair.filter(j=>j!==group)].flatMap(j=>gardenSets[j-4]).find(x=>!records[x]?.won)
   ??Array.from({length:24},(_,n)=>8+(i-8+n+1)%24).find(x=>!records[x]?.won);
}
function gardenLabel(s){
 const [j,k]=gardenDrawers[s-2];
 return collections[s]+'　'+(!puzzleMode&&(borrowed.active?borrowed.done(j):unlocked(j))&&!hallRead(j)?'✉':(gardenCount(j)+gardenCount(k))+' / 6');
}
function gardenDrawer(p,s){
 const [j,k]=gardenDrawers[s-2],cards=$('cards');
 p.classList.add('gardenDrawer');
 for(const id of [j,k]){
   const title=document.createElement('div');title.className='gardenRow';
   title.innerHTML='<strong>'+(id<8?'Restore ':'Attract ')+titleOf(id)+'</strong><span>'+gardenCount(id)+' / 3 pictures'+(unlocked(id)?'　✓':'')+'</span>';
   cards.append(title);
   for(const i of gardenSets[id-4]){
     const card=$('card'+i);
     card.querySelector('small').textContent='No. '+(i+1)+'　·　'+exhibits[i].name;
     cards.append(card);
   }
 }
 const base=p.querySelector('.pull');base.replaceChildren();
 if(borrowed.active)return borrowed.drawerActions(base,s);
 if(unlocked(j)){
   if(!puzzleMode)button(base,hallRead(j)?'Read discovery':'✉　Examine find',()=>hallPage(j,()=>drawer(s)),'gardenFind');
   button(base,'Replay restoration',()=>gardenFilm(j,false,()=>drawer(s)),'gardenReplay');
 }else base.textContent=puzzleMode?'Complete each row for its own reveal.':'Complete the top row to uncover a journal find.';
 if(unlocked(k))button(base,'Replay arrival',()=>gardenFilm(k,false,()=>drawer(s)),'flightReplay');
}
function gardenFilm(j,automatic,back){
 gardenScene();readySound();
 const room=$('feature').firstChild,scene=document.createElement('div');
 scene.className='gardenCamera';scene.append(...room.children);room.append(scene);
 const flight=j>=8,soft=reduced.matches;
 const target=$(flight?'flight'+j:'zone'+(j-4)),full=!flight&&$('all').classList.contains('lit');
 const [x,y]=flight?flightCentres[j-8]:[[.5,.21],[.16,.6],[.51,.8],[.85,.55]][j-4];
 const controls=document.createElement('div');controls.className='hallMovie';
 controls.innerHTML='<div class="cinemaText"><small>BUTTERFLY CONSERVATORY</small><span></span></div><div class="cinemaButtons"><button id="holdFilm">Pause</button><button id="leaveFilm">Skip　›</button></div>';
 room.append(controls);
 const caption=controls.firstChild;
 const set=gardenSets[j-4],lead=document.createElement('div');
 lead.className='gardenTrio';
 lead.innerHTML='<small>'+titleOf(j).toUpperCase()+'　 /　 '+(flight?'FIELD STUDIES':'RESTORATION')+'</small><div></div>';
 for(const i of set){
   const tile=document.createElement('figure');
   tile.innerHTML='<canvas></canvas><figcaption>'+exhibits[i].name+'</figcaption>';
   paintExhibit(i,exhibits[i].image,tile.firstChild);lead.lastChild.append(tile);
 }
 if(automatic&&!soft)controls.prepend(lead);
 target.style.transition='none';
 if(full)$('all').style.transition='none';
 const duration=soft?1800:flight?7100:9250;
 let elapsed=lead.isConnected?-2050:0,prev,raf,paused=false;
 const sound=recordedFilm(audioCtx,!muted&&audioCtx?soundscape.group('film'):null,j,duration/1000,soft,soundscape.filmMusic());
 function visibility(){prev=null;sound(elapsed/1000,paused||document.hidden)}
 document.addEventListener('visibilitychange',visibility);
 const ramp=(v,a,b)=>{const q=Math.min(1,Math.max(0,(v-a)/(b-a)));return q*q*(3-2*q)};
 function draw(){
   const t=Math.max(0,elapsed)/duration;
   lead.style.opacity=1-ramp(elapsed,-660,0);
   const z=soft?1:1+(flight?1.55:.85)*ramp(t,0,.29)*(1-ramp(t,.73,1));
   const pan=(q,n)=>Math.max(1-z,Math.min(0,.5-q*z))*n;
   scene.style.transform='translate('+pan(x,1920)+'px,'+pan(y,1080)+'px) scale('+z+')';
   target.style.opacity=ramp(t,.28,.58);
   if(flight&&!soft)target.style.transform='translateY('+(1-ramp(t,.27,.65))*115+'px)';
   if(full)$('all').style.opacity=ramp(t,.73,.98);
   caption.style.opacity=ramp(elapsed,-300,100);
   caption.lastChild.textContent=titleOf(j)+(t<.55?'':flight?' arrives':' restored');
   if(!paused&&!document.hidden)sound(elapsed/1000);
 }
 function tick(now){
   if(!paused&&!document.hidden&&prev!=null)elapsed+=Math.min(150,now-prev);
   prev=now;
   if(elapsed>=duration)return end();
   draw();raf=requestAnimationFrame(tick);
 }
 function toggle(){
   paused=!paused;prev=null;$('holdFilm').textContent=paused?'Resume':'Pause';
   visibility();scene.style.setProperty('--wings',paused?'paused':'running');
 }
 function end(){
   if(activeShow?.end!==end)return;
   document.removeEventListener('visibilitychange',visibility);sound(elapsed/1000,'stop');
   cancelAnimationFrame(raf);activeShow=null;
   if(borrowed.active)return borrowed.gardenEnd(j,automatic,back);
   const done=automatic?reveal:back||(()=>restorationList(null));
   if(!puzzleMode&&!flight&&(automatic||back))discovery(j,done,!automatic);else done();
 }
 if(!automatic)$('leaveFilm').textContent='Return';
 $('holdFilm').onclick=toggle;$('leaveFilm').onclick=end;
 activeShow={toggle,end};draw();raf=requestAnimationFrame(tick);
}

// The flight and its camera share one focus above the corresponding display.
const flightCentres=[[.47,.65],[.83,.49],[.18,.43],[.55,.22]];
function gardenWings(k,left,top,n){
 const fill=['#18b9fa','#fc862b','#ffdf69','#bcf5bc'][k];
 const outline=[
 'M49 38Q28 -3 6 7Q0 35 23 39C4 61 36 71 49 42Z',
 'M49 39C38 11 12 0 4 6Q4 23 21 39Q10 47 21 58Q37 70 49 40Z',
 'M49 38L5 4Q-1 25 21 39L17 47 22 51 18 69 29 56 35 60 43 52Z',
 'M49 38Q39 4 4 10L13 29 24 37Q14 49 27 53Q30 67 15 75Q39 69 39 55L49 43Z'
 ][k];
 const vein=['#094374','#341910','#302126','#5b7956'][k];
 const dots=k===3?'<circle cx="28" cy="25" r="5" fill="#605440"/><circle cx="28" cy="25" r="3" fill="#fff4b2"/>':
 [[8,10],[10,18],[14,26],[19,33],[22,47],[27,55],[34,56]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="1.8" fill="'+(k===2?'#255081':'#fff6cc')+'"/>').join('');
 const wing='<path d="'+outline+'" fill="'+fill+'" stroke="#311f21" stroke-width="'+[5,5,4,2][k]+'"/><path fill="none" stroke="'+vein+'" stroke-width="'+[1.5,2.2,3,1][k]+'" d="M48 39L11 13M47 38L14 24M46 39L21 37M45 40L22 48M46 41L32 55M17 15L21 26 30 33 31 38"/>'+dots;
 return '<svg aria-hidden="true" viewBox="0 0 100 78" style="left:'+left+'%;top:'+top+'%;animation-delay:-'+(n+k*.35)+'s"><g class="beating">'+wing+'<g transform="translate(100 0) scale(-1 1)">'+wing+'</g></g><ellipse cx="50" cy="40" rx="3" ry="16" fill="#281c18"/><path stroke="#331713" stroke-width="1.6" fill="none" d="M50 29Q47 16 40 15M50 29Q53 16 60 15"/></svg>';
}
