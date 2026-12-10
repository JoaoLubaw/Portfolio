/**
 * Arrow buttons and keyboard support for the horizontal project carousel.
 * The arrows are hidden when every card fits on screen.
 */
const GAP = 20; // same as the .projects gap in CSS
const TOLERANCE = 4; // px, absorbs scroll rounding

export function initCarousel({ track, prev, next, controls }) {
  const step = () => {
    const card = track.querySelector('.proj');
    return card ? card.getBoundingClientRect().width + GAP : 300;
  };

  const update = () => {
    const { scrollLeft, clientWidth, scrollWidth } = track;
    prev.disabled = scrollLeft < TOLERANCE;
    next.disabled = scrollLeft + clientWidth >= scrollWidth - TOLERANCE;
    controls.classList.toggle('is-hidden', scrollWidth <= clientWidth + TOLERANCE);
  };

  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

  track.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      next.click();
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      prev.click();
    }
  });

  track.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  new MutationObserver(update).observe(track, { childList: true });
  update();
}
