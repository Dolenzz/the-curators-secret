"use strict";
function get(k,fallback=''){try{return localStorage.getItem(k)??fallback}catch{return fallback}}
function put(k,v){try{localStorage.setItem(k,v);return true}catch{return false}}
const slot=Number(get('whitmore.current','1'))||1;
const saveKey=k=>slot===1?k:k+'.save'+slot;
const collections=['First discoveries','After hours','Lily pond','Orchid garden','Glazing','Light table'];
const roomNames={hall:'Grand Hall',garden:'Butterfly Conservatory'};
let currentRoom='hall',boardOrigin='drawer',backAction=null,idleTimer,searching=false;
let autoHide=get('whitmore.hide')==='1',ambience=get('whitmore.ambience','1')==='1';
let level=Number(get('whitmore.volume','48'));
const motionSystem=matchMedia('(prefers-reduced-motion: reduce)');
let motionChoice=get('whitmore.motion','System');
const reduced={get matches(){return motionChoice==='System'?motionSystem.matches:motionChoice==='Reduced'}};
function applyMotion(){document.documentElement.classList.toggle('lowMotion',reduced.matches)}
motionSystem.addEventListener('change',applyMotion);applyMotion();
const icons={
 map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3z M9 3v15M15 6v15',
 grid:'M3 3h18v18H3z M9 3v18M15 3v18M3 9h18M3 15h18 M3 3h6v6H3z M15 15h6v6h-6z',
 book:'M12 6Q8 2 2 4v15q6-2 10 2 4-4 10-2V4q-6-2-10 2v15M5 8l4 1M5 12l4 1M15 9l4-1M15 13l4-1',
 album:'M2 4h20v16H2z M2 17l6-6 5 5 3-3 6 6 M15 8a1.6 1.6 0 1 0 .01 0',
 gear:'M3 6h5m4 0h9M3 12h11m4 0h3M3 18h4m4 0h10M8 4h4v4H8zM14 10h4v4h-4zM7 16h4v4H7z',
 star:'M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z',
 lamp:'M5 8h14l-2 11H7zM4 8l8-6 8 6M9 22h6M12 12v4',
 home:'M2 9l10-6 10 6H2zM5 12v6M10 12v6M14 12v6M19 12v6M2 21h20',
 eye:'M1 12Q12 -4 23 12Q12 28 1 12M12 8a4 4 0 1 0 .01 0',
 leaf:'M4 19Q1 5 21 3Q20 21 4 19M2 22L16 8M11 13v-3M9 15h5'
};
function icon(id){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[id]+'"/></svg>'}
function button(parent,label,run,id,cls=''){
 const b=document.createElement('button');b.className=cls;if(id)b.id=id;b.innerHTML=label;b.onclick=run;
 parent.append(b);return b;
}
function clearView(id){
 clearTimeout(idleTimer);backAction=null;searching=false;
 $('hub').hidden=true;$('hub').replaceChildren();
 $('panel').hidden=true;$('panel').replaceChildren();
 if(id!=='feature')$('feature').replaceChildren();
 document.activeElement?.blur();
 if(id!=='panel')stopBed();
}
function panel(name,back=home,context='museum'){
 if(context==='puzzle'||context==='welcome'||name==='store')stopBed();
 screen('panel',context);const p=$('panel');p.hidden=false;p.className=name;
 backAction=back;
 return p;
}
function titleScreen(){
 screen('home');
 const started=puzzleMode||story.intro||Object.keys(records).length||investigation.found.length;
 $('storeTitle').hidden=!storeUnlocked();
 $('storeTitle').onclick=()=>storeroom(titleScreen);
 $('continue').hidden=!started;
 titleChoices(started);
 announceStoreroom();
 $('freeGame').onclick=()=>workshop.offer('Puzzle Mode',()=>{
   if(started||unreadable)return saves(true,true);
   puzzleMode=true;records.mode='puzzle';persist();enterHall();
 });
 $('continue').onclick=()=>{
   if(puzzleMode)return resumeMuseum();
   if(borrowed.active)return borrowed.resume();
   const j=records.pendingFind;
   if(Number.isInteger(j)&&bookOrder.includes(j)&&j>=0&&!puzzleMode&&unlocked(j)&&!hallRead(j))discovery(j,j>=4?garden:enterHall);
   else enterHall();
 };
 $('newGame').onclick=()=>workshop.offer('Story Mode',()=>started||unreadable?saves(true):borrowed.start());
 $('settings').onclick=()=>preferences(true);
 if(unreadable)$('saved').hidden=false;
 $('storage').textContent=unreadable?'Save '+slot+' could not be read. A new game will use a separate save.':persistent?'':'Saving unavailable. Progress lasts only in this tab.';
 $('exit').onclick=()=>{
  const p=panel('folio',titleScreen,'welcome');
  p.innerHTML='<article><h2>Until next time</h2><p>'+(persistent?'You can close this tab. Your progress is saved in this browser.':'Saving is unavailable. Closing this tab will lose this session.')+'</p><button id="stay">Return to title</button></article>';
  $('stay').onclick=titleScreen;
  if(persistent&&window.opener)window.close();
 };
}
// Slot one predates profiles. Never use prefix matching when deleting it.
function slotKeys(i){
 const names=['collection.1','afterHours.1','platform.1','last',
   ...['hall','hall.inlays','garden','garden.trios','natural','marine','archive'].map(room=>'guided.'+room)];
 return names.map(name=>'whitmore.'+name+(i===1?'':'.save'+i));
}
const vacantKey=i=>'whitmore.vacant.'+i;
function saves(creating=false,free=false){
 const p=panel('folio savedGames',titleScreen,'welcome');
 const total=Math.max(1,Number(get('whitmore.slots','1')));
 const ids=Array.from({length:total},(_,i)=>i+1).filter(i=>!get(vacantKey(i)));
 p.innerHTML='<article><small>WHITMORE MUSEUM</small><h2>'+(creating?(free?'New Puzzle Mode':'Start a new game?'):'Saved games')+'</h2><div id="slots"></div><p id="slotInfo" role="status"></p></article>';
 function unavailable(){$('slotInfo').textContent='Could not update storage. Check your browser settings and try again.'}
 function switchTo(i){
   if(creating&&slotKeys(i).some(k=>get(k,null)!==null))return unavailable();
   if(creating&&!put(slotKeys(i)[0],JSON.stringify({mode:free?'puzzle':borrowed.mode})))return unavailable();
   if((i>total&&!put('whitmore.slots',i))||!put('whitmore.current',i))return unavailable();
   if(creating){
     try{localStorage.removeItem(vacantKey(i));sessionStorage.setItem('whitmore.opening',String(i))}catch{}
   }
   location.reload();
 }
 function confirmDelete(i,n,extra){
   const saved=slotKeys(i).map(k=>[k,get(k,null)]);
   const q=panel('folio savedGames',()=>saves(),'welcome');
   q.innerHTML='<article><small>SAVED GAMES</small><h2>Delete Save '+i+'?</h2><p>'+(i===slot?'This is your current game. ':'')+'This permanently deletes '+n+' completed museum '+(n===1?'picture':'pictures')+(extra?' and '+extra+' bonus '+(extra===1?'picture':'pictures'):'')+', unfinished boards, restorations and any Storeroom or story progress for Save '+i+'. You cannot undo this.</p><p id="slotInfo" role="status"></p></article>';
   const keep=button(q.firstChild,'Keep save',()=>saves(),'keepSave');
   button(q.firstChild,'Delete Save '+i,()=>{
     const fallback=ids.find(x=>x!==i);
     try{
       if(saved.some(([k,v])=>localStorage.getItem(k)!==v)){
         $('slotInfo').textContent='This game has changed. Return to Saved games and check it again.';return;
       }
       if(i===slot)localStorage.setItem('whitmore.current',String(fallback||1));
       if(fallback)localStorage.setItem(vacantKey(i),'1');
       else{
         localStorage.setItem('whitmore.slots','1');
         localStorage.removeItem(vacantKey(1));
       }
       for(const [key] of saved)localStorage.removeItem(key);
     }catch{return unavailable()}
     if(i===slot)location.reload();else saves();
   },'confirmDelete','danger');
   keep.focus();
 }
 if(creating){
   const next=Array.from({length:total},(_,i)=>i+1).find(i=>!ids.includes(i))||total+1;
   $('slots').innerHTML=(free?'<p>All five rooms and the Storeroom are open. Solve the 104 museum puzzles and 100 bonus puzzles in any order.</p>':'')+'<p>Your current game will stay in Saved games. The new game starts with an empty museum.</p>';
   button($('slots'),'Create save '+next,()=>switchTo(next),'createSave');
 }else for(const i of ids){
   let n=0,extra=0,label='Story',replay=false,transferable=false,partial='';
   if(total===1&&slotKeys(i).every(k=>get(k,null)===null)){
     $('slots').innerHTML='<p>Choose a save file (.json) exported from The Curator’s Secret. You can review it before importing.</p>';
     break;
   }
   try{const data=parseSave(get(slotKeys(i)[0],null));transferable=data.mode===borrowed.mode||data.mode==='puzzle';if(transferable)partial=transfers.unfinished(data);if(data.mode===borrowed.mode){replay=exhibition.complete(data);label=replay?'Story complete':'Story Mode';if(replay)extra=bonusCount(data)}else if(data.mode==='puzzle'){label='Puzzle';extra=bonusCount(data)}n=exhibits.filter((_,j)=>data[j]?.won).length}catch{label='Unreadable';replay=false}
   const row=document.createElement('div');row.className='saveRow'+(transferable?' portable':'');$('slots').append(row);
   button(row,'Save '+i+' · '+label+(i===slot?'　✓':'')+(extra||partial?'<br><span class="bonusTotal">'+n+' museum'+(extra?' · '+extra+' bonus':'')+partial+'</span>':' · '+n+(n===1?' picture':' pictures')),()=>switchTo(i),'selectSave'+i).disabled=i===slot;
   if(transferable)transfers.exportButton(row,i);
   const del=button(row,'Delete',()=>confirmDelete(i,n,extra),'deleteSave'+i,'danger');
   del.setAttribute('aria-label','Delete Save '+i);
   del.disabled=ids.length===1&&!slotKeys(i).some(k=>get(k));
   if(replay){
     const watch=button(row,'▶　Watch The Windows of Wrenwater',exhibition.watch,'watchSave'+i,'watchSave');
     watch.setAttribute('aria-label','Watch The Windows of Wrenwater from Save '+i);
   }
 }
 if(!creating){
   p.classList.add('manageSaves');
   transfers.controls(p.firstChild);
 }
 button(p.firstChild,'Return to title',titleScreen,null,'plain');
}
function preferences(fromTitle=false){
 const close=fromTitle?titleScreen:home;
 const p=panel('folio options',close,fromTitle?'welcome':'museum');
 p.innerHTML='<article><small>WHITMORE MUSEUM</small><h2>Settings</h2><div id="prefs"></div></article>';
 const prefs=$('prefs');
 function toggle(name,on,action){
   const b=button(prefs,'',()=>{on=!on;action(on);show()},null,'pref');
   function show(){b.innerHTML=name+'<span>'+(on?'On':'Off')+'</span>';b.setAttribute('aria-pressed',on)}show();
 }
 toggle('Sound',!muted,on=>{muted=!on;put('whitmore.muted',muted?'1':'0');readySound();soundscape.updateVolume();if(on)chime(0,'ui')});
 toggle('Room ambience',ambience,on=>{ambience=on;put('whitmore.ambience',on?'1':'0');soundscape.sync();if(!on)stopBed();else if(!fromTitle)startBed(currentRoom)});
 toggle('Slash completed clues',slashClues,on=>{slashClues=on;put('whitmore.slash',on?'1':'0')});
 toggle('Auto-hide toolbar',autoHide,on=>{autoHide=on;put('whitmore.hide',on?'1':'0')});
 const line=document.createElement('label');line.innerHTML='Volume <input type="range" min="0" max="100" value="'+level+'">';
 line.firstElementChild.oninput=e=>{level=+e.target.value;put('whitmore.volume',level);soundscape.updateVolume()};
 line.firstElementChild.onchange=()=>{readySound();chime(0,'ui')};prefs.append(line);
 line.querySelector('input').setAttribute('aria-label','Volume');
 button(prefs,'Audio settings',()=>soundscape.mixer(()=>preferences(fromTitle)),'openMix');
 comfortControls(prefs);
 button(prefs,'Saved games　·　Save '+slot,()=>saves(),'slotsBtn');
 if(!fromTitle&&!puzzleMode&&!borrowed.active)button(prefs,'Extras　·　Detective cases',casebook,'extras');
 if(!fromTitle)button(prefs,'Title screen',titleScreen,'titleBtn');
 button(prefs,fromTitle?'Return to title':'Return to room',close,'closePrefs','plain');
}
function handleKeys(e){
 if(!$('play').hidden)return false;
 if(!$('panel').hidden&&$('fieldBook')&&!e.altKey&&!e.ctrlKey&&!e.metaKey){
   const direction={ArrowLeft:'pageBack',ArrowRight:'pageNext'}[e.key];
   if(direction){e.preventDefault();if(!e.repeat)$(direction)?.click();return true}
 }
 if(e.key==='Escape'){
   e.preventDefault();
   if(backAction)backAction();
   else if(!$('reveal').hidden)leavePuzzle();
   else if(!$('journal').hidden)casebook();
   else if($('zoom'))caseTwo();
   else if(!$('hub').hidden){if(searching)enterHall();else if($('hub').classList.contains('labels'))showLabels();else if(currentRoom!=='hall')enterHall();else titleScreen()}
   else if($('home').hidden)home();
 }else if(!$('hub').hidden&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
   const jump={m:floorPlan,p:catalogue,j:puzzleMode?null:hallFinds,a:album,h:()=>showLabels()};
   if(jump[e.key.toLowerCase()])jump[e.key.toLowerCase()]();
 }
 return true;
}
function wake(){
 const h=$('hub');if(!h||h.hidden)return;
 h.classList.remove('idle');clearTimeout(idleTimer);
 if(autoHide)idleTimer=setTimeout(()=>h.classList.add('idle'),4300);
}
document.addEventListener('pointermove',wake);document.addEventListener('focusin',wake);
function showLabels(){
 const on=!$('hub').classList.contains('labels');
 setSigns(on);put('whitmore.signs',on?'on':'off');wake();
}
function roomView(id,search=false){
 if(borrowed.active){
   if(!borrowed.roomOpen(id))return enterHall();
   if(id==='natural')records.enteredNatural=true;
   if(id==='marine')records.enteredMarine=true;
   if(id==='archive')records.enteredArchive=true;
   if(records.storyRoom!==id){records.storyRoom=id;persist()}
 }
 currentRoom=id;
 if(puzzleMode&&records.room!==id){records.room=id;persist()}
 const wing=byRoom(id);
 if(wing)galleryScene(wing);else if(id==='hall')hallScene();else gardenScene();
 searching=search;
 const h=$('hub');h.className='';h.hidden=false;
 const here=id==='hall',canVisit=available(8);
 h.innerHTML='<div class="location"><small>'+roomNames[id]+'</small>'+(here?hallStatus():statusFor(wing))+'</div><nav id="dock"></nav>';
 const dock=$('dock');
 const nav=(sym,label,action,key)=>button(dock,icon(sym)+label,action,key);
 if(search){
   placeEvidence();nav('book','Return to evidence',journal,'evidenceBack');nav('home','End search',enterHall,'endSearch');
 }else{
   const resume=resumeId();
   const work=j=>works[j][1]+'　'+(!puzzleMode&&unlocked(j)&&!hallRead(j)?'✉':hallCount(j)+' / 2');
   const spots=wing?wing.spots.map((rect,j)=>[...rect,(borrowed.active?wing.works[j]:wing.sets[j])+((puzzleMode||borrowed.active)?'　'+setCount(wing,j)+' / 6':''),()=>drawer(wing.first+j),'display'+j]):here?[
     [2,61,23,15,resume===null?'Picture album':(records[resume]?.board?'Resume':'Play')+' No. '+(resume+1),()=>resume===null?album():launchBoard(resume,resume<8?'hall':'drawer'),'reception'],
     [29,3,43,27,work(0),()=>hallPair(0),'hallDrawer1'],
     [1,77,26,16,work(1),()=>hallPair(1),'deskWork'],
     [81,46,18,44,work(2),()=>hallPair(2),'hallDrawer2'],
     [37,42,26,28,work(3),()=>hallPair(3),'plinth'],
     [40,30,21,11,canVisit?'Butterfly Conservatory':'Conservatory · Opens at 4',canVisit?garden:floorPlan,'window'],
     [23,36,13,22,'Museum map',floorPlan,'west'],
     [65,35,14,24,'Field journal',hallFinds,'east'],
     [29,71,14,12,'The brass step',borrowed.active?()=>borrowed.open(0):memory,'step']
   ]:[
     [1,68,24,20,'Field journal',hallFinds,'cabinet'],
     [1,44,28,23,gardenLabel(5),()=>drawer(5),'bench'],
     [3,20,19,20,'Restorations',restorationList,'archive'],
     [32,62,41,24,gardenLabel(2),()=>drawer(2),'pond'],
     [73,23,25,51,gardenLabel(3),()=>drawer(3),'orchids'],
     [40,24,18,32,'Grand Hall',enterHall,'door'],
     [34,2,30,18,gardenLabel(4),()=>drawer(4),'glazing']
   ];
   for(const [x,y,w,t,name,action,key] of spots){
     if(puzzleMode&&['east','step','cabinet'].includes(key))continue;
     if(borrowed.active&&(key==='reception'||key==='window'&&!canVisit))continue;
     const spot=button(h,'<span>'+name+'</span>',action,key,'spot');
     Object.assign(spot.style,{left:x+'%',top:y+'%',width:w+'%',height:t+'%'});
     spot.setAttribute('aria-label',name);
   }
   nav('map','Map',floorPlan,'mapBtn');nav('grid','Puzzles',catalogue,'catalogue');
   if(!puzzleMode)nav('book','Journal'+(hallUnread()?' <b class="hasMail" aria-label="'+hallUnread()+' unread discoveries">'+hallUnread()+'</b>':''),hallFinds,'journalBtn');nav('album','Album',album,'albumBtn');
   if(storeUnlocked())nav('key','Storeroom',()=>storeroom(home),'storeDock');
   nav('star','Restorations',restorationList,'progressBtn');nav('gear','Settings',()=>preferences(false),'prefsBtn');
   button(h,icon('eye')+'Explore',showLabels,'explore');
   roomSigns(id);
   if(borrowed.active)borrowed.signs();
 }
 wake();startBed(id);
}
function searchHall(){roomView('hall',true)}
function resumeId(){
 const last=Number(get(saveKey('whitmore.last'),'-1'));
 const open=i=>exhibits[i]&&available(i)&&records[i]?.board?.replaceAll('?','.')!==exhibits[i].image.join('');
 if(open(last))return last;
 const i=exhibits.findIndex((_,j)=>open(j)&&records[j]?.board);
 const j=i<0?exhibits.findIndex((_,x)=>open(x)):i;
 return j<0?null:j;
}

