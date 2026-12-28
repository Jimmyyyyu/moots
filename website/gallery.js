'use strict';
(() => {
  const genres=['All','K-pop','Campus','Mystery','Music','Romance','Celebrities'];
  const root=document.querySelector('#worlds');
  const filters=root.querySelector('.filters');
  const gallery=root.querySelector('.showcase');
  const rack=root.querySelector('#catalog');
  const name=root.querySelector('.world-name');
  const summary=root.querySelector('.blurb');
  const caption=root.querySelector('.caption');
  const details=root.querySelector('.world-details');
  const motion=matchMedia('(prefers-reduced-motion:no-preference)');
  const library=window.mootsWorlds;

  // Move the eye pair together, leaving the individual blinks and head nod intact.
  const mascot=root.querySelector('.world-mascot');
  const eyes=mascot.querySelector('.world-eyes');
  let mouse, gazeFrame, inView=false;
  function drawGaze(){
    gazeFrame=null;
    const {left,top,width,height}=mascot.getBoundingClientRect();
    const dx=mouse.x-left-width/2, dy=mouse.y-top-height/2;
    // Ease out toward the edge of the face without snapping across its centre.
    const distance=Math.hypot(dx,dy,width*1.25) || 1;
    eyes.style.translate=(10*dx/distance)+'% '+(8*dy/distance)+'%';
  }
  function requestGaze(){
    if(inView && mouse && !gazeFrame)gazeFrame=requestAnimationFrame(drawGaze);
  }
  function resetGaze(){
    cancelAnimationFrame(gazeFrame);
    gazeFrame=null;
    mouse=null;
    eyes.style.removeProperty('translate');
  }
  new IntersectionObserver(([entry])=>{
    inView=entry.isIntersecting;
    if(inView)requestGaze();
    else resetGaze();
  }).observe(mascot);
  window.addEventListener('pointermove',event=>{
    if(event.pointerType!=='mouse' || !motion.matches)return;
    mouse={x:event.clientX,y:event.clientY};
    requestGaze();
  },{passive:true});
  window.addEventListener('scroll',requestGaze,{passive:true});
  window.addEventListener('resize',requestGaze);
  document.documentElement.addEventListener('pointerleave',resetGaze);
  window.addEventListener('blur',resetGaze);
  motion.addEventListener('change',resetGaze);

  // The original six form the All section across the loop boundary. Each
  // story has one position, so browsing past a genre continues into the next.
  const editions=['base-03','base-06','base-05','base-02','base-04','base-01'];
  const genreOf=world=>world.worldId.startsWith('base-')?'All':world.categories[0];
  const scripts=genres.slice(1).flatMap(tag=>library.filter(world=>genreOf(world)===tag));
  const front=editions.map(id=>library.find(world=>world.worldId===id));
  const worlds=[...front.slice(0,3),...scripts,...front.slice(3)];
  const visible=new Map();
  let target=0, position=0, animation, drag, captionEffect;
  const wrap=n=>(n%worlds.length+worlds.length)%worlds.length;
  const worldAt=index=>worlds[wrap(index)];
  const posters=new Map();
  function createPoster(world){
    if(posters.has(world))return posters.get(world);
    const button=document.createElement('button');
    button.type='button';
    button.className='sleeve';
    button.dataset.worldId=world.worldId;
    button.dataset.color=world.color;
    button.innerHTML=`<span class="edition" aria-hidden="true">
      <span class="card-label"><strong></strong><span></span></span>
      <svg class="open-world"><use href="#go"/></svg>
      <img width="576" height="576" src="assets/players/${world.worldId}.webp" alt="" draggable="false">
    </span>`;
    button.querySelector('strong').textContent=world.title;
    button.querySelector('.card-label span').textContent=world.label||world.categories[0];
    if(world.title.length>12&&world.worldId!=='base-06')button.classList.add('long-name');
    posters.set(world,button);
    return button;
  }

  const spacing=.745;
  // Position every sleeve relative to one continuous index, including while dragging.
  function arrange(){
    const center=Math.round(position);
    for(const [i,card] of visible){
      if(Math.abs(i-center)>3){ card.remove(); visible.delete(i); }
    }
    for(let i=center-3;i<=center+3;i++){
      const distance=i-position, n=Math.abs(distance), sign=Math.sign(distance);
      const world=worldAt(i);
      let card=visible.get(i);
      if(!card){
        card=createPoster(world);
        card.dataset.index=i;
        visible.set(i,card);
        rack.append(card);
      }
      const active=i===target;
      if(active!==card.hasAttribute('aria-haspopup') || !card.hasAttribute('aria-label')){
        card.tabIndex=active?0:-1;
        card.setAttribute('aria-label',world.title+(active?', view details':', show story'));
        if(active)card.setAttribute('aria-haspopup','dialog');
        else card.removeAttribute('aria-haspopup');
      }
      const first=Math.min(1,n);
      const x=sign*(first*spacing+Math.max(0,n-1)*.607);
      const drop=first*7.5+Math.max(0,n-1)*9;
      card.style.transform='translate3d('+(x*100)+'%,'+drop+'%,0) rotate('+(distance*6)+'deg) scale('+(1-.103*n)+')';
      card.style.zIndex=String(100-Math.round(20*n));
      card.style.opacity=Math.max(0,Math.min(1,(2.86-n)*1.6));
      // Leave the eyes and title visible where the neighbouring cards overlap.
      card.style.setProperty('--offset',sign*first);
      card.style.setProperty('--center',1-first);
      card.inert=n>2.5;
    }
  }
  function updateCaption(){
    const world=worldAt(target);
    caption.classList.remove('travelling');
    caption.inert=false;
    if(name.dataset.worldId===world.worldId)return;
    name.dataset.worldId=world.worldId;
    name.querySelector('span').textContent=world.title;
    summary.textContent=world.blurb;
    root.querySelector('#count').textContent=(wrap(target)+1)+' of '+worlds.length;
    captionEffect?.cancel();
    if(motion.matches)captionEffect=caption.animate([{opacity:.35,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:330,easing:'cubic-bezier(.2,.73,.22,1)'});
  }
  const shortcuts=new Map();
  function alignShortcut(){
    const button=shortcuts.get(genreOf(worldAt(target)));
    const left=button.offsetLeft+button.offsetWidth/2;
    filters.style.setProperty('--tab-x',left+'px');
    filters.style.setProperty('--tab-y',button.offsetTop+button.offsetHeight+'px');
  }
  function highlightGenre(){
    const current=shortcuts.get(genreOf(worldAt(target)));
    if(current.hasAttribute('aria-current'))return;
    filters.querySelector('[aria-current]')?.removeAttribute('aria-current');
    current.setAttribute('aria-current','location');
    alignShortcut();
  }
  function settle(to,swipe=false){
    const keepFocus=rack.contains(document.activeElement);
    cancelAnimationFrame(animation);
    const from=position;
    const distance=Math.abs(to-from);
    target=to;
    highlightGenre();
    const travel=distance>2 && motion.matches;
    details.classList.toggle('sliding',travel || swipe);
    if(travel){
      captionEffect?.cancel();
      caption.classList.add('travelling');
      caption.inert=true;
    }else updateCaption();
    const duration=!motion.matches || distance===0 ? 0 :
      travel ? 440+155*Math.sqrt(distance) : Math.min(610,260+distance*215);
    const start=performance.now();
    function step(now){
      const t=duration?Math.min(1,Math.max(0,(now-start)/duration)):1;
      // Ease in as well as out on long trips, so the opening covers don't jump.
      const progress=travel ? t*t*(3-2*t) : 1-(1-t)**4;
      position=from+(target-from)*progress;
      arrange();
      if(caption.inert && Math.abs(target-position)<.7)updateCaption();
      if(t<1)animation=requestAnimationFrame(step);
      else details.classList.remove('sliding');
    }
    step(start);
    if(keepFocus)visible.get(target)?.focus({preventScroll:true});
  }
  for(const genre of genres){
    const first=worlds.findIndex(world=>genreOf(world)===genre);
    if(first<0)continue;
    const button=document.createElement('button');
    button.textContent=genre;
    button.type='button';
    button.setAttribute('aria-controls','catalog');
    button.onclick=()=>{
      drag=null;
      rack.classList.remove('dragging');
      // Choose the nearest occurrence, even when a previous jump is in flight.
      const loop=Math.round((position-first)/worlds.length);
      settle(first+loop*worlds.length);
    };
    shortcuts.set(genre,button);
    filters.append(button);
  }
  settle(0);
  document.fonts.ready.then(()=>alignShortcut());
  window.addEventListener('resize',()=>alignShortcut());
  root.querySelector('#back').onclick=()=>settle(target-1);
  root.querySelector('#forward').onclick=()=>settle(target+1);
  gallery.addEventListener('keydown',event=>{
    if(event.altKey||event.metaKey||event.ctrlKey)return;
    if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
    event.preventDefault();
    settle(target+(event.key==='ArrowLeft'?-1:1));
  });
  let suppressClick=false;
  rack.addEventListener('click',event=>{
    const card=event.target.closest('.sleeve');
    if(suppressClick && event.detail){ event.stopPropagation(); event.preventDefault(); return; }
    if(!card || card.hasAttribute('aria-haspopup'))return;
    event.stopPropagation();
    settle(Number(card.dataset.index));
  });
  rack.addEventListener('pointerdown',event=>{
    if(!event.isPrimary||event.button!==0)return;
    suppressClick=false;
    const scale=rack.getBoundingClientRect().width/rack.offsetWidth || 1;
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,step:visible.values().next().value.offsetWidth*spacing*scale};
  });
  rack.addEventListener('pointermove',event=>{
    if(drag?.id!==event.pointerId)return;
    if(!event.buttons){release(event);return;}
    const dx=drag.x-event.clientX;
    if(!drag.moved){
      if(Math.abs(dx)<7)return;
      if(Math.abs(dx)<Math.abs(drag.y-event.clientY)){drag=null;return;}
      cancelAnimationFrame(animation);
      drag.moved=suppressClick=true;
      drag.from=position;
      details.classList.add('sliding');
      rack.setPointerCapture(event.pointerId);
      rack.classList.add('dragging');
    }
    position=drag.from+dx/drag.step;
    arrange();
  });
  function release(event){
    if(drag?.id!==event.pointerId)return;
    if(drag.moved){
      const delta=position-drag.from;
      const shift=Math.abs(delta)>.17?Math.sign(delta)*Math.max(1,Math.round(Math.abs(delta))):0;
      rack.classList.remove('dragging');
      settle(Math.round(drag.from)+shift,true);
    }
    drag=null;
  }
  rack.addEventListener('pointerleave',event=>{if(drag && !drag.moved)release(event);});
  rack.addEventListener('pointerup',release);
  rack.addEventListener('pointercancel',release);
  // A phone transfers its implicit touch capture from the sleeve to the rack.
  // Only finish when the rack itself loses capture.
  rack.addEventListener('lostpointercapture',event=>{if(event.target===rack)release(event);});
  // Trackpad horizontal gestures step once per swipe without hijacking vertical page scrolling.
  let lastSwipe=0, sum=0, changed=false;
  rack.addEventListener('wheel',event=>{
    if(event.ctrlKey || Math.abs(event.deltaX)<=Math.abs(event.deltaY))return;
    event.preventDefault();
    if(event.timeStamp-lastSwipe>150){sum=0;changed=false;}
    lastSwipe=event.timeStamp;
    sum+=event.deltaX;
    if(Math.abs(sum)>25 && !changed){settle(target+Math.sign(sum),true);changed=true;}
  },{passive:false});
})();
