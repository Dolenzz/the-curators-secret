"use strict";
function bonusResume(){
 const last=bonusById.get(records.storeroom?.last);
 return last&&!bonusDone(last)?last:bonusItems.find(item=>bonusRecord(item)&&!bonusDone(item));
}
function bonusSubtitle(){
 const item=bonusResume();
 return item?'Resume Crate '+item.crate.number+' · No. '+item.no+'　 /　'+bonusCount()+' of 100 restored':bonusCount()+' / 100 bonus pictures';
}
function albumLink(back){
 if(!storeUnlocked())return;
 const header=$('returnList').parentNode;
 const b=button(header,'Storeroom　›',()=>storeroom(back,'Album'),'albumStore');
 $('returnList').before(b);
}
function storyAction(i){
 const group=borrowed.project(borrowed.groupFor(i));
 const started=borrowed.pieces(group).some(j=>records[j]?.won||hasMarks(j));
 return (started?'Continue ':'Start ')+borrowed.exhibitName(group);
}
const journalLarge=()=>records.largePrint??(get('whitmore.print')==='large');
function setJournalLarge(on){
 if(borrowed.active){records.largePrint=on;persist()}
 else put('whitmore.print',on?'large':'standard');
}
function comfortControls(prefs){
 const select=(label,id,values,current,action)=>{
   const field=document.createElement('label'),menu=document.createElement('select');
   field.append(label,menu);menu.id=id;
   values.forEach(v=>menu.add(new Option(v,v)));
   menu.value=current;menu.onchange=()=>action(menu.value);
   prefs.append(field);
 };
 select('Motion','motion',['System','Reduced','Full'],motionChoice,v=>{
   motionChoice=v;put('whitmore.motion',v);applyMotion();
 });
 if(!puzzleMode)select('Journal text','printSize',['Standard','Large'],journalLarge()?'Large':'Standard',v=>setJournalLarge(v==='Large'));
}
function setupOverlap(){
 $('gridTip').hidden=$('play').hidden;
 $('lesson').open=false;
 $('lesson').ontoggle=()=>{if($('lesson').open)$('closeGuide').scrollIntoView({block:'nearest'})};
 const row=$('overlap'),msg=$('answerRow');
 row.replaceChildren();msg.textContent='Select the square you can fill for sure.';
 document.querySelectorAll('#lesson .fits').forEach((el,i)=>{
   el.replaceChildren();
   for(let j=0;j<5;j++){
     const tile=document.createElement('i');tile.className=(i?j>=2:j<=2)?'ink':'';el.append(tile);
   }
 });
 for(let i=0;i<5;i++){
   const b=button(row,'',()=>{
     msg.textContent=i===2?'Exactly. All three placements cover the middle square. Now look down its column. If the only clue there is 1, mark every other square in that column with an X.':(i<2?'Slide the group to the right.':'Slide the group to the left.')+' That square can be empty. Try again.';
     b.setAttribute('aria-pressed',i===2);
     msg.scrollIntoView({block:'nearest'});
   });
   b.setAttribute('aria-label','Square '+(i+1));
 }
}
function explainMove(h){
 const {line,k,mark}=h,{ids,clue}=line;
 if(h.wrong)return 'This mark conflicts with the solution. Clear the outlined square.';
 if(!clue[0])return line.name+' has a 0. Every square must be empty. Mark the outlined square with an X.';
 const fits=line.possible.filter(s=>ids.every((id,j)=>board[id]==='?'||board[id]===s[j]));
 const pos=ids.indexOf(k),fill=mark==='#';
 let end=pos;
 while(end+1<ids.length&&board[ids[end+1]]==='?'&&fits.every(s=>s[end+1]===mark))end++;
 const which=pos===end?'square '+(pos+1):'squares '+(pos+1)+'–'+(end+1);
 const action=(fill?'Fill ':'Mark ')+which+(fill?'.':' with ×.');
 const proof=$('proof');proof.replaceChildren();proof.hidden=false;
 function strip(text,pattern){
   const caption=document.createElement('span');caption.textContent=text;
   const bar=document.createElement('div');bar.setAttribute('aria-hidden','true');
   [...pattern].forEach((v,i)=>{
     const square=document.createElement('i');
     if(v==='#')square.className='ink';
     if(v==='.')square.textContent='×';
     if(i>=pos&&i<=end)square.classList.add('certain');
     bar.append(square);
   });
   proof.append(caption,bar);
 }
 if(clue.length===1&&fits.length>1&&fill){
   const early=fits[0],late=fits[fits.length-1];
   strip('First fit',early);strip('Last fit',late);
   return line.name+' · Even the first fit reaches square '+(early.lastIndexOf('#')+1)+'. The last starts at '+(late.indexOf('#')+1)+'. '+action;
 }
 const shared=ids.map((_,i)=>fits.every(s=>s[i]===fits[0][i])?fits[0][i]:'?').join('');
 strip(fits.length===1?'Only fit':'All fits',shared);
 if(fits.length===1)return line.name+' · Only one layout fits the clues and marks. '+action;
 if(!fill){
   if(clue.length===1)return line.name+' · No group of '+clue[0]+' can cover '+which+' and still match your marks. '+action;
   return line.name+' · All '+fits.length+' layouts leave '+which+' empty. Mark the outlined square with ×.';
 }
 return line.name+' · All '+fits.length+' layouts cover '+which+'. Fill the outlined square.';
}

