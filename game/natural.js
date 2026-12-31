"use strict";
const naturalHall=(()=>{
const titles=['The amethyst case','The highland ferns','The woodland diorama','The return of the giant'];
const captions=['Amethysts catch the light again','Ferns return beneath the mountain window','A red fox among the birches','Natural History reopens'];
const durations=[12.8,14.3,13.5,20.5];
const details=['Gem case','Ferns','Fox diorama','Tyrannosaurus'];
const plate=['-abandoned','-old','','-reopened'];
const ease=x=>x*x*(3-2*x);
const ramp=(t,a,b)=>ease(Math.min(1,Math.max(0,(t-a)/(b-a))));
function el(parent,tag,cls,content){
 const node=document.createElement(tag);node.className=cls;
 if(content)node.textContent=content;
 parent.append(node);return node;
}
// Coordinates measured on the 1672 x 941 paintings. Feathering varies with the
// distance to adjacent exhibits. No screen capture or runtime pixel reads.
function stencil(node,path,blur){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1672 941" preserveAspectRatio="none"><filter id="f" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="'+blur+'"/></filter><path filter="url(#f)" d="'+path+'" fill="white"/></svg>';
 node.style.maskImage='url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
 node.style.maskSize='100% 100%';
}
const left='M-80 -80H365L370 380 332 625 330 720 508 790 520 1040H-80Z';
const gems='M-20 380L295 402 296 678 176 678 125 682 63 684 -30 699Z';
const windowLight='M-40 -40H1310L1280 335 1275 580 1120 673 1120 980H-40Z';
const plants='M-40 685L60 690 163 675 243 714 275 975H-40Z M338 452H554V663H338Z M218 3H560V220H218Z M725 492H832L814 554 778 584H725Z M1043 489H1134V580H1035Z';
const fox='M1334 337L1710 165V882L1310 793Z';
const bones=[
 'M777 448L832 389 869 353 876 292 895 278 953 308 962 387 992 430 1047 609H750Z',
 'M935 314L1034 337 1251 426 1261 483 1037 473 947 418Z',
 'M695 232L977 180 987 387 873 460 636 470 694 366Z',
 'M470 162H701L700 378 520 409Z'
];
// A layer persists after its cue. Later scenes omit completely occluded plates.
function build(room,step,movie=false,flags=null){
 const stage=el(room,'div','nh-stage'),camera=el(stage,'div','nh-camera');
 const cues=[];
 const layer=(p,mask,soft,from,to,cls='')=>{
   const img=el(camera,'img','nh-art '+cls);
   img.alt='';img.draggable=false;img.src='game/wings/natural'+plate[p]+'.png';
   if(mask)stencil(img,mask,soft);
   if(movie&&to){img.style.opacity='0';cues.push([img,from,to])}
   return img;
 };
 const playing=n=>movie&&step===n;
 if(flags){
   // Each picture set restores only its own region, in fixed painting order.
   const all=flags.every(Boolean);
   if(all&&!movie)layer(3);
   else{
     layer(0);
     const areas=[left,'M292 -10H496V421L567 466V680H335Z','M1287 0H1770V941H1287Z','M493 30H1290V680H552V410Z'];
     for(let i=0;i<4;i++)if(flags[i])layer(1,areas[i],17,3,playing(i+1)?4.6:0);
     if(flags[0])layer(2,gems,4,4.6,playing(1)?6.47:0);
     if(flags[1])layer(2,plants,4,4.5,playing(2)?6.99:0);
     if(flags[2])layer(2,fox,7,4.5,playing(3)?6.58:0);
     if(flags[3]){
       if(playing(4))bones.forEach((shape,i)=>layer(2,shape,4,3.3+i*1.37,4.62+i*1.37));
       layer(2,'M506 238L555 221L625 206L672 219L871 197L1010 270L1264 392V478L1060 465L1040 499L1035 595H777L797 566L820 536L836 499L780 489L740 467H645V398H501Z',5,8.63,playing(4)?9.42:0);
     }
     if(all)layer(3,null,0,durations[step-1]-5.7,durations[step-1]-4);
   }
 }else if(!movie&&step===4)layer(3);
 else{
   if(step<=2||playing(3))layer(0);
   if(step===1||playing(2))layer(1,left,16,2.95,playing(1)?4.6:0);
   if(step===2||playing(3))layer(1,windowLight,23,playing(2)?3.1:0,playing(2)?5.1:0);
   if(step>=3)layer(1,null,0,playing(3)?3.1:0,playing(3)?4.7:0);
   if(playing(1)){
     layer(2,'M69 419H189L187 625 73 656Z',3,4.28,5.45);
     layer(2,'M189 536H274V648H189Z',3,5.05,5.98);
   }
   if(step>=1)layer(2,gems,4,playing(1)?5.66:0,playing(1)?6.47:0);
   if(playing(2))layer(2,'M338 452H554V663H338Z',4,4.35,5.72);
   if(step>=2)layer(2,plants,4,playing(2)?5.34:0,playing(2)?6.99:0);
   if(playing(3))layer(2,'M1350 586L1470 589 1590 603 1672 621 1672 766 1326 753Z',6,4.32,5.47);
   if(step>=3)layer(2,fox,7,playing(3)?5.13:0,playing(3)?6.58:0);
   if(playing(4)){
     bones.forEach((shape,i)=>layer(2,shape,4,3.3+i*1.37,4.62+i*1.37));
     layer(2,null,0,8.63,9.42);
     layer(3,null,0,13.55,15.5);
   }
 }
 const mood=el(camera,'div','nh-sun');
 const motes=el(camera,'div','nh-motes');
 for(let i=1;i<=53;i++){
   const dot=el(motes,'i','');
   dot.style.cssText='left:'+((i*37.77)%100)+'%;top:'+((i*73.89)%95)+'%;animation-delay:-'+((i*7)%19)+'s;animation-duration:'+(9+i%11)+'s;--r:'+(1.5+i%4*.65)+'px';
 }
 if(!movie){if(flags?flags[0]:step>=1)glints(camera);return}
 const halo=el(camera,'div','nh-halo'),spark=glints(camera);
 const glimmer=el(camera,'div','nh-glimmer');
 const j=step-1,d=durations[j];
 const intro=el(stage,'div','nh-intro');
 el(intro,'small','','NATURAL HISTORY    /    '+['I','II','III','IV'][j]);el(intro,'div','',titles[j]);
 const plaque=el(stage,'div','nh-plaque');
 el(plaque,'small','',j===3?'WHITMORE MUSEUM     •     1967':'NATURAL HISTORY     •     RESTORED');
 el(plaque,'div','',flags&&flags.every(Boolean)?captions[3]:flags&&j===3?'The giant returns':captions[j]);
 const lens=el(stage,'div','nh-edge');
 const frames=[
  [[0,1,836,470],[.65,1,836,470],[3.2,2.02,414,518],[7,2.14,392,553],[8.6,2.14,392,553],[11.25,1,836,470]],
  [[0,1,836,470],[.55,1,836,470],[3,1.86,472,551],[6.95,2,446,554],[9.7,1.48,962,393],[12.55,1,836,470]],
  [[0,1,836,470],[.55,1,836,470],[3.2,1.93,1237,502],[7.9,2.32,1309,526],[8.5,2.32,1309,526],[11.7,1,836,470]],
  [[0,1,836,470],[.6,1,836,470],[3.15,1.62,858,523],[5.3,1.68,998,445],[8.4,1.87,750,357],[10.5,2.06,674,326],[13.3,1,836,470],[16,1,836,470],[18,1.038,855,480],[20.5,1,836,470]]
 ][j];
 function frame(t,reduced){
   for(const [node,a,b] of cues)node.style.opacity=ramp(t,a,b);
   const k=frames.findIndex(r=>r[0]>t);
   if(!reduced&&k>0){
     const A=frames[k-1],B=frames[k],mix=ramp(t,A[0],B[0]);
     const [_,z,x,y]=A.map((v,h)=>v+mix*(B[h]-v));
     const tx=Math.max(1920*(1-z),Math.min(0,960-x*z*1920/1672));
     const ty=Math.max(1080*(1-z),Math.min(0,540-y*z*1080/941));
     camera.style.transform='translate3d('+tx+'px,'+ty+'px,0) scale('+z+')';
   }else camera.style.transform='none';
   const phase=(a,b,c,e)=>ramp(t,a,b)*(1-ramp(t,c,e));
   const [x,y]=[[9,59],[27,59],[91,53],[39,33]][j];
   halo.style.left=x+'%';halo.style.top=y+'%';
   halo.style.opacity=reduced?0:(j===3?phase(7,8.4,8.6,10):phase(4.3,5.65,5.8,7.2));
   mood.style.opacity=step===1?.24:.65;
   spark.style.opacity=flags&&!flags[0]?0:j===0?ramp(t,5,6):1;
   glimmer.style.opacity=reduced?0:phase(3,4.2,4.4,5.6);
   glimmer.style.left=(x-13+26*ramp(t,3,5.6))+'%';glimmer.style.top=y+'%';
   if(j===3)glimmer.style.opacity=0;
   intro.style.opacity=phase(0,.4,1.65,2.45);
   plaque.style.opacity=ramp(t,d-3.65,d-2.8);
   lens.style.opacity=reduced?0:phase(0,.9,d-4,d-2);
 }
 frame(0,false);
 return frame;
}
function glints(camera){
 const host=el(camera,'div','nh-glints');
 [[8.3,50.2],[4.5,60.3],[13.6,62.9],[8.9,60.4],[11.3,68.4]].forEach(([x,y],i)=>{
   const star=el(host,'i','');star.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:'+(.44*i)+'s';
 });
 return host;
}
function play(room,j,{ctx,out,music=1,reduced=false,finish,exitText='Return',picture=null,flags=null}){
 const draw=build(room,j+1,true,flags);
 const d=durations[j],length=reduced?6.5:d;
 const panel=el(room,'div','nh-controls');
 const pause=el(panel,'button','nh-pause','Pause');
 const leave=el(panel,'button','nh-skip',exitText==='Return'?'Return':'Skip  ›');
 const progress=el(room,'div','nh-progress');
 const lead=picture?el(room,'div','nh-lead'):null;
 if(lead){
   el(lead,'small','','PICTURE RESTORED');
   picture(el(lead,'canvas',''));
 }
 let time=lead?-1.95:0,previous=null,id,paused=false,ended=false,loading=true;
 const sound=recordedFilm(ctx,out,j+12,length,reduced,music);
 function stop(skipped=true){
   if(ended)return;
   ended=true;cancelAnimationFrame(id);sound(time,'stop');
   document.removeEventListener('visibilitychange',visibility);
   finish(skipped);
 }
 function visibility(){
   previous=null;
   sound(time,paused||document.hidden);
 }
 function toggle(){
   if(loading||ended)return;
   paused=!paused;pause.textContent=paused?'Resume':'Pause';
   room.classList.toggle('nh-paused',paused);visibility();
 }
 pause.onclick=toggle;leave.onclick=()=>stop();
 room.onclick=e=>{if(!e.target.closest('button'))stop()};
 document.addEventListener('visibilitychange',visibility);
 const motion=t=>!reduced?t:t<1.6?0:t<2.8?(t-1.6)/1.2*(d-4):d-4+(t-2.8)*4/(length-2.8);
 function tick(now){
   if(ended)return;
   if(!paused&&!document.hidden){
     if(previous!==null)time+=Math.min(.125,(now-previous)/1000);
     if(time>=length){stop(false);return}
     if(lead&&time<0)lead.style.opacity=1-ramp(time,-.6,0);
     if(lead&&time>=0&&lead.isConnected)lead.remove();
     draw(motion(Math.max(0,time)),reduced);
     sound(time);
     progress.style.transform='scaleX('+Math.max(0,time)/length+')';
     if(time>length-2.8&&leave.textContent!==exitText)leave.textContent=exitText;
   }
   previous=now;id=requestAnimationFrame(tick);
 }
 pause.disabled=true;
 Promise.allSettled([...room.querySelectorAll('img')].map(img=>img.decode())).then(()=>{
   if(ended)return;
   loading=false;pause.disabled=false;
   room.classList.add('nh-ready');
   id=requestAnimationFrame(tick);
 });
 return {end:stop,toggle};
}
return {build,play,titles,durations,details};
})();
