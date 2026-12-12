export function initProjectDeck(): void {
  const deck = document.querySelector<HTMLElement>('[data-project-deck]');
  if (!deck) return;

  const cards = Array.from(deck.querySelectorAll<HTMLElement>('[data-deck-card]'));
  const picks = Array.from(deck.querySelectorAll<HTMLButtonElement>('[data-deck-pick]'));
  const previous = deck.querySelector<HTMLButtonElement>('[data-deck-prev]');
  const next = deck.querySelector<HTMLButtonElement>('[data-deck-next]');
  const live = deck.querySelector<HTMLElement>('[data-deck-live]');
  if (!cards.length) return;

  let current = 0;
  let touchStartX = 0;
  let touchStartY = 0;

  const show = (index: number, announce = true) => {
    current = (index + cards.length) % cards.length;
    cards.forEach((card, i) => {
      const active = i === current;
      card.dataset.active = String(active);
      card.inert = !active;
      if (active) card.removeAttribute('aria-hidden');
      else card.setAttribute('aria-hidden', 'true');
    });
    picks.forEach((pick, i) => {
      if (i === current) pick.setAttribute('aria-current', 'true');
      else pick.removeAttribute('aria-current');
    });
    if (announce && window.matchMedia('(max-width: 599px)').matches) {
      const pick = picks[current];
      const strip = pick?.parentElement;
      if (pick && strip) strip.scrollTo({ left: pick.offsetLeft - strip.offsetLeft - (strip.clientWidth - pick.clientWidth) / 2, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
    if (announce && live) live.textContent = `Showing ${picks[current]?.getAttribute('aria-label')?.replace('Show ', '') ?? 'project'}; ${current + 1} of ${cards.length}`;
  };

  deck.classList.add('is-enhanced');
  picks.forEach((pick, index) => pick.addEventListener('click', () => show(index)));
  previous?.addEventListener('click', () => show(current - 1));
  next?.addEventListener('click', () => show(current + 1));
  deck.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
  });
  deck.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0]?.screenX ?? 0;
    touchStartY = event.changedTouches[0]?.screenY ?? 0;
  }, { passive: true });
  deck.addEventListener('touchend', (event) => {
    const changeX = (event.changedTouches[0]?.screenX ?? 0) - touchStartX;
    const changeY = (event.changedTouches[0]?.screenY ?? 0) - touchStartY;
    if (Math.abs(changeX) > 55 && Math.abs(changeX) > Math.abs(changeY) * 1.4) show(current + (changeX < 0 ? 1 : -1));
  }, { passive: true });
  show(0, false);
}
