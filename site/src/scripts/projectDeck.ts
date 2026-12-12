const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const wide = window.matchMedia('(min-width: 1000px)');

export function initProjectDeck(): void {
  const deck = document.querySelector<HTMLElement>('[data-project-deck]');
  if (!deck) return;

  const cards = Array.from(deck.querySelectorAll<HTMLElement>('[data-deck-card]'));
  const picks = Array.from(deck.querySelectorAll<HTMLButtonElement>('[data-deck-pick]'));
  const links = cards.map((card) => card.querySelector<HTMLAnchorElement>('[data-deck-link]'));
  const prev = deck.querySelector<HTMLButtonElement>('[data-deck-prev]');
  const next = deck.querySelector<HTMLButtonElement>('[data-deck-next]');
  const pause = deck.querySelector<HTMLButtonElement>('[data-deck-pause]');
  const live = deck.querySelector<HTMLElement>('[data-deck-live]');
  if (!cards.length) return;

  let current = 0;
  let userPaused = false;
  let held = false;
  let inView = false;
  let timer = 0;
  const enabled = () => wide.matches && !motion.matches;

  const position = (i: number) => {
    let diff = i - current;
    if (diff > 2) diff -= cards.length;
    if (diff < -2) diff += cards.length;
    return diff;
  };

  const render = (announce = false) => {
    const active = enabled();
    deck.classList.toggle('is-enhanced', active);
    cards.forEach((card, i) => {
      card.dataset.pos = String(position(i));
      card.inert = active && i !== current;
      if (active && i !== current) card.setAttribute('aria-hidden', 'true');
      else card.removeAttribute('aria-hidden');
      if (links[i]) links[i]!.tabIndex = active && i !== current ? -1 : 0;
    });
    picks.forEach((pick, i) => {
      if (i === current) pick.setAttribute('aria-current', 'true');
      else pick.removeAttribute('aria-current');
    });
    if (pause) {
      pause.textContent = userPaused ? 'Play motion' : 'Pause motion';
      pause.setAttribute('aria-label', userPaused ? 'Play project animation' : 'Pause project animation');
    }
    if (announce && live) live.textContent = `Showing ${picks[current]?.textContent?.trim() ?? 'project'}`;
  };

  const schedule = () => {
    window.clearTimeout(timer);
    if (!enabled() || userPaused || held || !inView || document.hidden) return;
    timer = window.setTimeout(() => {
      current = (current + 1) % cards.length;
      render();
      schedule();
    }, 5200);
  };

  const select = (i: number) => {
    current = (i + cards.length) % cards.length;
    userPaused = true;
    render(true);
    schedule();
    if (!enabled()) cards[current]?.scrollIntoView({ behavior: motion.matches ? 'instant' : 'smooth', block: 'center' });
  };

  picks.forEach((pick, i) => pick.addEventListener('click', () => select(i)));
  prev?.addEventListener('click', () => select(current - 1));
  next?.addEventListener('click', () => select(current + 1));
  pause?.addEventListener('click', () => { userPaused = !userPaused; render(); schedule(); });
  deck.addEventListener('pointerenter', () => { held = true; schedule(); });
  deck.addEventListener('pointerleave', () => { held = false; schedule(); });
  deck.addEventListener('focusin', () => { held = true; schedule(); });
  deck.addEventListener('focusout', (event) => {
    if (!deck.contains(event.relatedTarget as Node)) { held = false; schedule(); }
  });
  wide.addEventListener('change', () => { render(); schedule(); });
  motion.addEventListener('change', () => { render(); schedule(); });
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver((entries) => {
    inView = entries.some((entry) => entry.isIntersecting);
    schedule();
  }, { threshold: 0.2 }).observe(deck);
  render();
}
