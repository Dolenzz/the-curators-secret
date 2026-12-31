"use strict";
// Only game progress crosses browsers. Never use an imported key as a storage key.
const transfers=(()=>{
 const format='the-curators-secret',version=1,maxBytes=512*1024;
 const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
 function requireSave(test,message='This save is damaged or incomplete. Choose another copy.'){
   if(!test)throw new Error(message);
 }
 function checkBoard(entry,item){
   const answer=item.image.join('');
   requireSave(object(entry)&&typeof entry.won==='boolean'&&typeof entry.board==='string'&&
     entry.board.length===answer.length&&/^[#.?]+$/.test(entry.board));
   // A completed picture can be in the middle of a replay.
   requireSave(entry.won||entry.board.replaceAll('?','.')!==answer);
   return {board:entry.board,won:entry.won};
 }
 function progress(src){
   requireSave(object(src));
   const story=src.mode===borrowed.mode;
   requireSave(story||src.mode==='puzzle','This game version can transfer Story Mode and Puzzle Mode saves only.');
   const data={mode:src.mode};
   const flags=['enteredNatural','enteredMarine','enteredArchive','storeNoticeSeen','largePrint'];
   const known=new Set(['mode','room','storyRoom','lastArea','readThrough','bookmark','pendingFind','storeroom','hall','glass','butterflies',...flags]);
   for(const k of Object.keys(src)){
     if(known.has(k))continue;
     requireSave(/^(0|[1-9]\d{0,2})$/.test(k)&&+k<exhibits.length);
     data[k]=checkBoard(src[k],exhibits[k]);
   }
   for(const k of flags)if(k in src){requireSave(typeof src[k]==='boolean');data[k]=src[k]}
   for(const k of ['room','storyRoom'])if(k in src){
     requireSave(typeof src[k]==='string'&&Object.hasOwn(roomNames,src[k]));data[k]=src[k];
   }
   if('lastArea' in src){
     requireSave(['museum','storeroom'].includes(src.lastArea));data.lastArea=src.lastArea;
   }
   // Rebuild restoration flags from the permanent puzzle IDs, just as award() does.
   hallPairs.forEach((ids,j)=>{if(ids.every(i=>data[i]?.won))(data.hall??={})[works[j][0]]=true});
   gardenSets.forEach((ids,j)=>{if(ids.every(i=>data[i]?.won))(data[j<4?'glass':'butterflies']??=[])[j%4]=true});
   if(story){
     let earned=0;
     for(const j of borrowed.order){
       const set=borrowed.pieces(j);
       if(!set.every(i=>data[i]?.won))break;
       earned++;
     }
     for(const j of borrowed.order.slice(earned+1))requireSave(!borrowed.pieces(j).some(i=>data[i]));
     const read=src.readThrough??-1;
     requireSave(Number.isInteger(read)&&read>=-1&&read<=earned);
     if('readThrough' in src)data.readThrough=read;
     if(src.pendingFind!=null){
       requireSave(borrowed.order.slice(0,earned).includes(src.pendingFind));data.pendingFind=src.pendingFind;
     }
     const b=src.bookmark;
     if(b!=null){
       requireSave(object(b)&&b.i===read+1&&b.i<=earned&&Number.isInteger(b.n)&&b.n>=0&&b.n<1000&&
          Number.isFinite(b.f)&&b.f>=-5&&b.f<=1&&(b.edition===undefined||b.edition===2));
       data.bookmark={i:b.i,n:b.n,f:b.f,edition:b.edition};
     }else if(b===null)data.bookmark=null;
   }
   if(src.storeroom!=null){
     requireSave((!story||exhibition.complete(data))&&object(src.storeroom)&&object(src.storeroom.boards));
     const area=data.storeroom={boards:{}};
     for(const [id,entry] of Object.entries(src.storeroom.boards)){
       requireSave(bonusById.has(id));area.boards[id]=checkBoard(entry,bonusById.get(id));
     }
     if('last' in src.storeroom){
       const last=src.storeroom.last;
       requireSave(bonusById.has(last)&&area.boards[last]);area.last=last;
     }
   }
   return data;
 }
 function summary(data){
   const count=exhibits.filter((_,i)=>data[i]?.won).length;
   const mode=data.mode==='puzzle'?'Puzzle Mode':exhibition.complete(data)?'Story complete':'Story Mode';
   const journal=data.mode===borrowed.mode?' · '+Math.max(0,data.readThrough??0)+' of 20 entries read':'';
   return mode+' · '+count+' of 104 museum puzzles · '+bonusCount(data)+' of 100 bonus puzzles'+journal;
 }
 function unfinished(data){
   const marked=r=>!r?.won&&/[.#]/.test(r?.board||'');
   const count=exhibits.filter((_,i)=>marked(data[i])).length+bonusItems.filter(b=>marked(data.storeroom?.boards[b.id])).length;
   return count?' · '+count+' in progress':'';
 }
 function download(i,temporary=false){
   const data=progress(temporary?records:parseSave(get(slotKeys(i)[0],null)));
   const last=get(slotKeys(i)[3],null);
   const file={format,version,progress:data,last:last!==null&&Number.isInteger(+last)&&data[+last]?.board?+last:null};
   const name='Curators-Secret-'+(data.mode==='puzzle'?'Puzzle':'Story')+'-Save-'+i+'-'+new Date().toISOString().slice(0,10)+'.json';
   const a=document.createElement('a');
   a.href=URL.createObjectURL(new Blob([JSON.stringify(file)],{type:'application/json'}));
   a.download=name;document.body.append(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 }
 function parse(text){
   let file;
   try{file=JSON.parse(text.replace(/^\uFEFF/,''))}catch{throw Error('This file could not be read. Choose an exported save (.json).')}
   requireSave(object(file)&&file.format===format,'Choose a save exported from The Curator’s Secret.');
   requireSave(file.version===version,'This save uses a different format. Open it with a compatible version of the game.');
   const data=progress(file.progress);
   requireSave(file.last===null||Number.isInteger(file.last)&&!!data[file.last]?.board);
   return {data,last:file.last};
 }
 // Allocate from live storage at confirmation time, including empty first installs.
 function install({data,last}){
   const storage=localStorage,total=Number(storage.getItem('whitmore.slots')||1);
   requireSave(Number.isSafeInteger(total)&&total>0&&total<=10000);
   let i=1;
   for(;i<=total;i++){
     if((total===1||storage.getItem(vacantKey(i)))&&slotKeys(i).every(k=>storage.getItem(k)===null))break;
   }
   const keys=slotKeys(i);
   requireSave(keys.every(k=>storage.getItem(k)===null),'Save slots changed in another tab. Reload before importing.');
   const changes=[[keys[0],JSON.stringify(data)]];
   if(last!==null)changes.push([keys[3],String(last)]);
   if(i>total)changes.push(['whitmore.slots',String(i)]);
   changes.push([vacantKey(i),null],['whitmore.current',String(i)]);
   const rollback=[];
   const set=(k,v)=>v===null?storage.removeItem(k):storage.setItem(k,v);
   try{
     for(const [k,v] of changes){
       const old=storage.getItem(k);
       if(old===v)continue;
       if(keys.includes(k)&&old!==null)throw Error();
       set(k,v);rollback.push([k,old,v]);
     }
   }catch(err){
     for(const [k,old,v] of rollback.reverse())if(storage.getItem(k)===v)set(k,old);
     throw err;
   }
   return i;
 }
 function preview(file){
   const cancel=()=>{saves();$('importSave').focus()};
   const p=panel('folio savedGames transferPreview',cancel,'welcome');
   p.innerHTML='<article><small>SAVED GAMES</small><h2>Import this game?</h2><p id="previewSummary"></p><p>We’ll open it in a separate save. Your existing games and browser settings will stay as they are.</p><p id="slotInfo" role="status"></p></article>';
   $('previewSummary').textContent=summary(file.data)+unfinished(file.data);
   button(p.firstChild,'Import as new save',()=>{
     try{install(file)}
     catch{$('slotInfo').textContent='Could not import. Check available browser storage and try again.';return}
     location.reload();
   },'confirmImport');
   button(p.firstChild,'Cancel',cancel,'cancelImport','plain').focus();
 }
 function controls(parent){
   const input=document.createElement('input');
   input.type='file';input.accept='.json,application/json';input.hidden=true;input.id='saveFile';
   parent.append(input);
   const open=button(parent,'Import save',()=>{input.value='';input.click()},'importSave');
   input.onchange=async()=>{
     const file=input.files[0];if(!file)return;
     const info=$('slotInfo');
     open.disabled=true;
     try{
       requireSave(file.size>0&&file.size<=maxBytes,'Choose an exported save file up to 512 KB.');
       const parsed=parse(await file.text());
       if(input.isConnected)preview(parsed);
     }catch(e){info.textContent=e instanceof DOMException?'Could not open this file. Choose another copy.':e.message}
     finally{open.disabled=false}
   };
 }
 function exportButton(row,i,temporary=false){
   const b=button(row,temporary?'Export current progress':'Export',()=>{
     try{
       download(i,temporary);
       if(!temporary)$('slotInfo').textContent='Save '+i+' export requested. Check your browser downloads.';
     }catch(e){
       if(temporary)b.textContent='Export unavailable';
       else $('slotInfo').textContent=e.message;
     }
   },temporary?'temporaryExport':'exportSave'+i);
   if(!temporary)b.setAttribute('aria-label','Export Save '+i);
 }
 return {controls,exportButton,unfinished};
})();
