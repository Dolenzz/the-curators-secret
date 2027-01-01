"use strict";
// Both entry points edit a local draft. Only Save changes the live queue.
function puzzleMusicControls(api){
 const sheet=document.createElement('dialog');
 sheet.id='musicSheet';sheet.setAttribute('aria-labelledby','musicHeading');
 document.body.append(sheet);
 const keys=Object.keys(api.lengths),title=k=>api.library[k][0];
 const duration=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
 const icon=path=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
 const play=icon('M6 3v18l15-9Z'),pause=icon('M5 4h5v16H5zM14 4h5v16h-5z');
 const next=icon('M4 4v16l12-8zM17 4h3v16h-3z');
 const close='<button id="musicClose" aria-label="Close">×</button>';
 let boardView=false,editing=false;
 function open(fromBoard){
   boardView=fromBoard;
   if(boardView)player();else editor();
   sheet.showModal();
 }
 function player(){
   editing=false;sheet.className='compact';
   sheet.innerHTML=close+'<div class="recordLabel" id="playStatus"></div>'+
    '<h2 id="musicHeading" aria-live="polite"></h2><div id="musicMode"></div>'+
    '<div class="transport"><button id="prevPiece" aria-label="Previous track">'+next+'</button>'+
    '<button id="playPiece"></button><button id="nextPiece" aria-label="Next track">'+next+'</button></div>'+
    '<label class="levelRow">Puzzle volume<input id="puzzleVolume" type="range" min="0" max="100" value="'+api.state().puzzleVolume+'"><output id="puzzleLevel"></output></label>'+
    '<button id="editPlaylist">Edit playlist</button>';
   $('musicClose').onclick=exit;
   $('prevPiece').onclick=api.previous;$('nextPiece').onclick=api.next;
   $('playPiece').onclick=api.play;
   $('puzzleVolume').oninput=e=>api.volume(+e.target.value);
   $('editPlaylist').onclick=editor;
   refresh();sheet.scrollTop=0;
   if(sheet.open)$('editPlaylist').focus();
 }
 function refresh(){
   if(editing){
     if(sheet.open)previewState();
     return;
   }
   if(!sheet.querySelector('#playPiece'))return;
   const s=api.state(),playing=s.on&&!s.quiet;
   $('musicHeading').textContent=title(s.desk);
   $('playStatus').textContent=s.muted?'Music muted in settings':!s.puzzleVolume?'Puzzle volume at zero':!s.on?'Music off':s.quiet?'Up next':'Now playing';
   $('musicMode').textContent=api.modes[s.mode]+' · '+s.playlist.length+(s.playlist.length===1?' track':' tracks');
   $('puzzleLevel').textContent=s.puzzleVolume+'%';
   $('prevPiece').disabled=!s.canBack;
   const label=playing?'Pause puzzle music':'Play puzzle music';
   $('playPiece').innerHTML=playing?pause:play;
   $('playPiece').setAttribute('aria-label',label);$('playPiece').title=label;
 }
 function exit(){
   api.cancel();
   if(boardView&&editing)return player();
   sheet.close();
   if(boardView)canvas.focus({preventScroll:true});
 }
 sheet.oncancel=e=>{e.preventDefault();exit()};
 sheet.onclick=e=>{if(e.target===sheet){
   const r=sheet.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)exit();
 }};
 function chosen(){return keys.filter(k=>$('pick-'+k).checked)}
 function draft(preferred){
   const songs=chosen(),select=$('repeatPiece'),keep=preferred||select.value;
   const repeat=$('playOrder').value==='repeat';
   select.innerHTML=songs.map(k=>'<option value="'+k+'">'+title(k)+'</option>').join('');
   if(songs.includes(keep))select.value=keep;
   $('repeatChoice').hidden=!repeat||!songs.length;
   $('saveMusic').disabled=!songs.length;
   $('selectionCount').textContent=songs.length?songs.length+' of '+keys.length+' selected  ·  '+duration(songs.reduce((a,k)=>a+api.lengths[k],0)):'Choose at least one track';
 }
 function previewState(){
   const s=api.state();
   for(const k of keys){
     const b=$('sample-'+k),active=s.previewId===k;
     b.setAttribute('aria-pressed',active);
     b.title=(active?'Stop preview of ':'Preview ')+title(k);
     b.setAttribute('aria-label',b.title);
     b.disabled=s.muted||!s.puzzleVolume;
     b.innerHTML=active?icon('M5 5h14v14H5Z'):play;
   }
   $('previewStatus').textContent=s.muted?'Previews muted in audio settings':!s.puzzleVolume?'Puzzle volume is at zero':s.previewId?'Previewing '+title(s.previewId):'Use ▶ to preview a track';
 }
 function editor(){
   editing=true;sheet.className='library';
   const s=api.state();
   sheet.innerHTML=close+'<div class="recordLabel">Whitmore Museum</div>'+
    '<h2 id="musicHeading">Puzzle playlist</h2>'+
    '<div class="musicOptions"><label>Playback<select id="playOrder">'+
    Object.entries(api.modes).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select></label>'+
    '<label id="repeatChoice" hidden>Repeat<select id="repeatPiece"></select></label>'+
    '<label><input type="checkbox" id="quietGaps">Quiet breaks instead of crossfades</label></div>'+
    '<div class="listTools"><button id="allMusic">Select all</button><button id="clearMusic">Clear all</button>'+
    '<button id="resetMusic">Restore defaults</button><span id="selectionCount" aria-live="polite"></span></div>'+
    '<div class="trackShelf">'+keys.map(k=>'<div class="trackRow"><label><input type="checkbox" id="pick-'+k+'" '+(s.playlist.includes(k)?'checked':'')+'>'+
      title(k)+'</label><span>'+duration(api.lengths[k])+'</span><button id="sample-'+k+'"></button></div>').join('')+'</div>'+
    '<div class="libraryActions"><span id="previewStatus" aria-live="polite"></span><button id="cancelMusic">Cancel</button>'+
    '<button id="saveMusic">Save playlist</button></div>';
   $('musicClose').onclick=$('cancelMusic').onclick=exit;
   $('playOrder').value=s.mode;$('quietGaps').checked=s.breaks;
   $('playOrder').onchange=()=>draft(s.desk);
   for(const k of keys){
     $('pick-'+k).onchange=()=>draft();
     $('sample-'+k).onclick=()=>api.sample(k);
   }
   function checkAll(enabled){for(const k of keys)$('pick-'+k).checked=enabled;draft()}
   $('allMusic').onclick=()=>checkAll(true);
   $('clearMusic').onclick=()=>checkAll(false);
   $('resetMusic').onclick=()=>{$('playOrder').value='shuffle';$('quietGaps').checked=false;checkAll(true)};
   $('saveMusic').onclick=()=>{
     const songs=chosen();
     if(!songs.length)return;
     api.apply(songs,$('playOrder').value,$('quietGaps').checked,$('repeatPiece').value);
     exit();
   };
   draft(s.desk);previewState();sheet.scrollTop=0;
   if(sheet.open)$('playOrder').focus();
 }
 return {open,refresh};
}

