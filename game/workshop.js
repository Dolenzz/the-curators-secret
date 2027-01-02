"use strict";
// Only the invitation preference is persistent. Each exercise has its own board
// and undo stacks, even when opened on top of an unfinished museum puzzle.
function guide(){workshop.open()}
const workshop=(()=>{
 const seen='whitmore.workshop.intro';
 const plates=[
  {name:'The Little Schooner',image:['..#...','.##.#.','###.##','......','######','.####.'],
   colors:['..e...','.fe.r.','ffe.or','......','bcccca','.baab.']},
  {name:'The Brass Lantern',image:['..##..','.####.','.#..#.','.#..#.','.####.','######'],
   colors:['..aa..','.feea.','.e..a.','.a..b.','.eaab.','baeeab']},
  {name:'Ruby Heart',image:['.#.#.','#####','#####','.###.','..#..'],
   colors:['.p.r.','pfrro','prrod','.rod.','..d..']},
  {name:'The Brass Anchor',image:['...##...','..#..#..','...##...','.######.','...##...','#..##..#','##.##.##','..####..'],
   colors:['...ef...','..e..a..','...fa...','.efeeaa.','...ea...','e..ea..e','ae.ea.ab','..aaab..']}
 ];
 const colors={a:'#cc8232',b:'#844224',c:'#a65628',f:'#fff0bc',e:'#ffc454',p:'#ff9482',r:'#e4443e',o:'#bb242c',d:'#811734',l:'#c9d86b',m:'#7fa54d',g:'#386848'};
 // Each move specifies only the NEW marks in the named line, in reading
 // order. A question mark leaves the previous state intact. The walkthrough
 // is reconstructed from the start on Back, Replay and Resume.
 const walk=[
  {title:'What is a nonogram?',intro:true,
   why:'A nonogram is a logic puzzle with a picture hidden in a grid. The numbers at the top and on the left tell you how many squares to fill. As you solve the clues, a picture appears.',
   takeaway:'Every picture in this museum can be solved without guessing. Watch how it works, then you’ll try one.'},
  {title:'Meet the grid',why:'Let’s solve this six-by-six puzzle together. I’ll make the marks this time. Use Next to follow along at your own pace.',
   takeaway:'A blank square is undecided. A dark square is filled. An X means we know the square stays empty.',key:true},
  {title:'Read across a row',line:4,
   why:'Each number on the left describes a <b>row</b>. Read from left to right. The gold band shows the line I’m looking at.',
   takeaway:'Row 5 has a single clue, <b>6</b>. That means one group of six touching squares. There are exactly six spaces.'},
  {title:'A full row',line:4,move:'######',
   why:'I can fill every square in row 5. There’s nowhere else for the group of <b>6</b> to go.',
   takeaway:'The clue dims when the fills match it. You may also see a slash through it. Each of those six squares also gives us information about a column.'},
  {title:'An empty row',line:3,move:'......',
   why:'In row 4, <b>0</b> means there are no filled squares. I’ll mark all six with Xs.',
   takeaway:'The Xs remind me that a group coming down from above can’t pass through this row.'},
  {title:'Count the gap',line:2,move:'###.##',
   why:'Row 3 says <b>3  2</b>. That means three fills together, then two fills together. Separate groups always need at least one empty square between them.',
   examples:['###.##'],takeaway:'Three fills, one gap and two more fills use all six spaces. The gap has to be fourth.'},
  {title:'When a group can slide',line:5,
   why:'Row 6 needs <b>4</b> fills together. It could start in the first, second or third square. Here are the three possibilities for this one row.',
   examples:['####..','.####.','..####'],shared:[2,3],
   takeaway:'The gold outlines pick out squares 3 and 4. Every placement covers them. This is called an overlap.'},
  {title:'Keep only what’s certain',line:5,move:'??##??',
   why:'I’ll fill just those two middle squares in row 6. Each of the other four squares is filled in some arrangements and empty in others.',
   takeaway:'I’ll leave those four squares blank and try a different clue. We’ll come back to this row.'},
  {title:'Look down a column',line:8,
   why:'Read the numbers above a <b>column</b> from top to bottom. Column 3 says <b>3  2</b>, just like row 3.',
   takeaway:'The X in row 4 already separates the three spaces above it from the two below. What’s still missing?'},
  {title:'Let the lines help each other',line:8,move:'##????',
   why:'The lower pair is complete. I’ll fill the two blanks at the top to finish the group of three.',
   takeaway:'Look at the very top row. We’ve found its first fill without even using its own clue.'},
  {title:'Close a finished group',line:0,move:'..?...',
   why:'Row 1 asks for <b>1</b>. We already have that one filled square, so I can mark every other square in this row with an X.',
   takeaway:'The new Xs will narrow down the choices in five different columns.'},
  {title:'Too small to fit',line:9,move:'?.????',
   why:'Column 4 needs a pair, <b>2</b>. The blank in row 2 has an X above it and an X below it. A pair can’t fit there.',
   takeaway:'I’ll cross out that isolated square. The two fills at the bottom already make the pair.'},
  {title:'Keep the groups in order',line:1,move:'.#????',
   why:'Row 2 says <b>2  1</b>. Square 3 can’t be the single fill. There’s no room before it for a pair and a gap. The X on its right means its partner goes on the left.',
   examples:['.##.#.','.##..#'],
   takeaway:'Square 1 stays empty. The single fill could still go in square 5 or 6. I’ll wait.'},
  {title:'Use the bottom edge',line:7,move:'?????#',
   why:'Column 2 says <b>2  2</b>. The top pair is complete. Below the X, the fill in row 5 needs a partner.',
   takeaway:'The X blocks the way up. I’ll extend the pair down to the edge. That gives row 6 another fill.'},
  {title:'Resolve the choice',line:10,move:'?#???#',
   why:'Column 5 also says <b>2  2</b>. The Xs leave exactly two spaces for each pair. I’ll fill both missing partners.',
   takeaway:'One of them is in row 2. Now we know where its single fill goes.'},
  {title:'Return to row 2',line:1,move:'?????.',
   why:'The pair and the single fill in <b>2  1</b> are both in place. I can cross out the last blank.',
   takeaway:'There wasn’t enough information to finish this row earlier. One crossing clue settled it.'},
  {title:'Finish the picture',line:5,move:'.????.',
   why:'Remember the overlapping group of <b>4</b>? The columns supplied both missing fills. Now I know the two ends are empty.',
   takeaway:'I’ve marked every empty square so you can see the reasoning. When you play, the picture appears as soon as all the correct fills are in place.'}
 ];
 // A second picture. Prompts gradually give way to questions. The player
 // makes every mark and can ask for a second explanation on any step.
 const guided=[
  {line:5,move:'######',title:'Your turn',why:'Start with row 6. Its clue is <b>6</b>, and you have six spaces. The gold band shows where to work.',
   task:'Left-click and drag across the bottom row to fill it.',help:'Hold the left button as you move from the first square to the last. You can also click the squares one at a time.',ok:'Six fills complete the row. Now every column has a starting point.'},
  {line:6,move:'.....?',title:'One is enough',why:'Read column 1 from the top. Its clue is <b>1</b>. The bottom square is already filled.',
   task:'Right-click and drag down the column to mark the five blanks with Xs.',help:'There’s no room in the clue for a second fill. A drag skips existing marks. Click again with the same button to erase a mark.',ok:'You ruled out every other space in the column.'},
  {line:4,move:'??###?',title:'Find the overlap',why:'Looking only at row 5, a group of <b>4</b> can fit two ways. Compare them.',
   examples:['.####.','..####'],task:'Fill only the squares covered in both examples.',help:'Compare the two rows above. Squares 3, 4 and 5 are filled both times. Leave squares 2 and 6 undecided.',ok:'The middle three are certain. We’ll come back for the fourth.'},
  {line:11,move:'.....?',title:'Check the other edge',why:'There’s a shortcut, too. The <b>1</b> above column 6 can settle the question of where the group ends.',
   task:'Mark the spaces you know must be empty.',help:'The bottom fill accounts for the 1. Right-drag across the five blanks above it.',ok:'The new X in row 5 rules out one of the two arrangements.'},
  {line:4,move:'?#????',title:'Return to the overlap',why:'Row 5 still needs <b>4</b> in a row. Look at the Xs on either end.',
   task:'Where does the missing fill belong?',help:'Only square 2 is open. It joins the three fills you made earlier.',ok:'You finished this row by working on a column.'},
  {line:7,move:'?###??',title:'Build up from the edge',why:'Column 2 needs <b>5</b> together. Two of them are already at the bottom.',
   task:'Extend the group upward until it has five fills.',help:'Fill rows 2, 3 and 4 in this column. Leave the top square blank for now.',ok:'All five fills are in place. The square at the top can stay blank.'},
  {line:1,move:'??###?',title:'Count what’s left',why:'Row 2 needs <b>4</b> together. Both ends have Xs.',
   task:'Finish the group in this row.',help:'The second square is already filled. Fill squares 3 through 5.',ok:'The four middle squares form one group.'},
  {line:2,move:'??.???',title:'Separate the groups',why:'Row 3 says <b>1  1</b>. The first single fill is in place. A second fill touching it would make a group of two.',
   task:'Mark the required gap immediately to the right of that fill.',help:'Right-click square 3. The gap could grow later, but the next fill can’t touch the first.',ok:'That X tells us something new about column 3.'},
  {line:8,move:'#?????',title:'Find a partner',why:'Column 3 needs <b>2  2</b>. The lower pair is complete. Look just above the new X.',
   task:'Complete the upper pair.',help:'The fill in row 2 can’t extend down through the X. Its partner belongs in row 1.',ok:'Two groups of two, separated by a gap.'},
  {line:10,move:'??##??',title:'Join the pieces',why:'Column 5 has one clue, <b>5</b>. Its fills must all be connected.',
   task:'Which blanks are inside the group?',help:'The group already stretches from row 2 to row 6. Fill rows 3 and 4 between them.',ok:'That also completes the groups in two rows.'},
  {line:3,move:'??..??',title:'Choose the right mark',why:'Compare the <b>1  1</b> in row 4 with the marks already there.',
   task:'Decide what belongs in both remaining spaces.',help:'Both single fills are present. Mark the two middle squares with Xs.',ok:'The gap is two squares wide. A gap can be larger than one square.'},
  {line:2,move:'???.??',title:'Check the crossing row',why:'Look at row 3 again. Both groups in <b>1  1</b> are now in place.',
   task:'What belongs in the last blank?',help:'The fill in square 5 is the second single fill. Cross out square 4.',ok:'Now look down the column through that X.'},
  {line:9,move:'#?????',title:'One last deduction',why:'Read column 4 from the top. Its clues are <b>2  2</b>.',
   task:'Use the Xs and the two pairs to finish the picture.',help:'The bottom pair is complete. The fill in row 2 needs one more fill above it.',ok:'You found the last fill. No guessing needed.'}
 ];
 const tips=[
  {name:'Read the clues',clue:'2 1',lead:'Read a row from the left. The clues <b>2  1</b> mean two touching fills, a gap, then one fill. Here are three ways that can look.',
   rows:[['##.#.','One empty square separates the groups.'],['##..#','The gap can be wider.'],['.##.#','The first group can start later.']],
   rule:'All three fit the same clues. Check the crossing columns to decide which works. Read them from top to bottom.'},
  {name:'Find an overlap',clue:'3',lead:'A group of <b>3</b> fits in five spaces in three different ways. Compare the squares outlined in gold.',
   rows:[['###..','Start at the left edge.'],['.###.','Move one space to the right.'],['..###','Start as far right as possible.']],shared:[2],
   rule:'Square 3 is filled every time. Fill only that square for now.'},
  {name:'Work from an edge',clue:'3',lead:'This row needs a single group of <b>3</b>. A column has already given us a fill on the left edge.',
   rows:[['#????','The group can’t extend to the left.'],['###??','Fill two more squares to the right.'],['###..','Cross out the remaining spaces.']],
   rule:'A group touching an edge can grow in only one direction.'},
  {name:'Close a group',clue:'2',lead:'The only clue is <b>2</b>. Two neighboring squares are already filled.',
   rows:[['?##??','These two fills satisfy the whole clue.'],['.##..','Mark every other space empty.']],
   rule:'Before crossing out the rest, check that you’ve accounted for every number.'},
  {name:'Rule out a gap',clue:'3',lead:'The clue is <b>3</b>. A crossing column gave us an X. A group can’t pass through it.',
   rows:[['??.????','Only two spaces lie to the left of the X.'],['...????','Three fills won’t fit there. Mark both empty.'],['...?##?','Either way the group fits on the right, it covers squares 5 and 6.']],
   rule:'Rule out any space too short for the group that must fit there.'},
  {name:'Separate groups',clue:'2 2',lead:'The clues <b>2  2</b> mean two separate pairs. The first pair is already complete.',
   rows:[['##???','A third fill would make the first group too long.'],['##.??','Mark a gap right after the pair.'],['##.##','Only two spaces remain for the second pair.']],
   rule:'Always count at least one empty square between neighboring groups.'},
  {name:'Combine overlaps',clue:'2 2',lead:'With <b>2  2</b> in six spaces, there is one spare square. Look at the gold outlines in all three arrangements.',
   rows:[['##.##.','The spare square is at the end.'],['##..##','It makes a wider gap.'],['.##.##','It comes before the first group.']],shared:[1,4],
   rule:'Square 2 always belongs to the first pair and square 5 to the second. Fill both.'},
  {name:'Know when to wait',clue:'2',lead:'The clue is <b>2</b> and you know the center is filled. Which side will its partner be on?',
   rows:[['.##..','The pair could extend to the left.'],['..##.','It could also extend to the right.'],['.?#?.','Both ends are empty either way. Mark them with Xs.']],
   rule:'Leave the two uncertain squares blank. Check their columns and come back later.'}
 ];
 let box, start, mode, current, active, returning, playing=false;
 const sessions=[];
 function session(i){
   const plate=plates[i];
   return {i,plate,n:plate.image.length,lines:makeLines(plate.image),solution:plate.image.join(''),
    cells:Array(plate.image.length**2).fill('?'),step:0,back:[],redo:[],cursor:0,hint:null,done:false};
 }
 function show(html,page=''){
   box.className=page;
   box.innerHTML=html;
   box.scrollTop=0;
   if(!box.open)box.showModal();
   box.querySelector('#guideTitle').focus({preventScroll:true});
 }
 function bind(id,fn){$(id).onclick=fn}
 function title(text){return '<h2 id="guideTitle" tabindex="-1">'+text+'</h2>'}
 function exitLabel(){return start?'Back to title':!$('play').hidden?'Back to puzzle':$('home').hidden?'Back to museum':'Back to title'}
 function header(text,back){
   return '<header>'+(back?'<button id="wBack">‹ '+back+'</button>':icon('book'))+title(text)+'<button id="closeGuide">'+exitLabel()+'</button></header>';
 }
 function open(next=null,label=''){
   if($('guide').open)return;
   box=$('guide');start=next;mode=label;returning=null;
   box.oncontextmenu=e=>e.preventDefault();
   box.onkeydown=keys;
   box.oncancel=e=>{e.preventDefault();leave()};
   box.onclose=()=>{
     if(box.open)return;
     if(!$('play').hidden)canvas.focus({preventScroll:true});
     box.replaceChildren();
   };
   if(next)invite();else hub();
 }
 function leave(){
   cancelDrag();
   if(playing){soundscape.screen($('home').hidden?'panel':'home',$('home').hidden?'museum':'welcome');playing=false}
   box.close();
 }
 function enter(){
   put(seen,'1');
   leave();
   if(start)start();
 }
 function invite(){
   show('<small>WHITMORE MUSEUM　·　'+mode.toUpperCase()+'</small>'+title('Have you solved a nonogram before?')+
    '<p>Watch a picture emerge from number clues. Then solve a puzzle with a little guidance and try two more on your own.</p>'+
    '<button class="gold" id="wTeach">'+icon('book')+' Teach me how to play</button><button id="wSkip">I already know how</button><button class="link" id="closeGuide">Back to title</button>','wInvite');
   const resume=current!=null&&!sessions[current].done;
   if(resume)$('wTeach').innerHTML=icon('book')+' Resume tutorial';
   bind('wTeach',()=>play(resume?current:0));bind('wSkip',enter);bind('closeGuide',leave);
 }
 const choice=(id,symbol,name,desc)=>'<button class="choice" id="'+id+'">'+icon(symbol)+'<span>'+name+'<em>'+desc+'</em></span>'+icon('arrow')+'</button>';
 function hub(){
   const resume=current!=null&&!sessions[current].done;
   show(header('How to play','')+'<div class="wIndex"><div class="wWelcome"><small>THE CURATOR’S WORKSHOP</small>'+
    '<h3>Learn by doing</h3><p>New to nonograms? Learn how the numbers around a grid reveal a hidden picture.</p>'+
    '<p>Watch a puzzle unfold, make the next set of marks yourself, then practice with hints.</p>'+
    '<button id="wTeach" class="gold">'+(resume?'Resume exercise':'Start tutorial')+'</button>'+
    (resume?'<button class="link" id="wFirst">Watch from the beginning</button>':'')+
    '<button class="link" id="wGuided">Go to guided puzzle</button></div><div class="wChoices">'+
    choice('wQuick','book','Quick reference','Clues, mouse and keyboard')+
    choice('wTips','lamp','Solving techniques','Eight illustrated examples')+
    choice('wPractice','grid','Practice puzzle','5 × 5　·　With optional hints')+
    choice('wExtra','anchor','More practice','8 × 8　·　With optional hints')+'</div></div>','wHome');
   bind('closeGuide',leave);bind('wTeach',()=>play(resume?current:0));
   if(resume)bind('wFirst',()=>play(0,true));
   bind('wGuided',()=>play(1));
   bind('wQuick',quick);bind('wTips',()=>technique(0));bind('wPractice',()=>play(2));bind('wExtra',()=>play(3));
 }
 function reference(text,html){
   show(header(text,returning?'Exercise':'How to play')+html,'wReference');
   bind('closeGuide',leave);bind('wBack',returning||hub);
 }
 function quick(){
   reference('Quick reference','<div class="wQuick"><div><h3>Reading the picture</h3>'+
    '<p>Read rows from left to right and columns from top to bottom. Each number is a group of consecutive fills. Leave at least one empty square between groups.</p>'+
    example('2 1','##..#','Two fills, a gap and one fill.')+
    '<p><b>0</b> means the entire line stays empty. A blank is undecided. An <b>×</b> marks a square you know stays empty.</p>'+
    '<p>A dimmed clue means your fills match the numbers. Check the crossing clues too. Only the correct fills are needed to finish.</p></div>'+
    '<div><h3>At the puzzle desk</h3><dl>'+
    [['Left click','Fill a square'],['Right click','Mark an ×'],['Repeat a click','Clear the same mark'],['Drag','Fill or mark in a straight line, skipping existing marks'],['Arrows','Move on the grid'],['Space / X','Fill / mark empty'],['Ctrl Z / Ctrl Y','Undo / redo a whole stroke'],['G','Return to the grid'],['+ / − / 0','Zoom in / out / fit'],['Shift + scroll','Scroll sideways']].map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+
    '</dl><p>Stuck? Choose <b>Ask for a hint</b> to see a line, <b>Explain the move</b> to see why, then <b>Apply move</b> to place one mark.</p></div></div>');
 }
 function strip(s,highlight=[]){
   return '<div class="wStrip" role="img" aria-label="'+[...s].map(v=>v==='#'?'filled':v==='.'?'empty':'unknown').join(', ')+'">'+
    [...s].map((v,i)=>'<i class="'+(v==='#'?'ink':'')+(highlight.includes(i)?' shared':'')+'">'+(v==='.'?'×':'')+'</i>').join('')+'</div>';
 }
 // Place the actual clue next to every example. Only a deliberate overlap
 // comparison receives a gold outline. All fills use the board's ink.
 function example(clue,pattern,caption='',highlight=[],order=0){
   return '<div class="wExample" style="--order:'+order+'"><div class="wSample"><strong>'+clue+'</strong>'+
     strip(pattern,highlight)+'</div>'+(caption?'<span>'+caption+'</span>':'')+'</div>';
 }
 function diagram(clue,rows,highlight=[]){
   return '<div class="wFits">'+rows.map(([pattern,caption],i)=>example(clue,pattern,caption,highlight,i)).join('')+'</div>';
 }
 function replay(){
   const demo=box.querySelector('.wFits');
   demo.replaceWith(demo.cloneNode(true));
 }
 function technique(j){
   const t=tips[j];
   reference('Solving techniques','<div class="wTech"><nav aria-label="Techniques">'+tips.map(({name},i)=>'<button aria-current="'+(i===j)+'">'+name+'</button>').join('')+
    '</nav><div class="wDemo"><h3>'+t.name+'</h3><p>'+t.lead+'</p>'+diagram(t.clue,t.rows,t.shared)+
    '<div class="wTask">'+t.rule+'</div><button class="link" id="wReplay">↻ Replay example</button></div></div>');
   box.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>{technique(i);box.querySelector('nav [aria-current=true]').focus({preventScroll:true})});
   bind('wReplay',replay);
 }

 const lesson=s=>s.i===1?guided[s.step]:null;
 const writableIndex=(s,k)=>s.lines[lesson(s).line].ids.indexOf(k);
 function targets(s){
   const l=lesson(s);
   return s.lines[l.line].ids.filter((_,j)=>l.move[j]!=='?');
 }
 const ready=s=>lesson(s)&&targets(s).every(k=>s.cells[k]===lesson(s).move[writableIndex(s,k)]);
 function progress(steps,at){
   return '<div class="wSteps"><span>Step '+(at+1)+' of '+steps.length+'</span>'+
    steps.map((_,j)=>'<i class="'+(j<at?'past':j===at?'now':'')+'"></i>').join('')+'</div>';
 }

 const focusGrid=()=>{const b=$('wGrid')?.children[active.cursor];b?.focus({preventScroll:true})};
 function play(i,fresh=false){
   cancelDrag();
   if(fresh||!sessions[i]||sessions[i].done)sessions[i]=session(i);
   current=i;active=sessions[i];returning=null;
   if(!playing&&$('play').hidden){playing=true;soundscape.screen('play')}
   render();
 }
 function render(){
   const s=active,{i,n}=s;
   const demo=i===0,guiding=i===1;
   const label=['Watch a puzzle','Guided puzzle','Practice  ·  5 × 5','Practice  ·  8 × 8'][i];
   const intro=demo&&walk[s.step].intro;
   const legend=demo?(intro?'Hidden picture　·　An emerald':'Follow along at your own pace'):
    '<span>■　Left click to fill</span><span>×　Right click to mark</span>';
   show(header('The Curator’s Workshop','How to play')+
    '<div class="wLesson"><div class="wPaper"><div id="wBoard" style="--n:'+(intro?5:n)+'"><div id="wGrid" role="group" aria-label="'+(demo?'Demonstration':'Practice')+' board"></div></div>'+
    '<div class="wLegend">'+legend+'</div></div>'+
    '<div class="wTalk"><small>'+label.toUpperCase()+'</small>'+
    (demo||guiding?progress(demo?walk:guided,s.step):'')+
    '<div id="wText"></div><div id="wNotice" role="status"></div>'+
    (demo?'':'<div class="wTools"><button id="wUndo">↶ Undo</button><button id="wRedo">Redo ↷</button>'+
    '<button id="wAgain">'+(guiding?'Reset step':'Restart')+'</button></div>')+
    '<div class="wAction">'+(s.step>0?'<button id="wPrev">‹ Back</button>':'')+
    '<button class="gold" id="wNext"></button></div></div></div>'+
    '<footer><button class="link" id="wRef">Quick reference</button><button class="link" id="wMethods">Solving techniques</button>'+
    (demo?'<button class="link" id="wGuided">Jump to guided puzzle</button>':'')+
    (start?'<button class="link" id="wExit">Skip tutorial</button>':'')+'</footer>','wExercise');
   bind('closeGuide',leave);
   bind('wBack',()=>{returning=null;hub()});
   bind('wRef',()=>{returning=render;quick()});
   bind('wMethods',()=>{returning=render;technique(0)});
   if(start)bind('wExit',enter);
   if(s.step>0)bind('wPrev',previous);
   bind('wNext',advance);
   if(demo){
     bind('wGuided',()=>play(1));
     demonstrate(s);return;
   }
   bind('wUndo',()=>travel(s.back,s.redo,'undo'));
   bind('wRedo',()=>travel(s.redo,s.back,'redo'));
   bind('wAgain',()=>{if(!held)commit(s.base||Array(n*n).fill('?'),'restart')});
   setupGrid(s);
   if(guiding)s.cursor=s.lines[lesson(s).line].ids[0];
   instruction();paint(s.cells);
 }
 function setupGrid(s){
   const grid=$('wGrid'),{n}=s;
   s.lines.forEach(({clue},j)=>{
     const label=document.createElement('div');label.className='wClue '+(j<n?'row':'col');
     label.innerHTML=clue.map(v=>'<span>'+v+'</span>').join('');
     label.style.gridRow=j<n?j+2:1;label.style.gridColumn=j<n?1:j-n+2;
     $('wBoard').append(label);
   });
   s.cells.forEach((_,k)=>{
     const b=button(grid,'',e=>{if(e.detail===0&&!held&&s.i!==0)tap(k,'#')});
     if(s.i===0){b.disabled=true;return}
     b.onfocus=()=>select(k);
     b.onpointerdown=e=>begin(e,k);
   });
   if(s.i===0)return;
   grid.onpointermove=move;grid.onpointerup=finish;
   grid.onpointercancel=grid.onlostpointercapture=cancelDrag;
 }
 function walkState(s){
   s.cells.fill('?');
   for(const l of walk.slice(0,s.step+1)){
     if(l.move)s.lines[l.line].ids.forEach((k,j)=>{if(l.move[j]!=='?')s.cells[k]=l.move[j]});
   }
 }
 function demonstrate(s){
   const l=walk[s.step],line=s.lines[l.line];
   $('wText').innerHTML='<h3>'+l.title+'</h3><p>'+l.why+'</p>'+
    (l.key?'<div class="wKey"><span><i></i>Undecided</span><span><i class="ink"></i>Filled</span><span><i>×</i>Empty</span></div>':'')+
    (l.examples?diagram(line.clue.join(' '),l.examples.map(v=>[v]),l.shared):'')+
    '<div class="wTask">'+l.takeaway+'</div>'+
    (l.move||l.examples||l.intro?'<button id="wReplay" class="link">↻ Replay example</button>':'');
   if($('wReplay'))bind('wReplay',render);
   $('wNext').textContent=s.step===walk.length-1?'Reveal picture':l.intro?'Watch me solve one　›':'Next　›';
   if(l.intro){
     // A different miniature shows the goal without giving away the boat.
     const image=['..#..','.###.','#####','.###.','..#..'];
     const cells=[...image.join('')],lines=makeLines(image);
     setupGrid({i:0,cells,lines,n:5});
     paint(cells,{i:0,lines,n:5},true);
     [...$('wGrid').children].forEach((b,k)=>{
       b.style.setProperty('--delay',(0.9+Math.abs(2-Math.floor(k/5))*.64+(k%5)*.11)+'s');
       b.style.setProperty('--gem',['#76c9ba','#318b81','#155d5d','#1a716b','#4ebbad'][(k+Math.floor(k/5))%5]);
       b.classList.add('wGem','wNew');
     });
     return;
   }
   setupGrid(s);walkState(s);paint(s.cells);
   if(l.move){
     let order=0;
     line.ids.forEach((k,j)=>{
       if(l.move[j]==='?')return;
       const b=$('wGrid').children[k];
       b.style.setProperty('--delay',(.58+.24*order++)+'s');
       b.classList.add('wNew');
     });
   }
 }
 function instruction(){
   const s=active,l=lesson(s),text=$('wText');
   if(l){
     text.innerHTML='<h3>'+l.title+'</h3><p>'+l.why+'</p>'+
      (l.examples?diagram(s.lines[l.line].clue.join(' '),l.examples.map(v=>[v])):'')+
      '<div class="wTask" aria-live="polite">'+l.task+'</div>'+
      '<button class="link" id="wWhy" aria-expanded="false">Show me why</button><p id="wHelp" hidden>'+l.help+'</p>';
     bind('wWhy',()=>{
       const help=$('wHelp');help.hidden=!help.hidden;s.feedback='';$('wNotice').textContent='';
       $('wWhy').setAttribute('aria-expanded',String(!help.hidden));
       $('wWhy').textContent=help.hidden?'Show me why':'Hide explanation';
     });
   }else if(!s.hint){
     text.innerHTML='<h3>'+(s.i===2?'Try one on your own':'A bigger picture')+'</h3><p>'+
       (s.i===2?'This time, choose your own starting point. Look for a row or column you can fill completely.':'Count the gaps as well as the fills. Is there a group that fits only one way?')+
       '</p><p>You only need to fill the picture. Use Xs to keep track of spaces you know are empty.</p>'+
       '<div class="wTask">Stuck? Choose <b>Ask for a hint</b>. The first hint points to a line and leaves the move to you.</div>';
   }else text.innerHTML=hintText(s);
 }

 function select(k){
   const grid=$('wGrid');grid.children[active.cursor].tabIndex=-1;
   active.cursor=k;grid.children[k].tabIndex=0;
 }
 function paint(cells,s=active,intro=false){
   const {n,lines,hint}=s,l=s.i===0?walk[s.step]:lesson(s);
   const chosen=l?lines[l.line]:hint?.line;
   box.querySelectorAll('.wClue').forEach((el,j)=>{
     const line=lines[j];
     const done=intro?false:line.clue[0]===0?line.ids.every(k=>cells[k]==='.'):
        String(runs(line.ids.map(k=>cells[k]).join('')))===String(line.clue);
     el.classList.toggle('lit',line===chosen);el.classList.toggle('done',done);
     el.classList.toggle('slash',slashClues&&done);
   });
   if(chosen){
     let tag=$('wLineTag');
     if(!tag){
       tag=document.createElement('span');tag.id='wLineTag';$('wBoard').append(tag);
     }
     tag.textContent=chosen.name+(lines.indexOf(chosen)<n?' →':' ↓');
   }else $('wLineTag')?.remove();
   const buttons=$('wGrid').children;
   cells.forEach((v,k)=>{
     const b=buttons[k],r=Math.floor(k/n),c=k%n;
     b.className=(v==='#'?'ink':v==='.'?'marked':'')+(chosen?.ids.includes(k)?' lit':'')+
       (hint?.shown&&hint.k===k?' target':'')+(n>5&&c===5?' divideX':'')+(n>5&&r===5?' divideY':'');
     b.textContent=v==='.'?'×':'';
     b.tabIndex=s.i!==0&&s.cursor===k?0:-1;
     b.setAttribute('aria-pressed',v==='#');
     b.setAttribute('aria-label','Row '+(r+1)+', column '+(c+1)+'. '+(v==='#'?'Filled':v==='.'?'Marked empty':'Blank')+
      '. Row clues '+lines[r].clue.join(', ')+'. Column clues '+lines[n+c].clue.join(', ')+'.');
   });
   if(s.i===0)return;
   $('wUndo').disabled=!s.back.length;$('wRedo').disabled=!s.redo.length;
   $('wAgain').disabled=!s.cells.some((v,k)=>v!==(s.base?.[k]||'?'));
   const next=$('wNext');
   next.disabled=!!l&&!ready(s);
   next.textContent=l?(s.step+1===guided.length?'Reveal picture':'Next step　›'):
    !hint?'Ask for a hint':hint.shown?(hint.wrong?'Clear this mark':'Apply move'):hint.wrong?'Show the mark':'Explain the move';
   if(!held){
     if(l){
       const done=ready(s),task=box.querySelector('.wTask');
       task.classList.toggle('good',done);
       task.textContent=done?'✓　'+l.ok:l.task;
       if(s.feedback){
         $('wWhy').setAttribute('aria-expanded','false');
         $('wWhy').textContent='Show me why';
       }
       $('wWhy').hidden=done;
       $('wHelp').hidden=done||$('wWhy').getAttribute('aria-expanded')!=='true';
     }
     $('wNotice').textContent=s.feedback||'';
   }
 }
 function previous(){
   if(held)return;
   const s=active;
   s.step--;
   if(s.i===1){
     s.cells=s.base.slice();s.base=s.bases[s.step];s.back=[];s.redo=[];
   }
   s.feedback='';render();
 }
 function advance(){
   if(held)return;
   const s=active;
   if(s.i===0){
     if(s.step+1===walk.length)return celebrate(s);
     s.step++;render();return;
   }
   if(!lesson(s))return hintStep(s);
   if(!ready(s))return;
   if(s.step+1===guided.length)return celebrate(s);
   s.bases??=[];s.bases[s.step]=s.base;
   s.base=s.cells.slice();s.step++;s.back=[];s.redo=[];s.feedback='';render();
 }

 function travel(from,to,kind){
   if(held||!from.length)return;
   to.push(active.cells);active.cells=from.pop();
   active.feedback='';active.hint=null;soundscape.action(kind);
   instruction();paint(active.cells);
 }
 function commit(next,action){
   const s=active,old=s.cells;
   if(next.some((v,k)=>v!==old[k])){
     const was=ready(s);
     s.back.push(old);s.redo=[];s.cells=next;s.feedback='';s.hint=null;
     if(action)soundscape.action(action);
     else soundscape.strokeCue(next[next.findIndex((v,k)=>v!==old[k])]);
     if(!was&&ready(s))soundscape.action('line');
     if(!lesson(s)&&next.join('').replaceAll('?','.')===s.solution)return celebrate(s);
     if(!lesson(s))instruction();
   }
   paint(s.cells);
 }
 // Same three decisions and single-cell application as the museum desk.
 function hintStep(s){
   if(!s.hint){
     const h=pictureHint(s.lines,s.cells,s.solution);
     if(!h?.line)return;
     s.hint=h;
   }else if(!s.hint.shown){
     s.hint.shown=true;select(s.hint.k);
   }else{
     const next=s.cells.slice(),h=s.hint;next[h.k]=h.wrong?'?':h.mark;
     return commit(next);
   }
   s.feedback='';instruction();paint(s.cells);
 }
 function hintText(s){
   const h=s.hint,head='<h3>'+h.line.name+'</h3>';
   if(!h.shown)return head+'<p>'+(h.wrong?'A mark on this line conflicts with the picture.':'Check the gold line. Its clue is <b>'+h.line.clue.join(' ')+'</b>. At least one square here can be decided without guessing.')+
      '</p><p>Try it yourself or choose <b>'+(h.wrong?'Show the mark':'Explain the move')+'</b> for a closer look.</p>';
   const proof=[];
   const explanation=explainMove(h,s.cells,(label,pattern,begin,end)=>{
     const highlight=Array.from({length:end-begin+1},(_,i)=>begin+i);
     proof.push(example(h.line.clue.join(' '),pattern,label,highlight));
   });
   const col=s.lines.indexOf(h.line)>=s.n;
   return head+'<p>'+explanation+'</p>'+
     (proof.length?(col?'<p>Read the strip from left to right as you go down the column.</p>':'')+proof.join(''):'')+
     '<div class="wTask">'+(h.wrong?'Clear the outlined mark with the same button that placed it, or choose Clear this mark.':'Make the move yourself or choose Apply move to place one mark in the outlined square.')+'</div>';
 }

 // Use the museum's stroke routine. In lessons, only the current task is
 // writable. A drag can cross a frozen square without changing that square.
 let held=null;
 function trial(from,to,mark,axis){
   const s=active,l=lesson(s);
   const draft=stroke(s.cells,s.n,from,to,mark,axis);
   s.feedback='';
   if(!l){
     if(!axis&&s.cells[from]!=='?'&&s.cells[from]!==mark)s.feedback='Clear the old mark first. Use the button that placed it.';
     return draft;
   }
   const writable=targets(s);
   const overreach=draft.some((v,k)=>v!==s.cells[k]&&!writable.includes(k));
   if(axis&&overreach){
     s.feedback='That drag covers extra squares. Try just the part you know for sure.';
     held.invalid=s.feedback;
     return s.cells;
   }
   const result=draft.map((v,k)=>writable.includes(k)&&mark===l.move[writableIndex(s,k)]?v:s.cells[k]);
   if(result.every((v,k)=>v===s.cells[k])){
     if(ready(s))s.feedback='This step is complete. Choose '+$('wNext').textContent+'.';
     else if(!s.lines[l.line].ids.includes(from))s.feedback='Work on the gold line first. The other clues can wait.';
     else if(s.cells[from]!=='?')s.feedback='That square is already decided. Try a blank square in the gold line.';
     else if(!writable.includes(from))s.feedback=l.examples?'One arrangement leaves that square empty. Try the spaces both share.':'Leave that square for later. Choose Show me why for a closer look.';
     else s.feedback=l.move[writableIndex(s,from)]==='#'?'This step needs a fill. Use the left button or Space.':'This step needs an X. Use the right button or the X key.';
   }
   return result;
 }
 function tap(k,mark){commit(trial(k,k,mark,null))}
 function begin(e,k){
   if(held||![0,2].includes(e.button))return;
   e.preventDefault();
   select(k);focusGrid();
   $('wGrid').setPointerCapture(e.pointerId);
   held={id:e.pointerId,k,mark:e.button===2?'.':'#',axis:null,end:k};
   if(active.cells[k]==='?')paint(trial(k,k,held.mark,null));
 }
 function move(e){
   if(!held||e.pointerId!==held.id)return;
   const {k,mark}=held,{n}=active,r=$('wGrid').getBoundingClientRect();
   const cell=v=>Math.min(n-1,Math.max(0,Math.floor(v*n)));
   const x=cell((e.clientX-r.left)/r.width),y=cell((e.clientY-r.top)/r.height);
   const dx=x-k%n,dy=y-Math.floor(k/n);
   if(!held.axis&&(dx||dy))held.axis=Math.abs(dx)>=Math.abs(dy)?'x':'y';
   const end=k+(held.axis==='x'?dx:dy*n);
   if(held.end===end)return;
   held.end=end;
   // Accumulate all squares crossed, including when the pointer reverses.
   const preview=trial(k,end,mark,held.axis);
   if(held.invalid){held.preview=active.cells;paint(active.cells);return}
   held.preview=preview.map((v,j)=>v==='?'&&held.preview?held.preview[j]:v);
   paint(held.preview);
 }
 function finish(e){
   if(!held||e.pointerId!==held.id)return;
   move(e);
   const {k,mark,preview,invalid}=held;held=null;
   if(invalid)active.feedback=invalid;
   if(preview)commit(preview);else tap(k,mark);
 }
 function cancelDrag(){
   if(!held)return;
   held=null;
   if($('wGrid'))paint(active.cells);
 }
 function keys(e){
   e.stopPropagation();
   if(!$('wGrid')||active.i===0||e.altKey)return;
   const k=e.key.toLowerCase(),s=active;
   if(held){if(k==='escape'){e.preventDefault();cancelDrag()}return}
   if(e.ctrlKey||e.metaKey){
     if(k==='z'||k==='y'){e.preventDefault();$(k==='y'||e.shiftKey?'wRedo':'wUndo').click()}
     return;
   }
   if(k==='g'){e.preventDefault();focusGrid();return}
   if(e.target.parentNode!==$('wGrid'))return;
   if(k.startsWith('arrow')){
     e.preventDefault();
     const x=s.cursor%s.n+(k==='arrowright')-(k==='arrowleft');
     const y=Math.floor(s.cursor/s.n)+(k==='arrowdown')-(k==='arrowup');
     if(x>=0&&x<s.n&&y>=0&&y<s.n){select(y*s.n+x);focusGrid()}
   }else if(k===' '||k==='x'||k==='enter'){
     e.preventDefault();if(!e.repeat)tap(s.cursor,k==='x'?'.':'#');
   }
 }
 function artwork(plate){
   return '<div class="wArt" role="img" aria-label="'+plate.name+'" style="--n:'+plate.image.length+'">'+
    [...plate.colors.join('')].map(v=>v==='.'?'<i></i>':'<i style="--pigment:'+colors[v]+'"></i>').join('')+'</div>';
 }
 function celebrate(s){
   s.done=true;soundscape.action('line');
   const i=s.i;
   if(i>=2)put(seen,'1');
   const headline=['From clues to a picture','You solved it','Your first solo picture','The anchor is restored'][i];
   const copy=[
    'The columns gave us the missing pieces of the sails. Now it’s your turn. I’ll point out a useful line and you’ll make the marks. Choose Show me why if you’d like another clue.',
    'Now try a picture without a guide. The hint button works just as it does in the museum. You can stop after any step.',
    'You uncovered a ruby heart. You’re ready for the museum, or you can practice on a larger picture first.',
    'You found all the groups in an eight-by-eight picture. The same techniques work on even the largest museum puzzles.'
   ][i];
   const hints=i===1?'<ol class="wHints"><li><b>Ask for a hint</b> points to a line.</li><li><b>Explain the move</b> shows the reasoning.</li><li><b>Apply move</b> places one mark.</li></ol><p>Use hints as often as you like. There’s no penalty.</p>':'';

   show(header('The Curator’s Workshop','How to play')+'<div class="wLesson"><div class="wPaper">'+artwork(s.plate)+
    '<h3>'+s.plate.name+'</h3></div><div class="wTalk"><small>PICTURE RESTORED</small><h3>'+headline+'</h3>'+
    '<p>'+copy+'</p>'+hints+'<button class="gold" id="wContinue">'+(i===0?'Try the guided puzzle　›':i===1?'Practice on your own　›':start?'Start '+mode:exitLabel())+'</button>'+
    (i===2?'<button id="wExtra">Try the 8 × 8 puzzle</button>':'')+'<button class="link" id="wRepeat">'+(i===0?'Watch again':'Try this picture again')+'</button></div></div>','wComplete');
   bind('closeGuide',leave);bind('wBack',hub);
   bind('wContinue',i<2?()=>play(i+1):start?enter:leave);
   if(i===2)bind('wExtra',()=>play(3));
   bind('wRepeat',()=>play(i,true));
 }
 function offer(label,next){
   if(get(seen)==='1')return next();
   open(next,label);
 }
 window.addEventListener('blur',cancelDrag);
 return {offer,open};
})();
