"use strict";
exhibits.push(...[
 {
  "name": "Egg on a leaf",
  "wing": "A Change of Shape",
  "image": [
   ".....##.",
   "..##.###",
   ".#######",
   ".#######",
   ".######.",
   ".#####..",
   ".###....",
   "#......."
  ]
 },
 {
  "name": "Caterpillar",
  "wing": "A Change of Shape",
  "image": [
   ".......#.#",
   "........#.",
   ".......###",
   "..##...###",
   ".####.####",
   ".########.",
   "###..###..",
   "##....#...",
   "##....#...",
   ".........."
  ]
 },
 {
  "name": "Chrysalis",
  "wing": "A Change of Shape",
  "image": [
   "##########",
   "....##....",
   "...####...",
   "..######..",
   "..######..",
   "..######..",
   "...####...",
   "...####...",
   "....##....",
   "....#....."
  ]
 },
 {
  "name": "Luna moth",
  "wing": "A Change of Shape",
  "image": [
   "....##...##....",
   ".##...#.#...##.",
   "#####..#..#####",
   "######.#.######",
   ".#############.",
   "..#####.#####..",
   "...#########...",
   "..###########..",
   ".#####.#.#####.",
   ".####..#..####.",
   "..###.....###..",
   "...##.....##...",
   "...#.......#...",
   "..##.......##..",
   "..#.........#.."
  ]
 },
 {
  "name": "Stag beetle",
  "wing": "A Change of Shape",
  "image": [
   "....#.....#....",
   "...##.....##...",
   "...###...###...",
   "...##.....##...",
   ".#..#######..#.",
   ".#...#####...#.",
   ".##.#######.##.",
   "..###########..",
   "....#######....",
   ".#############.",
   ".#.#########.#.",
   ".#.#########.#.",
   "..###########..",
   "..#..#####..#..",
   ".#...........#."
  ]
 },
 {
  "name": "Moth at a lamp",
  "wing": "A Change of Shape",
  "image": [
   "........####........",
   ".......######.......",
   "........####........",
   "......########......",
   "....############....",
   "..################..",
   ".##################.",
   "..##............##..",
   "..##............##..",
   "..##...#....#...##..",
   "..##..###..###..##..",
   "..##..########..##..",
   "..##...######...##..",
   "..##..########..##..",
   "..##..###..###..##..",
   "..##............##..",
   "..################..",
   "....############....",
   "......########......",
   ".....##########....."
  ]
 },
 {
  "name": "Bellows camera",
  "wing": "At the Light Table",
  "image": [
   "..##......",
   ".####.....",
   "##########",
   "###...####",
   "##.....###",
   "##.....###",
   "###...####",
   "##########",
   ".########.",
   ".........."
  ]
 },
 {
  "name": "Tripod",
  "wing": "At the Light Table",
  "image": [
   "....####....",
   "...######...",
   "....####....",
   ".....##.....",
   "...######...",
   "....####....",
   "..##.##.##..",
   "..##.##.##..",
   "..#..##..#..",
   ".##..##..##.",
   ".#...##...#.",
   "##...##...##"
  ]
 },
 {
  "name": "Glasshouse roof",
  "wing": "At the Light Table",
  "image": [
   ".......#.......",
   ".....#####.....",
   "....#######....",
   "...##..#..##...",
   "..##...#...##..",
   ".##....#....##.",
   "###############",
   "##..#..#..#..##",
   "##..#..#..#..##",
   "###############",
   "##..#..#..#..##",
   "##..#..#..#..##",
   "##..#..#..#..##",
   "###############",
   "###############"
  ]
 },
 {
  "name": "Window winder",
  "wing": "At the Light Table",
  "image": [
   "...............",
   "...#####.......",
   "..#######......",
   ".###...###.....",
   ".##.....##.....",
   ".##..#####.....",
   ".##..#########.",
   ".##..#########.",
   ".###...###..##.",
   "..#######...##.",
   "...#####...####",
   "...........####",
   "...........####",
   "............##.",
   "..............."
  ]
 },
 {
  "name": "Pruning shears",
  "wing": "At the Light Table",
  "image": [
   "..#.........#..",
   "..##.......##..",
   "..###.....###..",
   "...###...###...",
   "....###.###....",
   ".....#####.....",
   "......###......",
   ".....#####.....",
   "..####...####..",
   ".######.######.",
   "##...##.##...##",
   "##...##.##...##",
   "##...##.##...##",
   ".#####...#####.",
   "..###.....###.."
  ]
 },
 {
  "name": "Conservatory at dusk",
  "wing": "At the Light Table",
  "image": [
   "...........##.......",
   "..........####......",
   ".........######.....",
   "........###..###....",
   ".......###....###...",
   "......############..",
   ".....##############.",
   ".....##..##..##..##.",
   "...####..##..##..##.",
   "..#################.",
   ".#######....#######.",
   ".##..###....###..##.",
   ".##..###....###..##.",
   ".##################.",
   ".#######....#######.",
   ".##..###....###..##.",
   ".##..###....###..##.",
   ".##################.",
   "####################",
   "...................."
  ]
 }
]);

