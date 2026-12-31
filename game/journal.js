"use strict";
// Keep the case in a separate save so older puzzle tabs cannot overwrite it.
const caseKey=saveKey('whitmore.afterHours.1');
const investigation={found:[],stage:0,mode:1,page:-1,answers:['','',''],hints:0};
let caseSaved=true;
try{Object.assign(investigation,JSON.parse(localStorage.getItem(caseKey)))}catch{caseSaved=false}
function storeCase(){
  try{localStorage.setItem(caseKey,JSON.stringify(investigation))}catch{caseSaved=false}
  $('savemsg').textContent=caseSaved?'':'Journal saving unavailable. Keep this tab open.';
}
const documents=[
  ['Reception','Key register',18,63,'Watchman’s register',
   'Each visitor took one key at the time shown. I used the station clock. All times are p.m.'+
   '<table><tr><td>9:05</td><td>Samuel Reed</td></tr><tr><td>9:15</td><td>Margaret Bell</td></tr><tr><td>9:25</td><td>Edmund Whitmore</td></tr></table>These were the only keys issued tonight.'],
  ['Upper landing','Repair ticket',50,21,'Clockmaker’s ticket',
   'At eight this evening the darkroom clock read ten past eight. It stayed exactly ten minutes fast all night.<p>The station clock was correct. I adjusted the darkroom clock at dawn.</p>'],
  ['Orrery','Carbon copy',50,53,'Receipt for one glass negative',
   'The sole negative of the last expedition photograph went to the visitor collecting a key at this exact minute.<p><strong>Darkroom clock · 9:25 p.m.</strong></p><p>The visitor locked it in the drawer opened by that key.</p>'],
  ['Display case','Key card',84,59,'Three keys on a velvet pad',
   'I issued the brass, ivory and iron keys once each. The brass key went out before both others. The ivory key went out after the iron one.<p>Each key opens only its matching drawer.</p>'],
  ['','Packing list',0,0,'Night porter’s packing list',
   'Each drawer’s contents went into a different parcel. Brass went into the lightest. The iron parcel weighed more than the ivory one.'+
   '<table><tr><td>No. 16</td><td>5 kg</td><td>Hotel</td></tr><tr><td>No. 24</td><td>8 kg</td><td>Quay</td></tr><tr><td>No. 31</td><td>2 kg</td><td>Station</td></tr></table>Destinations shown before dispatch.'],
  ['','Dispatch note',0,0,'A note from the courier',
   'Someone had switched the address labels on the heaviest and lightest parcels after packing. The middle parcel was untouched.<p>I delivered all three to the addresses on the new labels. The parcel numbers stayed on the boxes.</p>']
];
const parts=[
  {title:'I　The missing negative',intro:'A photograph vanished the night Edmund disappeared. Trace the handover using the four records from that evening.',
   fields:[['Actual time','9:05 p.m.','9:15 p.m.','9:25 p.m.'],['Who took it?','Margaret Bell','Samuel Reed','Edmund Whitmore'],['Which key?','Brass','Ivory','Iron']],
   solution:['9:15 p.m.','Margaret Bell','Iron'],
   hints:['Compare the time on the carbon copy with the clockmaker’s ticket.','The darkroom clock ran fast. Subtract ten minutes, then look up that time in the register.','The second visitor received the second key. Brass went first and ivory went last.'],
   why:'The darkroom clock was ten minutes fast. Its 9:25 stamp means 9:15 by station time. Margaret Bell signed then. Brass went first and ivory last, leaving iron for Margaret.'},
  {title:'II　The switched labels',intro:'Margaret used the iron drawer. Two papers inside its lining describe the next morning’s deliveries. Follow the negative.',
   fields:[['Parcel number','No. 16','No. 24','No. 31'],['Original address','Quay','Hotel','Station'],['Delivered to','Hotel','Station','Quay']],
   solution:['No. 24','Quay','Station'],
   hints:['The packing list tells you how to rank the three drawers by weight.','Brass was lightest. Iron outweighed ivory, so find the heaviest parcel.','Keep the number of the 8 kg parcel. Replace its destination with the address on the 2 kg parcel.'],
   why:'Brass was lightest and iron outweighed ivory. The iron drawer went into No. 24, the 8 kg parcel for the quay. It acquired the lightest parcel’s label and went to the station.'}
];
function placeEvidence(){
  const s=investigation;
  $('pins').hidden=false;$('pins').replaceChildren();
  documents.slice(0,4).forEach(([place,,x,y],i)=>{
    const button=document.createElement('button');
    const seen=s.found.includes(i);
    button.className=seen?'found':'';
    button.style.left=x+'%';button.style.top=y+'%';
    button.textContent=seen?'✓':String(i+1);
    button.setAttribute('aria-label',place);
    button.onclick=()=>{
      if(!seen)s.found.push(i);
      s.page=i;storeCase();journal();
    };
    $('pins').append(button);
  });
}
function evidence(){
  const s=investigation;
  $('docCount').textContent=s.stage?'ARCHIVE　·　6 DOCUMENTS':'GRAND HALL　·　'+s.found.length+' OF 4';
  $('docCount').onclick=()=>{s.page=-1;storeCase();evidence()};
  $('files').replaceChildren();
  documents.slice(0,s.stage?6:4).forEach(([place,title],i)=>{
    const b=document.createElement('button');
    b.disabled=i<4&&!s.found.includes(i);
    b.textContent=b.disabled?(i+1)+' · '+place:title;
    b.setAttribute('aria-pressed',s.page===i);
    b.onclick=()=>{s.page=i;storeCase();evidence()};
    $('files').append(b);
  });
  const doc=documents[s.page];
  $('docTitle').textContent=doc?doc[4]:'A letter from the archivist';
  $('documentBody').innerHTML=doc?doc[5]:
    'I found an empty sleeve marked “Last expedition” among your great-uncle’s photographs. Someone slipped a receipt inside the orrery.<p>Four records survive in the hall. Find them and we might yet learn who took that negative.</p><p><em>Beatrice Holloway</em></p>';
}
function journal(){
  screen('journal');
  $('searchHall').onclick=searchHall;$('closeBook').onclick=casebook;
  $('assistance').selectedIndex=investigation.mode;
  $('assistance').onchange=e=>{
    investigation.mode=e.target.selectedIndex;
    storeCase();renderCase();
  };
  evidence();renderCase();
}
function renderCase(feedback=''){
  const s=investigation,part=parts[s.stage],body=$('caseBody');
  if(s.found.length<4){
    body.innerHTML='<div id="portraits"><figure><i></i>Margaret Bell</figure><figure><i></i>Edmund Whitmore</figure></div>'+
      '<p>Margaret was the expedition photographer. Edmund, your great-uncle, vanished the night the last negative went missing.</p>'+
      '<p>Inspect the numbered seals in the hall. Records found: '+s.found.length+' of 4.</p><button id="find">Find evidence</button>';
    $('find').onclick=searchHall;return;
  }
  if(!part){
    body.innerHTML='<h3>Case closed　·　Station cloakroom</h3><p>Inside parcel No. 24, you find the glass negative wrapped in a letter.</p>'+
      '<div class="letter">Margaret,<br>Look at the reflection in the carriage window. I counted six of us on the platform. Who took the photograph?<p>Hold the plate up to the light and you’ll see why I asked you to switch the labels.</p>Edmund</div>'+
      '<div class="choices"><button id="review">Review deductions</button></div>';
    $('review').onclick=()=>{
      body.innerHTML=parts.map(p=>'<h3>'+p.title+'</h3><p>'+p.why+'</p>').join('')+'<button id="letter">Read the letter</button>';
      $('letter').onclick=()=>renderCase();
    };return;
  }
  const level=Math.max(s.hints,s.mode===0?1:0);
  body.innerHTML='<h3>'+part.title+'</h3><p>'+part.intro+'</p><div id="deductions"></div>'+
    '<div class="choices"><button id="check">Check deductions</button><button id="nudge" class="secondary">Ask for a hint</button></div>'+
    '<div id="guidance" role="status"></div><div class="choices"><button id="explain" class="secondary">Reveal solution…</button></div>';
  part.fields.forEach(([label,...values],i)=>{
    const row=document.createElement('label');row.textContent=label;
    const input=document.createElement('select');
    input.add(new Option('Choose…',''));
    values.forEach(v=>input.add(new Option(v,v)));
    input.value=s.answers[i];
    input.onchange=()=>{s.answers[i]=input.value;storeCase()};
    row.append(input);$('deductions').append(row);
  });
  $('guidance').textContent=feedback||(level?part.hints[level-1]:s.mode===2?'All three answers are checked together.':'Compare the records on the left. You can ask for a hint at any time.');
  $('nudge').disabled=level>=3;
  $('nudge').textContent=level>=3?'All hints shown':level?'Next hint':'Ask for a hint';
  $('nudge').onclick=()=>{s.hints=level+1;storeCase();renderCase()};
  $('check').onclick=()=>{
    const wrong=part.solution.findIndex((v,i)=>v!==s.answers[i]);
    if(s.answers.includes(''))return renderCase('Choose all three answers before checking.');
    if(wrong<0)return resolution(false);
    renderCase(s.mode===2?'The reconstruction is incomplete.':s.mode===0?'Reconsider “'+part.fields[wrong][0]+'”. '+part.hints[wrong]:'Those answers don’t fit all the records. '+(s.stage?'Check the weights and the change of labels.':'Check the two clocks and the order of keys.'));
  };
  $('explain').onclick=()=>{
    $('guidance').textContent='Show the answer and explanation for this part? You can continue without losing any rewards.';
    $('explain').parentElement.innerHTML='<button id="yes">Reveal this part</button><button class="secondary" id="no">Keep solving</button>';
    $('yes').onclick=()=>resolution(true);
    $('no').onclick=()=>renderCase();
  };
}
function resolution(revealed){
  const s=investigation,part=parts[s.stage];
  s.stage++;s.page=4;s.answers=['','',''];s.hints=0;storeCase();evidence();
  $('caseBody').innerHTML='<h3>'+(revealed?'The evidence explained':'Deduction confirmed')+'</h3><p>'+part.why+'</p><hr><p>'+
    (s.stage===1?'Two more records were tucked into the iron drawer. Both are now in your journal.':'The station clerk brings you a dusty parcel. An envelope bears Edmund’s seal.')+'</p><button id="nextPart">'+
    (s.stage===1?'Trace the parcel':'Open the letter')+'</button>';
  $('nextPart').onclick=()=>renderCase();
}
