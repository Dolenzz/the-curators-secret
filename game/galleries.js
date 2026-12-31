"use strict";
// Bounds are in percent of the room painting. Reveal polygons are traced on the 1672 x 941 originals.
const galleries=[
 {id:'natural',name:'Natural History',opens:12,
  sets:['Minerals','High country','Forest tracks','Deep time'],
  works:['Gem case','Ferns','Fox diorama','Tyrannosaurus'],
  spots:[[1,40,18,37],[20,45,13,24],[79,27,21,51],[35,19,39,48]],
  zones:[]},
 {id:'marine',name:'Maritime Hall',opens:24,
  sets:['Navigation','Coral gardens','Under sail','Ocean giants'],
  works:['Chart table','Coral reef','Tall ship','Humpback whale'],
  spots:[[0,43,27,43],[81,36,19,43],[35,40,31,31],[24,9,54,28]],
  zones:['0,337 287,307 317,675 582,684 582,941 0,941','1346,330 1672,198 1672,941 1346,941','586,498 706,351 735,322 773,322 790,375 830,322 855,325 890,364 942,351 972,395 1030,560 1030,601 599,601']},
 {id:'archive',name:'Archives',opens:36,
  sets:['The writing desk','Bookbindery','Lamplight','Stargazing'],
  works:['Reading desk','Globe','Pendant lamps','Telescope'],
  spots:[[0,54,39,32],[71,45,24,41],[12,11,24,29],[41,12,24,62]],
  zones:['0,450 361,443 387,548 664,558 666,722 565,941 0,941','1160,396 1672,390 1672,941 1340,941 1200,823 1160,738','0,0 648,0 650,403 0,408']}
];
const stages=[4,10,16,24];
galleries.forEach((g,i)=>{
 g.start=32+24*i;g.first=6+4*i;
 roomNames[g.id]=g.name;collections.push(...g.sets);
});
const byRoom=id=>galleries.find(g=>g.id===id);
const byIndex=i=>galleries[Math.floor((i-32)/24)];
const byShelf=s=>galleries[Math.floor((s-6)/4)];
const roomCount=g=>exhibits.slice(g.start,g.start+24).filter((_,i)=>records[g.start+i]?.won).length;
const available=i=>borrowed.active?borrowed.available(i):puzzleMode||i<8||wins()>=(byIndex(i)?.opens??4);
function statusFor(g){
 if(!g)return progressText();
 if(borrowed.active){
   const j=setFlags(g).indexOf(false);
   if(j<0)return 'All 24 pictures restored';
   const left=6-setCount(g,j);
   return g.works[j]+' · '+left+(left===1?' puzzle':' puzzles')+' until the next discovery';
 }
 if(puzzleMode)return roomCount(g)+' / 24 pictures　·　'+g.works.filter((_,j)=>setCount(g,j)===6).length+' / 4 restored';
 const n=roomCount(g),step=stages.findIndex(v=>v>n);
 if(step<0)return 'All 24 pictures restored';
 const left=stages[step]-n;
 return left+' '+(left===1?'solve':'solves')+' here until '+g.works[step];
}
function pageTabs(host,active,select){
 const tabs=document.createElement('div');tabs.className='sections';host.append(tabs);
 [null,...galleries].forEach(g=>{
   const b=button(tabs,g?g.name:'Hall & Conservatory',()=>select(g),'tab-'+(g?.id||'hall'));
   b.setAttribute('aria-pressed',active===g||(!active&&!g));
 });
}
function galleryScene(g,step=stages.filter(n=>roomCount(g)>=n).length){
 if((puzzleMode||borrowed.active)&&g.id!=='natural')return independentScene(g);
 feature('<div class="wingScene"></div>');
 const room=$('feature').firstChild;
 if(g.id==='natural'){
   if(borrowed.active)step=setFlags(g).filter(Boolean).length;
   room.classList.add('nh-room');naturalHall.build(room,step,false,puzzleMode?setFlags(g):null);return room;
 }
 const layer=(src,zone)=>{
   const img=new Image();img.src='game/wings/'+g.id+src+'.png';img.alt='';
   if(zone&&g.id==='marine'&&zone===g.zones[2]){
     // Fade the evening sky around the rigging while keeping the whale out of the reveal.
     const mask='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1672 941" preserveAspectRatio="none"><filter id="soft"><feGaussianBlur stdDeviation="4"/></filter><polygon fill="white" filter="url(#soft)" points="'+zone+'"/></svg>';
     img.style.maskImage='url("data:image/svg+xml,'+encodeURIComponent(mask)+'")';
     img.style.maskSize='100% 100%';
   }else if(zone)img.style.clipPath='polygon('+zone.split(' ').map(pair=>{
     const [x,y]=pair.split(',');return x/1672*100+'% '+y/941*100+'%';
   }).join(',')+')';
   room.append(img);return img;
 };
 layer('-old');
 for(let j=0;j<step;j++){
   if(g.id==='archive'&&j===2){
     const group=document.createElement('div');
     group.append(layer('',g.zones[j]),layer('','1100,0 1672,0 1672,405 1100,405'));
     room.append(group);
   }else layer('',g.zones[j]);
 }
 return room;
}
function galleryReveal(g,j,automatic,back){
 if(activeShow)return;
 readySound();
 if(g.id==='natural'){
   feature('<div class="wingScene nh-room nh-film"></div>');
   const room=$('feature').firstChild;
   activeShow=naturalHall.play(room,j,{
     flags:puzzleMode?setFlags(g):null,
     ctx:muted?null:audioCtx,out:!muted&&audioCtx?soundscape.group('film'):null,music:soundscape.filmMusic(),reduced:reduced.matches,
     picture:automatic?canvas=>paintExhibit(index,exhibits[index].image,canvas):null,
     exitText:automatic?(borrowed.active?'Discovery':'View picture'):'Return',
     finish:()=>{
       activeShow=null;
       if(automatic&&borrowed.active)return borrowed.discover(borrowed.galleryId(g,j));
       if(automatic)reveal();else if(back)back();else restorationList(g);
     }
   });
   return;
 }
 if(puzzleMode||borrowed.active)return independentFilm(g,j,automatic,back);
 // Earlier saves can still use the short, single-image reveal.
 const room=galleryScene(g,j+1),art=room.lastChild;
 const length=reduced.matches?2.1:4.1;
 const sound=recordedFilm(audioCtx,!muted&&audioCtx?soundscape.group('film'):null,
   borrowed.galleryId(g,j),length,true,soundscape.filmMusic());
 let frame;
 art.style.opacity='0';
 const bar=document.createElement('div');bar.className='ribbon';
 bar.innerHTML='<div><small>'+g.name.toUpperCase()+'　·　'+stages[j]+' / 24</small>'+g.works[j]+' restored</div><button>'+(automatic?'View picture':'Return')+'</button>';
 room.classList.add('showing');room.append(bar);
 const end=()=>{
   if(activeShow?.end!==end)return;
   clearTimeout(activeShow.timer);cancelAnimationFrame(frame);sound(0,'stop');activeShow=null;
   if(automatic)reveal();else restorationList(g);
 };
 activeShow={end};bar.querySelector('button').onclick=end;
 Promise.all([...room.querySelectorAll('img')].map(img=>img.decode())).catch(()=>{}).then(()=>{
   if(activeShow?.end!==end)return;
   activeShow.timer=setTimeout(()=>{
     art.style.transition=reduced.matches?'none':'opacity 1.5s ease-in-out';art.style.opacity='1';
   },reduced.matches?0:500);
   const start=performance.now();
   function tick(now){
     const t=(now-start)/1000;
     if(t>=length)return end();
     sound(t,document.hidden);frame=requestAnimationFrame(tick);
   }
   frame=requestAnimationFrame(tick);
 });
}