// Use the canvas's own coordinate system for the two frozen clue margins.
let gridZoom=0;
function gridOffset(){
 const paper=$('paper'),scale=gridZoom?1000/canvas.getBoundingClientRect().width:0;
 return {dx:paper.scrollLeft*scale,dy:paper.scrollTop*scale};
}
function compactDesk(){
 return innerWidth<=1280||innerHeight<=720;
}
function syncDesk(){
 $('stage').classList.toggle('focusBoard',gridZoom>0||compactDesk());
 const steps=compactDesk()?[1,1.25,1.45,1.7,2]:[1,1,1.25,1.5,2];
 $('paper').style.setProperty('--zoom',steps[gridZoom]);
 if(cursor>=0)showSquare(cursor);
}
function setGridZoom(value,keep=false){
 if(drag)return;
 const paper=$('paper'),prev=canvas.getBoundingClientRect().width;
 const x=(paper.scrollLeft+paper.clientWidth/2)/prev,y=(paper.scrollTop+paper.clientHeight/2)/prev;
 gridZoom=Math.max(0,Math.min(4,value));
 syncDesk();
 $('zoomFit').disabled=$('zoomOut').disabled=!gridZoom;
 $('zoomIn').disabled=gridZoom===4;
 const size=canvas.getBoundingClientRect().width;
 paper.scrollLeft=keep?x*size-paper.clientWidth/2:0;
 paper.scrollTop=keep?y*size-paper.clientHeight/2:0;
 hover=cursor;
 if(cursor>=0)showSquare(cursor);
 else if(hint?.shown)showSquare(hint.k);
 draw();
}
function showSquare(k,axis='both'){
 if(!gridZoom)return;
 const paper=$('paper'),ratio=canvas.getBoundingClientRect().width/1000;
 function align(i,offset,length){
   const start=(margin+i*cell)*ratio;
   return Math.max(start+cell*ratio+3-length,Math.min(offset,start-margin*ratio-3));
 }
 if(axis!=='row')paper.scrollLeft=align(k%n,paper.scrollLeft,paper.clientWidth);
 if(axis!=='column')paper.scrollTop=align(Math.floor(k/n),paper.scrollTop,paper.clientHeight);
}
function setupGridTools(){
 $('zoomIn').onclick=()=>setGridZoom(gridZoom+1,true);
 $('zoomOut').onclick=()=>setGridZoom(gridZoom-1,true);
 $('zoomFit').onclick=()=>setGridZoom(0);
 $('paper').onscroll=()=>{if(!$('play').hidden){draw()}};
 // Only draw the separator when size and progress share a line.
 new ResizeObserver(([entry])=>{
   const [size,status]=entry.target.children;
   if(status)entry.target.classList.toggle('stacked',status.offsetTop>=size.offsetTop+size.offsetHeight);
 }).observe($('size'));
 new ResizeObserver(()=>{if(gridZoom&&!$('play').hidden)draw()}).observe(canvas);
}
function pinClues(dx,dy,box,at){
 const paper='#f7e7c5',edge='#624523';
 if(dx){
   box(dx,dy,margin,1000,paper);box(dx+margin-2,dy,3,1000,edge);
 }
 if(dy){
   box(dx,dy,1000,margin,paper);box(dx,dy+margin-2,1000,3,edge);
 }
 if(!dx&&!dy)return;
 const line=hint?.line?lines.indexOf(hint.line):-1;
 for(let j=0;j<n;j++){
   if(dx&&(line===j||Math.floor(hover/n)===j))box(dx,at(j),margin-2,cell,line===j?'#f7be6a':'#e6aa3830');
   if(dy&&(line===j+n||hover%n===j))box(at(j),dy,cell,margin-2,line===j+n?'#f7be6a':'#e6aa3830');
 }
 box(dx,dy,margin,margin,paper);
}

function showKeepsake(){
 if(!storeUnlocked()||!allPicturesRestored()||$('keepsakeView'))return;
 const view=document.createElement('dialog');view.id='keepsakeView';
 view.setAttribute('aria-labelledby','keepsakeTitle');
 view.innerHTML='<small>WHITMORE MUSEUM　 ◆　 THE COMPLETE COLLECTION</small><h2 id="keepsakeTitle">All 204 pictures restored</h2><p>Five rooms restored　 ·　 Ten crates unpacked</p><section></section><button autofocus>Return</button>';
 const picks=[4,7,8,10,4,5,10,8,9,10];
 storeCrates.forEach((crate,i)=>{
   const item=crate.items[picks[i]-1],frame=document.createElement('figure');
   frame.style.setProperty('--order',i);
   frame.innerHTML='<canvas></canvas><figcaption></figcaption>';
   bonusPicture(item,frame.firstChild);
   frame.lastChild.textContent=item.title;
   frame.title='Crate '+crate.number+' · '+crate.name;
   view.querySelector('section').append(frame);
 });
 view.querySelector('button').onclick=()=>view.close();
 view.onclose=()=>view.remove();
 document.body.append(view);view.showModal();
}

