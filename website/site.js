'use strict';
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const compact = matchMedia('(max-width: 760px) and ((min-height: 521px) or (orientation: portrait))');
const clamp = n => Math.max(0, Math.min(n, 1));
const smooth = n => clamp(n) ** 2 * (3 - 2 * clamp(n));
const header = $('.navigation');
const links = $('#links');
const navLinks = $$('#links a');
const mobileMenu = matchMedia('(max-width:760px)');
function alignTabMarker(){
  if (mobileMenu.matches) return;
  const selected = $('[aria-current]',links);
  links.style.setProperty('--tab-center', (selected.offsetLeft + selected.offsetWidth / 2) + 'px');
}

// All three devices use the same status bar and glass geometry.
for (const glass of $$('.glass')) {
  glass.insertAdjacentHTML('afterbegin', `<div class="status" aria-hidden="true">9:41
    <svg viewBox="0 0 72 14"><path d="M0 9h3v5H0zM5 6h3v8H5zM10 3h3v11h-3zM15 0h3v14h-3z"/>
    <path d="M22 4a15 15 0 0 1 21 0l-2 2a12.5 12.5 0 0 0-17 0Zm3.3 3.6a10.5 10.5 0 0 1 14.4 0l-2.2 2.1a7.2 7.2 0 0 0-10 0Zm3.9 3.6a4.9 4.9 0 0 1 6.6 0L32.5 14Z"/>
    <rect x="47" y="1" width="22" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="49" y="3" width="18" height="8" rx="1.3"/><path d="M70.5 5q3 2 0 4Z"/></svg></div>`);
}
const stage = $('.stage');
const sky = $('.sky');
const hero = $('.hero-message');
const journey = $('.journey');
const devices = $('.devices');
const centerPhone = $('.main-device');
const wings = $$('.wing');
const tour = $('.tour');
const beats = $$('.beat');
const screens = $$('.view');
const chapters = $$('.chapter-controls button');
const chapterMarker = $('.chapter-marker');
const worlds = $('#worlds');
const worldStage = $('.explore', worlds);
const worldCards = $('#catalog', worlds);
const worldDetails = $('.world-details', worlds);
const faq = $('#faq');
const nativeArrival = CSS.supports('(view-timeline-name:--arrival) and (animation-range:entry 0% entry 100%)');
let size, frame, current, active, inTour, tourHidden;
// Keep the highlight on the arc and coalesce pointer updates into one per frame.
const sheen = $('.arc-sheen', sky);
const finePointer = matchMedia('(hover:hover) and (pointer:fine)');
let lightX, lightFrame;
stage.addEventListener('pointermove', event => {
  if (!finePointer.matches || !motion.matches || event.pointerType === 'touch' || document.body.classList.contains('scrolled')) return;
  lightX = event.clientX;
  if (lightFrame) return;
  lightFrame = requestAnimationFrame(() => {
    sheen.style.setProperty('--light-x', lightX+'px');
    lightFrame = null;
  });
});

