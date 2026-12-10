/**
 * Keeps the sticky header in sync with the section underneath it:
 * - adds .on-light over sections with data-tone="light"
 * - marks the current section's link as .active
 */
import { $$ } from '../core/dom.js';

export function initHeader(nav) {
  const sections = $$('section[data-tone]');
  const links = $$('.links a', nav);

  function update() {
    const probe = nav.getBoundingClientRect().bottom + 2;

    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= probe) current = section;
    }

    nav.classList.toggle('on-light', current.dataset.tone === 'light');
    links.forEach((link) =>
      link.classList.toggle('active', link.getAttribute('href') === `#${current.id}`),
    );
  }

  // At most one update per frame while scrolling
  let scheduled = false;
  addEventListener(
    'scroll',
    () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        update();
        scheduled = false;
      });
    },
    { passive: true },
  );

  addEventListener('resize', update);
  update();
}
