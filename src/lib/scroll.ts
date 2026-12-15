/**
 * Scrolls a horizontal strip (page-bar chips, timeline years) so `element` sits in its middle,
 * without moving the page itself the way `scrollIntoView` would.
 * `element` must sit inside `container`, and `container` must be positioned (e.g. `relative`).
 * Pass `smooth: false` while the page itself may be smooth-scrolling: browsers cancel one of the two.
 */
export function centerInStrip(container: HTMLElement, element: HTMLElement, { smooth = true } = {}) {
  const left = element.offsetLeft - (container.clientWidth - element.offsetWidth) / 2;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  container.scrollTo({ left: Math.max(0, left), behavior: smooth && !reduceMotion ? "smooth" : "auto" });
}