function album(selected){
 if(borrowed.active)return borrowed.album();
 const g=galleries.includes(selected)||selected===null?selected:byRoom(currentRoom);
 const won=exhibits.filter((_,i)=>records[i]?.won).length;
 const p=panel("albumPage",home);
 p.innerHTML=`<div class="album"><header><h2>Museum album</h2><small>${won} / ${exhibits.length} RESTORED</small><button id="returnList">‹ Museum</button></header>
 <div id="sheets"></div></div>`;
 $('returnList').onclick=home;
 albumLink(()=>album(g));
 pageTabs(p.firstChild,g,album);
 $('sheets').before(p.querySelector('.sections'));
 $('sheets').classList.toggle('wingAlbum',!!g);
 exhibits.forEach(({name,image},i)=>{
   if((byIndex(i)||null)!==(g||null))return;
   const button=document.createElement('button'),r=records[i];
   const label=document.createElement('span');
   const locked=!available(i);
   button.disabled=locked;
   button.onclick=()=>launchBoard(i,"album");
   if(r?.won){
     const picture=document.createElement('canvas');
     paintExhibit(i,image,picture);
     button.append(picture);
     label.textContent=name;
   }else{
     const size=document.createElement('strong');
     size.innerHTML=icon('grid')+image.length+' × '+image.length;
     button.append(size);
     label.textContent=locked?'At '+(g?.opens||4)+' solves':r?.board?.match(/[.#]/)?'Resume':'Exhibit '+(i+1);
   }
   button.append(label);
   $('sheets').append(button);
 });
}

function pigment(i,x,y,n,rim,inside){
 const u=x/6,v=y/6,d=Math.abs(u-n/2),w=Math.min(u,n-u);
 const ink='#242138',cream='#ffe4a4',jade=['#175048','#29865e','#91cc73','#dfec8d'],
 brass=['#67322a','#b86632','#e8ad53',cream],sky=['#212d54','#335f80','#69b9c2','#bdf0df'],
 rose=['#6f243a','#bb3851','#ff8956','#ffd692'],lilac=['#372454','#78538d','#b180bf','#f8c8de'];
 const shine=!inside(x-2,y-2),shade=!inside(x+2,y+2);
 const tone=p=>rim?p[0]:shine?p[3]:shade?p[0]:p[1+Number((u+v*.45)%4<2.45)];
 const eye=(a,b,r)=>Math.hypot(a,b)<r*.32?cream:Math.hypot(a,b)<r*.72?ink:'#ef9e49';
 switch(i){
   case 20:
     if(Math.hypot(u-5.3,v-2.7)<1.27)return tone(brass);
     return Math.abs(u+v-7.2)<.24?cream:tone(jade);
   case 21:
     if(Math.hypot(u-8.8,v-3)<.62)return eye(u-8.8,v-3,.62);
     return v<2||v>7?ink:tone(u>7?rose:Math.floor(u*1.28)%2?jade:brass);
   case 22:
     if(v<1)return tone(brass);
     return rim?ink:d<.29||Math.abs((v-.5*d)%2)<.21?cream:tone(jade);
   case 23:{
     const r=Math.hypot(d-4.4,v-4.4);
     if(r<1.02)return eye(d-4.4,v-4.4,1.02);
     if(d<.6||v<2||rim)return tone(lilac);
     if(Math.abs(Math.sin(Math.atan2(v-6,d)*8))*d<.26)return '#35845e';
     return tone(jade);
   }
   case 24:
     if(v<5||w<3||d<.18)return rim?ink:'#552938';
     return tone(v<8?jade:sky);
   case 25:
     if(d<6&&v>8&&v<16)return tone(v<12?lilac:rose);
     if(v>5&&v<16&&d<7)return tone(brass);
     return v>4&&v<6?cream:tone(sky);
   case 26:{
     const r=Math.hypot(u-4.5,v-4.5);
     if(r<3.45)return r>3?cream:tone(sky);
     return v<2||v>7?tone(brass):tone(rose);
   }
   case 27:return v<3||v>10?tone(brass):tone(sky);
   case 28:return v<6?tone(sky):v<9?tone(jade):tone(brass);
   case 29:return u>11&&v>9?tone(rose):tone(brass);
   case 30:return v<7?tone(sky):v<8?tone(brass):tone(rose);
   case 31:
     if(v>16)return tone(jade);
     if(v<6)return tone(lilac);
     if(v>8&&Math.floor(u)%4===2&&!rim)return '#ffa854';
     return v>=8&&v<9||v>13&&v<14?tone(brass):tone(sky);
 }

}
