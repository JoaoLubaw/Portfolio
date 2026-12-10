/**
 * Slides elements in as they enter the viewport, with a small stagger between
 * siblings. Elements already visible on load are left alone.
 */
import { $$ } from '../core/dom.js';

const STAGGER_MS = 90;
const MAX_STAGGER_STEPS = 6;

/**
 * @param {string} selector         elements to reveal
 * @param {Element[]} dynamicRoots  containers re-rendered by JS (new children are revealed too)
 */
export function initScrollReveal(selector, dynamicRoots = []) {
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );

  const watch = () => {
    $$(selector).forEach((el) => {
      if (el.dataset.rv) return;
      el.dataset.rv = '1';

      const index = [...el.parentElement.children].indexOf(el);
      el.style.transitionDelay = `${Math.min(index, MAX_STAGGER_STEPS) * STAGGER_MS}ms`;

      // Already on screen: don't hide it
      if (el.getBoundingClientRect().top < innerHeight * 0.92) return;

      el.classList.add('rv');
      observer.observe(el);
    });
  };

  watch();
  dynamicRoots.forEach((root) => new MutationObserver(watch).observe(root, { childList: true }));
}
