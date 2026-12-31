"use strict";
// Fixed puzzle numbers from the original catalogue. A Hall flag is permanent,
// including one earned or purchased in older versions of the game.
const hallPairs=[[0,1],[4,5],[2,3],[6,7]];
const hallGroup=i=>hallPairs.findIndex(pair=>pair.includes(i));
const hallCount=j=>hallPairs[j].filter(i=>records[i]?.won).length;
const findKey=j=>j<4?works[j][0]:'garden'+j;
const hallRead=j=>borrowed.active?borrowed.read(j):!!records.hallRead?.[findKey(j)];
const hallUnread=()=>borrowed.active?borrowed.unread():bookOrder.filter(j=>j>=0&&!puzzleMode&&unlocked(j)&&!hallRead(j)).length;
const hallTitles=['Botanical glass','The curator’s desk','Wings of the valley','Time & navigation'];
const hallPurpose=[
 'Fit the tulip and oak leaf into the two brass mounts beside the great window.',
 'Set the candle and key into the front of the desk to release the letter drawer.',
 'Return the swallowtail and the owl to the day and night mounts on the cabinet.',
 'Fit the hourglass and ship to the base of the model solar system. Then we can start the planets moving.'
];
const finds=['An album behind the shutters','Post in the letter drawer','A ticket beneath the velvet','A ship beneath the globe'];
const hallPositions=[[33.2,24.8,6],[68.2,24.8,6],[87.1,82,5.6],[94.3,84.1,5.6],[7.6,86,6.7],[18.1,84,6.7],[45,65,4.3],[55.9,65,4.3]];
function hallStatus(){
 const n=hallPairs.flat().filter(i=>records[i]?.won).length;
 return n+' / 8 in place　·　'+works.filter((_,j)=>unlocked(j)).length+' / 4 restored';
}
function hallPuzzleStatus(i){
 const j=hallGroup(i),other=hallPairs[j].find(x=>x!==i);
 return works[j][1]+'　·　'+(records[i]?.won?'Installed':unlocked(j)?'Add this roundel':records[other]?.won?'Last piece': 'First of two');
}
function hallMounts(){
 const scene=$('scene');
 scene.querySelectorAll('.mount').forEach(el=>el.remove());
 hallPositions.forEach(([x,y,w],i)=>{
   if(!records[i]?.won)return;
   const mount=document.createElement('span');mount.className='mount';mount.dataset.art=i;
   mount.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%';
   mount.innerHTML=hallEnamel(i);scene.append(mount);
 });
}
function hallPair(j,landing=-1){
 if(borrowed.active&&!available(hallPairs[j][0]))return catalogue(null);
 const won=unlocked(j),isNew=landing>=0;
 const p=panel('hallFocus',enterHall,'puzzle');
 p.style.setProperty('--hall-img','url(../Concepts/01/art/'+(won?'restored':'arrival')+'.png)');
 const found=!puzzleMode&&won&&!hallRead(j);
 p.innerHTML='<article class="workbench"><header><button id="allSets">‹ Catalogue</button><div><small>GRAND HALL　 /　 '+works[j][1].toUpperCase()+'</small><h2>'+hallTitles[j]+'</h2></div><button id="closeDrawer">Grand Hall　›</button></header><p id="purpose"></p><div class="inlays"></div><footer></footer></article>';
 $('purpose').textContent=won?(found?finds[j]:(hallCount(j)===2?'Both pieces are in place. Select either to see its picture.':'Restored on an earlier visit. You can still add the missing roundels.')):hallPurpose[j];
 if(borrowed.active)$('purpose').textContent=borrowed.purpose(j);
 $('closeDrawer').onclick=enterHall;$('allSets').onclick=()=>catalogue(null);
 for(const i of hallPairs[j]){
   const r=records[i],done=r?.won,e=exhibits[i],n=e.image.length;
   const marked=r?.board?.replaceAll('?','').length;
   const finished=r?.board?.replaceAll('?','.')===e.image.join('');
   const state=finished?'View picture':marked?'Resume　·　'+Math.floor(100*marked/(n*n))+'% marked':'Solve　·　'+grade(i);
   const card=button(p.querySelector('.inlays'),hallEnamel(i,!!done)+'<strong>'+e.name+'</strong><span>'+n+' × '+n+'　 /　 '+state+'</span>',()=>launchBoard(i,'hall'),'card'+i,'inlay'+(done?' fitted':'')+(i===landing?' recent':''));
   if(done){
     const c=document.createElement('canvas');paintExhibit(i,e.image,c);card.append(c);
   }
 }
 const base=p.querySelector('footer');
 if(borrowed.active)return borrowed.pairActions(base,j,landing);
 if(won&&!puzzleMode)button(base,(found?'✉　Examine find':'Field journal'),()=>hallPage(j,()=>hallPair(j,landing)),'readFind',found?'discover':'');
 else button(base,'All Hall exhibits',hallIndex,'hallIndex');
 if(isNew){
   const next=hallPairs[j].find(i=>!records[i]?.won)??resumeId();
   if(next!=null)button(base,next<8?'Next · '+exhibits[next].name:'Next puzzle',()=>launchBoard(next,next<8?'hall':'drawer'),'hallNext');
   if(openedWing)button(base,'Visit '+openedWing.name,()=>roomView(openedWing.id));
   else if(!puzzleMode&&wins()===4)button(base,'Visit Conservatory',garden);
 }else if(won)button(base,'↻　Replay restoration',()=>hallFilm(j,()=>puzzleMode?hallPair(j):discovery(j,()=>hallPair(j),true)));
 if(won&&found)button(base,'Read later',enterHall,'later','plain');
}
function hallIndex(){
 const p=panel('folio hallIndex',enterHall,'puzzle');
 p.innerHTML='<article><small>WHITMORE MUSEUM</small><h2>Grand Hall</h2><div></div></article>';
 works.forEach(([,title],j)=>button(p.querySelector('div'),title+'<span>'+hallTitles[j]+'　·　'+hallCount(j)+' / 2'+(!puzzleMode&&unlocked(j)&&!hallRead(j)?'　✉':'')+'</span>',()=>hallPair(j),'hallWork'+j,'entry'));
 button(p.firstChild,'Return to room',enterHall,null,'plain');
}
// Separate the film from the award. Replaying it never writes a completion.
// All animation time, including sound and the room lighting, shares a single clock.
function hallFilm(j,finish,added=-1,restore=true){
 hallScene();readySound();
 const room=$('hall'),scene=$('scene'),target=$(works[j][0]),all=$('finished');
 const mount=scene.querySelector('[data-art="'+added+'"]');
 const soft=reduced.matches, duration=soft?(restore?2750:1150):(restore?10400:3950);
 const [cx,cy,zoom]=[[.50,.22,1.92],[.17,.73,1.87],[.87,.68,1.89],[.50,.54,1.86]][j];
 const [mx,my]=hallPositions[added]||[cx*100,cy*100];
 const focusX=restore?cx:mx/100,focusY=restore?cy:my/100;
 const caption=restore?works[j][1]+' restored':exhibits[added].name+' fitted';
 const controls=document.createElement('div');controls.className='hallMovie';
 controls.innerHTML='<div class="cinemaText"><small>GRAND HALL</small><span></span></div><div class="cinemaButtons"><button id="holdFilm">Pause</button><button id="leaveFilm">Skip　›</button></div>';
 room.append(controls);room.classList.add('showing');
 const visibility=()=>soundscape.filmCue(paused||document.hidden?'pause':'resume');
 document.addEventListener('visibilitychange',visibility);
 const title=controls.firstChild,word=title.lastChild;
 const ease=t=>t*t*(3-2*t),ramp=(t,a,b)=>ease(Math.max(0,Math.min(1,(t-a)/(b-a))));
 const picture=added>=0&&!soft?document.createElement('div'):null;
 if(picture){
   picture.className='hallPicture';
   picture.innerHTML='<small>PICTURE RESTORED</small><canvas></canvas><strong></strong>';
   picture.lastChild.textContent=exhibits[added].name;
   paintExhibit(added,exhibits[added].image,picture.querySelector('canvas'));
   controls.prepend(picture);
 }
 let elapsed=picture?-1850:0,prev,raf,paused=false;
 soundscape.prepareHall(j);
 // The desk has a separate key, latch and drawer. The other exhibits
 // each have one mechanical movement before the light reaches them.
 const cues=j===1&&restore?[
   [.14,()=>soundscape.filmCue('key')],[.27,()=>soundscape.filmCue('lock')],
   [.4,()=>soundscape.hallSound(j,false)]
 ]:[[.15,()=>soundscape.hallSound(j,false,!restore)]];
 if(restore)cues.push([soft?.27:.39,()=>soundscape.hallSound(j,true)]);
 cues.sort((a,b)=>a[0]-b[0]);
 let stageCue=0;
 const changed=restore?[target,...(all.classList.contains('visible')?[all]:[])]:[];
 changed.forEach(e=>{e.style.transition='none';e.style.opacity=0});
 const glint=document.createElement('i');glint.className='hallGlint';
 glint.style.left=(mount?mx:cx*100)+'%';glint.style.top=(mount?my:cy*100)+'%';scene.append(glint);
 function draw(t){
   const z=soft?1:1+((restore?zoom:2.25)-1)*ramp(t,0,.27)*(1-ramp(t,.73,1));
   const pan=(q,n)=>Math.max(1-z,Math.min(0,.5-q*z))*n;
   scene.style.transform='translate('+pan(focusX,1920)+'px,'+pan(focusY,1080)+'px) scale('+z+')';
   const light=ramp(t,.28,.61),set=ramp(t,.20,.41);
   if(mount){mount.style.opacity=set;mount.style.transform='translate(-50%,-50%) scale('+(soft?1:1.55-.55*set)+')'}
   if(restore){target.style.opacity=light;if(changed.length>1)all.style.opacity=ramp(t,.76,.98)}
   glint.style.opacity=soft?0:ramp(t,.22,.39)*(1-ramp(t,.42,.68));
   word.textContent=t<.5?(mount?exhibits[added].name:hallTitles[j]):caption;
   title.style.opacity=t<.5?(picture?ramp(elapsed,-350,50):1)*(1-ramp(t,.35,.49)):ramp(t,.50,.64);
   while(stageCue<cues.length&&t>=cues[stageCue][0])cues[stageCue++][1]();
   if((soft||!restore)&&t>.72)soundscape.filmTail(1-ramp(t,.72,1));
 }
 function tick(now){
   if(!paused&&!document.hidden&&prev!=null)elapsed+=Math.min(150,now-prev);
   prev=now;
   if(elapsed>=duration)return end();
   if(picture)picture.style.opacity=1-ramp(elapsed,-600,0);
   draw(Math.max(0,elapsed)/duration);raf=requestAnimationFrame(tick);
 }
 function toggle(){paused=!paused;soundscape.filmCue(paused?'pause':'resume');$('holdFilm').textContent=paused?'Resume':'Pause';prev=null}
 function end(){
   if(activeShow?.end!==end)return;
   document.removeEventListener('visibilitychange',visibility);
   soundscape.filmCue('stop');
   cancelAnimationFrame(raf);activeShow=null;
   changed.forEach(el=>{el.style.opacity='';el.style.transition=''});
   scene.style.transform='';room.classList.remove('showing');controls.remove();glint.remove();
   if(mount){mount.style.opacity='';mount.style.transform=''}
   finish();
 }
 if(added<0)$('leaveFilm').textContent='Return';
 $('holdFilm').onclick=toggle;$('leaveFilm').onclick=end;
 activeShow={toggle,end};draw(0);raf=requestAnimationFrame(tick);
}