function measure() {
  const h = stage.offsetHeight;
  const w = devices.offsetWidth;
  const anchor = $('#how').offsetTop;
  const beat = (journey.offsetHeight - h - anchor) / 2.36;
  const gather = anchor - beat * .14;
  const gap = Math.min(h * .052, 66);
  const startY = hero.offsetTop + hero.offsetHeight + gap;
  const above = compact.matches ? $('.explanation').offsetTop + $('.explanation').offsetHeight + 10 : header.offsetTop + header.offsetHeight + 6;
  const below = compact.matches ? $('.progress').offsetTop - 10 : h - h * .04;
  const scale = Math.min(1, (below - above) / devices.offsetHeight, h * .735 / devices.offsetHeight);
  // Keep the titles on both side screens in frame on narrow displays.
  const introScale = Math.min(1, window.innerWidth * (compact.matches ? .375 : .35) / w, h * .35 / w);
  const endY = (above + below - devices.offsetHeight * scale)/2;
  const worldTop = worlds.offsetTop;
  const worldHeight = worldStage.offsetHeight;
  const hold = Math.max(0,worlds.offsetHeight-worldHeight);
  size = {h,gather,beat,startY,endY,scale,introScale,worldTop,worldHeight,hold};
  sky.style.setProperty('--device-top',startY+'px');
  tourHidden = false;
  alignTabMarker();
  requestDraw();
}
function requestDraw() {
  if (!frame) frame = requestAnimationFrame(draw);
}
// Use the section's untransformed coordinates for navigation and for browsers
// without scroll timelines. No secondary clock or changes to the scroll position.
function drawWorlds(y) {
  const {worldTop,worldHeight,hold} = size;
  const distance = clamp((worldTop-y)/worldHeight);
  document.body.classList.toggle('worlds-open',distance < .38 && y <= worldTop+hold+2);
  devices.style.opacity = motion.matches ? smooth((distance-.56)/.35) : 1;
  if (nativeArrival) return;

  const progress = motion.matches ? 1-distance : 1;
  const scale = 1 - (compact.matches ? .2 : .26)*(1-smooth((progress-.18)/.82));
  const lift = (progress**2)*(1-progress)*100;
  const cards = clamp((y-worldTop+worldHeight*.55)/(worldHeight*.55+hold));
  worldStage.style.transform = motion.matches && distance > 0
    ? 'translate3d(0,-'+lift+'%,0) scale('+scale+')' : 'none';
  worldStage.classList.toggle('framed',progress < .9);
  worldCards.style.transform = motion.matches ? 'translateY('+(12-17*cards)+'%)' : 'none';
}
function draw() {
  frame = null;
  const y = Math.max(0,window.scrollY);
  const {h,gather,beat,startY,endY,scale,introScale} = size;
  const moving = motion.matches;
  const progress = clamp(y/gather);
  const part = (y-gather)/beat;
  const showTour = progress >= .86;
  const fadeOut = smooth((part-2.5)*beat / (h*.22));
  const chapter = showTour ? Math.min(2,Math.max(0,Math.floor(part+.29))) : -1;
  const section = y+h*.45 >= faq.offsetTop || y + h >= document.documentElement.scrollHeight - 1 ? 3 :
    y+h*.45 >= size.worldTop ? 2 : showTour ? 1 : 0;
  document.body.classList.toggle('scrolled',y>14);
  drawWorlds(y);
  if (active !== section) {
    active = section;
    navLinks.forEach((a,i) => i===section ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
    alignTabMarker();
  }
  // Do not keep updating the hidden phones and chapter controls through Worlds.
  if (tourHidden && fadeOut === 1) return;
  tourHidden = fadeOut === 1;
  if (current !== chapter) {
    current = chapter;
    screens.forEach((screen,i) => {
      screen.classList.toggle('current',i===chapter+1);
      screen.setAttribute('aria-hidden',i!==chapter+1);
    });
    beats.forEach((b,i) => {
      b.classList.toggle('current',i===chapter);
      b.setAttribute('aria-hidden',i!==chapter);
    });
    chapters.forEach((b,i) => b.setAttribute('aria-pressed',i===chapter));
    chapterMarker.dataset.step = chapters[chapter]?.dataset.step || '';
  }
  if (inTour !== showTour) {
    inTour = showTour;
    tour.style.visibility = inTour ? 'visible' : 'hidden';
    tour.classList.toggle('in-view',inTour);
  }
  // One vertical movement. Both side phones fade without folding into the center.
  const shift = moving ? progress*(2-progress) : +showTour;
  const lift = (endY-startY)*shift;
  const zoom = 1 + (scale/introScale - 1)*shift;
  const opacity = moving ? 1 - smooth(progress/.78) : +!showTour;
  hero.inert = opacity < .05;
  hero.style.opacity = opacity;
  hero.style.transform = moving ? 'translateY('+lift+'px)' : 'none';
  sky.style.opacity = opacity ** 3;
  sky.classList.toggle('rest',opacity === 0);
  devices.style.transform = 'translateY('+(startY+lift)+'px) scale('+introScale+')';
  centerPhone.style.transform = 'scale('+zoom+')';
  wings.forEach(phone => {
    phone.style.opacity = opacity;
    phone.setAttribute('aria-hidden',opacity === 0);
  });
  const appear = smooth((progress-.86)/.14);
  tour.style.opacity = (moving ? appear : +showTour)*(1-fadeOut);
  tour.inert = !showTour || fadeOut===1;
}
// Keep the caption's space in the layout while the page is moving.
let detailTimer;
window.addEventListener('scroll',()=>{
  requestDraw();
  const y = window.scrollY;
  if (y < size.worldTop-size.h || y > size.worldTop+size.worldHeight+size.hold) return;
  if (!detailTimer) worldDetails.classList.add('scrolling');
  clearTimeout(detailTimer);
  detailTimer = setTimeout(()=>{
    worldDetails.classList.remove('scrolling');
    detailTimer = null;
  },150);
},{passive:true});
window.addEventListener('resize',measure);
motion.addEventListener('change',measure);
chapters.forEach((b,i) => b.onclick = () => {
  window.scrollTo({top:size.gather+size.beat*(i+.14),behavior:motion.matches?'smooth':'instant'});
});
measure();
document.fonts.ready.then(measure);

const reveal = new IntersectionObserver(entries=>{
  let index=0;
  for(const entry of entries){
    if(!entry.isIntersecting)continue;
    if(motion.matches) entry.target.animate([{opacity:0,transform:'translateY(26px)'},{opacity:1,transform:'none'}],{fill:'backwards',duration:710,delay:index++*70,easing:'cubic-bezier(.2,.73,.22,1)'});
    reveal.unobserve(entry.target);
  }
},{threshold:.05});
$$('[data-reveal]').forEach(el=>reveal.observe(el));
