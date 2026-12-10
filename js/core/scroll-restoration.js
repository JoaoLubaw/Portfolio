/**
 * Always opens the page at the top, unless the URL points to an existing
 * section (e.g. /#projetos), so an old scroll position doesn't interrupt
 * the entrance animations.
 */
export function initScrollRestoration() {
  try {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  } catch {
    // Not supported
  }

  addEventListener('load', () => {
    const target = decodeURIComponent(location.hash.slice(1));
    if (target && document.getElementById(target)) return;

    const root = document.documentElement;
    root.style.scrollBehavior = 'auto';
    scrollTo(0, 0);
    root.style.scrollBehavior = '';
  });
}
