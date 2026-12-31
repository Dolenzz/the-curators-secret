"use strict";
// Museum signage. Use the same exhibit numbers and saves throughout.
Object.assign(icons,{
  anchor:'M12 7v14M4 13H1l2 4m-1-3q10 14 20 0m-2-1h3l-2 4M7 10h10M12 1a3 3 0 1 1-.01 0',
  help:'M12 2a10 10 0 1 1-.01 0M9 9a3 3 0 1 1 4 2.83q-1 .4-1 2.2M12 17v.4',
  play:'M6 3l14 9L6 21z',
  arrow:'M4 12h16m-7-7 7 7-7 7',
  save:'M3 6h7l2 3h9v11H3zM5 3h6l2 3h6',
  exit:'M10 3H3v18h7M9 12h13m-6-6 6 6-6 6',
  check:'M3 13l6 6L21 5',
  lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
  magnify:'M10 3a7 7 0 1 1-.01 0M15 15l7 7'
});
const flourish=`<svg class="flourish" aria-hidden="true" viewBox="0 0 500 76" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round">
<defs><g id="motif"><path d="M210 43H42l-29-2 29-2h102c30 0 42-20 61-11 9 4 6 12 1 11-6-2 0-8 1-4M128 43c36 4 46 19 66 9 6-3 13-6 20-6"/>
<path fill="currentColor" d="M146 42q26-5 35-17-6 14-35 17M128 39q-15-11-25-8 6 8 25 8M150 46q15 2 26 13-13-2-26-13M64 41l8-5 8 5-8 5z"/>
<path d="M248 34Q234 16 208 7q-11-4-7 12 5 20 26 23-16 7-4 21 8 11 18-1l8-18Z" fill="#a76023" stroke-width="2"/>
<path d="M247 37Q230 20 208 13q2 22 34 28-7 0-15 9-5 6 3 12 7 4 17-18Z" fill="#ffcb5f" stroke="#3e261b" stroke-width="2"/>
<path d="M245 39l-30-17m19 10 1-7m-7 4-6 6m24 8-15 15m8-8 1 7" stroke="#71350e" stroke-width="1.8"/>
<path d="M250 35q-10-25-19-24" stroke-width="2"/><circle cx="231" cy="11" r="2" fill="currentColor"/></g></defs>
<use href="#motif"/><use href="#motif" transform="translate(500) scale(-1 1)"/><path fill="currentColor" d="M250 64q-9-35 0-36 9 1 0 36"/></svg>`;
const sizeLabel=i=>exhibits[i].image.length+' × '+exhibits[i].image.length;
const hasMarks=i=>/[.#]/.test(records[i]?.board||'');
function titleChoices(started){
 const root=$('home');
 root.classList.toggle('returning',!!started);
 const choice=(id,symbol,label,detail)=>{
   $(id).innerHTML=icon(symbol)+'<span>'+label+'<em>'+detail+'</em></span>'+icon('arrow');
 };
 const bonus=storeUnlocked(), replay=exhibition.complete(records);
 root.classList.toggle('withBonus',bonus);
 const storageFirst=bonus&&(museumComplete()||!!bonusResume()&&
   (records.lastArea==='storeroom'||(!records.lastArea&&!exhibits.some((_,i)=>!records[i]?.won&&hasMarks(i)))));
 root.classList.toggle('museumComplete',storageFirst);
 root.classList.toggle('storyComplete',replay);
 $('watchShow').hidden=!replay;
 if(replay){
   choice('watchShow','play','Watch the exhibition','The Windows of Wrenwater  ·  1 min 10 sec');
   $('watchShow').onclick=exhibition.watch;
 }
 if(started){
   choice('continue','home',storageFirst?'Visit museum':'Continue', borrowed.active?(records.readThrough===20?'Story complete  ·  Save ':'Story  ·  Save ')+slot+'  ·  '+wins()+' / '+borrowed.total+' pictures':(puzzleMode?'Puzzle':'Story')+' Mode  ·  Save '+slot+'  ·  '+wins()+' / 104 pictures');
   if(bonus)choice('storeTitle','key','Storeroom',bonusSubtitle());
 }
 choice('freeGame','grid',started?'New puzzle game':'Puzzle Mode','Any order · Storeroom open from the start');
 choice('newGame','book',started?'New story game':'Story Mode',started?'Illustrated mystery · Bonuses after the story':'Restore exhibits in order to uncover an illustrated mystery. Finish the story to open the Storeroom.');
 for(const [id,symbol,label] of [['settings','gear','Settings'],['saved','save','Saved games'],['exit','exit','Exit'],['learn','help','How to play']]){
   $(id).innerHTML=icon(symbol)+label;
 }
 $('saved').hidden=false;
 if(!started)$('saved').innerHTML=icon('save')+'Import save';
 $('saved').onclick=()=>saves();
 $('learn').onclick=guide;
}
// A practice row never shares the player's board or undo history.
function guide(){
 setupOverlap();
 const dialog=$('guide'),row=$('practice');
 // Use the board's skip, toggle and undo rules on a private one-line grid.
 let cells=Array(5).fill('?'), held=null;
 const history=[];
 function paint(){
   const solved=cells.every((v,j)=>(v==='#')===(j!==2));
   [...row.children].forEach((b,j)=>{
     b.setAttribute('aria-pressed',cells[j]==='#');
     b.classList.toggle('marked',cells[j]==='.');
     b.setAttribute('aria-label','Square '+(j+1)+(cells[j]==='.'?', marked empty':''));
   });
   $('practiceText').textContent=solved?'Exactly right. The gap separates the two groups.':
     cells[2]==='#'?'Leave the center empty. Select it again to clear it.':
     'Fill two squares on each side. Leave one gap in the middle.';
   row.classList.toggle('correct',solved);
 }
 function finish(before){
   if(before.join('')!==cells.join(''))history.push(before);
   paint();
 }
 function toggle(j,mark){
   const before=cells;cells=stroke(before,5,j,j,mark,null);finish(before);
 }
 row.replaceChildren();
 cells.forEach((_,j)=>{
   const b=button(row,'',e=>{if(!e.detail)toggle(j,'#')});
   b.onpointerdown=e=>{
     if(held||![0,2].includes(e.button))return;
     e.preventDefault();b.focus({preventScroll:true});b.setPointerCapture(e.pointerId);
     held={id:e.pointerId,before:cells,start:j,last:j,mark:e.button===2?'.':'#',moved:false};
     cells=stroke(cells,5,j,j,held.mark,'x');paint();
   };
   b.onpointermove=e=>{
     if(!held||held.id!==e.pointerId)return;
     const r=row.getBoundingClientRect();
     const end=Math.min(4,Math.max(0,Math.floor((e.clientX-r.left)*5/r.width)));
     if(end===held.last)return;
     held.last=end;held.moved=true;
     cells=stroke(cells,5,j,end,held.mark,'x');paint();
   };
   b.onpointerup=e=>{
     if(!held||e.pointerId!==held.id)return;
     b.onpointermove(e);
     const {moved,mark,before}=held;held=null;
     if(!moved)cells=stroke(before,5,j,j,mark,null);
     finish(before);
   };
   b.onlostpointercapture=b.onpointercancel=()=>{if(held){cells=held.before;held=null;paint()}};
   b.oncontextmenu=e=>e.preventDefault();
   b.onkeydown=e=>{
     if(held)return;
     if(e.ctrlKey||e.metaKey){
       if(e.key.toLowerCase()==='z'){e.preventDefault();cells=history.pop()||cells;paint()}
     }else if(e.key.toLowerCase()==='x'&&!e.repeat)toggle(j,'.');
     else if(['ArrowLeft','ArrowRight'].includes(e.key)){
       e.preventDefault();row.children[j+(e.key==='ArrowRight'?1:-1)]?.focus();
     }
   };
 });
 paint();
 $('closeGuide').textContent=$('play').hidden?'Got it':'Back to puzzle';
 dialog.onclose=()=>{if(!$('play').hidden)canvas.focus({preventScroll:true})};
 dialog.showModal();dialog.scrollTop=0;
}
function roomChoices(id){
 const ids=exhibits.map((_,i)=>i).filter(i=>roomOf(i)===id&&available(i));
 const pending=ids.filter(i=>!records[i]?.won);
 const last=Number(get(saveKey('whitmore.last'),'-1'));
 const pick=pending.includes(last)?last:pending.find(hasMarks)??pending[0];
 return {pick,total:borrowed.active&&id==='hall'?8:borrowed.active&&ids.length?24:ids.length,done:ids.length-pending.length};
}
function playAt(i){launchBoard(i,i<8?'hall':'drawer')}
function roomSigns(id){
 const hub=$('hub'),dock=$('dock'),where=hub.querySelector('.location');
 const {pick,done,total}=roomChoices(id);
 const start=pick===0&&wins()===0&&!hasMarks(0);
 const detail=puzzleMode||!byRoom(id)?done+' / '+total+' puzzles solved':statusFor(byRoom(id));
 where.innerHTML='<small>'+roomNames[id]+'</small><span>'+detail+'</span>';
 const actions=document.createElement('div');actions.className='roomActions';hub.append(actions);
 const labels=$('explore');actions.append(labels);
 labels.onclick=showLabels;
 button(actions,icon('help'),guide,'roomGuide').setAttribute('aria-label','How to play');
 $('roomGuide').title='How to play';
 let play=$('storeDock')||(borrowed.active?$('journalBtn'):$('mapBtn'));
 if(pick!=null){
   const label=start?'Start first puzzle':(hasMarks(pick)?'Resume':'Play')+' No. '+(pick+1);
   play=button(dock,icon('play')+label,()=>playAt(pick),'quickPlay');
   play.title=grade(pick)+' · '+sizeLabel(pick);
 }
 play.classList.add('route');
 dock.prepend(play);
 if(start){
   const note=document.createElement('div');note.className='welcome';
   note.textContent='Solve both puzzles at an exhibit to restore it.';
   hub.append(note);
 }
 for(const el of hub.querySelectorAll('.spot')){
   if(puzzleMode&&el.id==='reception'){
     el.setAttribute('aria-label','Picture album');el.onclick=()=>album(null);
   }
   const name=el.getAttribute('aria-label');
   const exhibit=/\d+ \/ [26]$|✉$/.test(name);
   el.classList.toggle('exhibit',exhibit);
   if(exhibit){
     const [title,count]=name.split('　');
     const done=count==='2 / 2'||count==='6 / 6';
     el.firstChild.innerHTML=(done?icon('check'):icon('grid'))+title+'<b>'+count+'</b>';
     el.classList.toggle('finished',done);
   }else el.firstChild.innerHTML=name+'　›';
 }
 setSigns(get('whitmore.signs','on')!=='off');
}
function setSigns(on){
 $('hub').classList.toggle('labels',on);
 $('explore').innerHTML=icon('eye')+(on?'Hide labels':'Show labels');
 $('explore').setAttribute('aria-pressed',on);
}

function previewMarks(grid,record,size){
 if(!record?.board||record.board.length!==size*size||!/[.#]/.test(record.board))return;
 grid.closest('.card').classList.add('partial');
 const step=100/size;
 [...record.board].forEach((value,i)=>{
   if(value==='?')return;
   const square=document.createElement('i');
   if(value==='.')square.className='cross';
   square.style.cssText='left:'+i%size*step+'%;top:'+Math.floor(i/size)*step+'%;width:'+step+'%;height:'+step+'%';
   grid.append(square);
 });
}

// Keep the catalogue aligned with the five destinations on the map.
const roomPlates={hall:'../Concepts/01/art/arrival.png',garden:'glass/old.png',natural:'wings/natural-old.png',marine:'wings/marine-old.png',archive:'wings/archive-old.png'};
function catalogue(selected){
 let id=selected===null?'hall':galleries.includes(selected)?selected.id:Object.hasOwn(roomNames,selected)?selected:currentRoom;
 if(borrowed.active&&!borrowed.roomOpen(id))id=currentRoom;
 const g=byRoom(id);
 const p=panel('folio atlas',home,'puzzle');
 p.innerHTML=`<article class="catalog"><header><div><small>WHITMORE MUSEUM</small><h2>Museum puzzles</h2></div><span>${wins()} / ${borrowed.active?borrowed.total:104} pictures restored</span><button id="catBack">Return to room</button></header>
 <div class="directory"><nav id="rooms" aria-label="Rooms"></nav><div class="listings">
 <div id="banner"><small></small><h3></h3></div>
 <div id="stacks"></div><div id="catFoot"></div></div></div></article>`;
 $('catBack').onclick=home;
 Object.keys(roomNames).forEach((room,j)=>{
   const {total,done}=roomChoices(room);
   const state=borrowed.active&&!total?(room==='garden'?'After Grand Hall':room==='natural'?'After Conservatory':room==='marine'?'After Natural History':'After Maritime Hall'):total===0?'Opens after '+(byRoom(room)?.opens||4)+' solves':done+' / '+total+' solved';
   const tab=button($('rooms'),icon(total?['home','leaf','star','anchor','book'][j]:'lock')+'<span>'+roomNames[room]+'<em>'+state+'</em></span>',()=>{catalogue(room);$('tab-'+room).focus()},'tab-'+room);
   tab.disabled=!total;tab.setAttribute('aria-pressed',room===id);
 });
 const hero=$('banner');
 hero.style.setProperty('--plate','url("'+roomPlates[id]+'")');
 hero.firstChild.textContent='ROOM 0'+(Object.keys(roomNames).indexOf(id)+1);
 hero.lastChild.textContent=roomNames[id];
 function entry(title,ids,action,key){
   const count=ids.filter(i=>records[i]?.won).length;
   const done=count===ids.length;
   const sizes=ids.map(i=>exhibits[i].image.length);
   const lo=Math.min(...sizes),hi=Math.max(...sizes);
   const range=lo===hi?lo+' × '+lo:lo+' × '+lo+' to '+hi+' × '+hi;
   const pieces=ids.map(i=>'<i class="'+(records[i]?.won?'solved':hasMarks(i)?'begun':'')+'"></i>').join('');
   const b=button($('stacks'),'<div><small>'+range+'</small>'+icon(done?'check':'arrow')+'</div><strong>'+title+'</strong><div><span>'+count+' / '+ids.length+' solved</span><span class="segments">'+pieces+'</span></div>',action,key);
   b.classList.toggle('completeSet',done);
 }
 if(borrowed.active){
   if(id!=='hall')for(const j of borrowed.routes[id]){
     const ids=borrowed.pieces(j),s=borrowed.shelfOf(j);
     entry(borrowed.exhibitName(j),ids,()=>drawer(s,true),'stack'+s);
     const el=$('stack'+s);el.disabled=!available(ids[0]);
     if(el.disabled)el.querySelector('small').textContent='After '+borrowed.prior(j);
   }
   else for(const j of borrowed.routes.hall){
     entry(works[j][1],hallPairs[j],()=>hallPair(j),'pair'+j);
     const el=$('pair'+j);el.disabled=!available(hallPairs[j][0]);
     if(el.disabled)el.querySelector('small').textContent='After '+borrowed.prior(j);
   }
 }else if(id==='hall'&&puzzleMode){
   hallPairs.forEach((ids,j)=>entry(works[j][1],ids,()=>hallPair(j),'pair'+j));
 }else{
   const first=g?.first??(id==='hall'?0:2);
   collections.forEach((label,s)=>{
     if(s<first||s>=first+(id==='hall'?2:4))return;
     entry(label,exhibits.map((_,i)=>i).filter(i=>shelf(i)===s),()=>drawer(s,true),'stack'+s);
   });
 }
 if(puzzleMode)button($('catFoot'),icon('magnify')+'Filter puzzles',()=>browsePuzzles(id),'browse');
 if(storeUnlocked())button($('catFoot'),icon('key')+'Storeroom',()=>storeroom(()=>catalogue(id),'Catalogue'),'catStore');
 const {pick}=roomChoices(id);
 if(pick!=null)button($('catFoot'),icon('play')+(borrowed.active?storyAction(pick):(hasMarks(pick)?'Resume':'Play')+' No. '+(pick+1)),()=>playAt(pick),'resume');
 else button($('catFoot'),icon('home')+'Visit room',()=>roomView(id),'visitRoom');
}
