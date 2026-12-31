"use strict";
// Order is independent of solve order. Save the exhibit ID, never its position.
const bookOrder=[-1,1,0,2,3,6,7,4,5];
const bookTitles=['The view from the gate','By return of post','One live exhibit','The last turn of the day'];
const bookTitle=j=>j>=4?gardenNotes[j-4].title:j===-1?'The brass step':bookTitles[j];
const bookEntries=()=>bookOrder.filter(j=>j===-1||unlocked(j));
const findCopy=[
 ['A strip of green leather catches the light behind the shutters. There’s a name in gold on the cover.','Open the album'],
 ['Your first letter as curator. Through the thin paper you can just make out a familiar signature.','Open the letter'],
 ['Something slips out from beneath the velvet. Someone has written on the back in pencil.','Turn over the ticket'],
 ['As the planets turn, a tiny ship appears in a slot. Beneath it, letters are cut into the brass.','Take a rubbing']
];
function relic(j){
 if(j>=4)return gardenRelic(j);
 const mark='<span class="seal">W</span>';
 const pieces=[
 '<div class="albumCover"><small>WRENWATER</small>'+hallEnamel(0)+'<i>Ruth Whitmore</i></div>',
 '<div class="envelope"><span></span>'+mark+'<i>To the Curator</i></div>',
 '<div class="stub"><small>WHITMORE　◆　1935</small>'+hallEnamel(2)+'<b>ADMIT ONE EXHIBIT</b><i>Travelling Museum</i></div>',
 '<div class="brassPlate"><small>✦　　　✧　　　✦</small>'+hallEnamel(7)+'<i>The Evening Star</i></div>'
 ];
 return '<div class="relic" aria-hidden="true">'+(j===-1?'<div class="brassPlate stepPlate"><small>WHITMORE MUSEUM</small>'+mark+'<i>One penny</i></div>':pieces[j])+'</div>';
}
function paperSound(){
 readySound();if(!audioCtx||muted)return;
 noise(.22,2600,.115,.21);noise(.38,1100,.10,.35);
}
function findSound(){paperSound()}
function discovery(j,done,replay=false){
 if(borrowed.active)return borrowed.discover(j);
 if(j<4)hallScene();else gardenScene();
 const later=()=>choose(false);
 const p=$('panel');p.className='newDiscovery';p.hidden=false;backAction=later;
 const [tease,action]=j>=4?gardenNotes[j-4].prompt:findCopy[j];
 p.innerHTML='<article role="dialog" aria-labelledby="discoveryTitle"><small>✦　 '+(hallRead(j)?'FROM THE FIELD JOURNAL':'A NEW DISCOVERY')+'　 ✦</small><h2 id="discoveryTitle">'+finds[j]+'</h2>'+relic(j)+'<p>'+tease+'</p><footer></footer></article>';
 const f=p.querySelector('footer');
 button(f,action,()=>choose(true),'openFind');
 button(f,hallRead(j)?'Put away':'Read later',later,'deferFind');
 findSound(j);
 const rustle=setTimeout(paperSound,610);
 function choose(read){
   clearTimeout(rustle);
   if(!replay){delete records.pendingFind;persist()}
   if(read)hallPage(j,done);else done();
 }
}
function storySoFar(){
 const parts=['Beatrice and I are reopening the museum where my great-uncle Edmund was curator until he vanished thirty years ago.'];
 const post=hallRead(1),water=hallRead(0);
 if(post)parts.push('Class Four at Upper Wren School sent an old invitation with Edmund’s signature printed on it.');
 else if(records.letterOpened)parts.push('A letter from Upper Wren School bears Edmund’s signature and a postmark just three days old. I must ring the school.');
 if(water)parts.push('Grandmother’s photographs show Wrenwater before the flood. It’s under the reservoir now.');
 if(hallRead(2))parts.push('Children chose what went into Edmund’s travelling museum.');
 if(hallRead(3))parts.push('On Sundays Edmund turned the ship for Elsie while her father was at sea.');
 if(post)parts.push(hallRead(5)?'A lantern can put Wrenwater on the wall the children asked for.':water?'How can the children bring us a village that’s underwater?':'The children want to bring us Wrenwater for one evening.');
 else if(parts.length===1)parts.push('My grandmother Ruth left me the museum. I’m its new curator. Today we found my little brass step. Edmund kept my complaint about the height of the bird cabinet all these years.');
 return parts.map(s=>'<p>'+s+'</p>').join('');
}
function hallFinds(){if(borrowed.active)return borrowed.open();fieldBook(home)}
function hallPage(j,back){if(unlocked(j))fieldBook(back,j)}
function fieldBook(close,start=null){
 const ids=bookEntries(),p=panel('findPage',exit);
 let current=start,leaf=0;
 const extended=ids.some(j=>j>=4);
 let gardenTab=extended&&(start!==null?start>=4:currentRoom==='garden'||(!ids.some(j=>j>=0&&j<4&&!hallRead(j))&&ids.some(j=>j>=4&&!hallRead(j))));
 function exit(){if(current!==null&&start===null)contents();else close()}
 function spread(body,dir){
   paperSound();
   p.innerHTML='<div id="fieldBook"><div class="findBook">'+body+'</div><nav aria-label="Journal navigation"></nav></div>';
   if(dir&&!reduced.matches){
     const side=p.querySelector(dir>0?'article:last-child':'article:first-child');
     side.animate([{transform:'perspective(1350px) rotateY('+(dir*21)+'deg)',filter:'brightness(.8)'},{transform:'none',filter:'brightness(1)'}],{duration:330,easing:'ease-out'});
   }
   return p.querySelector('nav');
 }
 function contents(){
   const prev=current;current=null;
   const bar=spread('<article class="recap"><small>WHITMORE MUSEUM　 ·　 OCTOBER 1967</small><h2>The story so far</h2><div class="hand">'+(gardenTab?gardenRecap():storySoFar())+'</div></article><article class="directory"><small>FIELD JOURNAL　 /　 '+(gardenTab?'CONSERVATORY':'GRAND HALL')+'</small><h2>Contents</h2><div id="bookList"></div></article>',prev===null?0:-1);
   if(extended){
     const tabs=document.createElement('div');tabs.className='bookRooms';
     $('bookList').before(tabs);
     for(const [k,name] of ['Grand Hall','Conservatory'].entries()){
       const unread=ids.filter(j=>j>=0&&(j>=4)===!!k&&!hallRead(j)).length;
       const b=button(tabs,name+(unread?'　◆ '+unread:''),()=>{gardenTab=!!k;contents()},'chapter'+k);
       b.setAttribute('aria-pressed',gardenTab===!!k);
     }
   }
   const visible=ids.filter(j=>(j>=4)===gardenTab);
   for(const j of visible){
     const unread=j!==-1&&!hallRead(j);
     const sub=j===-1?'Opening recollection':finds[j];
     const label=unread?(j===1&&records.letterOpened?'Started':'New'):'';
     button($('bookList'),relic(j)+'<span>'+bookTitle(j)+'<em>'+sub+'</em></span>'+(unread?'<b>'+label+'</b>':''),()=>read(j,0,1),'find'+j,'bookRow');
   }
   const count=visible.length-(gardenTab?0:1);
   if(count<4)$('bookList').insertAdjacentHTML('beforeend','<p class="bookHint">Restore '+(count?'another exhibit':'an exhibit')+(gardenTab?' in the Conservatory':' in the Grand Hall')+' to find more.</p>');
   const place=records.bookPlace;
   if(place&&ids.includes(place.id)){
     button(bar,'Resume　·　'+(place.id===1&&place.leaf?'The second invitation':bookTitle(place.id)),()=>read(place.id,place.leaf,1),'resumeBook');
   }
   button(bar,'Close journal',close,'closeBooklet');
 }
 function read(j,k,dir){
   const at=ids.indexOf(j);if(at<0)return contents();
   current=j;gardenTab=j>=4;leaf=j===1&&k===1?1:0;
   const [title,caption,piece,body]=j===-1?
    ['The brass step','A childhood complaint, still in my own hand',relic(-1)+'<div class="scribble">'+brassInscription+'</div>',openingText('<p></p>')]:
    j>=4?gardenPage(j):hallWritings(j)[leaf];
   const letter=j===1&&!leaf;
   if(letter)records.letterOpened=true;
   else if(j!==-1)(records.hallRead??={})[findKey(j)]=true;
   records.bookPlace={id:j,leaf};persist();
   const bar=spread('<article><small>WHITMORE　 /　 '+(j===-1?'GRAND HALL':titleOf(j).toUpperCase())+'</small><div class="keepsake">'+piece+'</div><em>'+caption+'</em></article><article class="prose'+(j===-1?' introPage':'')+'"><small>FIELD JOURNAL　 ·　 OCTOBER 1967'+(j===1?'　 /　 '+(leaf+1)+' OF 2':'')+'</small><h2>'+title+'</h2><div>'+body+'</div></article>',dir);
   const prior=ids[at-1],next=ids[at+1];
   button(bar,leaf?'‹ Previous page':'‹ Previous entry',()=>leaf?read(j,0,-1):read(prior,prior===1&&hallRead(1)?1:0,-1),'pageBack').disabled=!at;
   button(bar,'Contents　·　'+(at+1)+' of '+ids.length,contents,'contents');
   if(letter)button(bar,'Call the school　›',()=>read(j,1,1),'pageNext');
   else button(bar,'Next entry　›',()=>read(next,0,1),'pageNext').disabled=next===undefined;
   button(bar,'Close journal',close,'closeBooklet');
 }
 if(start===null)contents();else read(start,0,0);
}
