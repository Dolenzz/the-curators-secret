"use strict";
// Crate IDs and inventory numbers are permanent. Only installed collections
// participate in counts and random selection. Never append them to exhibits.
const storeCrates=[
 ['toys','Forgotten Toys',toyPlates],
 ['inventions','Curious Inventions',inventionPlates],
 ['civilizations','Lost Civilizations',civilizationPlates],
 ['critters','Creatures and Critters',critterPlates],
 ['world','Around the World',worldPlates],
 ['everyday','Everyday Treasures',everydayPlates],
 ['nature','The Natural World',naturePlates],
 ['legends','Myths and Legends',legendsPlates],
 ['curios','Oddities and Curiosities',curiosPlates],
 ['favourites','The Curator’s Favourites',favouritesPlates]
].map(([id,name,plates=[]],i)=>{
 const crate={id,name,number:String(i+1).padStart(2,'0')};
 crate.items=plates.map(line=>{
   const [no,title,rows]=line.split('|'),art=rows.split(' ');
   return {id:id+'-'+no,no,title,art,image:art.map(row=>row.replace(/[a-z]/g,'#')),crate};
 });
 return crate;
});
const bonusItems=storeCrates.flatMap(c=>c.items);
const bonusById=new Map(bonusItems.map(item=>[item.id,item]));
const isBonus=i=>bonusById.has(i);
// A bonus collection is independent of the museum's restoration count.
const storeUnlocked=()=>puzzleMode||exhibition.complete(records);
const museumComplete=()=>wins()===exhibits.length;
const allPicturesRestored=()=>museumComplete()&&bonusCount()===bonusItems.length;
const bonusRecord=item=>records.storeroom?.boards[item.id];
const bonusCount=(data=records,items=bonusItems)=>items.filter(item=>data.storeroom?.boards[item.id]?.won).length;
const packingList=crate=>bonusCount(records,crate.items)+' / '+crate.items.length;
const bonusDone=item=>bonusRecord(item)?.board?.replaceAll('?','.')===item.image.join('');
icons.key='M14 5a5 5 0 1 1-1 7L5 20H2v-4l2-2h3v-3h2l3-3a5 5 0 0 1 2-3z M17 7h.1';
let storeReturn,storePage,storeLabel;
const shelfOfCrate=crate=>Math.floor(storeCrates.indexOf(crate)/5);
const chestIds=['toyChest','inventionChest','relicChest','critterChest','worldChest','everydayChest','natureChest','legendsChest','curiosChest','favouritesChest'];
function bonusPicture(item,canvas){
 canvas.width=canvas.height=item.art.length*6;
 canvas.className='';
 if(canvas.id!=='portrait')canvas.setAttribute('aria-label',item.title);
 paintPlate(canvas.getContext('2d'),item.art);
}
function surprise(){
 const choices=bonusItems.filter(item=>!bonusRecord(item)?.won);
 if(choices.length)openPuzzle(choices[Math.floor(Math.random()*choices.length)].id);
}
function storeroom(back=storeReturn||home,label=back===storeReturn?storeLabel:''){
 if(!storeUnlocked())return;
 storeReturn=back;storeLabel=label;
 const p=panel('store',back);
 soundscape.prepareStore();
 const last=bonusById.get(records.storeroom?.last);
 const suggested=last&&!bonusDone(last)?last:bonusItems.find(item=>!bonusRecord(item)?.won)??last;
 storePage??=suggested?shelfOfCrate(suggested.crate):0;
 const crates=storeCrates.slice(storePage*5,storePage*5+5),count=bonusCount();
 const full=count===bonusItems.length;
 p.innerHTML='<div class="dust" aria-hidden="true"></div><section><small>WHITMORE MUSEUM　 /　 BONUS</small><h2>The Storeroom</h2><div class="storeCount">'+count+' of '+bonusItems.length+' bonus pictures restored</div><div id="shelves" role="group" aria-label="Storeroom shelves"></div><div id="crateList"></div><div class="storeActions"></div></section>';
 if(full)p.querySelector('.storeCount').textContent=allPicturesRestored()?'✦　All 204 pictures restored':'✦　All 100 bonus pictures restored';
 for(const page of [0,1]){
   const items=storeCrates.slice(page*5,page*5+5).flatMap(c=>c.items);
   const n=bonusCount(records,items);
   const select=button($('shelves'),(page?'Crates 06–10':'Crates 01–05')+'<span>'+(n===items.length?'✓':n+' / '+items.length)+'</span>',()=>{
     if(storePage===page)return;
     storePage=page;storeroom();$('shelf'+page).focus();
   },'shelf'+page);
   select.setAttribute('aria-pressed',page===storePage);
 }
 const list=$('crateList'),actions=p.querySelector('.storeActions');
 for(const crate of crates){
   const b=button(list,'<small>'+crate.number+'</small>'+crate.name+'<span>'+packingList(crate)+'</span>',()=>openCrate(crate),'crate-'+crate.id);
   const row=document.createElement('div');row.className='trinkets';b.append(row);
   for(const item of crate.items){
     const c=document.createElement('canvas');row.append(c);
     if(bonusRecord(item)?.won)bonusPicture(item,c);
     else c.setAttribute('aria-hidden','true');
   }
 }
 const resume=bonusResume();
 if(allPicturesRestored())button(actions,'View keepsake',showKeepsake,'keepsake');
 if(resume)button(actions,'Resume · Crate '+resume.crate.number+' · No. '+resume.no,()=>openPuzzle(resume.id),'resumeBonus');
 if(!full)button(actions,'Surprise me',surprise,'surprise');
 button(actions,label?'‹ '+label:back===titleScreen?'‹ Title screen':back===floorPlan?'‹ Map':'‹ Return to museum',back,'storeBack','plain');
 for(const crate of crates){
   const id=chestIds[storeCrates.indexOf(crate)];
   const done=bonusCount(records,crate.items)===crate.items.length;
   const chest=button(p,'<b>'+crate.number+'</b><span>'+(done?'✓　':'')+crate.name+'</span>',()=>openCrate(crate),id,'chest'+(done?' packed':''));
   chest.setAttribute('aria-label',crate.name+' · '+packingList(crate));
   const entry=$('crate-'+crate.id);
   for(const [node,peer] of [[entry,chest],[chest,entry]]){
     node.onpointerenter=()=>peer.classList.add('paired');
     node.onpointerleave=()=>peer.classList.remove('paired');
   }
 }
 p.style.setProperty('--light',.84+.16*count/bonusItems.length);
 p.classList.toggle('unpacked',full);
 startBed('store');
}
function openCrate(crate){
 if(!storeUnlocked()||!crate.items.length)return;
 storePage=shelfOfCrate(crate);
 const p=panel('drawerPage bonusCase',()=>storeroom(),'puzzle');soundscape.storeCue('crate');
 p.innerHTML='<div class="cabinet"><div class="drawerTop"><button id="toStore">‹ Storeroom</button><div><small>CRATE '+crate.number+'　 /　 '+packingList(crate)+' RESTORED</small><h2>'+crate.name+'</h2></div><button id="toMuseum">Visit museum</button></div><div id="cards"></div><div class="pull"><i></i><span></span><i></i></div></div>';
 $('toStore').onclick=()=>storeroom();$('toMuseum').onclick=home;
 for(const item of crate.items){
   const size=item.image.length,r=bonusRecord(item),marked=r?.board?.replaceAll('?','').length;
   const state=bonusDone(item)?'View picture':marked?'Resume · '+Math.floor(100*marked/(size*size))+'%':'Solve　›';
   const card=button($('cards'),'<small>No. '+item.no+'</small><div class="specimen"></div><div class="caption">'+(r?.won?item.title:size+' × '+size)+'</div><div class="state">'+state+'</div>',()=>openPuzzle(item.id),'toy-'+item.id,'card');
   const box=card.querySelector('.specimen');
   if(r?.won){
     const c=document.createElement('canvas');bonusPicture(item,c);box.append(c);
   }else{
     const grid=document.createElement('div');grid.className='miniGrid';
     grid.style.backgroundSize=(100/size)+'% '+(100/size)+'%';box.append(grid);previewMarks(grid,r,size);
   }
 }
 p.querySelector('.pull span').textContent=bonusCount(records,crate.items)===crate.items.length?'✦　Collection complete　✦':'Choose any picture';
}
function openBonus(id,restart,origin='storeroom'){
 if(!storeUnlocked())return;
 const item=bonusById.get(id);
 storePage=shelfOfCrate(item.crate);
 index=id;boardOrigin=origin;
 soundscape.prepareStore();
 const state=records.storeroom??={boards:{}};
 if(restart||!bonusDone(item)){state.last=id;records.lastArea='storeroom'}
 prepareBoard(item.image,restart,bonusRecord(item)?.board,'BONUS　'+item.crate.number+' / '+item.no,item.crate.name,packingList(item.crate)+' restored');
}
function saveBonus(){
 const state=records.storeroom,wasWon=state.boards[index]?.won,done=complete();
 state.boards[index]={board:board.join(''),won:wasWon||done};
 persist();
 if(done&&!wasWon){
   const crate=bonusById.get(index).crate;
   soundscape.storeCue(bonusCount()===bonusItems.length?'allpacked':
     bonusCount(records,crate.items)===crate.items.length?'packed':'stamp');
 }
 $('returnLabel').textContent=persistent?'Save & return':'Return';
 if(!persistent)$('message').textContent='Saving is unavailable. Progress lasts until you close this tab.';
}
function revealBonus(){
 const item=bonusById.get(index),crate=item.crate;
 const full=bonusCount(records,crate.items)===crate.items.length;
 $('reveal').className='bonusReveal';
 $('nextBoard').classList.remove('storeLink');
 $('reveal').querySelector('small').textContent=allPicturesRestored()?'ALL 204 PICTURES RESTORED':bonusCount()===bonusItems.length?'ALL 100 BONUS PICTURES RESTORED':full?'COLLECTION COMPLETE':'BONUS PICTURE RESTORED';
 $('name').textContent=item.title;
 $('gallery').textContent=crate.name;
 bonusPicture(item,$('portrait'));
 $('afterCount').textContent=packingList(crate)+' restored';
 const next=crate.items.slice(crate.items.indexOf(item)+1).concat(crate.items).find(x=>!bonusRecord(x)?.won);
 $('nextBoard').hidden=!next;
 $('nextBoard').textContent='Next puzzle';
 $('nextBoard').onclick=()=>{if(next)openPuzzle(next.id)};
 $('restore').textContent='Visit Storeroom';
 $('restore').onclick=()=>storeroom();
 $('collect').textContent=boardOrigin==='browse'?'Back to results':'Back to crate';
 if(boardOrigin==='browse'){
   const pick=nextResult(index);
   $('nextBoard').hidden=pick==null;
   $('nextBoard').onclick=()=>launchBoard(pick,'browse');
 }
 $('souvenir').hidden=!allPicturesRestored();
 screen('reveal');
}