function floorPlan(){
 const p=panel('mapPage');
 const illustration=new Image();
 illustration.id='floorPlanArt';illustration.alt='Whitmore Museum floor plan';
 illustration.src='Concepts/01/art/map.png';
 p.append(illustration);
 const count=(l,r)=>exhibits.slice(l,r).filter((_,j)=>records[j+l]?.won).length;
 const open=available(8);
 const regions=[
  [50,57,21,36,'Grand Hall',count(0,8)+' / 8',enterHall],
  [30,30,28,23,'Butterfly Conservatory',open?count(8,32)+' / 24':'Opens at 4',open?garden:null],
  ...galleries.map((g,i)=>{
    const unlocked=available(g.start);
    return [...[[25,63,25,32],[76,63,25,32],[71,30,24,23]][i],g.name,unlocked?roomCount(g)+' / 24':'Opens at '+g.opens,unlocked?()=>roomView(g.id):null];
  })];
 regions.forEach(([x,y,w,h,label,state,action],i)=>{
   if(borrowed.active&&!action)state=i===1?'After Grand Hall':i===2?'After Conservatory':i===3?'After Natural History':'After Maritime Hall';
   const b=button(p,'<span>'+state+'</span>',action,'region'+i,'region');
   b.disabled=!action;b.setAttribute('aria-label',label+' '+state);if(roomNames[currentRoom]===label)b.setAttribute('aria-current','location');
   Object.assign(b.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});
 });
 button(p,'‹ Back',home,'mapBack','corner');
 if(storeUnlocked())button(p,'Storeroom　›',()=>storeroom(floorPlan),'storeMap','corner');
 const note=document.createElement('div');note.className='mapNote';
 note.textContent=borrowed.active?'The Borrowed Wall · '+wins()+' / '+borrowed.total+' puzzles restored':roomNames[currentRoom]+'　·　'+wins()+' / '+exhibits.length+' pictures restored　·　Select a gallery';
 p.append(note);
}
function casebook(){
 const p=panel('folio casesAndFinds',home);
 p.innerHTML='<article><small>WHITMORE ARCHIVE</small><h2>Detective cases</h2><div id="chapters"></div></article>';
 const list=$('chapters');
 const entry=(name,status,action,id)=>button(list,name+'<span>'+status+'</span>',action,id,'entry');
 entry('The After-Hours Visit',investigation.stage===2?'Review case':investigation.stage?'Follow the parcel':investigation.found.length+' of 4 records found',journal,'openCase');
 entry('The Seventh Place',investigation.stage<2?'Finish Case I to open':story.stage===2?'Review case':story.started?'Continue':'New case',caseTwo,'secondCase').disabled=investigation.stage<2;
 button(list,'Return to room',home,'closeCases','plain');
}
function restorationList(selected){
 if(borrowed.active)return borrowed.restorations();
 const g=galleries.includes(selected)||selected===null?selected:byRoom(currentRoom);
 const p=panel('folio',home);
 p.innerHTML='<article class="history"><small>'+(g?statusFor(g):currentRoom==='garden'?gardenStatus():hallStatus())+'</small><h2>Restorations</h2><div id="works"></div><button class="plain" id="doneWorks">Return to room</button></article>';
 pageTabs(p.firstChild,g,restorationList);
 $('works').before(p.querySelector('.sections'));
 if(g){
   const n=roomCount(g);
   $('works').innerHTML='<h3>'+g.name+'　·　'+n+' / 24</h3><div class="worksRow"></div>';
   g.works.forEach((label,j)=>{
     const open=puzzleMode?setCount(g,j)===6:n>=stages[j];
     button($('works').lastChild,label+'<span>'+(open?'↻ Replay':puzzleMode?setCount(g,j)+' / 6 · Visit':'At '+stages[j]+' here')+'</span>',()=>open?galleryReveal(g,j,false):drawer(g.first+j),'replay'+j).disabled=!open&&!puzzleMode;
   });
 }else ['Grand Hall','Butterfly Conservatory','Butterfly arrivals'].forEach((s,i)=>{
   const a=document.createElement('div');a.className='worksRow';tiles(a,i*4);
   $('works').insertAdjacentHTML('beforeend','<h3>'+s+'</h3>');$('works').append(a);
 });
 $('doneWorks').onclick=home;
}
function launchBoard(i,source='drawer'){
 if(isBonus(i))return openBonus(i,false,source);
 if(!available(i))return;
 boardOrigin=source;openPuzzle(i);
}
function leavePuzzle(){if(puzzleMode&&boardOrigin==='browse')return browsePuzzles(browseOrigin);if(isBonus(index))return openCrate(bonusById.get(index).crate);if(boardOrigin==='hall'&&index<8)hallPair(hallGroup(index));else if(boardOrigin==='album')album(byIndex(index)||null);else drawer(shelf(index))}
const grades=new Map();
function grade(i){
 if(grades.has(i))return grades.get(i);
 const im=pictureAt(i).image,ls=makeLines(im),marks=Array(im.length**2).fill('?');
 let passes=0;
 while(marks.includes('?')&&passes<20){
   passes++;
   const next=marks.slice();
   for(const l of ls){
     l.possible=l.possible.filter(s=>l.ids.every((k,j)=>marks[k]==='?'||marks[k]===s[j]));
     l.ids.forEach((k,j)=>{if(marks[k]==='?'&&l.possible.every(s=>s[j]===l.possible[0][j]))next[k]=l.possible[0][j]});
   }
   marks.splice(0,marks.length,...next);
 }
 const score=passes+im.length*.28;
 const value=score<7?'Gentle':score<13?'Steady':'Challenging';
 grades.set(i,value);return value;
}
function drawer(s,fromCatalogue=false){
 if(borrowed.active){
   const item=borrowed.order.find(j=>j>=4&&borrowed.shelfOf(j)===s);
   if(item==null||!available(borrowed.pieces(item)[0]))return catalogue(currentRoom);
   currentRoom=byShelf(s)?.id??'garden';
   if(currentRoom==='natural')records.enteredNatural=true;
   if(currentRoom==='marine')records.enteredMarine=true;
   if(currentRoom==='archive')records.enteredArchive=true;
   if(records.storyRoom!==currentRoom){records.storyRoom=currentRoom;persist()}
 }
 const g=byShelf(s);
 if(!borrowed.active&&!puzzleMode&&s>=2&&wins()<(g?.opens||4))return catalogue(g);
 const browse=()=>catalogue(g||(s<2?'hall':'garden'));
 const p=panel('drawerPage',fromCatalogue?browse:home,'puzzle');
 volume=s;slideSound();
 p.innerHTML='<div class="cabinet"><div class="drawerTop"><button id="allSets">‹ Catalogue</button><div><small>'+(g?g.name.toUpperCase():s<2?'GRAND HALL':'BUTTERFLY CONSERVATORY')+'</small><h2>'+collections[s]+'</h2></div><button id="closeDrawer">Return to room</button></div><div id="cards"></div><div class="pull"><i></i><span>'+(s<2?hallStatus():puzzleMode&&g?setStatus(g,s-g.first):statusFor(g))+'</span><i></i></div></div>';
 $('closeDrawer').onclick=home;$('allSets').onclick=browse;
 $('cards').className=s<2?'four':'six';
 exhibits.forEach(({name,image},i)=>{
   if(shelf(i)!==s)return;
   const r=records[i],size=image.length;
   const viewing=r?.board?.replaceAll('?','.')===image.join('');
   const marked=r?.board?.replaceAll('?','').length||0;
   const pct=Math.floor(100*marked/(size*size));
   const b=button($('cards'),'<small>No. '+String(i+1).padStart(2,'0')+'</small><div class="specimen"></div><div class="caption">'+(r?.won?name:size+' × '+size)+'</div><div class="state">'+(viewing?'View picture':(marked?'Resume · '+pct+'% marked':grade(i)+'　›'))+'</div>',()=>launchBoard(i),'card'+i,'card');
   if(i<8)b.querySelector('small').textContent='No. '+(i+1)+'　·　'+works[hallGroup(i)][1];
   const box=b.querySelector('.specimen');
   if(r?.won){
     const c=document.createElement('canvas');paintExhibit(i,image,c);box.append(c);
   }else{
     const grid=document.createElement('div');grid.className='miniGrid';
     grid.style.backgroundSize=(100/size)+'% '+(100/size)+'%';box.append(grid);previewMarks(grid,r,size);
   }
 });
 if(s>=2&&s<6)gardenDrawer(p,s);
 else if(borrowed.active&&g)borrowed.wingDrawer(p,g,s);
}
let bus,bed;
function masterBus(){
 if(!bus){
   bus=audioCtx.createGain();bus.gain.value=muted?0:level/100;bus.connect(audioCtx.destination);
 }
 return bus;
}
function noise(seconds,cutoff,gain,duration=0){
 const c=audioCtx,buffer=c.createBuffer(1,Math.floor(c.sampleRate*seconds),c.sampleRate);
 const samples=buffer.getChannelData(0);
 for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
 const src=c.createBufferSource(),filter=c.createBiquadFilter(),g=c.createGain();
 src.buffer=buffer;src.loop=!duration;filter.frequency.value=cutoff;g.gain.value=gain;
 src.connect(filter).connect(g).connect(soundscape.group(duration?'ui':'room'));src.start();
 if(duration){g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+duration);src.stop(c.currentTime+duration)}
 return {src,g};
}
function slideSound(){
 readySound();if(muted||!audioCtx)return;
 noise(.45,760,.32,.44);
 setTimeout(()=>{if(!muted)noise(.15,330,.44,.13)},320);
}
function stopBed(){
 if(!bed)return;
 const t=audioCtx.currentTime;
 clearInterval(bed.timer);bed.g.gain.setTargetAtTime(0,t,.08);bed.src.stop(t+.5);bed=null;
}
function startBed(room){
 soundscape.enter(room);
 if(!ambience||muted||['garden','hall','natural','marine','archive','store'].includes(room))return;
 readySound();if(!audioCtx)return;
 bed=noise(4,540,0);
 bed.g.gain.setTargetAtTime(.08,audioCtx.currentTime,.55);
}
