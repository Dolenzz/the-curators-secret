"use strict";
const fresh=[
 {
  "name": "Bud",
  "wing": "Under Glass",
  "image": [
   "..##.",
   ".###.",
   "..##.",
   "###..",
   "..#.."
  ]
 },
 {
  "name": "Watering can",
  "wing": "Under Glass",
  "image": [
   "...###..",
   "..#...#.",
   "#.#####.",
   "##.#####",
   ".#####.#",
   "..######",
   "..####..",
   "..####.."
  ]
 },
 {
  "name": "Fiddlehead fern",
  "wing": "Under Glass",
  "image": [
   "...####...",
   "..######..",
   ".##....##.",
   ".##.##.##.",
   ".##..####.",
   "..##..##..",
   "...##...##",
   "....##.###",
   "....####..",
   ".....#...."
  ]
 },
 {
  "name": "Garden trowel",
  "wing": "Under Glass",
  "image": [
   "........###.",
   ".......##.##",
   ".......#####",
   "........###.",
   ".......##...",
   ".####.##....",
   ".######.....",
   ".######.....",
   ".#####......",
   "######......",
   "####........",
   "##.........."
  ]
 },
 {
  "name": "Hanging basket",
  "wing": "Under Glass",
  "image": [
   ".......#.......",
   "......###......",
   "....##.#.##....",
   "....#..#..#....",
   "...#..###..#...",
   "..#..#####..#..",
   ".#.###.#.###.#.",
   ".#####.#.#####.",
   "##.#########.##",
   "#.###########.#",
   "..###########..",
   "...#########...",
   "....#######....",
   ".....#####.....",
   "..............."
  ]
 },
 {
  "name": "Lattice door",
  "wing": "Under Glass",
  "image": [
   ".......######.......",
   ".....##########.....",
   "....###..##..###....",
   "...##....##....##...",
   "..##.....##.....##..",
   "..################..",
   "..################..",
   "..##.....##.....##..",
   "..##.....##.....##..",
   "..##.....##.....##..",
   "..################..",
   "..################..",
   "..##.....##..##.##..",
   "..##.....##.....##..",
   "..################..",
   "..################..",
   "..################..",
   "..################..",
   "..################..",
   ".##################."
  ]
 },
 {
  "name": "Bee",
  "wing": "The Pollinators",
  "image": [
   ".##..",
   "#.##.",
   "#####",
   ".####",
   "..##."
  ]
 },
 {
  "name": "Honeysuckle",
  "wing": "The Pollinators",
  "image": [
   "....####",
   "...#####",
   "..###...",
   "..#..##.",
   "..#####.",
   "..#.....",
   "###.....",
   "..#....."
  ]
 },
 {
  "name": "Hummingbird",
  "wing": "The Pollinators",
  "image": [
   "##........",
   "###.......",
   ".###......",
   ".####.##..",
   "..########",
   "...####...",
   "...###....",
   "..###.....",
   ".##.......",
   "##........"
  ]
 },
 {
  "name": "Wild rose",
  "wing": "The Pollinators",
  "image": [
   "....####....",
   "...######...",
   ".##########.",
   "###########.",
   ".####..####.",
   "..########..",
   ".##########.",
   ".####.#####.",
   "..##..#.##..",
   "....####..##",
   ".....#######",
   "......#....."
  ]
 },
 {
  "name": "Bee on lavender",
  "wing": "The Pollinators",
  "image": [
   "..###..........",
   ".#####..###....",
   ".#####.####....",
   "..#########....",
   "..##########...",
   ".###########...",
   "..#########..##",
   "....####....###",
   "...........###.",
   "..........###..",
   ".......##.##...",
   "........###....",
   "........##.....",
   "........#......",
   ".......#......."
  ]
 },
 {
  "name": "Orchid mantis",
  "wing": "The Pollinators",
  "image": [
   "....#..........#....",
   ".....##......##.....",
   "......#......#......",
   ".....##########.....",
   "....############....",
   ".....##########.....",
   ".......######.......",
   ".........##.........",
   "..####...##...####..",
   ".######..##..######.",
   ".##..##########..##.",
   "..##..########..##..",
   "...#....####....#...",
   "........####........",
   "......########......",
   ".....###.##.###.....",
   "...####..##..####...",
   "...###...##...###...",
   "..##.....##.....##..",
   ".##..............##."
  ]
 }
];
exhibits.push(...fresh);
const shelf=i=>i<8?Math.floor(i/4):i<32?gardenShelf(i):2+Math.floor((i-8)/6);
const storyKey=saveKey('whitmore.platform.1');
let story={stage:0,intro:false,answers:['','',''],doc:0,hints:0};
try{Object.assign(story,JSON.parse(localStorage.getItem(storyKey)))}catch{}
function remember(){
 try{localStorage.setItem(storyKey,JSON.stringify(story))}
 catch{persistent=false;$('feature').insertAdjacentHTML('beforeend','<p class="warning">Progress is temporary in this browser.</p>')}
}
function feature(markup){
 screen('feature');$('feature').innerHTML=markup;
}
const brassInscription='I HAVE PAID A WHOLE PENNY AND I CAN ONLY SEE THE BOTTOMS OF THE BIRDS.';
const openingText=quote=>`Your great-uncle Edmund vanished thirty years ago. His sister Ruth, your grandmother, kept Whitmore Museum safe through all the years it stood empty.
 <p>Ruth has left you the museum. Last week the trustees appointed you its new curator.</p>
 Beatrice Holloway, who worked here with Edmund, is kneeling beside the bird cabinet with a screwdriver between her teeth.
 <p>“Would you hold this end?”</p>
 She turns over a little brass step. You recognise the handwriting underneath. You were six.
 ${quote}
 “I thought Uncle Edmund threw that away.”<p>“He took it to a meeting of the trustees.”</p>
 The feet settle into four pale marks on the tiles. “There. Shall we start at the desk or let some light in through the roof?”`;
