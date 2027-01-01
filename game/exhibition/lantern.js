"use strict";
// One player for the ending, completed saves and the standalone exhibition.
// The cue time is when each slide settles, synced to the click in windows.mp3.
const exhibition = (() => {
 const slides = [
   [6.59, "borrowed/schoolroad", "A dog sleeps on the schoolhouse step beside the road to Wrenwater."],
   [11.42, "exhibition/green", "Three children hurry toward the white schoolhouse across the village green."],
   [16.03, "exhibition/store", "Outside the general store, a terrier watches the grocer set out a barrel of apples."],
   [20.86, "exhibition/mill", "Water spills from the red mill’s turning wheel."],
   [25.13, "exhibition/wash", "Clean sheets and a red checked shirt catch the breeze."],
   [29.37, "exhibition/bridge", "A horse pulls a wagon of hay over the old stone bridge."],
   [33.92, "exhibition/fishing", "Two children watch a fishing float ripple the water downstream."],
   [38.1, "exhibition/orchard", "A ladder stands among the apple trees in the late afternoon light."],
   [42.75, "exhibition/street", "The grocer has rolled up the awning. The sun sets over Main Street."],
   [47.16, "borrowed/bluedoor", "A white cottage has a red roof and a bright blue door."],
   [51.75, "exhibition/lights", "As lights come on across the valley, a blue jug stands in a golden window."],
   [56.24, "borrowed/kitchen", "Four golden panes, a blue jug, and two plates on the kitchen table."]
 ];
 const complete = data => data.mode===borrowed.mode && data.readThrough===borrowed.order.length;
 function watch(storyEnding=false) {
   stopBed();soundscape.startShow(true);
   open({muted, volume:level/100, onClose:(completed,quiet)=>{
     if(storyEnding===true&&completed)return showCredits(true,quiet);
     titleScreen();soundscape.startShow(false);
   }});
 }
 function open({onClose, muted=false, volume=1}={}) {
  if(document.getElementById('screening')) return;
  const dialog=document.createElement('dialog');
  dialog.id='screening';
  dialog.setAttribute('aria-label','The Windows of Wrenwater');
  dialog.style.cssText='width:100%;height:100%;max-width:none;max-height:none;border:none;padding:0;margin:0;inset:0;background:#070605;overflow:hidden';
  const host=document.createElement('div');
  const root=host.attachShadow({mode:'open'});
  dialog.append(host);
  const style=document.createElement('link');
  style.rel='stylesheet';
  style.href='game/exhibition/lantern.css';
  const styled=new Promise(resolve=>{style.onload=resolve;style.onerror=resolve});
  root.innerHTML=`<main tabindex="-1" aria-label="The Windows of Wrenwater, twelve paintings on glass by Nora Vale">
  <div id="hall">
    <img id="room" src="game/exhibition/grand-hall.png" alt="A seated audience faces the white wall of the Grand Hall.">
    <div id="dark"></div>
    <div id="spill"></div>
    <div id="gate" aria-hidden="true">
      <div id="carrier"></div>
      <div id="glass"></div>
    </div>
    <div id="dust" aria-hidden="true"></div>
    <div id="card">
      <svg class="ornament" viewBox="0 0 320 34" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
        <path d="M4 19h118q16 0 24-10m-98 14h75q17 0 24-6M316 19H198q-16 0-24-10m98 14h-75q-17 0-24-6"/>
        <path d="M160 1q-2 10-12 17 10 4 12 15 2-11 12-15-10-7-12-17Z"/>
        <path fill="currentColor" d="M160 10l4 8-4 7-4-7zM2 16l4 3-4 3zM318 16l-4 3 4 3z"/>
      </svg>
      <h1><span>The Windows <i>of</i></span> Wrenwater</h1>
      <div id="billing" aria-hidden="true">Painted on glass by <b>Nora Vale</b>, 1925<br>Lantern by <b>Edmund Whitmore</b><small>Lent by Upper Wren Elementary School</small></div>
      <div id="invitation">
        <div class="byline">Twelve paintings on glass by Nora Vale</div>
        <button id="begin" disabled><span aria-hidden="true">▶</span> <span id="action">Preparing the lantern…</span></button>
        <div class="note">Whitmore Museum &nbsp;·&nbsp; Fall 1967</div>
      </div>
    </div>
    <div id="black"></div>
  </div>
  <div id="controls" role="group" aria-label="Exhibition controls">
    <button id="pause" hidden aria-keyshortcuts="Space">Pause</button>
    <button id="sound" aria-keyshortcuts="M">Mute</button>
    <button id="full" aria-keyshortcuts="F">Full screen</button>
    <button id="skip" hidden aria-keyshortcuts="Escape">Skip</button>
  </div>
  <div class="reader" role="status"></div>
  <audio id="score" src="game/exhibition/windows.mp3?v=wren1" preload="auto"></audio>
</main>
`;
  root.prepend(style);
  host.style.visibility='hidden';
  document.body.append(dialog);
  dialog.showModal();
  const get=id=>root.getElementById(id);
  const main=root.querySelector('main'), status=root.querySelector('.reader');
  const score=get('score'), begin=get('begin'), pause=get('pause'), skip=get('skip');
  const card=get('card'),gate=get('gate'),carrier=get('carrier');
  const reduced=typeof motionChoice==='undefined'?matchMedia('(prefers-reduced-motion: reduce)'):{get matches(){return document.documentElement.classList.contains('lowMotion')}};
  const listeners=new AbortController();
  const {signal}=listeners;
  const images=slides.map(([,src,alt])=>{
    const image=new Image();
    image.src='game/'+src+'.png';
    image.alt=alt;
    return image;
  });
  score.volume=Math.max(0,Math.min(1,volume));
  score.muted=muted;
  get('sound').textContent=muted?'Sound on':'Mute';
  const clamp=x=>Math.max(0,Math.min(1,x));
  function ease(x){x=clamp(x);return x*x*(3-2*x)}
  let active=false,frame,idle,announced=-1,loaded=-2;
  // Keep only the two adjacent slides on the moving carrier, even at 4K.
  function project(index,offset,opacity) {
    if (loaded!==index) {
      loaded=index;
      carrier.replaceChildren();
      for (let j=index-1;j<=index;j++) {
        if (!images[j]) continue;
        images[j].style.left=j===index?'0':'-105%';
        carrier.append(images[j]);
      }
    }
    carrier.style.transform='translateX('+(offset*105)+'%)';
    gate.style.opacity=opacity;
  }
  function draw(t) {
    const light=ease((t-5.81)/.62);
    get('black').style.opacity=Math.max(1-ease(t/1.12),ease((t-66.65)/2.96));
    card.style.opacity=ease((t-.28)/.85)*(1-ease((t-5.38)/.64));
    get('dark').style.opacity=.17+.61*ease((t-5.58)/.78);
    get('spill').style.opacity=light*.23;
    const index=slides.findLastIndex(([time])=>t>=time-.44);
    if (index<0) {gate.style.opacity=0;return}
    const dt=t-slides[index][0],u=clamp(1+dt/.44);
    const view=u<.5?index-1:index;
    if (reduced.matches) {
      project(index,u<.5?1:0,.97*light*(1-Math.sin(Math.PI*u)));
    } else {
      const settle=clamp(dt/.18);
      const offset=1-ease(u)-.003*Math.sin(settle*Math.PI)*(1-settle);
      project(index,offset,.97*light*(1-.4*Math.sin(Math.PI*u)));
    }
    if(view!==announced){
      status.textContent=images[view]?.alt||'';
      announced=view;
    }
  }
  for (let i=0; i<44; i++) {
    const mote = document.createElement('i');
    mote.style.cssText = 'left:'+(9+Math.random()*78)+'%;top:'+(10+Math.random()*69)+
      '%;animation-duration:'+(4+Math.random()*6)+'s;animation-delay:-'+(10*Math.random())+'s';
    get('dust').append(mote);
  }

  function tick() {
    if (!active) return;
    draw(score.currentTime);
    if (!score.paused) frame = requestAnimationFrame(tick);
  }
  function controls() {
    clearTimeout(idle);
    main.classList.remove('quiet');
    if (active && !score.paused) idle = setTimeout(()=>main.classList.add('quiet'),1900);
  }
  function transport() {
    pause.textContent = score.paused ? 'Resume' : 'Pause';
    for (const a of get('dust').getAnimations({subtree:true})) {
      if (active && score.paused) a.pause(); else a.play();
    }
    if (active && score.currentTime < .15 && !score.paused) {
      clearTimeout(idle);
      main.classList.add('quiet');
    } else controls();
    cancelAnimationFrame(frame);
    tick();
  }
  function close(completed=false) {
    active=false;
    clearTimeout(idle);
    cancelAnimationFrame(frame);
    listeners.abort();
    score.onpause=score.onplay=score.onended=score.onerror=null;
    score.pause();
    score.removeAttribute('src');
    score.load();
    dialog.close();dialog.remove();
    onClose(completed===true,score.muted);
  }
  function finish(completed=false) {
    if (!active) return;
    if (onClose) return close(completed);
    active=false;
    score.pause();score.currentTime=0;
    cancelAnimationFrame(frame);
    main.classList.remove('playing');
    get('billing').setAttribute('aria-hidden','true');
    pause.hidden=skip.hidden=true;
    card.style.opacity=1;
    get('dark').style.opacity=.18;
    gate.style.opacity=get('spill').style.opacity=get('black').style.opacity=0;
    get('action').textContent='Watch again';
    announced=-1;
    status.textContent='The exhibition has ended.';
    transport();
    if (!reduced.matches) get('black').animate([{opacity:1},{opacity:0}],{duration:850});
    begin.focus({preventScroll:true});
  }
  function play() {
    score.play().catch(error=>{
      if (!active || error.name==='AbortError') return;
      if (error.name!=='NotAllowedError') return failed();
      transport();
      pause.focus();
    });
  }
  function toggle() {
    if (!active) return;
    if (score.paused) play(); else score.pause();
  }
  function mute() {
    score.muted=!score.muted;
    get('sound').textContent=score.muted?'Sound on':'Mute';
  }
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await main.requestFullscreen();
    } catch { status.textContent='Full screen unavailable.'; }
  }
  function failed() {
    if (signal.aborted) return;
    active=false;
    score.pause();
    cancelAnimationFrame(frame);
    main.classList.remove('playing','quiet');
    host.style.visibility='visible';
    get('black').style.opacity=gate.style.opacity=0;
    card.style.opacity=1;
    pause.hidden=skip.hidden=true;
    get('action').textContent=onClose?'Return to title':'Reload';
    root.querySelector('.note').textContent='The exhibition couldn’t load. Check the game files.';
    begin.disabled=false;
    begin.onclick=onClose?()=>close():()=>location.reload();
    begin.focus();
  }
  function start() {
    for (const a of get('black').getAnimations()) a.cancel();
    active=true;
    main.classList.add('playing');
    get('billing').setAttribute('aria-hidden','false');
    pause.hidden=skip.hidden=false;
    main.focus({preventScroll:true});
    draw(0);
    play();
  }
  begin.onclick=start;
  score.onplay=score.onpause=transport;
  score.onended=()=>finish(true);
  score.onseeked=()=>{if(active)draw(score.currentTime)};
  score.onerror=failed;
  pause.onclick=toggle;
  skip.onclick=()=>finish();
  get('sound').onclick=mute;
  get('full').hidden=!document.fullscreenEnabled;
  get('full').onclick=fullscreen;
  document.addEventListener('fullscreenchange',()=>{
    get('full').textContent=document.fullscreenElement?'Exit full screen':'Full screen';
    controls();
  },{signal});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden && active)score.pause();
  },{signal});
  dialog.oncancel=e=>{e.preventDefault();if(active)finish();else if(onClose)close()};
  dialog.onkeydown=e=>{
    e.stopPropagation();
    if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
    controls();
    if(e.key==='Escape'){e.preventDefault();if(active)finish();else if(onClose)close();return}
    if(e.key.toLowerCase()==='m')mute();
    if(e.key.toLowerCase()==='f'&&document.fullscreenEnabled)fullscreen();
    if(e.code==='Space'&&active&&e.composedPath()[0].tagName!=='BUTTON'){
      e.preventDefault();toggle();
    }
  };
  main.addEventListener('pointermove',controls);
  main.addEventListener('pointerdown',controls);
  main.addEventListener('focusin',controls);
  get('controls').addEventListener('click',e=>{
    if(e.detail && e.target.tagName==='BUTTON')main.focus({preventScroll:true});
    controls();
  });
  // Start in the journal click handler for browsers with autoplay restrictions.
  // The credit card gives local artwork time to decode before the first cue.
  if(onClose)start();
  styled.then(()=>{
    if(signal.aborted)return;
    host.style.visibility='visible';
    if(active)main.focus({preventScroll:true});
  });
  Promise.all([styled,get('room').decode(),...images.map(im=>im.decode())]).then(()=>{
    if(signal.aborted||score.error)return;
    get('action').textContent='Take your seat';
    begin.disabled=false;
    if(!onClose)begin.focus({preventScroll:true});
  }).catch(failed);
 }
 return {open,complete,watch};
})();

