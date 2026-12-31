"use strict";
// Each find makes sense on its own. The note at the end can refer back to
// another exhibit only once the player has actually read its pages.
function hallWritings(j){
 const both=j<2&&hallRead(1-j);
 const view=water=>`<figure><svg viewBox="0 0 510 198" role="img" aria-label="${water?'The same gate, looking out over the new reservoir':'From a farm gate, a road dips past the school into Wrenwater'}">
 <path fill="#ecdcb7" d="M0 0H510V198H0Z"/><circle cx="367" cy="46" r="26" fill="#fff2ce"/>
 <path fill="#b8ac8e" d="M0 84L107 26 158 66 264 17 384 92 473 43 510 55V198H0Z"/>
 <path fill="#817968" d="M0 40Q110 83 180 77T410 97L510 49V198H0Z"/>
 <path fill="#b8a780" d="M0 75Q160 76 236 108T510 84V198H0Z"/>
 ${Array.from({length:27},(_,i)=>'<path fill="#504c3e" d="M'+(i*103%510)+' '+(65+i%7*4)+'l-9 26h18Z"/>').join('')}
 <path d="M245 201Q361 157 276 128T294 103" fill="none" stroke="#f8edcf" stroke-width="10"/>
 ${[[171,124,1.4],[239,105,.8],[275,94,.72],[321,122,1.04],[349,103,.7],[117,102,.75]].map(([x,y,k],i)=>'<g transform="translate('+x+' '+y+') scale('+k+')"><path fill="#ffefd0" d="M0 30V9L16 0 45 9V30Z"/><path fill="#49372a" d="M-6 11L13 -4H35L50 11ZM7 16H12V22H7ZM22 16H29V30H22ZM34 16H40V22H34Z"/>'+(i?'':'<path d="M14 0V-14H24V0M10 -13L19 -26 28 -13Z" fill="#5d4d34"/>')+'</g>').join('')}
 ${water?'<path fill="#857f72" d="M0 89Q280 84 510 88V198H0Z"/><path d="M10 103H108M36 104H135M120 114H215M285 117H380M341 135H415M236 145H357M244 149H318M380 92H505" stroke="#f6eacc" stroke-width="3"/>':''}
 <path fill="#514f3d" d="M0 127L93 142 258 170 510 120V198H0Z"/><path fill="#e5d4ac" d="M209 198L271 169 302 161 268 198Z"/>
 <path stroke="#30291d" stroke-width="10" d="M0 130L195 160M21 189L192 154M10 166L188 191M179 198V111M55 198V98M359 198V119M359 156L510 119M362 187L510 159"/>
 </svg><figcaption>${water?'After the flood':'Wrenwater School, 1937'}</figcaption></figure>`;
 const pages=[
 [['The view from the gate','Two photographs from Ruth’s album',view(false)+view(true),
 `<p>In the sunlight coming through the repaired roof, I noticed a strip of green leather behind the window shutters. Beatrice eased out a little photograph album. My grandmother Ruth’s name was stamped on the cover.</p>
 <p>Ruth took two photographs from the same farm gate. In the first, a lane runs downhill past a stone schoolhouse to a cluster of cottages.</p><p>In the second, the lane runs straight into a lake.</p>
 <p>“Wrenwater,” Beatrice said. “They flooded the valley to make a reservoir. They took the school apart stone by stone and built it again up the hill. That’s Upper Wren School.”</p>
 <p class="thought">${hallRead(5)&&both?'The light table showed me how the children might bring Wrenwater back. A square of glass and a beam of light.':both?'The children who wrote to me want to bring us a village that’s underwater. How?':'Ruth wrote four words beneath the photographs. “I miss the bells.”'}</p>`]],
 [['By return of post','Green postmark　·　11 October 1967',
 `<div class="sheet"><small>UPPER WREN SCHOOL</small><p>Dear Curator,</p><p>May we borrow a wall? A light one, if you have it, with nothing hanging on it. We shall want it for one evening only.</p><p>We propose to bring the village of Wrenwater.</p><p>Please let us know how many chairs you can spare.</p><p>Yours very truly,<br>Edmund Whitmore</p><p>P.S. When you count the chairs, remember to count yourself.</p><svg style="display:block;float:right;width:52px;margin-top:-18px" viewBox="0 0 64 44" aria-hidden="true"><path d="M30 29C-5 27 1 -7 19 5Q32 14 30 29M33 29C34 7 58 1 53 18Q48 28 33 29M30 29C8 27 17 48 30 34M33 29C51 25 45 45 33 34" fill="#295a82"/><path d="M31 36V20L25 12M32 20L39 12" fill="none" stroke="#183955" stroke-width="2"/></svg></div>`,
 `<p>With the candle and key back in their mounts, the letter drawer slid free. Inside was a single envelope.</p>
 <p>“I slipped that through the slot this morning,” Beatrice said. “First letter for the new curator.”</p><p>The return address on the envelope was Upper Wren School. The signature was my great-uncle Edmund’s. He vanished thirty years ago.</p>
 <p>There was the little loop in his capital E. When I was six, he used to turn that loop into a snail’s shell. I’d draw the eyes.</p><p>I checked the postmark twice. Three days ago.</p><p class="thought">Who at Upper Wren School could have sent this?</p>`],
 ['The second invitation','Enclosed with a reply from Class Four',
 `<div class="sheet"><small>CLASS FOUR　 /　 UPPER WREN</small><p>Dear Curator,</p><p>We read in the paper that the museum’s got a curator again. We wanted to bring you our show.</p><p>We found a pad of invitations Mr Whitmore had printed for when he took the show to other museums.</p><p>We tore one off and put Wednesday’s date on it.</p><p>We’re sending you another so you can see.</p><hr><em>All twenty-three of us</em></div>`,
 `<p>On Monday I telephoned Upper Wren School to ask who sent the letter signed by Edmund Whitmore.</p><p>“Class Four,” the head teacher said. “I think I’d better let them explain.”</p><p>Two days later their reply arrived with a second invitation. I held both sheets up to the window. Even a tiny fleck of ink beside the E fell in exactly the same place.</p><p>The printer had copied Edmund’s handwriting, signature and all. Only the date was new.</p><p>For a moment I’d let myself believe he was still alive.</p>
 <p class="thought">${hallRead(5)?'The children asked for a light-coloured wall. Just the thing to show a lantern picture.':both?'I keep looking at Ruth’s photographs. How can the children bring a village that’s underwater?':'Beatrice says my grandmother kept photographs of Wrenwater near the great window.'}</p>`]],
 [['One live exhibit','An admission ticket from the travelling museum',
 `<div class="ticket"><small>WHITMORE　 ◆　 1935</small>${hallEnamel(2)}<h2>Admit one exhibit</h2><p>Owner may accompany it<br>free of charge.</p><hr>Collect on leaving,<br>or lend for the tour.</div>`,
 `<p>As we fitted the last roundel to the display case, the velvet lining came loose. Underneath was a ticket with a little blue butterfly stamped on the back.</p>
 <p>“Edmund used to take a whole museum up the valley in a railway carriage,” Beatrice said. “The children could get in free if they brought something worth looking at.”</p>
 <p>“Who decided what was worth looking at?”</p><p>“The children. We tried letting the grown-ups decide once. Hardly anybody came.”</p>
 <p>On the back, in pencil, a child had written the name of the exhibit.</p><p class="thought">One snail. Please give him some lettuce.</p>`]],
 [['The last turn of the day','A brass rubbing from the orrery pedestal',
 `<div class="ticket chart"><small>WHITMORE　 /　 THE ORRERY</small>${hallEnamel(7)}<h2>The Evening Star</h2><p>One turn of the handle<br>for every day at sea.</p><hr><em>For Elsie, who kept count.</em></div>`,
 `<p>When the planets began to turn, a little brass ship appeared in a narrow slot below the globe. It carried a name. The Evening Star.</p>
 <p>Beatrice helped me make a rubbing of the worn inscription beneath it.</p>
 <p>“Elsie’s father was the ship’s cook. Every day after school she came in to turn the handle. That brought the ship a little nearer to home.”</p>
 <p>“What happened on Sundays?”</p><p>“The museum was shut. Your great-uncle came in specially.”</p>
 <p>Behind the handle, just where a small hand would reach, the brass is as smooth as soap.</p>`]]
 ];
 return pages[j];
}
