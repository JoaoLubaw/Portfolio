/** Lets the mouse drag a horizontal scroller (touch already does this natively). */
const TOLERANCE = 4; // px, absorbs scroll rounding
const DRAG_THRESHOLD = 5; // px moved before a press becomes a drag instead of a click

export function enableDragScroll(track) {
  let pressed = false;
  let moved = false;
  let startX = 0;
  let startScroll = 0;

  const canScroll = () => track.scrollWidth > track.clientWidth + TOLERANCE;
  const markDraggable = () => track.classList.toggle('can-drag', canScroll());

  markDraggable();
  addEventListener('resize', markDraggable);
  new MutationObserver(markDraggable).observe(track, { childList: true });

  track.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || !canScroll()) return;
    pressed = true;
    moved = false;
    startX = event.clientX;
    startScroll = track.scrollLeft;
  });

  addEventListener('pointermove', (event) => {
    if (!pressed) return;
    const dx = event.clientX - startX;

    if (!moved && Math.abs(dx) > DRAG_THRESHOLD) {
      moved = true;
      track.classList.add('dragging');
    }
    if (moved) {
      track.scrollLeft = startScroll - dx;
      event.preventDefault();
    }
  });

  addEventListener('pointerup', () => {
    if (!pressed) return;
    pressed = false;
    if (!moved) return;

    // Re-enable scroll snapping without jumping
    const x = track.scrollLeft;
    track.classList.remove('dragging');
    track.scrollLeft = x;
    track.scrollBy({ left: 0 });
  });

  // A drag must not trigger the link it ends on
  track.addEventListener(
    'click',
    (event) => {
      if (!moved) return;
      event.preventDefault();
      event.stopPropagation();
      moved = false;
    },
    true,
  );

  track.addEventListener('dragstart', (event) => event.preventDefault());
}