function memory(){
 feature(`<div class="recall"><article><small>OCTOBER 1967　 ·　 WHITMORE MUSEUM</small>
 <h2>The brass step</h2>
 ${openingText('<blockquote>'+brassInscription+'</blockquote>')}
 <button id="begin">Enter the hall</button></article></div>`);
 $('begin').onclick=()=>{story.intro=true;remember();enterHall()};
}
const projects=['Glazing','Light table','Lily pond','Orchid garden'];
function garden(){roomView('garden')}
function gardenScene(){
 feature(`<div class="garden"><div class="glassArt">${projects.map((_,i)=>'<div id="zone'+i+'"></div>').join('')}<div id="all"></div></div></div>`);
 const done=projects.filter((_,i)=>unlocked(i+4)).length;
 projects.forEach((_,i)=>$('zone'+i).classList.toggle('lit',unlocked(i+4)));
 $('all').classList.toggle('lit',done===4);
 for(let i=8;i<12;i++){
   const group=document.createElement('div');group.id='flight'+i;group.className='flight';
   group.hidden=!unlocked(i);
   const [x,y]=flightCentres[i-8];
   for(let j=0;j<3;j++){
     const left=x*100+[-8,-1,6][j],top=y*100+[1,-10,3][j];
     group.insertAdjacentHTML('beforeend',gardenWings(i-8,left,top,j));
   }
   $('all').parentElement.parentElement.append(group);
 }
}
const archive=[
 ['Glass plate','Platform 2 · 6:10 p.m.',`<button id="magnify" aria-label="Enlarge the plate"><img src="game/glass/plate.png" alt="Six travellers, plus two people reflected in the carriage window"></button>Click to enlarge.`],
 ['Press cutting','The Evening Chronicle',`<div class="cut"></div>“Survey party returns.” Credit to the expedition photographic department. The print ends at the reporter’s shoulder.`],
 ['Security slip','Platform 2 · 6 to 6:30','Three passes issued. Holloway, Ashford and Ellis each wore one. Triangle, circle and square. No exchanges.<p>Ellis wore the round one. The financier kept the four-sided one. Both figures in the glass wore passes.</p>'],
 ['Field book','On the platform','Left to right in the picture — Reed, Finch, Edmund, Margaret Bell, Blackwood and Mercer.<p>Henry Ashford financed the expedition but stayed behind. Beatrice Holloway was assistant registrar. Ellis was porter.</p>Margaret lent her camera so she could stand beside Edmund.'],
 ['Envelope','Original dispatch label','The quay address on No. 24 matches the private receiving stamp of Henry Ashford. The station deposit could only be released to the next curator. That is why the clerk waited so long.<p>Edmund’s note asks Margaret to switch the labels.</p>'],
 ['Deposition','Margaret Bell · 15 October','“I moved the two labels while the porter went for string. It was the one thing I knew I could do without scratching the glass.”']
];
const rounds=[
 {title:'I　Behind the camera',body:'Edmund counted six people on the platform. Compare the negative with the newspaper print.',
 fields:[['Camera operator','Bell','Holloway','Ellis','Ashford'],['Case holder','Blackwood','Ellis','Ashford','Holloway'],['Missing in print','Central pair','Carriage glass','Reporter']],
 answer:['Holloway','Ashford','Carriage glass'],
 hints:['Find Margaret in the line-up first.','The triangle holds the shutter bulb. Match both badges with the security slip.','Ellis has the circle and Ashford the square. The triangle belongs to the remaining pass holder.'],
 why:'Margaret stood with Edmund. Ellis wore a circle. Ashford’s square is beside the closed case. Only Holloway could have worn the triangle at the shutter. The press cut omitted the window.'},
 {title:'II　The original address',body:'Two papers fall from the mount. Whose office would have received the negative before the labels changed?',
 fields:[['Original recipient','Museum','Ashford','Railway'],['Moved the labels','Porter','Edmund','Bell'],['The plate proves…','A theft','Case contents','Who held it']],
 answer:['Ashford','Bell','Who held it'],
 hints:['Compare the envelope with the earlier delivery instructions.','One person requested the switch. Another carried it out.','Bell describes moving the labels. The case is closed. What can the camera actually show?'],
 why:'The quay stamp belongs to Ashford. Edmund asked for the switch and Margaret made it. The plate places the handle in Ashford’s hand. It cannot show what was inside or prove a theft.'}
];
function inspectPlate(){
 feature(`<div id="zoom"><img src="game/glass/plate.png" alt="The platform exposure"><div>At right, the reflected triangle badge holds a bulb connected to the tripod camera. The square badge grips the closed two-bar case. Six people stand outside the reflection.</div><button id="returnPlate">Return to journal</button></div>`);
 $('returnPlate').onclick=caseTwo;
}
function caseTwo(){
 const s=story,r=rounds[s.stage];
 feature(`<div class="binding"><article><small>14 OCTOBER 1937　 ·　 PLATFORM 2</small><h2>Evidence</h2>
 <div class="g-files"></div><div class="g-paperSlip"><h3 class="g-docTitle"></h3><div class="g-documentBody"></div></div>
 <button class="g-searchHall">‹　Casebook</button></article>
 <article class="g-rightPage"><small>CASE 02　 ·　 WHITMORE</small><h2>The Seventh Place</h2>
 <div class="g-caseBody"></div><div class="g-journalFooter"><label>Assistance <select class="g-assistance"><option>Story</option><option>Detective</option><option>Master Detective</option></select></label>
 <button class="g-plateView">View plate</button></div></article></div>`);
 const q=name=>$('feature').querySelector('.g-'+name);
 const body=q('caseBody');
 function selectFile(i){
   s.doc=i;
   const [,name,copy]=archive[i];
   q('docTitle').textContent=name;q('documentBody').innerHTML=copy;
   if($('magnify'))$('magnify').onclick=inspectPlate;
   [...q('files').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
   remember();
 }
 archive.slice(0,s.stage?6:4).forEach(([label],i)=>{
   const b=document.createElement('button');b.textContent=label;b.onclick=()=>selectFile(i);q('files').append(b);
 });
 selectFile(s.doc);
 q('plateView').onclick=inspectPlate;q('searchHall').onclick=casebook;
 q('assistance').selectedIndex=s.mode??investigation.mode;
 q('assistance').onchange=e=>{s.mode=e.target.selectedIndex;remember();caseTwo()};
 if(!s.started){
   body.innerHTML=`<h3>The light table</h3>Beatrice slides a drawer of blue wings out of the way. “Butterflies first. You have to be particular about what you leave in the sun.”<p>The glass negative from the station fits exactly.</p><p>“Look at the reflection in the carriage window,” Edmund wrote. “I counted six of us on the platform. Who took the photograph?”</p><button id="develop">Study the photograph</button>`;
   $('develop').onclick=()=>{s.started=true;remember();inspectPlate()};return;
 }
 if(!r){
   body.innerHTML=`<h3>Case closed</h3><p>“You were there.”</p>Beatrice reaches for a pencil. “You’ll find me in the inquiry under ‘a girl helped with the stand’.”<p>You write <em>Photograph by Beatrice Holloway.</em></p>She hesitates, then adds <em>Camera lent by Margaret Bell.</em><p>Two raised bars cross the case. Beatrice reaches for the field inventory.</p><button id="reviewTwo">Review deductions</button>`;
   $('reviewTwo').onclick=()=>{body.innerHTML=rounds.map(r=>'<p>'+r.why+'</p>').join('')+'<button id="ending">Read ending</button>';$('ending').onclick=caseTwo};return;
 }
 body.innerHTML='<h3>'+r.title+'</h3><p>'+r.body+'</p><div id="fields"></div><div class="choices"><button id="verify">Check answers</button><button id="tip">Hint</button></div><div id="advice" role="status"></div><div class="choices" id="disclose"><button class="secondary" id="showAnswer">Reveal solution…</button></div>';
 r.fields.forEach(([name,...options],i)=>{
   const label=document.createElement('label'),sel=document.createElement('select');
   label.textContent=name;sel.add(new Option('Choose…',''));
   options.forEach(v=>sel.add(new Option(v,v)));sel.value=s.answers[i];
   sel.onchange=()=>{s.answers[i]=sel.value;remember()};
   label.append(sel);$('fields').append(label);
 });
 const mode=q('assistance').selectedIndex,level=Math.max(s.hints,mode===0?1:0);
 $('advice').textContent=level?r.hints[level-1]:'All three answers are checked together.';
 $('tip').textContent=level===3?'All hints shown':level?'Next hint':'Hint';$('tip').disabled=level===3;
 $('tip').onclick=()=>{s.hints=level+1;remember();caseTwo()};
 function finish(){
   s.stage++;s.hints=0;s.answers=['','',''];s.doc=s.stage===1?4:0;remember();
   body.innerHTML='<h3>What the records tell us</h3><p>'+r.why+'</p><button id="continueTwo">Continue</button>';
   $('continueTwo').onclick=caseTwo;
 }
 $('verify').onclick=()=>{
   const bad=r.answer.findIndex((a,i)=>a!==s.answers[i]);
   if(bad===-1)return finish();
   $('advice').textContent=s.answers.includes('')?'Choose all three answers.':mode===0?'Look again at '+r.fields[bad][0]+'. '+r.hints[0]:mode===1?'Check your choices against the '+(s.stage?'deposition.':'security slip.'):'The reconstruction is incomplete.';
 };
 $('showAnswer').onclick=()=>{
   $('disclose').innerHTML='<button id="accept">Reveal this part</button><button id="decline">Keep solving</button>';
   $('accept').onclick=finish;$('decline').onclick=caseTwo;
 };
}
