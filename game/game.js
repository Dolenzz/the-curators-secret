"use strict";
const $=id=>document.getElementById(id);
const canvas=$('board'), ctx=canvas.getContext('2d');
const key=saveKey('whitmore.collection.1');
let records={},persistent=true,saveSnapshot,unreadable=false;
function parseSave(raw){
  if(raw===null)return {};
  const data=JSON.parse(raw);
  const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
  if(!object(data)||(data.storeroom!=null&&!object(data.storeroom.boards)))throw Error('Unreadable save');
  return data;
}
try{
  saveSnapshot=localStorage.getItem(key);
  records=parseSave(saveSnapshot);
}catch{persistent=false;unreadable=saveSnapshot!==undefined}
let slashClues=get('whitmore.slash','1')==='1';
let puzzleMode=records.mode==='puzzle';
function fit(){
  const s=Math.min(innerWidth/1920,innerHeight/1080);
  $('stage').style.transform='translate('+((innerWidth-1920*s)/2)+'px,'+((innerHeight-1080*s)/2)+'px) scale('+s+')';
}
window.onresize=()=>{fit();if(!$('play').hidden)syncDesk()};fit();
let volume=0;
let index,n,lines,answer,board,cell,margin,hover=-1,drag=null,hint=null;
// A keyboard selection survives a zoom or a pointer leaving the grid.
let cursor=-1;
function describeCell(){
  const k=cursor;
  if(k<0||!board)return;
  const r=Math.floor(k/n),c=k%n;
  const state={'#':'Filled','.':'Marked empty','?':'Unmarked'};
  const words='Row '+(r+1)+', column '+(c+1)+'. '+state[board[k]]+'. Row clues '+lines[r].clue.join(', ')+'. Column clues '+lines[n+c].clue.join(', ')+'.';
  if($('cellReadout').textContent!==words)$('cellReadout').textContent=words;
}
function selectCell(k){
  cursor=hover=k;showSquare(k);describeCell();draw();
}
let historyBack=[],historyForward=[];
function screen(id,context){
  clearView(id);soundscape.screen(id,context);
  for(const s of ['home','play','reveal','hall','journal','feature'])$(s).hidden=s!==id;
  $('stage').className=id==='home'?'outside':'';
}
function persist(){
  if(!persistent)return;
  // Only replace the exact progress that this tab last read or wrote.
  // In particular, never recreate a deleted slot from a stale journal bookmark.
  try{
    if(localStorage.getItem(key)!==saveSnapshot){
      warnUnsaved('Save '+slot+' changed in another tab. This tab has stopped saving to protect the other copy.',true);
      return;
    }
    const next=JSON.stringify(records);
    localStorage.setItem(key,next);
    saveSnapshot=next;
  }catch{warnUnsaved('Your browser could not save this change. Your last successful save is still on this device.',false)}
}
function warnUnsaved(message,conflict){
  persistent=false;
  setTimeout(()=>{
    const box=document.createElement('dialog');box.id='saveWarning';
    box.setAttribute('aria-labelledby','saveWarningTitle');
    box.innerHTML='<h2 id="saveWarningTitle">Saving paused</h2><p></p><p>New progress here lasts only until this tab closes or reloads.</p>';
    box.querySelector('p').textContent=message;
    if(puzzleMode||borrowed.active)transfers.exportButton(box,slot,true);
    button(box,'Stay in this tab',()=>box.close(),'stayTemporary');
    if(conflict)button(box,'Discard local changes and reload',()=>location.reload(),'loadLatest');
    document.body.append(box);box.onclose=()=>box.remove();box.showModal();
  },0);
}
let pendingGallery=null,openedWing=null;
function save(){
  if(isBonus(index))return saveBonus();
  const first=!records[index]?.won&&complete(),g=byIndex(index);
  records[index]={board:board.join(''),won:records[index]?.won||complete()};
  if(first&&!puzzleMode&&!borrowed.active)openedWing=galleries.find(wing=>wing.opens===wins());
  const location=index<8?hallGroup(index):gardenGroup(index);
  const repair=location>=0&&!unlocked(location);
  award();
  const found=first&&repair&&unlocked(location);
  if(!puzzleMode&&found){
    if(borrowed.active)records.pendingFind=borrowed.pending(location);
    else if(location<8)records.pendingFind=location;
  }
  if(first&&g&&(puzzleMode||borrowed.active)){
    const j=shelf(index)-g.first;
    if(setCount(g,j)===6){
      pendingGallery=[g,j];
      if(borrowed.active)records.pendingFind=borrowed.galleryId(g,j);
    }
  }else if(first&&g&&stages.includes(roomCount(g)))pendingGallery=[g,stages.indexOf(roomCount(g))];
  persist();
  if(first&&index<8){
    const finish=()=>puzzleMode&&(boardOrigin!=='hall'||wins()===exhibits.length)?reveal():hallPair(location,index);
    hallFilm(location,()=>found&&!puzzleMode?discovery(location,finish):finish(),index,found);
  }else if(found)showRestoration(location,true);
  else if(pendingGallery)reveal();
  $('returnLabel').textContent=persistent?'Save & return':'Return';
  if(!persistent)$('message').textContent='Saving is unavailable. Progress lasts until you close this tab.';
}
function complete(){return board.join('').replaceAll('?','.')===answer}
function home(){roomView(currentRoom)}
function openPuzzle(i,restart=false){
  if(isBonus(i))return openBonus(i,restart);
  if(borrowed.active&&!available(i))return;
  openedWing=null;
  if(puzzleMode){currentRoom=roomOf(i);records.room=currentRoom}
  if(borrowed.active){currentRoom=roomOf(i);records.storyRoom=currentRoom}
  volume=shelf(i);
  if(!records[i]?.won||restart){
    records.lastArea='museum';
    put(saveKey('whitmore.last'),String(i));
  }
  index=i;
  const {image,wing}=exhibits[i];
  const label=borrowed.active?'STORY MODE':'EXHIBIT　'+String(i+1).padStart(2,'0');
  const title=i<8?exhibits[i].name:i<32?'Conservatory':wing;
  const status=i<8?hallPuzzleStatus(i):i<32?gardenProgress(i):puzzleMode?setStatus(byIndex(i),shelf(i)-byIndex(i).first):statusFor(byIndex(i));
  prepareBoard(image,restart,records[i]?.board,label,title,status);
}
function prepareBoard(image,restart,saved,label,title,status){
  answer=image.join('');n=image.length;lines=makeLines(image);
  board=Array(n*n).fill('?');
  if(!restart&&saved?.length===n*n&&/^[?#.]+$/.test(saved))board=[...saved];
  cursor=hover=-1;drag=null;historyBack=[];historyForward=[];
  $('cellReadout').textContent=n+' by '+n+' puzzle. Press an arrow to select the first square.';
  if(complete())return reveal();
  margin=({5:212,8:196,12:175,10:164,15:168,20:176})[n];
  if(lines.some(l=>l.clue.length>5))margin=244;
  cell=(970-margin)/n;
  $('number').textContent=label;
  $('wing').textContent=title;
  $('size').innerHTML='<b>'+n+' × '+n+'</b><span class="until">'+status.replaceAll('　',' ')+'</span>';
  screen('play');resetHint();setGridZoom(gridZoom);save();draw();canvas.focus({preventScroll:true});
}
function reveal(){
  if(isBonus(index))return revealBonus();
  $('reveal').className='';
  $('souvenir').hidden=!(storeUnlocked()&&allPicturesRestored());
  $('nextBoard').classList.remove('storeLink');
  $('reveal').querySelector('small').textContent='EXHIBIT RESTORED';
  $('restore').hidden=false;
  $('nextBoard').textContent='Next puzzle';

  if(pendingGallery){
    const [g,j]=pendingGallery;pendingGallery=null;
    return galleryReveal(g,j,true);
  }
  $('name').textContent=exhibits[index].name;
  $('gallery').textContent=roomNames[roomOf(index)]+' · '+borrowed.exhibitName(borrowed.groupFor(index));
  paintExhibit(index,exhibits[index].image);
  $('restore').textContent='Visit Grand Hall';
  $('afterCount').textContent=index<8?hallPuzzleStatus(index):index<32?gardenProgress(index):puzzleMode?setStatus(byIndex(index),shelf(index)-byIndex(index).first):statusFor(byIndex(index));
  $('restore').onclick=enterHall;
  const wing=byIndex(index);
  if(wing){
    $('restore').textContent='Visit '+wing.name;
    $('restore').onclick=()=>roomView(wing.id);
  }else if(index>=8){
    $('restore').textContent='Visit Conservatory';
    $('restore').onclick=garden;
  }
  if(openedWing){
    const destination=openedWing;
    $('afterCount').textContent=destination.name+' is now open';
    $('restore').textContent='Visit '+destination.name;
    $('restore').onclick=()=>roomView(destination.id);
  }
  if(puzzleMode&&wins()===exhibits.length)$('afterCount').textContent='104 / 104 · Museum complete';
  const next=borrowed.active?borrowed.nextBoard(index):puzzleMode?nextFree(index):(index>=8&&index<32&&boardOrigin!=='album'?nextInGarden(index):undefined)??exhibits.map((_,i)=>(index+1+i)%exhibits.length).find(i=>!records[i]?.won&&available(i));
  $('nextBoard').hidden=next===undefined;
  $('nextBoard').onclick=()=>launchBoard(next,boardOrigin);
  if(storeUnlocked()&&museumComplete()&&!(boardOrigin==='browse'&&next!==undefined)){
    if(allPicturesRestored())$('reveal').querySelector('small').textContent='ALL 204 PICTURES RESTORED';
    $('nextBoard').classList.add('storeLink');
    $('nextBoard').hidden=allPicturesRestored();
    $('nextBoard').textContent='Enter Storeroom　›';
    $('nextBoard').onclick=()=>storeroom(home);
  }
  $('collect').textContent=boardOrigin==='browse'?'Back to results':boardOrigin==='album'?'Back to album':boardOrigin==='hall'?'Back to exhibit':'Back to drawer';
  screen('reveal');
}
function resetHint(){
  $('proof').hidden=true;
  hint=null;$('hintLabel').textContent='Ask for a hint';
  $('message').classList.remove('clueText');
  $('message').textContent='Drag to fill or mark a row or column.\nClick the same button again to clear.';
}
function draw(){
  ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,1000,1000);
  const box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
  const at=i=>margin+i*cell;
  box(margin,margin,cell*n,cell*n,'#fff8e6');
  if(hover>=0){
    box(20,at(Math.floor(hover/n)),950,cell,'#e6aa3830');
    box(at(hover%n),20,cell,950,'#e6aa3830');
  }
  if(hint?.line){
    const i=lines.indexOf(hint.line);
    if(i<n)box(18,at(i),952,cell,'#f7be6a');
    else box(at(i-n),18,cell,952,'#f7be6a');
  }
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font='500 '+cell*.83+'px Segoe UI';
  board.forEach((v,k)=>{
    const x=at(k%n),y=at(Math.floor(k/n));
    if(v==='#')box(x+1,y+1,cell-2,cell-2,'#103b39');
    if(v==='.'){ctx.fillStyle='#994534';ctx.fillText('×',x+cell/2,y+cell*.46)}
  });
  for(let i=0;i<=n;i++){
    const t=i%5?1.3:3.6,c=i%5?'#a59a83':'#503b28',p=at(i)-t/2;
    box(p,margin,t,n*cell,c);box(margin,p,n*cell,t,c);
  }
  if(hover>=0)ring(hover,'#db8829');
  if(hint?.shown)ring(hint.k,'#ad341b');
  const {dx,dy}=gridOffset();
  pinClues(dx,dy,box,at);
  const font=Math.min(44,cell*.62);
  ctx.font='bold '+font+'px Segoe UI';
  lines.forEach(({clue,ids},i)=>{
    const current=runs(ids.map(k=>board[k]).join(''));
    const done=clue[0]===0?ids.every(k=>board[k]==='.'):String(current)===String(clue);
    ctx.fillStyle=done?'#937e63':'#322217';
    const p=at(i%n+.5),gap=Math.min(cell, (margin-18)/Math.max(1,clue.length),font*1.55);
    if(p<margin+(i<n?dy:dx))return;
    [...clue].reverse().forEach((num,j)=>{
      const q=margin-gap*(j+.56);
      const x=i<n?q+dx:p,y=i<n?p:q+dy;
      ctx.fillText(num,x,y);
      if(done&&slashClues){
        const w=Math.min(gap*.45,font*(num>=10?.66:.44)),h=font*.46;
        ctx.beginPath();ctx.moveTo(x-w,y+h);ctx.lineTo(x+w,y-h);
        ctx.strokeStyle='#893624';ctx.lineWidth=Math.max(2.8,font*.115);ctx.stroke();
      }
    });
  });
  function ring(k,color){
    ctx.strokeStyle=color;ctx.lineWidth=4;
    ctx.strokeRect(at(k%n)+2,at(Math.floor(k/n))+2,cell-4,cell-4);
  }
  $('undo').disabled=!historyBack.length;$('redo').disabled=!historyForward.length;
}
function commit(before){
  describeCell();
  if(before.join('')!==board.join('')){
    historyBack.push(before);historyForward=[];resetHint();save();soundscape.committed(before);
    if(activeShow)return;
    if(complete())return reveal();
  }
  draw();
}
function travel(from,to){
  if(drag||!from.length)return;
  soundscape.action(from===historyBack?'undo':'redo');
  to.push(board);board=from.pop();describeCell();resetHint();save();draw();
}
$('undo').onclick=()=>travel(historyBack,historyForward);
$('redo').onclick=()=>travel(historyForward,historyBack);
$('collect').onclick=leavePuzzle;$('back').onclick=leavePuzzle;
$('again').onclick=()=>isBonus(index)?openBonus(index,true,boardOrigin):openPuzzle(index,true);
$('hint').onclick=()=>{
  if(drag)return;
  if(!hint){
    const wrong=board.findIndex((v,k)=>v!=='?'&&v!==answer[k]);
    hint=wrong>=0?{k:wrong,wrong:true,line:lines[Math.floor(wrong/n)]}:deduction(lines,board);
    if(!hint?.line)return resetHint();
    $('message').classList.add('clueText');
    $('message').textContent=hint.line.name+(hint.wrong?' has a misplaced mark.':' has a forced move. Look at the highlighted clues.');
    showSquare(hint.k,lines.indexOf(hint.line)<n?'row':'column');
    $('hintLabel').textContent=hint.wrong?'Show the mark':'Explain the move';
  }else if(!hint.shown){
    hint.shown=true;
    $('message').textContent=explainMove(hint);
    showSquare(hint.k);
    $('hintLabel').textContent=hint.wrong?'Clear this mark':'Apply move';
  }else{
    const before=board.slice();board[hint.k]=hint.wrong?'?':hint.mark;soundscape.strokeCue(board[hint.k]);commit(before);return;
  }
  draw();
};

function point(e){
  const rect=canvas.getBoundingClientRect();
  const x=Math.floor(((e.clientX-rect.left)*1000/rect.width-margin)/cell);
  const y=Math.floor(((e.clientY-rect.top)*1000/rect.height-margin)/cell);
  const {dx,dy}=gridOffset();
  const gutter=(e.clientX-rect.left)*1000/rect.width<margin+dx||(e.clientY-rect.top)*1000/rect.height<margin+dy;
  return {x,y,k:gutter||x<0||x>=n||y<0||y>=n?-1:y*n+x};
}
function update(e){
  const p=point(e);
  if(drag&&gridZoom&&p.k<0)return;
  if(!drag){
    if(hover!==p.k){hover=p.k<0?cursor:p.k;draw()}
    return;
  }
  if(e.pointerId!==drag.id)return;
  const dx=p.x-drag.x,dy=p.y-drag.y;
  if(!drag.axis&&(dx||dy))drag.axis=Math.abs(dx)>=Math.abs(dy)?'x':'y';
  if(!drag.axis)return;
  const clamp=i=>Math.max(0,Math.min(n-1,i));
  const end=drag.axis==='x'?drag.y*n+clamp(p.x):clamp(p.y)*n+drag.x;
  if(end!==hover){
    const next=stroke(board,n,drag.k,end,drag.mark,drag.axis);
    if(next.some((v,i)=>v!==board[i]))soundscape.strokeCue(drag.mark,true);
    board=next;
    hover=end;draw();
  }
}
// The fixed stage can leave margins outside the canvas and even the body.
window.addEventListener('contextmenu',e=>{
  if(!$('play').hidden)e.preventDefault();
},true);
canvas.onpointerdown=e=>{
  const p=point(e);
  if(drag||p.k<0||![0,2].includes(e.button))return;
  e.preventDefault();canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);
  drag={...p,id:e.pointerId,before:board.slice(),mark:e.button===2?'.':'#'};
  cursor=-1;hover=p.k;$('cellReadout').textContent='';
  if(board[p.k]==='?'){board[p.k]=drag.mark;soundscape.strokeCue(drag.mark)}
  draw();
};
canvas.onpointermove=update;
canvas.onpointerup=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  update(e);
  const {before,k,axis,mark}=drag;drag=null;
  if(!axis){board=stroke(before,n,k,k,mark,null);if(before[k]===mark)soundscape.strokeCue('?')}
  commit(before);
};
function cancel(){
  if(drag){board=drag.before;drag=null;hover=-1;draw()}
}
canvas.onpointercancel=canvas.onlostpointercapture=window.onblur=cancel;
canvas.onpointerleave=()=>{if(!drag){hover=cursor;draw()}};
$('boardHelp').onclick=guide;
$('seal').innerHTML=flourish;
$('restart').onclick=()=>{
  if(drag||$('play').hidden)return;
  $('restartPrompt').returnValue='cancel';
  $('restartPrompt').showModal();
};
$('restartPrompt').onclose=()=>{
  if($('play').hidden)return;
  if($('restartPrompt').returnValue==='clear'&&board.some(v=>v!=='?')){
    const before=board;
    board=Array(n*n).fill('?');cursor=hover=-1;$('cellReadout').textContent='Board cleared.';soundscape.action('restart');commit(before);
  }
  canvas.focus({preventScroll:true});
};
window.onkeydown=e=>{
  if($('listening')?.open||$('musicSheet')?.open||borrowed.dialogOpen||$('saveWarning')?.open||$('keepsakeView')?.open)return;
  if($('restartPrompt').open||$('guide').open)return;
  if(activeShow){
    if(e.key==='Escape')activeShow.end();
    else if(e.code==='Space'&&activeShow.toggle&&e.target.tagName!=='BUTTON'){
      e.preventDefault();if(!e.repeat)activeShow.toggle();
    }
    return;
  }
  if(handleKeys(e))return;
  if($('play').hidden)return;
  if(e.key==='Escape'){if(drag)cancel();else leavePuzzle();return}
  if(drag)return;
  const key=e.key.toLowerCase();
  if((e.ctrlKey||e.metaKey)&&['z','y'].includes(key)){
    e.preventDefault();$(key==='y'||e.shiftKey?'redo':'undo').click();return;
  }
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(key==='g'){
    e.preventDefault();canvas.focus({preventScroll:true});
    selectCell(hint?.shown?hint.k:cursor>=0?cursor:Math.max(0,hover));return;
  }
  if(['+','=','-','0'].includes(key)){
    e.preventDefault();setGridZoom(key==='0'?0:gridZoom+(key==='-'?-1:1),true);return;
  }
  if(e.target!==canvas)return;
  if(key.startsWith('arrow')){
    e.preventDefault();
    const k=hover>=0?hover:Math.max(0,cursor);
    const x=k%n+(key==='arrowright')-(key==='arrowleft');
    const y=Math.floor(k/n)+(key==='arrowdown')-(key==='arrowup');
    selectCell(cursor<0&&hover<0?0:x>=0&&y>=0&&x<n&&y<n?y*n+x:k);
  }else if((key===' '||key==='x')&&!e.repeat){
    e.preventDefault();cursor=hover=hover>=0?hover:Math.max(0,cursor);showSquare(cursor);
    const before=board;board=stroke(before,n,hover,hover,key===' '?'#':'.',null);if(before[hover]!==board[hover])soundscape.strokeCue(board[hover]);commit(before);
  }
};
$('souvenir').onclick=showKeepsake;
soundscape.init();
setupListeningRoom();
setupGridTools();
if(award()>=0)persist();
const remaining=exhibits.findIndex((_,i)=>!records[i]?.won);
if(remaining>=0)volume=shelf(remaining);
let newSave=false;
try{
  newSave=sessionStorage.getItem('whitmore.opening')===String(slot);
  sessionStorage.removeItem('whitmore.opening');
}catch{}
if(newSave){if(puzzleMode)enterHall();else borrowed.start()}else titleScreen();
