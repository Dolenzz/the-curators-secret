"use strict";
finds.push('A glazier’s wooden rule','A pane inside the light table','A bell in the lily pond','A flower in a field press');
const gardenNotes=[
 {
  title:'A dozen little windows',
  prompt:['Behind the window winder lies a folding rule. Someone has cut twelve small notches in the wood.','Unfold the rule'],
  caption:'The glazier’s measurements, in pencil',
  label:'WRENWATER SCHOOL',detail:'12 panes　 ·　 4 × 4 inches',
  art:'<g transform="rotate(-14 215 100)"><rect x="27" y="71" width="378" height="73" rx="12" fill="#d9a44c" stroke="#75401f" stroke-width="5"/>'+Array.from({length:49},(_,i)=>'<path d="M'+(48+i*7)+' 72v'+(i%4?13:29)+'" stroke="#512b17" stroke-width="3"/>').join('')+'<path d="M217 74v68" stroke="#82532f" stroke-width="3"/><circle cx="217" cy="118" r="12" fill="#ffdc7e" stroke="#60381c" stroke-width="4"/></g>',
  text:`<p>When we freed the roof winder, a wooden rule dropped out of its housing. Along one edge the glazier had drawn twelve squares, each just four inches across.</p>
  <p>“What sort of school has windows that small?”</p>
  <p>“One that takes them home in a satchel,” said Beatrice.</p>
  <p>On the back he’d kept a tally. Threepence from the baker. A penny from the postman. Two farthings from a family who’d asked him to wait until Friday.</p>
  <p>At the bottom he’d underlined the name of the owner twice.</p>
  <p class="thought">Wrenwater School. Paid in full.</p>`
 },
 {
  title:'When the lamp came on',
  prompt:['There’s a dark square under the rim of the light table. Switch on the lamp and a little yellow window appears.','Hold it to the light'],
  caption:'A practice slide, four inches square',
  label:'WRENWATER　 ·　 TEST',detail:'Try the light here first',
  art:'<rect width="430" height="210" fill="#143442"/><circle cx="315" cy="46" r="24" fill="#fee3a4"/><path fill="#32645e" d="M0 104L80 27 260 135 355 80 430 128V210H0Z"/><path fill="#132f32" d="M0 148Q90 86 265 149T430 122V210H0Z"/><path fill="#b5724e" d="M122 147V94L180 56 238 93V147Z"/><path fill="#382830" d="M107 103L180 49 253 103H231L180 68 129 103Z M195 148V108H216V148Z"/><path fill="#ffdd77" d="M143 105H174V132H143Z"/><path stroke="#793a26" stroke-width="3" d="M158 105V132M143 118H174"/><path fill="#edbf73" d="M206 148Q246 158 192 170T186 210H231Q173 188 227 169T206 148Z"/>',
  text:`<p>We switched on the light table. A cottage glowed under the rim. Beatrice eased out a little square of painted glass.</p>
  <p>“That was our kitchen in Wrenwater. My sister used it to try out her colours.”</p>
  <p>She held the glass in front of the lamp and took a lens from the camera. A yellow blur on the wall drew itself together into four bright panes.</p>
  <p>“Edmund had a projecting lantern. He could make that window as big as the real one.”</p>
  <p>I turned the slide over. A strip of paper covered the bottom edge. In my great-uncle’s hand, two words.</p>
  <p class="thought">Hide signature.</p>`
 },
 {
  title:'The second bell',
  prompt:['As you clear the last of the dead leaves, a loop of tarnished brass pokes through the mud beside the overflow.','Lift the bell'],
  caption:'A handbell from the old village school',
  label:'WRENWATER SCHOOL',detail:'For the late boat',
  art:'<path fill="#68351d" d="M198 16Q215 -3 232 16L224 79H206Z"/><circle cx="215" cy="173" r="20" fill="#6c3918"/><path fill="#dca847" stroke="#78441b" stroke-width="5" d="M114 165Q151 144 155 99C166 33 264 33 275 99Q279 144 316 165Q226 187 114 165Z"/><path fill="none" stroke="#fff2af" stroke-width="9" d="M188 78Q169 96 166 132M142 152Q210 166 288 152"/>',
  text:`<p>The bell came up with a handful of old leaves. A small brass fish hung inside in place of a clapper.</p>
  <p>“I dropped that,” Beatrice said. “I leaned over to see if the fish would come when I rang.”</p>
  <p>She’d borrowed it from Wrenwater School. The first bell called the village children in. The second was for the children who came across the river.</p>
  <p>“And if the boat was late?”</p>
  <p>“We waited. Otherwise they’d miss the beginning of the story.”</p>
  <p class="thought">When the pond was full and the carp were back, I rang it once. Three enormous mouths opened.</p>`
 },
 {
  title:'The missing colour',
  prompt:['Lifting a hanging basket frees a little flower press wedged behind the shelf. A violet petal sticks out.','Undo the straps'],
  caption:'A pressed orchid and a colour trial',
  label:'COLOUR STUDY　 ·　 1936',detail:'N. Vale　 /　 by lamplight',
  art:'<path d="M106 196Q242 172 210 65M173 171Q271 111 318 155Q243 190 173 171" fill="#456247" stroke="#365035" stroke-width="6"/>'+[0,68,140,220,292].map(a=>'<path transform="rotate('+a+' 210 82)" d="M210 82C138 54 195 -32 221 17Q238 49 210 82" fill="#924473" fill-opacity=".87" stroke="#622849" stroke-width="3"/>').join('')+'<circle cx="210" cy="82" r="16" fill="#e7ad40"/><path d="M352 35v41" stroke="#6b224f" stroke-width="38"/><path d="M352 81v41" stroke="#ab4256" stroke-width="38"/>',
  text:`<p>The press behind the orchid shelf held one flower and two strokes of paint. Violet and brick red.</p>
  <p>“My sister Nora Vale made that,” said Beatrice. “She used to paint on glass. She’d spend all morning mixing a colour and then stay up half the night getting it right.”</p>
  <p>“What was wrong with it in the morning?”</p>
  <p>Beatrice fetched the lamp. In the yellow light the red softened until it was almost the colour of the flower.</p>
  <p>Beside the swatches Nora had written a reminder.</p>
  <p class="thought">Ask Bea to hold the lamp. She knows when to stop me.</p>`
 }
];
function gardenRelic(j){
 const a=gardenNotes[j-4];
 return '<div class="relic" aria-hidden="true"><div class="natureCard study'+j+'"><small>'+a.label+'</small><svg viewBox="0 0 430 210">'+a.art+'</svg><i>'+a.detail+'</i></div></div>';
}
function gardenPage(j){
 const a=gardenNotes[j-4];
 let text=a.text;
 if(j===5&&hallRead(7))text=text.replace('My sister','My sister Nora');
 return [a.title,a.caption,gardenRelic(j),text];
}
function gardenRecap(){
 const notes=['Beatrice and I are restoring the Butterfly Conservatory.'];
 if(hallRead(6))notes.push('We found the school bell Beatrice dropped in the lily pond as a girl.');
 if(hallRead(7))notes.push('Beatrice’s sister Nora Vale painted on glass. Beatrice held the lamp while Nora worked.');
 if(hallRead(4))notes.push('The village paid for twelve little panes of glass. They belonged to Wrenwater School.');
 if(hallRead(5)){
   notes.push('Edmund’s lantern could project a painted cottage onto a wall, life size.');
   if(hallRead(1))notes.push('Now I think I know why the school wants a blank wall.');
   notes.push('Why did Edmund want the signature hidden?');
 }
 if(notes.length===1)notes.push('I’ve set aside a few pages for the things we find among the plants.');
 return notes.map(s=>'<p>'+s+'</p>').join('');
}