function announceStoreroom(){
 // The first title screen after the last entry also covers saves from before
 // the Storeroom was available in Story Mode. Replays never reset this flag.
 if(!exhibition.complete(records)||records.storeNoticeSeen||$('storeNotice'))return;
 const box=document.createElement('dialog');
 box.id='storeNotice';
 box.setAttribute('aria-labelledby','storeNews');
 box.setAttribute('aria-describedby','storeSummary');
 box.innerHTML='<article><div class="storeSeal">'+icon('key')+'</div><small>Story complete</small>'+
   '<h2 id="storeNews">The Storeroom<br>is open</h2>'+
   '<p id="storeSummary">You’ve unlocked <strong>100 bonus puzzles</strong> in 10 collections. Solve them in any order.</p>'+
   '<button id="visitBonus" autofocus>Explore the Storeroom</button><button id="laterBonus">Return to title</button></article>';
 document.body.append(box);
 function dismiss(visit){
   records.storeNoticeSeen=true;
   persist();box.close();box.remove();
   if(visit)storeroom(titleScreen);
   else $('storeTitle').focus({preventScroll:true});
 }
 box.onkeydown=e=>e.stopPropagation();
 box.oncancel=e=>{e.preventDefault();dismiss(false)};
 $('visitBonus').onclick=()=>dismiss(true);
 $('laterBonus').onclick=()=>dismiss(false);
 box.showModal();
}
