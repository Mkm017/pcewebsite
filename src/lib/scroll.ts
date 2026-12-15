const running = new WeakMap<HTMLElement, number>();

/** Fast start, gentle landing. */
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

/**
 * Scrolls a horizontal strip (page-bar chips, timeline years) so `element` sits in its middle,
 * without moving the page itself the way `scrollIntoView` would.
 * `element` must sit inside `container`, and `container` must be positioned (e.g. `relative`).
 *
 * The smooth version is animated here, frame by frame, rather than with the browser's
 * `behavior: "smooth"`: browsers run only one native smooth scroll at a time, so a strip
 * scrolling smoothly while the page also scrolls smoothly (after a jump link) would stop dead.
 */
export function centerInStrip(container: HTMLElement, element: HTMLElement, { smooth = true, duration = 450 } = {}) {
  const max = container.scrollWidth - container.clientWidth;
  const target = Math.min(max, Math.max(0, element.offsetLeft - (container.clientWidth - element.offsetWidth) / 2));
  const start = container.scrollLeft;

  const previous = running.get(container);
  if (previous) cancelAnimationFrame(previous);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!smooth || reduceMotion || Math.abs(target - start) < 1) {
    container.scrollLeft = target;
    return;
  }

  const began = performance.now();
  const step = (now: number) => {
    const progress = Math.min(1, (now - began) / duration);
    container.scrollLeft = start + (target - start) * easeOutCubic(progress);
    if (progress < 1) running.set(container, requestAnimationFrame(step));
    else running.delete(container);
  };
  running.set(container, requestAnimationFrame(step));
}
