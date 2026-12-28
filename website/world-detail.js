'use strict';
(() => {
  const worlds = document.querySelector('#worlds');
  const dialog = document.querySelector('#world-detail');
  const turn = dialog.querySelector('.world-turn');
  const front = dialog.querySelector('.world-front');
  const scroller = dialog.querySelector('.detail-scroll');
  const motion = matchMedia('(prefers-reduced-motion:no-preference)');
  // Follow-up stories share their original world's cover photo.
  const sharedScenes = {
    'story-01':'base-03', 'story-14':'base-02', 'story-19':'base-04',
    'story-20':'base-06', 'story-27':'base-01', 'story-35':'base-05'
  };
  let source, flight, flip;

  // The front is the actual cover at its original aspect ratio. The reverse
  // sizes itself to the story, so even a two-line title can fit.
  function populate(card, world) {
    dialog.dataset.color = world.color;
    front.classList.toggle('long-name', card.classList.contains('long-name'));
    front.replaceChildren(card.querySelector('.edition').cloneNode(true));
    const scene = sharedScenes[world.worldId] || world.worldId;
    dialog.querySelector('.detail-scene').src = 'assets/worlds/' + scene + '.webp';
    dialog.querySelector('.detail-mascot').src = card.querySelector('img').src;
    dialog.querySelector('#detail-title').textContent = world.title;
    dialog.querySelector('#detail-genres').textContent = world.categories.join(' · ');
    dialog.querySelector('#detail-synopsis').textContent = world.synopsis || world.blurb;
    dialog.querySelector('#detail-role').textContent = window.mootsWorldRoles[world.worldId];
  }

  function restore() {
    if (!source) return;
    source.classList.remove('reading');
    front.replaceChildren();
    dialog.close();
    source.focus({preventScroll:true});
    source = null;
  }

  function animateCard(closing) {
    if (!motion.matches || !turn.animate) {
      if (closing) restore();
      return;
    }
    const start = source.querySelector('.edition').getBoundingClientRect();
    const end = dialog.getBoundingClientRect();
    const x = start.left + start.width/2 - end.left - end.width/2;
    const y = start.top + start.height/2 - end.top - end.height/2;
    const path = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + start.width/front.offsetWidth + ')';
    const options = {duration:closing ? 440 : 560, direction:closing ? 'reverse' : 'normal', fill:'both'};
    // Lift the cover out of the fan before the turn reaches its midpoint.
    flight = dialog.animate([{transform:path}, {transform:'none'}],
      {...options, easing:closing ? 'cubic-bezier(.36,.04,.52,1)' : 'cubic-bezier(.2,.7,.22,1)'});
    flip = turn.animate([{transform:'rotateY(-180deg)'}, {transform:'rotateY(0deg)'}],
      {...options, easing:'cubic-bezier(.42,.05,.22,1)'});
    flip.onfinish = () => {
      flight.cancel();
      flip.cancel();
      flight = flip = null;
      if (dialog.classList.contains('closing')) restore();
    };
  }

  function dismiss() {
    if (!dialog.open || dialog.classList.contains('closing')) return;
    dialog.classList.add('closing');
    if (flip) {
      // A quick Escape reverses the turn from its current angle.
      flight.reverse();
      flip.reverse();
    } else {
      animateCard(true);
    }
  }

  // The carousel consumes drags and side-card clicks before they bubble here.
  worlds.addEventListener('click', event => {
    const card = event.target.closest('.sleeve[aria-haspopup="dialog"]');
    if (!card || dialog.open) return;
    const world = window.mootsWorlds.find(item => item.worldId === card.dataset.worldId);
    source = card;
    populate(card, world);
    dialog.classList.remove('closing');
    dialog.showModal();
    scroller.scrollTop = 0;
    card.classList.add('reading');
    animateCard(false);
  });
  // Rotating a phone changes the height of the sections above the card fan.
  window.addEventListener('resize', () => {
    if (!dialog.open) return;
    const rect = source.getBoundingClientRect();
    const center = rect.top + rect.height / 2;
    if (center < 0 || center > innerHeight) worlds.scrollIntoView({block:'end', behavior:'instant'});
  });
  dialog.querySelector('.dismiss').addEventListener('click', dismiss);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    dismiss();
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dismiss();
  });
})();
