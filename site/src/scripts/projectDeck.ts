export function initProjectDeck(): void {
  const deck = document.querySelector<HTMLElement>('[data-project-deck]');
  if (!deck) return;
  const cards = Array.from(deck.querySelectorAll<HTMLElement>('[data-deck-card]'));
  const picks = Array.from(deck.querySelectorAll<HTMLButtonElement>('[data-deck-pick]'));
  const stage = deck.querySelector<HTMLElement>('[data-deck-stage]');
  if (!stage || !cards.length) return;

  const rolling = deck.hasAttribute('data-rolling');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const summaries = deck.querySelectorAll<HTMLElement>('[data-project-summary]');
  const live = deck.querySelector<HTMLElement>('[data-deck-live]');
  const toggle = deck.querySelector<HTMLButtonElement>('[data-rotate]');
  let current = -1;
  let position = 0;
  let target = 0;
  let rotating = rolling && !motion.matches;
  let inView = true;
  let frame = 0;
  let lastTime = 0;
  let gesture: { id: number; x: number; y: number; start: number; dragging: boolean } | null = null;
  let suppressClick = false;
  const wrap = (index: number) => ((index % cards.length) + cards.length) % cards.length;

  function select(index: number, announce = false) {
    const next = wrap(index);
    if (current === next) return;
    current = next;
    cards.forEach((card, i) => {
      const active = i === current;
      card.dataset.active = String(active);
      card.inert = !rolling && !active;
      if (active) card.removeAttribute('aria-hidden');
      else card.setAttribute('aria-hidden', 'true');
      const link = card.querySelector('a');
      if (rolling && link) link.tabIndex = active ? 0 : -1;
    });
    picks.forEach((pick,i) => {
      if (i === current) pick.setAttribute('aria-current','true');
      else pick.removeAttribute('aria-current');
    });
    summaries.forEach((summary,i) => { summary.hidden = i !== current; });
    const pick = picks[current];
    if (announce && live) live.textContent = pick?.getAttribute('aria-label')?.replace('Show ', '') + ', ' + (current + 1) + ' of ' + cards.length;
    if (announce && pick && innerWidth < 600) {
      const strip = pick.parentElement;
      strip?.scrollTo({left:pick.offsetLeft - strip.offsetLeft - (strip.clientWidth-pick.clientWidth)/2,behavior:motion.matches?'instant':'smooth'});
    }
  }
  const paint = () => deck!.style.setProperty('--rotation', `${-position * 360 / cards.length}deg`);
  function tick(time: number) {
    frame = 0;
    const dt = Math.min((time - (lastTime || time)) / 1000, .05);
    lastTime = time;
    if (rotating) {
      position += dt / 5.5;
      target = position;
      select(Math.round(position));
    } else {
      position += (target - position) * (1 - Math.exp(-9 * dt));
      if (Math.abs(target-position)<.0007) position=target;
    }
    paint();
    if (rotating || position !== target) schedule();
  }
  function schedule() {
    if (!frame && inView && !document.hidden && !gesture) frame=requestAnimationFrame(tick);
  }
  function updateToggle() {
    if (toggle) { toggle.textContent = rotating ? 'Pause rotation' : 'Play rotation'; toggle.hidden = motion.matches; }
  }
  function stop() { rotating=false; updateToggle(); }
  function go(index: number) {
    if (!rolling) { select(index,true); return; }
    stop();
    const nearest = Math.round(position);
    let delta = wrap(index)-wrap(nearest);
    if (delta > cards.length/2) delta-=cards.length;
    if (delta < -cards.length/2) delta+=cards.length;
    target = nearest + delta;
    select(index,true);
    if (motion.matches) { position=target; paint(); }
    else schedule();
  }
  deck.classList.add('is-enhanced');
  select(0);
  picks.forEach((p,i)=>p.addEventListener('click',()=>go(i)));
  deck.querySelector('[data-deck-prev]')?.addEventListener('click',()=>go(current-1));
  deck.querySelector('[data-deck-next]')?.addEventListener('click',()=>go(current+1));
  deck.addEventListener('keydown',event=>{
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const focus=document.activeElement;
    const fromCard=cards[current].contains(focus);
    const fromPicker=picks.some(p=>p===focus);
    event.preventDefault(); go(current+(event.key==='ArrowRight'?1:-1));
    if (fromCard) cards[current].querySelector('a')?.focus({preventScroll:true});
    if (fromPicker) picks[current]?.focus({preventScroll:true});
  });

  if (!rolling) {
    let x=0, y=0;
    stage.addEventListener('touchstart',e=>{x=e.changedTouches[0].clientX;y=e.changedTouches[0].clientY;},{passive:true});
    stage.addEventListener('touchend',e=>{
      const dx=e.changedTouches[0].clientX-x;
      if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y)*1.4) go(current+(dx<0?1:-1));
    },{passive:true});
    return;
  }
  updateToggle();
  toggle?.addEventListener('click',()=>{
    if (rotating) go(Math.round(position));
    else { rotating=true; updateToggle(); schedule(); }
  });
  deck.addEventListener('focusin',event=>{
    if (event.target!==toggle && rotating) go(Math.round(position));
  });
  stage.addEventListener('dragstart',e=>e.preventDefault());
  stage.addEventListener('pointerdown',e=>{
    if (!e.isPrimary || e.button!==0) return;
    suppressClick=false;
    stop(); gesture={id:e.pointerId,x:e.clientX,y:e.clientY,start:position,dragging:false};
    cancelAnimationFrame(frame);frame=0;
  });
  stage.addEventListener('pointermove',e=>{
    if (!gesture || gesture.id!==e.pointerId) return;
    const dx=e.clientX-gesture.x;
    if (!gesture.dragging && (Math.abs(dx)<7 || Math.abs(dx)<Math.abs(e.clientY-gesture.y))) return;
    if (!gesture.dragging) stage!.setPointerCapture(e.pointerId);
    gesture.dragging=true;
    position=gesture.start-dx / Math.max(145,stage!.clientWidth*.44);
    if (!motion.matches) paint();
    select(Math.round(position));
  });
  const end = (e:PointerEvent) => {
    if (!gesture || gesture.id!==e.pointerId) return;
    const dx=e.clientX-gesture.x;
    const start=gesture.start;
    const dragged=gesture.dragging;
    gesture=null;
    if (stage!.hasPointerCapture(e.pointerId)) stage!.releasePointerCapture(e.pointerId);
    suppressClick=dragged;
    let index=Math.round(position);
    if(dragged && e.type==='pointerup' && Math.abs(dx)>45 && index===Math.round(start)) index+=dx<0?1:-1;
    go(index);
  };
  window.addEventListener('pointerup',end);
  window.addEventListener('pointercancel',end);
  stage.addEventListener('click',e=>{if(suppressClick){e.preventDefault();suppressClick=false;}},true);
  const visibility = () => {
    cancelAnimationFrame(frame); frame=0; lastTime=0;
    if (inView && !document.hidden) schedule();
  };
  new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;visibility();}).observe(stage);
  document.addEventListener('visibilitychange',visibility);
  motion.addEventListener('change',()=>{go(Math.round(position));updateToggle();});
  schedule();
}
