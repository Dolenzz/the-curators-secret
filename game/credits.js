"use strict";
// Title visits are untimed. Only the first full exhibition leads into the dedication.
function showCredits(ending=false,quiet=false){
 const page=document.createElement('dialog');
 page.id='credits';
 page.setAttribute('aria-label','The Curator’s Secret credits');
 page.innerHTML=`
  <div class="creditsStage">
   <section id="dedication" hidden>
    <div class="creditRule" aria-hidden="true">✦</div>
    <h2>Whitmore Museum</h2>
    <div class="creditRole">Reopened 1967</div>
    <p>Thank you for giving these pictures<br>a wall to call their own.</p>
   </section>
   <section id="creditPlaque" hidden>
    <div class="creditRule" aria-hidden="true">✦</div>
    <h2>The Curator’s Secret</h2>
    <div class="creditRole">Created by</div>
    <strong>Tom Maddox</strong>
    <div class="creditLine"></div>
    <dl>
     <dt>Game design &amp; creative direction</dt>
     <dd>Tom Maddox</dd>
     <dt>Story &amp; narrative development</dt>
     <dd>Tom Maddox<small>With assistance from ChatGPT and Claude</small></dd>
     <dt>Programming &amp; sound design</dt>
     <dd>Developed with OpenAI Codex</dd>
     <dt>Artwork</dt>
     <dd>Art direction by Tom Maddox<small>Created with OpenAI image generation</small></dd>
     <dt>Original soundtrack</dt>
     <dd>Music direction by Tom Maddox<small>Room and puzzle music created with Suno<br>Exhibition score created with OpenAI Sound</small></dd>
    </dl>
    <div class="creditLine"></div>
    <p>Thank you for restoring the Whitmore Museum.</p>
   </section>
   <div class="creditActions">
    <button id="creditHold" ${ending?'':'hidden'}>Pause</button>
    <button id="creditExit">${ending?'Skip credits':'Return to title'}</button>
   </div>
  </div>`;
 document.body.append(page);
 const hold=$('creditHold'),exit=$('creditExit'),intro=$('dedication'),card=$('creditPlaque');
 let paused=false,timer,remaining,started;
 function close(){
   clearTimeout(timer);
   document.removeEventListener('visibilitychange',schedule);
   page.close();page.remove();
   if(ending){titleScreen();soundscape.startShow(false)}
   else $('creditsEntry').focus({preventScroll:true});
 }
 function schedule(){
   if(timer!==undefined){
     clearTimeout(timer);timer=undefined;
     remaining=Math.max(0,remaining-(performance.now()-started));
   }
   if(paused||document.hidden)return;
   started=performance.now();
   timer=setTimeout(()=>{
     timer=undefined;
     if(intro.hidden)return close();
     intro.hidden=true;card.hidden=false;remaining=18000;schedule();
   },remaining);
 }
 hold.onclick=()=>{
   paused=!paused;hold.textContent=paused?'Resume':'Pause';schedule();
 };
 exit.onclick=close;
 page.oncancel=e=>{e.preventDefault();close()};
 page.onkeydown=e=>e.stopPropagation();
 intro.hidden=!ending;card.hidden=ending;
 page.showModal();
 if(ending){
   soundscape.screen('home');
   if(!quiet)soundscape.startShow(false);
   remaining=6500;
   document.addEventListener('visibilitychange',schedule);
   schedule();
 }
}
$('creditsEntry').onclick=()=>showCredits();
$('betaInfo').textContent='Beta 1.0'+(persistent&&!unreadable&&!window.frameElement?'   ·   Progress is saved in this browser only':'');
